/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, RepositoriesChangesCancelOutput, RepositoriesChangesProposeInputSeoEdit, SitesAnalyticsDisableOutput, SitesCreateOutputDeployment, SitesDeploymentsApproveOutput, SitesDeploymentsPublishOutputSite, SitesDomainsCreateOutput, SitesMigrationsBuildsCreateOutput, SitesMigrationsCancelOutput, SitesMigrationsCrawlsCreateOutput, SitesMigrationsPlansGenerateOutputPlan, SitesSeoActionsCreateOutput, SitesSeoActionsCreateOutputAiEvaluation, SitesSeoActionsCreateOutputImprovement, SitesSeoActionsCreateOutputLinks, SitesSeoActionsCreateOutputSpec, SitesSeoAiImprovementsCreateOutput, SitesSeoAiPromptsCreateOutput, SitesSeoAiPromptsRunOutput, SitesSeoAiPromptsRunOutputSnapshots, SitesSeoArticlesApproveOutput, SitesSeoArticlesApproveOutputBrief, SitesSeoArticlesCreateInputBrief, SitesSeoAuditFindingsAssignOutputEvidence, SitesSeoAuditFindingsAssignOutputFinding, SitesSeoAuditsCreateOutput, SitesSeoAuditsCreateOutputScope, SitesSeoBacklinksOverviewGetOutput, SitesSeoIndexCoverageScheduleRechecksOutputScheduled, SitesSeoLocalGridRunsCreateOutputPoints, SitesSeoOpportunitiesAssignOutputDemand, SitesSeoOpportunitiesAssignOutputOpportunity, SitesSeoOutcomesCreateOutputReport, SitesSeoOverviewGetOutputWork, SitesSeoPageSpeedChecksCreateOutput, SitesSeoPageSpeedChecksCreateOutputResults, SitesSeoPerformanceComparisonsCreateOutputAggregate, SitesSeoPerformanceObservationsImportOutputRecords, SitesSeoPlansGetOutput, SitesSeoPlansGetOutputAccepted, SitesSeoPlansGetOutputProposals, SitesSeoPlansGetOutputRejected, SitesSeoPublicationsCreateOutput, SitesSeoPublicationsCreateOutputVerification, SitesSeoRankTrackingOverviewGetOutputKeywords, SitesSeoRankTrackingRunOutput, SitesSeoRankTrackingRunOutputSnapshots, SitesSeoResearchFunnelGetOutputIdeas, SitesSeoSiteContextCreateOutput, SitesSeoSiteContextGetOutput, SitesSeoSiteContextGetOutputMissing, SitesSeoTargetsCreateOutput, SitesSeoWebsiteAnalysisCreateOutput, SitesSeoWorkActivityListOutputItems, SitesSeoWorkEvidenceListOutputItems } from '../shared-types.generated.js';

export type SitesContractMap = {
  "sites.analytics.disable": {
    input: { siteId: string; } & { confirm?: true | undefined; };
    output: SitesAnalyticsDisableOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.analytics.enable": {
    input: { siteId: string; } & { confirm?: true | undefined; };
    output: SitesAnalyticsDisableOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_ANALYTICS_NOT_CONFIGURED") | ("SITE_ANALYTICS_HOSTNAME_UNAVAILABLE") | ("CONFLICT") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.audits.create": {
    input: { sitemapUrl?: string | undefined; llmsTxtUrl?: string | undefined; entityName?: string | undefined; trackedPrompts?: Array<string> | undefined; urls?: Array<string> | undefined; maximumPages?: number | undefined; crawlHistory?: Array<{ url: string; crawledAt: string; }> | undefined; priorityUrls?: Array<string> | undefined; checkLinks?: boolean | undefined; maximumLinkChecks?: number | undefined; } & { confirm?: true | undefined; };
    output: { id: string; startedAt: string; completedAt: string; pagesRequested: number; pagesPlanned: number; pagesAudited: number; pagesSkipped: Array<{ url: string; reason: string; }>; pages: Array<{ url: string; httpStatus: (number) | (null); inboundInternalLinks: (number) | (null); inboundInternalLinksComplete: boolean; }>; observedInboundLinks: Array<{ url: string; inboundInternalLinks: number; }>; findings: Array<{ url: string; rule: ("title_missing") | ("title_too_short") | ("title_too_long") | ("meta_description_missing") | ("meta_description_too_short") | ("meta_description_too_long") | ("h1_missing") | ("h1_multiple") | ("canonical_missing") | ("canonical_mismatch") | ("robots_noindex") | ("thin_content") | ("broken_link") | ("image_alt_missing") | ("robots") | ("sitemap") | ("canonical") | ("structured_data") | ("llms_txt") | ("entity_statement") | ("faq_coverage") | ("ai_bot_directives") | ("ai_search_bots_blocked") | ("ai_training_bots_blocked") | ("article_author") | ("article_date") | ("page_blocked_by_robots") | ("http_server_error") | ("http_client_error") | ("sitemap_noindex") | ("redirect_chain") | ("canonical_target_not_indexable") | ("duplicate_title") | ("duplicate_meta_description") | ("duplicate_content") | ("heading_level_skipped") | ("client_side_rendering_suspected") | ("orphan_page") | ("no_outgoing_links") | ("deep_click_depth") | ("mixed_content") | ("hreflang_inconsistent") | ("open_graph_missing") | ("slow_response") | ("agents_md") | ("api_catalog") | ("api_catalog_link_header") | ("markdown_alternate") | ("content_signals") | ("audit_blocked"); severity: ("error") | ("warning") | ("info"); message: string; detail: ({ value: (string) | (null); length: (number) | (null); count: (number) | (null); href: (string) | (null); }) | (null); action: (string) | (null); evidence: ({ sourceUrl: string; pageUrl: (string) | (null); observed: string; }) | (null); }>; summary: { errors: number; warnings: number; infos: number; byRule: Record<string, number>; }; truncated: boolean; evaluatedSiteRules: Array<string>; truncationReason: (("deadline") | ("rate_limited") | ("bot_challenge") | ("page_limit") | ("sitemap_limit") | ("link_check_limit")) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBSITE_AUDIT_INPUT_INVALID") | ("WEBSITE_AUDIT_SITEMAP_UNREACHABLE")>;
  };
  "sites.buildVariables.delete": {
    input: { siteId: string; name: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_BUILD_VARIABLE_NOT_FOUND")>;
  };
  "sites.buildVariables.list": {
    input: { siteId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; value: string; target: ("production") | ("preview") | ("both"); createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.buildVariables.update": {
    input: { siteId: string; name: string; value: string; target?: ("production") | ("preview") | ("both") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; name: string; value: string; target: ("production") | ("preview") | ("both"); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_BUILD_VARIABLE_NAME_NOT_PUBLIC") | ("SITE_BUILD_VARIABLE_LIMIT_REACHED")>;
  };
  "sites.capabilities.get": {
    input: Record<string, never>;
    output: { id: "capabilities"; canManage: boolean; siteLimit: number; canCreateSite: boolean; createSiteBlockedReason: (("not_permitted") | ("subscription_inactive") | ("upgrade_required") | ("site_limit_reached")) | (null); hostingState: ("active") | ("lapsed") | ("suspended"); suspendsAt: (string) | (null); domainsPerSiteLimit: number; migrationPreviewLimit: number; activeUnverifiedMigrations: (number) | (null); serverSecrets: { canStore: boolean; unavailableReason: ("site_secrets_not_configured") | (null); }; previewSignIn: { ready: boolean; unavailableReason: ("preview_access_not_configured") | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.changes.propose": {
    input: { siteId: string; description: string; targetPaths?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { siteId: string; connectionId: string; change: RepositoriesChangesCancelOutput; next: { follow: "repositories.changes.get"; preview: "sites.deployments.list"; publish: "sites.deployments.merge"; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_CHANGE_PREVIEW_UNAVAILABLE") | ("SITE_CHANGE_TARGETS_REQUIRED") | ("SITE_CHANGE_REPOSITORY_UNREADABLE") | ("SITE_CHANGE_NOT_CONFIGURED") | ("REPOSITORY_CONNECTION_NOT_FOUND") | ("REPOSITORY_LANE_PURPOSE_MISMATCH") | ("REPOSITORY_CONNECTION_UNVERIFIED") | ("REPOSITORY_READ_ONLY") | ("REPOSITORY_SUPPORT_POLICY_INVALID") | ("REPOSITORY_CHANGE_ACTIVE") | ("REPOSITORY_CHANGE_NOT_FOUND") | ("REPOSITORY_CHANGE_QUOTA_EXCEEDED") | ("TEMPORAL_START_FAILED") | ("SEO_PUBLICATION_AUTHORITY_REQUIRED") | ("SEO_FULL_AUTONOMY_MARKER_FORBIDDEN") | ("SEO_FULL_AUTONOMY_AUTHORITY_REQUIRED") | ("SEO_ARTIFACT_BINDING_INVALID") | ("WEBSITE_TASK_ROUTE_UNAVAILABLE") | ("REPOSITORY_PATH_FORBIDDEN_PATH") | ("REPOSITORY_PATH_SCOPE_EXPANSION") | ("REPOSITORY_PATH_SKILLS_TOUCHED") | ("REPOSITORY_PATH_MIGRATION_OR_SCHEMA_CHANGE") | ("REPOSITORY_PATH_SENSITIVE_TOPIC_DETECTED") | ("REPOSITORY_PATH_CHANGED_TEST_MISSING") | ("REPOSITORY_PATH_PATH_NOT_ALLOWLISTED")>;
  };
  "sites.create": {
    input: { repositoryConnectionId: string; name?: string | undefined; slug?: string | undefined; productionBranch?: string | undefined; propertyId?: string | undefined; rootDirectory?: (string) | (null) | undefined; installCommand?: (string) | (null) | undefined; buildCommand?: (string) | (null) | undefined; deploy?: boolean | undefined; migrationId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; name: string; slug: string; repositoryConnectionId: string; productionBranch: string; propertyId: (string) | (null); currentProductionDeploymentId: (string) | (null); rootDirectory: (string) | (null); installCommand: (string) | (null); buildCommand: (string) | (null); previewProtection: ("off") | ("sign_in") | ("password"); productionUrl: (string) | (null); canonicalUrl: (string) | (null); repositoryFullName: (string) | (null); latestDeployment: ({ id: string; kind: ("preview") | ("production"); status: ("queued") | ("building") | ("uploading") | ("ready") | ("failed") | ("superseded"); commitSha: string; commitMessage: (string) | (null); branch: string; pullRequestNumber: (number) | (null); createdAt: string; }) | (null); health: { status: ("unknown") | ("healthy") | ("unhealthy"); url: (string) | (null); httpStatus: (number) | (null); latencyMs: (number) | (null); error: (string) | (null); checkedAt: (string) | (null); changedAt: (string) | (null); }; createdAt: string; updatedAt: string; capabilities: { canManage: boolean; }; initialDeployment: ({ deployment: (SitesCreateOutputDeployment) | (null); problem: ({ code: ("SITE_DEPLOY_SOURCE_UNSUPPORTED") | ("SITE_BRANCH_HEAD_UNAVAILABLE") | ("SITE_PRODUCTION_BRANCH_NOT_FOUND") | ("GITHUB_INSTALLATION_NOT_FOUND") | ("SITE_DEPLOYMENT_START_FAILED"); message: string; recovery: { operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }; }) | (null); }) | (null); migrationId: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CONNECTION_NOT_FOUND") | ("SITE_REPOSITORY_PURPOSE_MISMATCH") | ("SITE_ALREADY_EXISTS") | ("SITE_LIMIT_REACHED") | ("UPGRADE_REQUIRED")>;
  };
  "sites.delete": {
    input: { siteId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DEPLOYMENT_IN_PROGRESS") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.deployments.approve": {
    input: { siteId: string; deploymentId: string; } & { confirm?: true | undefined; };
    output: SitesDeploymentsApproveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_AWAITING_APPROVAL")>;
  };
  "sites.deployments.cancel": {
    input: { siteId: string; deploymentId: string; } & { confirm?: true | undefined; };
    output: SitesCreateOutputDeployment;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_CANCELLABLE") | ("SITE_BUILD_PIPELINE_UNAVAILABLE")>;
  };
  "sites.deployments.create": {
    input: { siteId: string; commitSha?: string | undefined; branch: string; pullRequestNumber?: number | undefined; kind?: ("preview") | ("production") | undefined; redeploy?: boolean | undefined; promote?: boolean | undefined; } & { confirm?: true | undefined; };
    output: SitesDeploymentsApproveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("FORBIDDEN")>;
  };
  "sites.deployments.get": {
    input: { siteId: string; deploymentId: string; };
    output: SitesCreateOutputDeployment;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_FOUND")>;
  };
  "sites.deployments.list": {
    input: { siteId?: string | undefined; kind?: ("preview") | ("production") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesCreateOutputDeployment>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.deployments.logs.list": {
    input: { siteId: string; deploymentId: string; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<({ sequence: number; kind: "step"; step: ("clone") | ("install") | ("configure") | ("build") | ("upload"); state: ("started") | ("succeeded") | ("failed"); occurredAt: string; }) | ({ sequence: number; kind: "output"; step: ("clone") | ("install") | ("configure") | ("build") | ("upload"); text: string; occurredAt: string; })>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.deployments.publish": {
    input: { siteId: string; deploymentId: string; } & { confirm?: true | undefined; };
    output: { site: SitesDeploymentsPublishOutputSite; deployment: SitesCreateOutputDeployment; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_READY") | ("FORBIDDEN") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.deployments.rollback": {
    input: { siteId: string; deploymentId?: string | undefined; } & { confirm?: true | undefined; };
    output: { site: SitesDeploymentsPublishOutputSite; deployment: SitesCreateOutputDeployment; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_FOUND") | ("SITE_DEPLOYMENT_NOT_READY") | ("FORBIDDEN") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR") | ("SITE_ROLLBACK_TARGET_MISSING")>;
  };
  "sites.domains.create": {
    input: { siteId: string; hostname: string; mode?: ("managed_zone") | ("custom_hostname") | undefined; replaceDnsRecords?: boolean | undefined; } & { confirm?: true | undefined; };
    output: SitesDomainsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DOMAIN_INVALID") | ("SITE_DOMAIN_MODE_INVALID") | ("SITE_DOMAIN_TAKEN") | ("SITE_DOMAIN_LIMIT_REACHED") | ("SITE_DOMAIN_ZONE_NOT_FOUND") | ("SITE_DOMAIN_ZONE_NOT_ACTIVE") | ("CONFIRMATION_REQUIRED") | ("FORBIDDEN") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.domains.delete": {
    input: { siteId: string; domainId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DOMAIN_NOT_FOUND") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.domains.list": {
    input: { siteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesDomainsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.domains.update": {
    input: { siteId: string; domainId: string; primaryHostname: string; } & { confirm?: true | undefined; };
    output: SitesDomainsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DOMAIN_NOT_FOUND") | ("SITE_DOMAIN_PRIMARY_INVALID") | ("SITE_DOMAIN_NOT_VERIFIED") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.domains.verify": {
    input: { siteId: string; domainId: string; } & { confirm?: true | undefined; };
    output: SitesDomainsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_DOMAIN_NOT_FOUND") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.get": {
    input: { siteId: string; };
    output: SitesAnalyticsDisableOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND")>;
  };
  "sites.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesDeploymentsPublishOutputSite>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.logs.list": {
    input: { siteId: string; startAt?: string | undefined; endAt?: string | undefined; environment?: ("production") | ("preview") | undefined; statusClass?: ("2xx") | ("3xx") | ("4xx") | ("5xx") | undefined; statusCode?: number | undefined; method?: string | undefined; host?: string | undefined; deploymentId?: string | undefined; colo?: string | undefined; rayId?: string | undefined; query?: string | undefined; logQuery?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; rayId: (string) | (null); requestId: (string) | (null); occurredAt: string; method: string; host: string; path: string; query: (string) | (null); status: (number) | (null); outcome: string; durationMs: (number) | (null); country: (string) | (null); colo: (string) | (null); cacheStatus: (string) | (null); userAgent: (string) | (null); environment: ("production") | ("preview"); deploymentId: (string) | (null); function: ({ outcome: (string) | (null); cpuTimeMs: (number) | (null); }) | (null); logs: Array<{ level: ("debug") | ("info") | ("warn") | ("error"); message: string; occurredAt: string; }>; logsTruncated: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR") | ("SITE_REQUEST_LOGS_NOT_CONFIGURED") | ("SITE_REQUEST_LOGS_PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.migrations.builds.create": {
    input: { migrationId: string; scope: ("preview") | ("full"); planRevision?: number | undefined; maxChargeMicroCents: number; currency?: "EUR" | undefined; } & { confirm?: true | undefined; };
    output: SitesMigrationsBuildsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_OWNERSHIP_UNVERIFIED") | ("SITE_MIGRATION_CREDITS_INSUFFICIENT") | ("SITE_MIGRATION_STAGING_NOT_CONFIGURED") | ("SITE_MIGRATION_BUILD_PLAN_MISSING") | ("SITE_MIGRATION_BUILD_PLAN_STALE") | ("SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED") | ("SITE_MIGRATION_BUILD_NOT_CONFIGURED") | ("SITE_MIGRATION_BUILD_START_FAILED")>;
  };
  "sites.migrations.builds.get": {
    input: { migrationId: string; buildId: string; };
    output: SitesMigrationsBuildsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_BUILD_NOT_FOUND")>;
  };
  "sites.migrations.cancel": {
    input: { migrationId: string; };
    output: SitesMigrationsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_WORKFLOW_NOT_CONFIGURED")>;
  };
  "sites.migrations.crawls.create": {
    input: { migrationId: string; scope?: ("key_pages") | ("full") | undefined; target?: ("source") | ("reference") | undefined; };
    output: SitesMigrationsCrawlsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_OWNERSHIP_UNVERIFIED") | ("SITE_MIGRATION_REFERENCE_CRAWL_NOT_AVAILABLE") | ("SITE_MIGRATION_URL_NOT_PUBLIC") | ("SITE_MIGRATION_CRAWL_NOT_CONFIGURED") | ("SITE_MIGRATION_CRAWL_START_FAILED")>;
  };
  "sites.migrations.crawls.get": {
    input: { migrationId: string; crawlId: string; };
    output: SitesMigrationsCrawlsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_CRAWL_NOT_FOUND")>;
  };
  "sites.migrations.create": {
    input: { sourceUrl: string; mode: ("keep") | ("modernize") | ("match_style"); referenceUrl?: string | undefined; start?: ("preview") | ("none") | undefined; maxChargeMicroCents?: number | undefined; currency?: "EUR" | undefined; } & { confirm?: true | undefined; };
    output: SitesMigrationsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_URL_INVALID") | ("SITE_MIGRATION_URL_NOT_PUBLIC") | ("SITE_MIGRATION_REFERENCE_REQUIRED") | ("SITE_MIGRATION_REFERENCE_NOT_ALLOWED") | ("SITE_MIGRATION_PREVIEW_LIMIT") | ("SITE_MIGRATION_OWNERSHIP_UNVERIFIED") | ("SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED") | ("SITE_MIGRATION_WORKFLOW_ACTOR_REQUIRED") | ("SITE_MIGRATION_WORKFLOW_NOT_CONFIGURED") | ("SITE_MIGRATION_WORKFLOW_START_FAILED")>;
  };
  "sites.migrations.delete": {
    input: { migrationId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_RESOURCES_UNAVAILABLE")>;
  };
  "sites.migrations.estimate": {
    input: { migrationId?: string | undefined; sourceUrl?: string | undefined; mode: ("keep") | ("modernize") | ("match_style"); scope: ("key_pages") | ("full"); pageCount?: number | undefined; regeneratePlan?: boolean | undefined; };
    output: { migrationId: (string) | (null); sourceUrl: string; mode: ("keep") | ("modernize") | ("match_style"); scope: ("key_pages") | ("full"); pages: number; pagesAssumed: boolean; model: string; lowMicroCents: number; highMicroCents: number; currency: string; balance: { remainingMicroCents: (number) | (null); currency: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("SITE_MIGRATION_URL_INVALID") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_CREDITS_INSUFFICIENT")>;
  };
  "sites.migrations.get": {
    input: { migrationId: string; };
    output: SitesMigrationsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND")>;
  };
  "sites.migrations.handOver.run": {
    input: { migrationId: string; installationId?: string | undefined; name?: string | undefined; private?: boolean | undefined; siteName?: string | undefined; } & { confirm?: true | undefined; };
    output: { migration: SitesMigrationsCancelOutput; siteId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_OWNERSHIP_UNVERIFIED") | ("SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED") | ("SITE_ALREADY_EXISTS") | ("GITHUB_INSTALLATION_UNKNOWN") | ("GITHUB_REPOSITORY_NAME_TAKEN") | ("GITHUB_REPOSITORY_STARTER_COMMIT_FAILED") | ("GITHUB_APP_PERMISSION_MISSING") | ("GITHUB_APP_NOT_CONFIGURED") | ("GITHUB_APP_UNREACHABLE") | ("REPOSITORY_CONNECTION_LIMIT_REACHED") | ("SITE_LIMIT_REACHED") | ("SUBSCRIPTION_INACTIVE") | ("SITE_MIGRATION_STAGING_DELETE_FAILED") | ("TEMPORAL_START_FAILED") | ("SITE_MIGRATION_HAND_OVER_UNAVAILABLE")>;
  };
  "sites.migrations.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesMigrationsCancelOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("INVALID_CURSOR")>;
  };
  "sites.migrations.ownership.verify": {
    input: { migrationId: string; method?: ("dns_txt") | ("meta_tag") | ("well_known_file") | ("all") | undefined; };
    output: { migration: SitesMigrationsCancelOutput; checks: Array<{ method: ("dns_txt") | ("meta_tag") | ("well_known_file"); outcome: ("found") | ("not_found") | ("unreachable"); attempts: Array<{ url: string; finalUrl: (string) | (null); status: (number) | (null); bytes: (number) | (null); result: ("proof_found") | ("proof_missing") | ("http_error") | ("redirected_off_site") | ("unreachable"); }>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_OWNERSHIP_NOT_FOUND")>;
  };
  "sites.migrations.plans.generate": {
    input: { migrationId: string; maxChargeMicroCents: number; currency?: "EUR" | undefined; crawlId?: string | undefined; referenceCrawlId?: string | undefined; };
    output: { id: string; migrationId: string; scope: ("key_pages") | ("full"); revision: number; chargedMicroCents: number; currency: string; plan: SitesMigrationsPlansGenerateOutputPlan; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_CRAWL_NOT_FOUND") | ("SITE_MIGRATION_PLAN_CRAWL_MISSING") | ("SITE_MIGRATION_PLAN_REFERENCE_CRAWL_MISSING") | ("SITE_MIGRATION_CREDITS_INSUFFICIENT") | ("VALIDATION_ERROR") | ("SITE_MIGRATION_PLAN_NOT_CONFIGURED") | ("SITE_MIGRATION_PLAN_MODEL_FAILED") | ("SITE_MIGRATION_PLAN_INVALID_OUTPUT")>;
  };
  "sites.migrations.plans.get": {
    input: { migrationId: string; scope?: ("key_pages") | ("full") | undefined; };
    output: { id: string; migrationId: string; scope: ("key_pages") | ("full"); revision: number; chargedMicroCents: number; currency: string; plan: SitesMigrationsPlansGenerateOutputPlan; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_PLAN_NOT_FOUND")>;
  };
  "sites.migrations.plans.update": {
    input: { migrationId: string; scope?: ("key_pages") | ("full") | undefined; expectedRevision?: number | undefined; pages?: Array<{ sourcePath: string; included?: boolean | undefined; route?: string | undefined; sections?: Array<{ type: ("hero") | ("text") | ("features") | ("gallery") | ("testimonials") | ("team") | ("pricing") | ("faq") | ("cta") | ("posts") | ("custom"); blockEnd: number; images?: Array<number> | undefined; }> | undefined; }> | undefined; redirects?: Array<{ from: string; to: string; }> | undefined; };
    output: { id: string; migrationId: string; scope: ("key_pages") | ("full"); revision: number; chargedMicroCents: number; currency: string; plan: SitesMigrationsPlansGenerateOutputPlan; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_PLAN_NOT_FOUND") | ("SITE_MIGRATION_PLAN_RULES_VIOLATED") | ("SITE_MIGRATION_PLAN_REVISION_CONFLICT")>;
  };
  "sites.migrations.publish": {
    input: { migrationId: string; domainMode?: ("managed_zone") | ("custom_hostname") | undefined; replaceDnsRecords?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { migration: SitesMigrationsCancelOutput; deployment: SitesCreateOutputDeployment; live: boolean; domain: SitesDomainsCreateOutput; dnsSteps: Array<{ type: ("CNAME") | ("TXT"); name: string; value: string; purpose: ("routing") | ("ownership") | ("certificate"); }>; watch: { started: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_OWNERSHIP_UNVERIFIED") | ("SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED") | ("SITE_MIGRATION_PUBLISH_BUILD_REQUIRED") | ("SITE_MIGRATION_PUBLISH_BUILD_IN_PROGRESS") | ("SITE_MIGRATION_PUBLISH_BUILD_STALE") | ("SITE_MIGRATION_PARITY_FAILED") | ("SITE_MIGRATION_VISUAL_PARITY_FAILED") | ("SITE_MIGRATION_PARITY_UNAVAILABLE") | ("SITE_DEPLOYMENT_NOT_READY") | ("SITE_DOMAIN_ZONE_NOT_FOUND") | ("SITE_DOMAIN_ZONE_NOT_ACTIVE") | ("SITE_DOMAIN_MODE_INVALID") | ("SITE_DOMAIN_TAKEN") | ("SITE_DOMAIN_LIMIT_REACHED") | ("CONFIRMATION_REQUIRED") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.migrations.staging.delete": {
    input: { migrationId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED") | ("SITE_MIGRATION_STAGING_DELETE_FAILED")>;
  };
  "sites.migrations.start": {
    input: { migrationId: string; phase: ("preview") | ("full"); maxChargeMicroCents: number; currency?: "EUR" | undefined; regeneratePlan?: boolean | undefined; } & { confirm?: true | undefined; };
    output: SitesMigrationsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("SITE_MIGRATION_NOT_FOUND") | ("SITE_MIGRATION_OWNERSHIP_UNVERIFIED") | ("SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED") | ("SITE_MIGRATION_WORKFLOW_NOT_CONFIGURED") | ("SITE_MIGRATION_WORKFLOW_ACTOR_REQUIRED") | ("SITE_MIGRATION_WORKFLOW_START_FAILED")>;
  };
  "sites.parity.run": {
    input: { siteId?: string | undefined; referenceOrigin: string; candidateOrigin: string; urls?: Array<string> | undefined; sitemapUrl?: string | undefined; redirects?: Array<{ from: string; to: string; }> | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { referenceOrigin: string; candidateOrigin: string; sitemapUrl: (string) | (null); verdict: ("pass") | ("fail") | ("partial"); summary: { urlsTotal: number; urlsChecked: number; passed: number; failed: number; errored: number; redirectsChecked: number; redirectsFailed: number; deadlineReached: boolean; }; nextCursor: (string) | (null); urls: Array<{ path: string; referenceUrl: string; candidateUrl: string; inSitemap: boolean; verdict: ("pass") | ("fail") | ("error"); checks: Array<{ check: string; pass: boolean; reference: (string) | (null); candidate: (string) | (null); }>; error: (string) | (null); }>; redirects: Array<{ from: string; expected: string; pass: boolean; status: (number) | (null); location: (string) | (null); error: (string) | (null); }>; sitemap: ({ pass: boolean; referenceStatus: (number) | (null); candidateStatus: (number) | (null); missingInCandidate: Array<string>; extraInCandidate: Array<string>; textIdentical: boolean; }) | (null); robotsTxt: ({ pass: boolean; referenceStatus: (number) | (null); candidateStatus: (number) | (null); reference: (string) | (null); candidate: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("FORBIDDEN") | ("SITE_PARITY_CANDIDATE_NOT_PREVIEW") | ("SITE_PARITY_SAME_ORIGIN") | ("SITE_PARITY_SITEMAP_UNAVAILABLE") | ("SITE_PARITY_NO_URLS") | ("SITE_PARITY_NOT_CONFIGURED") | ("INVALID_CURSOR")>;
  };
  "sites.parity.visual.run": {
    input: { siteId?: string | undefined; referenceOrigin: string; candidateOrigin: string; urls?: Array<string> | undefined; sitemapUrl?: string | undefined; cursor?: string | undefined; limit?: number | undefined; viewports?: Array<("desktop") | ("mobile")> | undefined; threshold?: number | undefined; channelTolerance?: number | undefined; maskSelectors?: Array<string> | undefined; };
    output: { referenceOrigin: string; candidateOrigin: string; sitemapUrl: (string) | (null); verdict: ("pass") | ("fail") | ("partial"); threshold: number; channelTolerance: number; viewports: Array<("desktop") | ("mobile")>; summary: { urlsTotal: number; urlsChecked: number; passed: number; failed: number; errored: number; deadlineReached: boolean; maxDifferenceRatio: (number) | (null); }; nextCursor: (string) | (null); urls: Array<{ path: string; referenceUrl: string; candidateUrl: string; inSitemap: boolean; verdict: ("pass") | ("fail") | ("error"); maxDifferenceRatio: (number) | (null); viewports: Array<{ viewport: ("desktop") | ("mobile"); viewportWidth: number; pass: boolean; differenceRatio: (number) | (null); differentPixels: (number) | (null); totalPixels: (number) | (null); sizeMatches: (boolean) | (null); differenceBounds: ({ x: number; y: number; width: number; height: number; }) | (null); reference: ({ width: number; height: number; status: (number) | (null); finalUrl: string; }) | (null); candidate: ({ width: number; height: number; status: (number) | (null); finalUrl: string; }) | (null); error: (string) | (null); }>; error: (string) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("FORBIDDEN") | ("SITE_PARITY_CANDIDATE_NOT_PREVIEW") | ("SITE_PARITY_SAME_ORIGIN") | ("SITE_PARITY_SITEMAP_UNAVAILABLE") | ("SITE_PARITY_NO_URLS") | ("SITE_PARITY_NOT_CONFIGURED") | ("SITE_PARITY_VISUAL_NOT_CONFIGURED") | ("SITE_PARITY_VISUAL_BROWSER_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "sites.previews.protection.update": {
    input: { siteId: string; mode: ("off") | ("sign_in") | ("password"); password?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesAnalyticsDisableOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_PREVIEW_PASSWORD_REQUIRED") | ("FORBIDDEN") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.searchConsole.connection.status.get": {
    input: Record<string, never>;
    output: { id: "search_console"; connection: { provider: "google_search_console"; integrationId: (string) | (null); status: ("disconnected") | ("needs_site_selection") | ("connected") | ("needs_reconnect"); selectedSiteUrl: (string) | (null); scopes: Array<string>; indexingScopeGranted: boolean; sitemapsWriteScopeGranted: boolean; missingScopes: Array<string>; scopeUpgradeRequired: boolean; credentialStatus: ("resolved") | ("missing") | ("ambiguous"); sitesSyncedAt: (string) | (null); recoveryOperationId: (("sites.searchConsole.connection.initiate") | ("sites.searchConsole.list")) | (null); }; capabilities: { canManage: boolean; }; domainSetup: ({ status: ("completed") | ("skipped") | ("failed"); code: (string) | (null); recoveryOperationId: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.searchConsole.diagnosis.get": {
    input: { startDate: string; endDate: string; limit?: number | undefined; };
    output: { id: string; artifact: { id: string; type: string; label: string; }; siteUrl: string; startDate: string; endDate: string; previousStartDate: string; previousEndDate: string; summary: string; totals: { clicks: number; impressions: number; ctr: number; position: number; }; previousTotals: { clicks: number; impressions: number; ctr: number; position: number; }; signals: Array<{ severity: ("info") | ("warning") | ("critical"); code: ("ORGANIC_CLICKS_DROP") | ("DECLINING_QUERY") | ("PAGE_LOSING_CLICKS") | ("HIGH_IMPRESSION_LOW_CTR") | ("SITEMAP_ERRORS"); summary: string; subjectType: ("site") | ("query") | ("page") | ("sitemap"); subjectId: string; evidence: Record<string, (string) | (number) | (boolean) | (null)>; }>; brandedBreakdown: ({ current: { branded: ({ clicks: number; impressions: number; ctr: number; position: number; }) | (null); nonBranded: ({ clicks: number; impressions: number; ctr: number; position: number; }) | (null); }; previous: { branded: ({ clicks: number; impressions: number; ctr: number; position: number; }) | (null); nonBranded: ({ clicks: number; impressions: number; ctr: number; position: number; }) | (null); }; }) | (null); highlights: Array<{ severity: ("info") | ("warning") | ("critical"); code: ("HIGH_CTR_WINNER_PAGE") | ("CONSISTENT_PERFORMER") | ("SPIKE_AND_FADE") | ("NON_BRANDED_CLICKS_DROP"); summary: string; subjectType: ("site") | ("page"); subjectId: string; evidence: Record<string, (string) | (number) | (boolean) | (null)>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_SITE_SELECTION_REQUIRED") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEARCH_CONSOLE_PROVIDER_ERROR")>;
  };
  "sites.searchConsole.indexingRequests.create": {
    input: { url: string; type?: ("url_updated") | ("url_deleted") | undefined; };
    output: { id: string; siteUrl: string; request: { url: string; type: ("url_updated") | ("url_deleted"); notifyTime: (string) | (null); }; quota: { quotaDate: string; used: number; limit: number; remaining: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_INDEXING_API_DISABLED")>;
  };
  "sites.searchConsole.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ siteUrl: string; permissionLevel: ("site_owner") | ("site_full_user") | ("site_restricted_user") | ("site_unverified_user"); propertyType: ("domain") | ("url_prefix"); verified: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEARCH_CONSOLE_PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.searchConsole.performance.get": {
    input: { startDate: string; endDate: string; dimensions?: Array<("date") | ("query") | ("page") | ("country") | ("device") | ("search_appearance")> | undefined; filters?: Array<{ dimension: ("query") | ("page") | ("country") | ("device") | ("search_appearance") | ("branded_classification"); operator?: ("equals") | ("not_equals") | ("contains") | ("not_contains") | ("including_regex") | ("excluding_regex") | undefined; expression: string; }> | undefined; searchType?: ("web") | ("image") | ("video") | ("news") | ("discover") | ("google_news") | undefined; brandedClassification?: ("branded") | ("non_branded") | undefined; limit?: number | undefined; };
    output: { id: string; artifact: { id: string; type: string; label: string; }; siteUrl: string; startDate: string; endDate: string; dimensions: Array<("date") | ("query") | ("page") | ("country") | ("device") | ("search_appearance")>; searchType: ("web") | ("image") | ("video") | ("news") | ("discover") | ("google_news"); brandedClassification: (("branded") | ("non_branded")) | (null); totals: { clicks: number; impressions: number; ctr: number; position: number; }; rows: Array<{ clicks: number; impressions: number; ctr: number; position: number; keys: Array<string>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_SITE_SELECTION_REQUIRED") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEARCH_CONSOLE_PROVIDER_ERROR")>;
  };
  "sites.searchConsole.sitemaps.create": {
    input: { feedpath: string; } & { confirm?: true | undefined; };
    output: { id: string; siteUrl: string; feedpath: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_INSUFFICIENT_SCOPE") | ("SEARCH_CONSOLE_SITE_SELECTION_REQUIRED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_PROVIDER_ERROR")>;
  };
  "sites.searchConsole.sitemaps.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ path: string; type: (string) | (null); lastSubmitted: (string) | (null); lastDownloaded: (string) | (null); pending: boolean; sitemapIndex: boolean; warnings: number; errors: number; contents: Array<{ type: string; submitted: number; indexed: number; }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_SITE_SELECTION_REQUIRED") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEARCH_CONSOLE_PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.searchConsole.urlInspection.get": {
    input: { url: string; languageCode?: string | undefined; };
    output: { id: string; artifact: { id: string; type: string; label: string; }; siteUrl: string; url: string; indexed: boolean; verdict: string; coverageState: (string) | (null); indexingState: (string) | (null); robotsTxtState: (string) | (null); pageFetchState: (string) | (null); lastCrawlTime: (string) | (null); crawledAs: (string) | (null); googleCanonical: (string) | (null); userCanonical: (string) | (null); sitemaps: Array<string>; referringUrls: Array<string>; mobileUsabilityVerdict: (string) | (null); richResultsVerdict: (string) | (null); inspectionResultLink: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_SITE_SELECTION_REQUIRED") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEARCH_CONSOLE_PROVIDER_ERROR") | ("SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE")>;
  };
  "sites.seo.actions.create": {
    input: { workId: string; seoSiteId?: string | undefined; title: string; description?: string | undefined; kind: ("research") | ("monitor") | ("prepare_draft") | ("prepare_change") | ("publication") | ("measurement"); priority?: number | undefined; targetDate?: string | undefined; control?: ("manual") | ("delegated") | undefined; allowedOperationIds: Array<string>; requiresReview?: boolean | undefined; estimatedCostCents?: number | undefined; maxCostCents?: number | undefined; currency?: "EUR" | undefined; links?: { opportunityId?: string | undefined; findingId?: string | undefined; contentRevisionId?: string | undefined; executionIds: Array<string>; reviewRequestId?: string | undefined; repositoryChangeId?: string | undefined; pullRequestUrl?: string | undefined; previewUrl?: string | undefined; publicationId?: string | undefined; measurementIds: Array<string>; } | undefined; fenceToken: string; operationId: string; summary: string; } & { confirm?: true | undefined; };
    output: SitesSeoActionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ACTION_IDEMPOTENCY_CONFLICT") | ("SEO_ACTION_OPERATION_INVALID") | ("SEO_ACTION_BUDGET_EXCEEDED")>;
  };
  "sites.seo.actions.execute": {
    input: { actionId: string; operationId?: string | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; workId: string; seoSiteId: (string) | (null); createdByUserId: string; title: string; description: (string) | (null); kind: ("research") | ("monitor") | ("prepare_draft") | ("prepare_change") | ("publication") | ("measurement"); priority: number; targetDate: (string) | (null); planningStatus: ("draft") | ("planned") | ("blocked") | ("canceled") | ("completed"); executionStatus: ("idle") | ("queued") | ("running") | ("succeeded") | ("failed") | ("canceled"); reviewStatus: ("not_required") | ("pending") | ("approved") | ("rejected"); publicationStatus: ("not_applicable") | ("pending") | ("merged") | ("live") | ("failed"); measurementStatus: ("not_started") | ("measuring") | ("measured") | ("failed"); control: ("manual") | ("delegated"); improvement: (SitesSeoActionsCreateOutputImprovement) | (null); aiEvaluation: (SitesSeoActionsCreateOutputAiEvaluation) | (null); handoff: ({ kind: "ai_answer_block"; promptId: string; pageUrl: string; question: string; answer: string; faqMarkdown: string; faqHtml: string; jsonLdScript: string; generatedAt: string; verifiedAt: (string) | (null); }) | (null); offsiteHandoff: ({ kind: "ai_offsite_action"; promptId: string; sourceUrl: string; sourceDomain: string; sourceTitle: (string) | (null); bucket: ("claim") | ("earn") | ("contest"); sitePageUrl: string; guidance: string; preparedAt: string; completedAt: (string) | (null); completionNote: (string) | (null); }) | (null); spec: (SitesSeoActionsCreateOutputSpec) | (null); allowedOperationIds: Array<string>; requiresReview: boolean; estimatedCostCents: (number) | (null); maxCostCents: (number) | (null); reservedCostCents: number; budgetReservationId: (string) | (null); actualCostCents: (number) | (null); lastError: ({ code: string; message: string; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); attempts: (number) | (null); retryAt: (string) | (null); }) | (null); links: SitesSeoActionsCreateOutputLinks; authorityRevision: number; fenceToken: string; revision: number; createdAt: string; updatedAt: string; lastProgressAt: (string) | (null); currency: "EUR"; preview: ({ files: Array<{ path: string; contentPreview: (string) | (null); truncated: boolean; }>; urls: Array<string>; }) | (null); verification: { strategy: ("none") | ("live_fetch") | ("recheck_ai"); status: ("not_applicable") | ("pending") | ("verified") | ("failed"); }; capabilities: { canRequestReview: boolean; canApprove: boolean; canReject: boolean; canExecute: boolean; canCancel: boolean; }; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); executionId: string; result: ((string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ACTION_NOT_FOUND") | ("SEO_ACTION_REVIEW_REQUIRED") | ("SEO_ACTION_EXECUTOR_MISSING") | ("SEO_ACTION_EXECUTOR_INVALID") | ("SEO_ACTION_EXECUTOR_PARAMS_INVALID") | ("SEO_ACTION_OPERATION_INVALID") | ("SEO_EXECUTOR_UNAVAILABLE") | ("SEO_ACTION_TAKEN_OVER") | ("SEO_AUTOMATION_PAUSED") | ("SEO_FULL_AUTONOMY_APPROVAL_REVOKED") | ("SEO_ACTION_START_CONFLICT") | ("SEO_FULL_AUTONOMY_REVERT_PENDING") | ("SEO_IMPROVEMENT_BASELINE_REQUIRED") | ("SEO_PLAN_REPOSITORY_REQUIRED") | ("SEO_ARTIFACT_BINDING_INVALID") | ("SEO_ACTION_EXECUTION_LINK_FAILED") | ("SEO_ACTION_AUTHORITY_REVOKED") | ("SEO_EXECUTOR_FAILED") | ("SEO_ACTION_TARGET_REQUIRED") | ("SEO_BASELINE_REQUIRED") | ("SEO_SEARCH_CONSOLE_PROPERTY_REQUIRED") | ("SEO_ACTION_ALREADY_TERMINAL") | ("SEO_ACTION_TRANSITION_INVALID")>;
  };
  "sites.seo.actions.get": {
    input: { actionId: string; seoSiteId?: string | undefined; historyCursor?: string | undefined; historyLimit?: number | undefined; };
    output: { id: string; workId: string; seoSiteId: (string) | (null); createdByUserId: string; title: string; description: (string) | (null); kind: ("research") | ("monitor") | ("prepare_draft") | ("prepare_change") | ("publication") | ("measurement"); priority: number; targetDate: (string) | (null); planningStatus: ("draft") | ("planned") | ("blocked") | ("canceled") | ("completed"); executionStatus: ("idle") | ("queued") | ("running") | ("succeeded") | ("failed") | ("canceled"); reviewStatus: ("not_required") | ("pending") | ("approved") | ("rejected"); publicationStatus: ("not_applicable") | ("pending") | ("merged") | ("live") | ("failed"); measurementStatus: ("not_started") | ("measuring") | ("measured") | ("failed"); control: ("manual") | ("delegated"); improvement: (SitesSeoActionsCreateOutputImprovement) | (null); aiEvaluation: (SitesSeoActionsCreateOutputAiEvaluation) | (null); handoff: ({ kind: "ai_answer_block"; promptId: string; pageUrl: string; question: string; answer: string; faqMarkdown: string; faqHtml: string; jsonLdScript: string; generatedAt: string; verifiedAt: (string) | (null); }) | (null); offsiteHandoff: ({ kind: "ai_offsite_action"; promptId: string; sourceUrl: string; sourceDomain: string; sourceTitle: (string) | (null); bucket: ("claim") | ("earn") | ("contest"); sitePageUrl: string; guidance: string; preparedAt: string; completedAt: (string) | (null); completionNote: (string) | (null); }) | (null); spec: (SitesSeoActionsCreateOutputSpec) | (null); allowedOperationIds: Array<string>; requiresReview: boolean; estimatedCostCents: (number) | (null); maxCostCents: (number) | (null); reservedCostCents: number; budgetReservationId: (string) | (null); actualCostCents: (number) | (null); lastError: ({ code: string; message: string; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); attempts: (number) | (null); retryAt: (string) | (null); }) | (null); links: SitesSeoActionsCreateOutputLinks; authorityRevision: number; fenceToken: string; revision: number; createdAt: string; updatedAt: string; lastProgressAt: (string) | (null); currency: "EUR"; preview: ({ files: Array<{ path: string; contentPreview: (string) | (null); truncated: boolean; }>; urls: Array<string>; }) | (null); verification: { strategy: ("none") | ("live_fetch") | ("recheck_ai"); status: ("not_applicable") | ("pending") | ("verified") | ("failed"); }; capabilities: { canRequestReview: boolean; canApprove: boolean; canReject: boolean; canExecute: boolean; canCancel: boolean; }; history: { items: Array<{ id: string; actionId: string; type: ("created") | ("updated") | ("delegated") | ("taken_over") | ("started") | ("completed") | ("failed") | ("canceled") | ("review_requested") | ("review_approved") | ("review_rejected") | ("execution_linked") | ("evidence_recorded"); actor: ("user") | ("flow") | ("integration") | ("service"); actorUserId: (string) | (null); operationId: string; summary: string; data: { executionId: (string) | (null); consentId: (string) | (null); approvedBy: (string) | (null); baselineId: (string) | (null); evaluationId: (string) | (null); nextEvaluationAt: (string) | (null); repositoryChangeId: (string) | (null); pageUrl: (string) | (null); verifiedAt: (string) | (null); message: (string) | (null); artifactPublication: ({ status: ("queued") | ("skipped"); reason: (string) | (null); actionId: (string) | (null); artifactId: (string) | (null); }) | (null); aiEvaluation: ({ decision: string; reasons: Array<string>; }) | (null); }; revision: number; sequence: number; createdAt: string; }>; nextCursor: (string) | (null); }; reviews: Array<{ id: string; actionId: string; status: ("pending") | ("approved") | ("rejected"); requestedRevision: number; requestedByUserId: string; decidedByUserId: (string) | (null); decisionSummary: (string) | (null); createdAt: string; decidedAt: (string) | (null); }>; executions: Array<{ id: string; actionId: string; executionId: string; operationId: string; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("canceled"); resultId: (string) | (null); resultRevision: (number) | (null); seoSiteId: (string) | (null); targetDate: (string) | (null); actualCostCents: (number) | (null); actionRevision: number; fenceToken: string; linkedAt: string; currency: "EUR"; }>; evidence: Array<{ id: string; actionId: string; kind: ("action") | ("measurement") | ("publication") | ("blocker"); claim: ("none") | ("improved") | ("declined") | ("unchanged"); summary: string; provenance: Array<{ sourceType: ("seo_research_result") | ("seo_audit_finding") | ("content_revision") | ("content_run") | ("repository_execution") | ("operation_result") | ("publication_record") | ("measurement_record") | ("user_reported_external"); sourceId: string; sourceOperationId: (string) | (null); sourceRevision: (number) | (null); seoSiteId: (string) | (null); targetDate: (string) | (null); observedAt: (string) | (null); }>; observations: Array<{ metric: string; baselineValue: (number) | (null); currentValue: (number) | (null); targetValue: (number) | (null); unit: (string) | (null); observedAt: (string) | (null); }>; verification: ("verified") | ("user_reported") | ("unverified"); sourceRevision: (number) | (null); seoSiteId: (string) | (null); targetDate: (string) | (null); observedAt: (string) | (null); actionRevision: number; recordedByUserId: string; recordedAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("SEO_ACTION_INVALID_CURSOR") | ("SEO_ACTION_READ_FAILED") | ("SEO_ACTION_EVENT_INVALID") | ("SEO_ACTION_EXECUTION_CONFLICT") | ("SEO_ACTION_NOT_FOUND")>;
  };
  "sites.seo.actions.list": {
    input: { workId?: string | undefined; planningStatus?: ("draft") | ("planned") | ("blocked") | ("canceled") | ("completed") | undefined; seoSiteId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<SitesSeoActionsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("SEO_ACTION_INVALID_CURSOR") | ("SEO_ACTION_READ_FAILED") | ("SEO_ACTION_EVENT_INVALID") | ("SEO_ACTION_EXECUTION_CONFLICT")>;
  };
  "sites.seo.actions.reconcile": {
    input: { actionId: string; repositoryChangeId: string; } & { confirm?: true | undefined; };
    output: SitesSeoActionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RECONCILE_UNAVAILABLE") | ("SEO_ACTION_NOT_FOUND") | ("SEO_REPOSITORY_CHANGE_MISMATCH") | ("SEO_REPOSITORY_CHANGE_NOT_FOUND") | ("SEO_ACTION_IDEMPOTENCY_CONFLICT") | ("SEO_ACTION_REVISION_CONFLICT")>;
  };
  "sites.seo.actions.update": {
    input: { actionId: string; seoSiteId?: (string) | (null) | undefined; expectedRevision: number; title?: string | undefined; description?: (string) | (null) | undefined; kind?: ("research") | ("monitor") | ("prepare_draft") | ("prepare_change") | ("publication") | ("measurement") | undefined; priority?: number | undefined; targetDate?: (string) | (null) | undefined; control?: ("manual") | ("delegated") | undefined; allowedOperationIds?: Array<string> | undefined; requiresReview?: boolean | undefined; estimatedCostCents?: (number) | (null) | undefined; maxCostCents?: (number) | (null) | undefined; currency?: "EUR" | undefined; takeover?: boolean | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoActionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ACTION_IDEMPOTENCY_CONFLICT") | ("SEO_ACTION_OPERATION_INVALID") | ("SEO_ACTION_BUDGET_EXCEEDED") | ("SEO_ACTION_NOT_FOUND") | ("SEO_ACTION_ALREADY_TERMINAL") | ("SEO_ACTION_CONTROL_DENIED") | ("SEO_ACTION_REVISION_CONFLICT")>;
  };
  "sites.seo.ai.answers.generate": {
    input: { seoSiteId?: string | undefined; promptId: string; pageUrl: string; } & { confirm?: true | undefined; };
    output: { kind: "ai_answer_block"; promptId: string; pageUrl: string; question: string; answer: string; faqMarkdown: string; faqHtml: string; jsonLdScript: string; generatedAt: string; verifiedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_PROMPT_NOT_FOUND") | ("SEO_SITE_CONTEXT_REQUIRED") | ("SEO_AI_ANSWER_UNSUPPORTED") | ("SEO_AI_ANSWER_UNAVAILABLE")>;
  };
  "sites.seo.ai.answers.propose": {
    input: { seoSiteId?: string | undefined; promptId: string; } & { confirm?: true | undefined; };
    output: SitesSeoActionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_PROMPT_NOT_FOUND") | ("SEO_SITE_CONTEXT_REQUIRED") | ("SEO_AI_BASELINE_REQUIRED") | ("SEO_AI_ANSWER_ALREADY_CITED") | ("SEO_AI_ANSWER_NO_PAGE") | ("SEO_ACTION_CREATE_FAILED")>;
  };
  "sites.seo.ai.answers.verify": {
    input: { seoSiteId?: string | undefined; actionId: string; } & { confirm?: true | undefined; };
    output: SitesSeoActionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ACTION_NOT_FOUND") | ("SEO_AI_ANSWER_HANDOFF_MISSING") | ("SEO_LIVE_FETCH_FAILED") | ("SEO_AI_ANSWER_NOT_LIVE") | ("SEO_ACTION_REVISION_CONFLICT")>;
  };
  "sites.seo.ai.improvements.create": {
    input: { promptId: string; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoAiImprovementsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.ai.improvements.get": {
    input: { promptId: string; seoSiteId?: string | undefined; };
    output: SitesSeoAiImprovementsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.ai.keywords.volume.get": {
    input: { seoSiteId?: string | undefined; forceRefresh?: boolean | undefined; keywords: Array<string>; locationCode?: number | undefined; languageCode?: string | undefined; };
    output: { id: string; items: Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; costCents: (number) | (null); costMicroCents: (number) | (null); currency: "USD"; dataAsOfAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.ai.mentions.get": {
    input: { seoSiteId?: string | undefined; domain: string; brand?: string | undefined; competitors?: Array<string> | undefined; };
    output: { id: string; fetchedAt: string; dataAsOfAt: string; fromCache: boolean; currency: "USD"; platforms: Record<string, Array<((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)>>; topSources: Array<{ url: string; title: (string) | (null); domain: (string) | (null); mentions: number; }>; marketNote: Record<string, string>; competitorShare: Array<((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)>; costCents: (number) | (null); costMicroCents: (number) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.ai.offsite.complete": {
    input: { seoSiteId?: string | undefined; actionId: string; completionNote?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoActionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ACTION_NOT_FOUND") | ("SEO_AI_OFFSITE_HANDOFF_MISSING") | ("SEO_ACTION_ALREADY_TERMINAL") | ("SEO_ACTION_REVISION_CONFLICT")>;
  };
  "sites.seo.ai.offsite.propose": {
    input: { seoSiteId?: string | undefined; promptId: string; sourceUrl?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoActionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_PROMPT_NOT_FOUND") | ("SEO_SITE_CONTEXT_REQUIRED") | ("SEO_AI_BASELINE_REQUIRED") | ("SEO_AI_ANSWER_ALREADY_CITED") | ("SEO_AI_OFFSITE_SOURCE_REQUIRED") | ("SEO_ACTION_CREATE_FAILED")>;
  };
  "sites.seo.ai.prompts.create": {
    input: { seoSiteId?: string | undefined; prompt: string; models?: Array<("chat_gpt:gpt-5.6-luna") | ("claude:claude-sonnet-5-5") | ("gemini:gemini-4-hydrogen") | ("perplexity:sonar-pro")> | undefined; webSearch?: boolean | undefined; intent?: ("shortlist") | ("comparison") | ("pricing") | ("use_case") | ("objection") | undefined; linkedKeyword?: string | undefined; targetPageUrl?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoAiPromptsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_UNAVAILABLE")>;
  };
  "sites.seo.ai.prompts.delete": {
    input: { seoSiteId?: string | undefined; promptId: string; } & { confirm?: true | undefined; };
    output: SitesSeoAiPromptsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_UNAVAILABLE")>;
  };
  "sites.seo.ai.prompts.estimate": {
    input: { seoSiteId?: string | undefined; cadence?: ("weekly") | ("monthly") | ("manual") | undefined; };
    output: { perRunCents: number; monthlyCents: number; currency: "USD"; checksPerMonth: number; perModelCents: Record<string, number>; method: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_UNAVAILABLE")>;
  };
  "sites.seo.ai.prompts.list": {
    input: { seoSiteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoAiPromptsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "sites.seo.ai.prompts.run": {
    input: { seoSiteId?: string | undefined; maxCostCents?: (number) | (null) | undefined; currency?: "USD" | undefined; domain?: string | undefined; webSearchCountryIsoCode?: string | undefined; pairs?: Array<{ promptId: string; model: ("chat_gpt:gpt-5.6-luna") | ("claude:claude-sonnet-5-5") | ("gemini:gemini-4-hydrogen") | ("perplexity:sonar-pro"); }> | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoAiPromptsRunOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED") | ("SEO_AI_UNAVAILABLE") | ("SEO_AI_RUN_OVER_CEILING") | ("SEO_AI_CHECK_CANCELLED") | ("SEO_AI_EMPTY_ANSWER") | ("SEO_AI_CHECK_NOT_RUN")>;
  };
  "sites.seo.ai.prompts.runs.get": {
    input: { seoSiteId?: string | undefined; runId: string; };
    output: SitesSeoAiPromptsRunOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RESEARCH_NOT_FOUND")>;
  };
  "sites.seo.ai.prompts.schedule.get": {
    input: { seoSiteId?: string | undefined; };
    output: { id: string; seoSiteId: string; cadence: ("weekly") | ("monthly") | ("manual"); cadenceSource: ("saved") | ("default"); maxMonthlyCostCents: (number) | (null); currency: "USD"; lastSkipReason: (string) | (null); monitoring: ({ status: ("queued") | ("running") | ("succeeded") | ("failed") | ("skipped"); attemptedAt: string; reason: (string) | (null); code: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.ai.prompts.schedule.update": {
    input: { seoSiteId?: string | undefined; cadence?: ("weekly") | ("monthly") | ("manual") | undefined; maxMonthlyCostCents?: (number) | (null) | undefined; currency?: "USD" | undefined; } & { confirm?: true | undefined; };
    output: { id: string; seoSiteId: string; cadence: ("weekly") | ("monthly") | ("manual"); cadenceSource: ("saved") | ("default"); maxMonthlyCostCents: (number) | (null); currency: "USD"; lastSkipReason: (string) | (null); monitoring: ({ status: ("queued") | ("running") | ("succeeded") | ("failed") | ("skipped"); attemptedAt: string; reason: (string) | (null); code: (string) | (null); }) | (null); estimate: { perRunCents: number; monthlyCents: number; currency: "USD"; checksPerMonth: number; perModelCents: Record<string, number>; method: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_UNAVAILABLE") | ("SEO_AI_OVER_CEILING")>;
  };
  "sites.seo.ai.prompts.snapshots.list": {
    input: { seoSiteId?: string | undefined; promptId?: string | undefined; model?: string | undefined; mentioned?: boolean | undefined; cited?: boolean | undefined; stance?: ("recommended") | ("listed_neutrally") | ("negative") | ("unknown") | undefined; include?: Array<("excerpt") | ("cited_sources") | ("stance_audit")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoAiPromptsRunOutputSnapshots>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "sites.seo.ai.prompts.suggestions.list": {
    input: { seoSiteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ prompt: string; intent: ("shortlist") | ("comparison") | ("pricing") | ("use_case") | ("objection"); linkedKeyword: (string) | (null); source: ("services") | ("competitors") | ("crm_questions") | ("keywords"); language: ("de") | ("en"); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "sites.seo.ai.visibilityMatrix.get": {
    input: { seoSiteId?: string | undefined; runs?: number | undefined; };
    output: { id: string; currency: "USD"; prompts: Array<{ id: string; prompt: string; models: Array<string>; webSearch: boolean; intent: (("shortlist") | ("comparison") | ("pricing") | ("use_case") | ("objection")) | (null); linkedKeyword: (string) | (null); targetPageUrl: (string) | (null); googleRank: ({ keyword: string; position: (number) | (null); url: (string) | (null); checkedAt: (string) | (null); aiOverviewCited: (boolean) | (null); }) | (null); }>; models: Array<string>; cells: Array<{ promptId: string; model: string; status: ("cited") | ("mentioned") | ("absent") | ("unchecked"); checkedAt: (string) | (null); excerpt: (string) | (null); citedDomains: Array<string>; stance: ("recommended") | ("listed_neutrally") | ("negative") | ("unknown"); citedSources: Array<{ url: string; domain: string; title: (string) | (null); bucket: ("claim") | ("earn") | ("contest"); }>; ownedChannelsCited: Array<("youtube") | ("instagram") | ("tiktok") | ("x") | ("linkedin")>; checks: number; previousStatus: (("cited") | ("mentioned") | ("absent")) | (null); change: (("improved") | ("declined") | ("same")) | (null); answerModel: (string) | (null); previousAnswerModel: (string) | (null); modelChanged: boolean; }>; runs: Array<{ checkedAt: string; checks: number; mentioned: number; cited: number; mentionRate: number; citationRate: number; costCents: number; costMicroCents: number; currency: "USD"; coverage: number; trendsReliable: boolean; }>; summary: { prompts: number; models: number; cells: number; cited: number; mentioned: number; absent: number; unchecked: number; recommended: number; negative: number; mentionRate: number; citationRate: number; lastCheckedAt: (string) | (null); monthToDateCostCents: number; currency: "USD"; coverage: { scheduled: number; answered: number; ratio: number; thresholdPercent: number; trendsReliable: boolean; }; trendsReliable: boolean; }; citedInstead: Array<{ domain: string; bucket: ("claim") | ("earn") | ("contest"); count: number; prompts: number; }>; citedSourcesInstead: Array<{ url: string; domain: string; title: (string) | (null); bucket: ("claim") | ("earn") | ("contest"); count: number; prompts: number; }>; channelBreakdown: { totalBrandCitedAnswers: number; websiteCitedAnswers: number; ownedChannelCitedAnswers: number; configuredOwnedChannels: number; channels: Array<{ channel: ("website") | ("youtube") | ("instagram") | ("tiktok") | ("x") | ("linkedin"); label: string; url: (string) | (null); citedAnswers: number; citedPrompts: number; shareOfBrandCitations: number; }>; }; topicGroups: Array<{ key: ("shortlist") | ("comparison") | ("pricing") | ("use_case") | ("objection") | ("general"); promptCount: number; checkedCells: number; citedCells: number; ownedChannelCitedCells: number; brandCitedCells: number; mentionedCells: number; citationShare: number; brandCitationShare: number; mentionShare: number; shareBand: ("0_20") | ("20_40") | ("40_60") | ("60_80") | ("80_100"); previousCitationShare: (number) | (null); trend: ("up") | ("flat") | ("down") | ("unknown"); samplePrompts: Array<string>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_UNAVAILABLE")>;
  };
  "sites.seo.articles.approve": {
    input: { seoSiteId?: string | undefined; articleId: string; expectedRevision: number; } & { confirm?: true | undefined; };
    output: SitesSeoArticlesApproveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ARTICLE_REVISION_NOT_FOUND") | ("SEO_ARTICLE_STALE_REVISION")>;
  };
  "sites.seo.articles.create": {
    input: { seoSiteId?: string | undefined; targetId: string; brief: SitesSeoArticlesCreateInputBrief; content: { title: string; slug: string; metaTitle: string; metaDescription: string; outline: Array<string>; body: string; }; workId?: (string) | (null) | undefined; opportunityId?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoArticlesApproveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ARTICLE_CREATE_FAILED") | ("SEO_ARTICLE_IDEMPOTENCY_CONFLICT") | ("SEO_ARTICLE_KEYWORD_GROUNDING") | ("SEO_ARTICLE_NOT_FOUND") | ("SEO_ARTICLE_STALE_REVISION")>;
  };
  "sites.seo.articles.generate": {
    input: { seoSiteId?: string | undefined; targetId: string; targetUrl: string; brief: SitesSeoArticlesCreateInputBrief; articleId?: string | undefined; expectedRevision?: number | undefined; instruction?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoArticlesApproveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ARTICLE_CREATE_FAILED") | ("SEO_ARTICLE_GENERATION_FAILED") | ("SEO_ARTICLE_GENERATION_INVALID") | ("SEO_ARTICLE_GENERATION_UNAVAILABLE") | ("SEO_ARTICLE_IDEMPOTENCY_CONFLICT") | ("SEO_ARTICLE_KEYWORD_GROUNDING") | ("SEO_ARTICLE_NOT_FOUND") | ("SEO_ARTICLE_STALE_REVISION")>;
  };
  "sites.seo.articles.generateRevision": {
    input: { seoSiteId?: string | undefined; articleId: string; targetUrl: string; expectedRevision: number; instruction: string; } & { confirm?: true | undefined; };
    output: SitesSeoArticlesApproveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ARTICLE_IDEMPOTENCY_CONFLICT") | ("SEO_ARTICLE_KEYWORD_GROUNDING") | ("SEO_ARTICLE_NOT_FOUND") | ("SEO_ARTICLE_REFINEMENT_FAILED") | ("SEO_ARTICLE_REFINEMENT_INVALID") | ("SEO_ARTICLE_REFINEMENT_UNAVAILABLE") | ("SEO_ARTICLE_REVISION_NOT_FOUND") | ("SEO_ARTICLE_STALE_REVISION")>;
  };
  "sites.seo.articles.get": {
    input: { seoSiteId?: string | undefined; articleId: string; };
    output: SitesSeoArticlesApproveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ARTICLE_NOT_FOUND")>;
  };
  "sites.seo.articles.list": {
    input: { seoSiteId?: string | undefined; targetId?: string | undefined; status?: ("draft") | ("needs_review") | ("approved") | ("archived") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; targetId: string; workId: (string) | (null); opportunityId: (string) | (null); brief: SitesSeoArticlesApproveOutputBrief; currentRevision: number; approvedRevision: (number) | (null); status: ("draft") | ("needs_review") | ("approved") | ("archived"); createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.articles.update": {
    input: { seoSiteId?: string | undefined; articleId: string; expectedRevision: number; content: { title: string; slug: string; metaTitle: string; metaDescription: string; outline: Array<string>; body: string; }; } & { confirm?: true | undefined; };
    output: SitesSeoArticlesApproveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ARTICLE_IDEMPOTENCY_CONFLICT") | ("SEO_ARTICLE_KEYWORD_GROUNDING") | ("SEO_ARTICLE_NOT_FOUND") | ("SEO_ARTICLE_STALE_REVISION")>;
  };
  "sites.seo.auditFindings.assign": {
    input: { findingId: string; expectedRevision: number; control?: ("manual") | ("delegated") | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { finding: SitesSeoAuditFindingsAssignOutputFinding; workId: string; actionId: (string) | (null); replay: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AUDIT_FINDING_ALREADY_LINKED") | ("SEO_AUDIT_FINDING_CONFLICT") | ("SEO_AUDIT_FINDING_NOT_FOUND") | ("SEO_AUDIT_IDEMPOTENCY_CONFLICT") | ("SEO_WORK_ACTION_UNAVAILABLE")>;
  };
  "sites.seo.auditFindings.deferrals.create": {
    input: { findingId: string; expectedRevision: number; note?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoAuditFindingsAssignOutputFinding;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AUDIT_FINDING_CONFLICT") | ("SEO_AUDIT_FINDING_NOT_FOUND")>;
  };
  "sites.seo.auditFindings.dismissals.create": {
    input: { findingId: string; expectedRevision: number; note?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoAuditFindingsAssignOutputFinding;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AUDIT_FINDING_CONFLICT") | ("SEO_AUDIT_FINDING_NOT_FOUND")>;
  };
  "sites.seo.auditFindings.get": {
    input: { findingId: string; };
    output: SitesSeoAuditFindingsAssignOutputFinding;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AUDIT_FINDING_CONFLICT") | ("SEO_AUDIT_FINDING_NOT_FOUND")>;
  };
  "sites.seo.auditFindings.list": {
    input: { siteDomain?: string | undefined; auditId?: string | undefined; status?: ("open") | ("dismissed") | ("deferred") | ("resolved") | ("unknown") | undefined; rule?: string | undefined; severity?: ("error") | ("warning") | ("info") | undefined; pageUrl?: string | undefined; include?: Array<"observations"> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoAuditFindingsAssignOutputFinding>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.auditFindings.summary.get": {
    input: { siteDomain?: string | undefined; auditId?: string | undefined; status?: ("open") | ("dismissed") | ("deferred") | ("resolved") | ("unknown") | undefined; rule?: string | undefined; severity?: ("error") | ("warning") | ("info") | undefined; pageUrl?: string | undefined; };
    output: { id: "summary"; total: number; byRule: Array<{ rule: string; count: number; }>; bySeverity: { error: number; warning: number; info: number; }; byStatus: { open: number; resolved: number; dismissed: number; deferred: number; unknown: number; }; byPage: Array<{ pageUrl: (string) | (null); count: number; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.audits.create": {
    input: { siteDomain?: string | undefined; requestedUrls?: Array<string> | undefined; maximumPages?: number | undefined; siteId?: string | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoAuditsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("SEO_AUDIT_IDEMPOTENCY_CONFLICT") | ("SEO_AUDIT_NOT_FOUND") | ("SEO_AUDIT_RESULT_INVALID") | ("SEO_AUDIT_RUN_FAILED") | ("SEO_AUDIT_SCOPE_MISMATCH") | ("SEO_AUDIT_UNAVAILABLE")>;
  };
  "sites.seo.audits.get": {
    input: { auditId: string; };
    output: { id: string; siteId: (string) | (null); siteUrl: string; sourceOperationId: string; startedAt: string; completedAt: string; completeness: ("complete") | ("partial") | ("unknown"); bounded: true; scope: SitesSeoAuditsCreateOutputScope; provenance: Array<{ sourceKind: ("manual") | ("research_result") | ("rank_snapshot") | ("search_console") | ("tracked_keyword") | ("ai_suggestion") | ("audit_finding"); sourceOperationId: string; sourceResourceId: (string) | (null); provider: (string) | (null); capturedAt: string; locator: (string) | (null); }>; findingIds: Array<string>; recheckOfAuditId: (string) | (null); revision: number; findings: Array<SitesSeoAuditFindingsAssignOutputFinding>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AUDIT_NOT_FOUND")>;
  };
  "sites.seo.audits.list": {
    input: { siteDomain?: string | undefined; siteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; siteId: (string) | (null); siteUrl: string; sourceOperationId: string; startedAt: string; completedAt: string; completeness: ("complete") | ("partial") | ("unknown"); bounded: true; scope: SitesSeoAuditsCreateOutputScope; provenance: Array<{ sourceKind: ("manual") | ("research_result") | ("rank_snapshot") | ("search_console") | ("tracked_keyword") | ("ai_suggestion") | ("audit_finding"); sourceOperationId: string; sourceResourceId: (string) | (null); provider: (string) | (null); capturedAt: string; locator: (string) | (null); }>; findingIds: Array<string>; recheckOfAuditId: (string) | (null); revision: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.audits.run": {
    input: { auditId: string; } & { confirm?: true | undefined; };
    output: SitesSeoAuditsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AUDIT_IDEMPOTENCY_CONFLICT") | ("SEO_AUDIT_NOT_FOUND") | ("SEO_AUDIT_RESULT_INVALID") | ("SEO_AUDIT_RUN_FAILED") | ("SEO_AUDIT_SCOPE_MISMATCH") | ("SEO_AUDIT_UNAVAILABLE")>;
  };
  "sites.seo.backlinks.overview.get": {
    input: { forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; target: string; scope?: ("domain") | ("subdomains") | ("exact_url") | undefined; };
    output: SitesSeoBacklinksOverviewGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.backlinks.referringDomains.list": {
    input: { forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; target: string; scope?: ("domain") | ("subdomains") | ("exact_url") | undefined; limit?: number | undefined; cursor?: string | undefined; maxResults?: number | undefined; hideSpam?: boolean | undefined; spamScoreThreshold?: number | undefined; };
    output: { items: Array<({ id: string; researchId: string; }) & (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED") | ("SEO_RESEARCH_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.seo.connection.status.get": {
    input: Record<string, never>;
    output: { id: string; status: ("not_configured") | ("needs_market") | ("ready"); market: ({ locationCode: number; languageCode: string; }) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN")>;
  };
  "sites.seo.content.get": {
    input: { artifactId: string; seoSiteId?: string | undefined; };
    output: { id: string; artifact: { id: string; namespace: "artifacts"; label: string; }; executorId: string; filePath: string; fileContent: string; contentHash: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_CONTENT_ARTIFACT_NOT_FOUND")>;
  };
  "sites.seo.costHints.get": {
    input: { seoSiteId?: string | undefined; };
    output: { id: string; currency: "USD"; paidReads: Record<string, number>; rankCheck: ({ perCheckCents: number; perKeywordCents: number; perKeywordMicroCents: number; currency: "USD"; keywords: number; depth: number; }) | (null); aiRun: ({ perRunCents: number; currency: "USD"; prompts: number; checks: number; }) | (null); monthToDateSpend: { monthDate: string; currency: "USD"; rankCents: number; aiCents: number; researchCents: number; totalCents: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
  "sites.seo.crmOutcomes.import": {
    input: { siteUrl: string; fromDate: string; toDate: string; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { status: ("complete") | ("partial") | ("not_measured"); replayed: boolean; records: Array<{ id: string; outcomeId: string; dedupeKey: string; kind: ("lead") | ("booking") | ("revenue"); occurredAt: string; siteUrl: (string) | (null); landingPageUrl: (string) | (null); clientId: (ApiClientId) | (null); sourceEventId: (string) | (null); emailHash: (string) | (null); valueCents: (number) | (null); currency: (string) | (null); provenance: { provider: string; sourceOperationId: string; sourceResultId: string; collectedAt: string; propertyUrl: string; disclosure: (string) | (null); }; recordedAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SEO_CRM_INSTRUMENTATION_UNAVAILABLE") | ("SEO_CRM_OUTCOMES_INGESTION_FAILED")>;
  };
  "sites.seo.domain.overview.get": {
    input: { forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; locationCode?: number | undefined; languageCode?: string | undefined; target: string; limit?: number | undefined; cursor?: string | undefined; maxResults?: number | undefined; minSearchVolume?: number | undefined; maxRank?: number | undefined; excludeBrandTerms?: boolean | undefined; };
    output: { id: string; items: Array<Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; totalCount: number; sourceTotalCount: (number) | (null); costCents: (number) | (null); costMicroCents: (number) | (null); currency: "USD"; fetchedAt: string; dataAsOfAt: string; fromCache: boolean; providerPath: (string) | (null); researchLog: Array<{ kind: string; inputs: (string) | (null); rows: (number) | (null); rendered: (string) | (null); fetchedAt: (string) | (null); costCents: (number) | (null); costMicroCents: (number) | (null); currency: "USD"; }>; failures: Array<{ seed: string; message: string; code: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED") | ("SEO_RESEARCH_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.seo.domain.rankedKeywords.list": {
    input: { forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; locationCode?: number | undefined; languageCode?: string | undefined; target: string; scope?: ("subdomains") | ("domain") | undefined; limit?: number | undefined; cursor?: string | undefined; maxResults?: number | undefined; minSearchVolume?: number | undefined; maxRank?: number | undefined; excludeBrandTerms?: boolean | undefined; };
    output: { items: Array<({ id: string; researchId: string; }) & (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED") | ("SEO_RESEARCH_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.seo.indexCoverage.get": {
    input: { seoSiteId?: string | undefined; siteUrl: string; };
    output: { id: string; dailyInspectionBudget: number; usedToday: number; indexNowKeyState: string; indexNowKey: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.indexCoverage.scheduleRechecks": {
    input: { seoSiteId?: string | undefined; siteUrl: string; urls: Array<string>; actionId?: string | undefined; recheckAfterAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; scheduled: Array<SitesSeoIndexCoverageScheduleRechecksOutputScheduled>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.indexCoverage.submit": {
    input: { seoSiteId?: string | undefined; siteUrl: string; urls: Array<string>; channels: Array<("indexnow") | ("sitemap") | ("google")>; } & { confirm?: true | undefined; };
    output: { id: string; submitted: Array<{ url: string; channel: string; status: string; }>; skipped: Array<{ url: string; channel: string; reason: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE") | ("SEARCH_CONSOLE_SITE_SELECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_PROVIDER_ERROR") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEO_INDEXING_API_NOT_ENABLED")>;
  };
  "sites.seo.indexCoverage.update": {
    input: { seoSiteId?: string | undefined; siteUrl: string; dailyInspectionBudget: number; } & { confirm?: true | undefined; };
    output: { id: string; dailyInspectionBudget: number; revision: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_SETTINGS_REVISION_CONFLICT")>;
  };
  "sites.seo.indexNow.create": {
    input: { seoSiteId?: string | undefined; siteUrl: string; } & { confirm?: true | undefined; };
    output: { id: string; key: string; filePath: string; fileContent: string; state: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.indexNow.verify": {
    input: { seoSiteId?: string | undefined; siteUrl: string; } & { confirm?: true | undefined; };
    output: { id: string; verified: boolean; state: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_INDEXNOW_KEY_NOT_PREPARED")>;
  };
  "sites.seo.insights.generate": {
    input: { language?: ("de") | ("en") | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { narrative: string; suggestedKeywords: Array<{ keyword: string; reason: string; }>; suggestedPrompts: Array<{ prompt: string; reason: string; }>; nextSteps: Array<string>; id: string; language: ("de") | ("en"); generatedAt: string; basedOn: { trackedKeywords: number; checkedKeywords: number; trackedPrompts: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_AI_INSIGHTS_UNAVAILABLE") | ("SEO_AI_INSIGHTS_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.inspections.run": {
    input: { seoSiteId?: string | undefined; siteUrl: string; urls?: Array<string> | undefined; limit?: number | undefined; } & { confirm?: true | undefined; };
    output: { id: string; inspected: Array<SitesSeoIndexCoverageScheduleRechecksOutputScheduled>; reserved: number; remaining: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE") | ("SEARCH_CONSOLE_SITE_SELECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_PROVIDER_ERROR") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEO_INDEX_INSPECTION_BUDGET_EXHAUSTED")>;
  };
  "sites.seo.inventory.reconcile": {
    input: { seoSiteId?: string | undefined; siteUrl?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; siteUrl: string; discovered: number; analytics: number; merged: number; sitemaps: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE") | ("SEARCH_CONSOLE_SITE_SELECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("SEARCH_CONSOLE_PROVIDER_ERROR") | ("SEARCH_CONSOLE_QUOTA_EXCEEDED") | ("SEARCH_CONSOLE_SITE_NOT_VERIFIED") | ("SEO_SITE_URL_REQUIRED")>;
  };
  "sites.seo.keywords.metrics.get": {
    input: { forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; locationCode?: number | undefined; languageCode?: string | undefined; keywords: Array<string>; };
    output: SitesSeoBacklinksOverviewGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.keywords.search": {
    input: { forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; locationCode?: number | undefined; languageCode?: string | undefined; seeds: Array<string>; mode?: ("ideas") | ("suggestions") | ("related") | ("auto") | undefined; limit?: number | undefined; cursor?: string | undefined; maxResults?: number | undefined; includeClickstream?: boolean | undefined; };
    output: { items: Array<({ id: string; researchId: string; }) & (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED") | ("SEO_RESEARCH_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.seo.livePages.verify": {
    input: { url: string; expectedStatus?: number | undefined; expectedContentHash?: string | undefined; };
    output: { id: string; checkedAt: string; url: string; finalUrl: string; status: number; contentHash: string; contentLength: number; matched: boolean; checks: { status: boolean; contentHash: (boolean) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LIVE_FETCH_FAILED")>;
  };
  "sites.seo.local.gridRuns.create": {
    input: { seoSiteId?: string | undefined; keywordId: string; size?: (5) | (7) | undefined; spacingMeters?: number | undefined; confirmedCostCents: number; currency?: "USD" | undefined; estimateToken?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; locationId: string; keywordId: string; keyword: string; languageCode: string; mode: ("weekly") | ("on_demand"); size: number; spacingMeters: number; centerLat: number; centerLng: number; method: "queued"; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); createdAt: string; startedAt: (string) | (null); completedAt: (string) | (null); progress: ({ completed: number; total: (number) | (null); }) | (null); error: ({ code: string; message: string; }) | (null); result: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }) | (null); coverage: (("complete") | ("partial")) | (null); estimatedCostCents: number; estimatedCostMicroCents: number; costCents: number; costMicroCents: number; currency: "USD"; chargeCents: number; chargeCurrency: "EUR"; chargeMicroCents: number; points: Array<SitesSeoLocalGridRunsCreateOutputPoints>; reused: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LOCAL_KEYWORD_NOT_FOUND") | ("SEO_LOCAL_LOCATION_NOT_FOUND") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("LOCAL_GRID_ESTIMATE_TOKEN_EXPIRED") | ("LOCAL_GRID_ESTIMATE_TOKEN_INVALID") | ("SEO_LOCAL_COST_NOT_CONFIRMED") | ("SEO_LOCAL_LOCATION_COORDINATE_INVALID") | ("SEO_LOCAL_PROVIDER_UNAVAILABLE") | ("AI_QUOTA_EXCEEDED") | ("SEO_LOCAL_PROVIDER_ERROR")>;
  };
  "sites.seo.local.gridRuns.estimate": {
    input: { seoSiteId?: string | undefined; keywordId: string; size?: (5) | (7) | undefined; spacingMeters?: number | undefined; };
    output: { id: string; size: number; spacingMeters: number; points: number; method: "queued"; estimatedCostCents: number; estimatedCostMicroCents: number; currency: "USD"; estimatedChargeCents: number; chargeCurrency: "EUR"; estimatedChargeMicroCents: number; ceilingCents: number; reusableRunId: (string) | (null); reuseWindowHours: number; estimateToken: string; estimateExpiresAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LOCAL_GRID_ESTIMATE_UNAVAILABLE") | ("SEO_LOCAL_KEYWORD_NOT_FOUND") | ("SEO_LOCAL_LOCATION_NOT_FOUND")>;
  };
  "sites.seo.local.gridRuns.get": {
    input: { seoSiteId?: string | undefined; runId: string; };
    output: { id: string; locationId: string; keywordId: string; keyword: string; languageCode: string; mode: ("weekly") | ("on_demand"); size: number; spacingMeters: number; centerLat: number; centerLng: number; method: "queued"; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); createdAt: string; startedAt: (string) | (null); completedAt: (string) | (null); progress: ({ completed: number; total: (number) | (null); }) | (null); error: ({ code: string; message: string; }) | (null); result: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }) | (null); coverage: (("complete") | ("partial")) | (null); estimatedCostCents: number; estimatedCostMicroCents: number; costCents: number; costMicroCents: number; currency: "USD"; chargeCents: number; chargeCurrency: "EUR"; chargeMicroCents: number; points: Array<SitesSeoLocalGridRunsCreateOutputPoints>; summary: { points: number; measured: number; found: number; foundRatio: (number) | (null); averageRank: (number) | (null); averageRankNotFoundAsDepth: (number) | (null); topThreeShare: (number) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LOCAL_RUN_NOT_FOUND")>;
  };
  "sites.seo.local.gridRuns.list": {
    input: { seoSiteId?: string | undefined; locationId?: string | undefined; keywordId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; locationId: string; keywordId: string; keyword: string; languageCode: string; mode: ("weekly") | ("on_demand"); size: number; spacingMeters: number; centerLat: number; centerLng: number; method: "queued"; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); createdAt: string; startedAt: (string) | (null); completedAt: (string) | (null); progress: ({ completed: number; total: (number) | (null); }) | (null); error: ({ code: string; message: string; }) | (null); result: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }) | (null); coverage: (("complete") | ("partial")) | (null); estimatedCostCents: number; estimatedCostMicroCents: number; costCents: number; costMicroCents: number; currency: "USD"; chargeCents: number; chargeCurrency: "EUR"; chargeMicroCents: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.local.gridRuns.reconcile": {
    input: { seoSiteId?: string | undefined; runId: string; } & { confirm?: true | undefined; };
    output: { id: string; locationId: string; keywordId: string; keyword: string; languageCode: string; mode: ("weekly") | ("on_demand"); size: number; spacingMeters: number; centerLat: number; centerLng: number; method: "queued"; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); createdAt: string; startedAt: (string) | (null); completedAt: (string) | (null); progress: ({ completed: number; total: (number) | (null); }) | (null); error: ({ code: string; message: string; }) | (null); result: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }) | (null); coverage: (("complete") | ("partial")) | (null); estimatedCostCents: number; estimatedCostMicroCents: number; costCents: number; costMicroCents: number; currency: "USD"; chargeCents: number; chargeCurrency: "EUR"; chargeMicroCents: number; points: Array<SitesSeoLocalGridRunsCreateOutputPoints>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LOCAL_RUN_NOT_FOUND")>;
  };
  "sites.seo.local.keywords.create": {
    input: { seoSiteId?: string | undefined; locationId: string; keyword: string; languageCode?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; locationId: string; keyword: string; languageCode: string; createdAt: string; removedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LOCAL_LOCATION_NOT_FOUND") | ("SEO_LOCAL_KEYWORD_LIMIT")>;
  };
  "sites.seo.local.keywords.delete": {
    input: { seoSiteId?: string | undefined; keywordId: string; } & { confirm?: true | undefined; };
    output: { id: string; locationId: string; keyword: string; languageCode: string; createdAt: string; removedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LOCAL_KEYWORD_NOT_FOUND")>;
  };
  "sites.seo.local.locations.create": {
    input: { seoSiteId?: string | undefined; name: string; lat: number; lng: number; businessName?: (string) | (null) | undefined; placeId?: (string) | (null) | undefined; cid?: (string) | (null) | undefined; websiteDomain?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; name: string; businessName: (string) | (null); placeId: (string) | (null); cid: (string) | (null); websiteDomain: (string) | (null); lat: number; lng: number; nextCheckAt: (string) | (null); createdAt: string; removedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LOCAL_LOCATION_NOT_FOUND") | ("SEO_LOCAL_LOCATION_COORDINATE_INVALID") | ("SEO_LOCAL_LOCATION_LIMIT")>;
  };
  "sites.seo.local.locations.delete": {
    input: { seoSiteId?: string | undefined; locationId: string; } & { confirm?: true | undefined; };
    output: { id: string; name: string; businessName: (string) | (null); placeId: (string) | (null); cid: (string) | (null); websiteDomain: (string) | (null); lat: number; lng: number; nextCheckAt: (string) | (null); createdAt: string; removedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LOCAL_LOCATION_NOT_FOUND")>;
  };
  "sites.seo.local.locations.list": {
    input: { seoSiteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; businessName: (string) | (null); placeId: (string) | (null); cid: (string) | (null); websiteDomain: (string) | (null); lat: number; lng: number; nextCheckAt: (string) | (null); createdAt: string; removedAt: (string) | (null); keywords: Array<{ id: string; locationId: string; keyword: string; languageCode: string; createdAt: string; removedAt: (string) | (null); }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.local.locations.update": {
    input: { seoSiteId?: string | undefined; locationId: string; name?: string | undefined; lat?: number | undefined; lng?: number | undefined; businessName?: (string) | (null) | undefined; placeId?: (string) | (null) | undefined; cid?: (string) | (null) | undefined; websiteDomain?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; name: string; businessName: (string) | (null); placeId: (string) | (null); cid: (string) | (null); websiteDomain: (string) | (null); lat: number; lng: number; nextCheckAt: (string) | (null); createdAt: string; removedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_LOCAL_LOCATION_NOT_FOUND") | ("SEO_LOCAL_LOCATION_COORDINATE_INVALID")>;
  };
  "sites.seo.market.update": {
    input: { locationCode: number; languageCode: string; } & { confirm?: true | undefined; };
    output: { locationCode: number; languageCode: string; id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED")>;
  };
  "sites.seo.opportunities.assign": {
    input: { opportunityId: string; expectedRevision: number; control?: ("manual") | ("delegated") | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { opportunity: SitesSeoOpportunitiesAssignOutputOpportunity; workId: string; actionId: (string) | (null); replay: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_ALREADY_LINKED") | ("SEO_OPPORTUNITY_CONFLICT") | ("SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT") | ("SEO_OPPORTUNITY_NOT_FOUND") | ("SEO_WORK_ACTION_UNAVAILABLE")>;
  };
  "sites.seo.opportunities.create": {
    input: { siteDomain: string; market?: { locationCode: number; languageCode: string; } | undefined; kind?: ("keyword") | ("content") | ("page") | ("technical") | ("investigate") | undefined; keyword?: string | undefined; targetUrl?: string | undefined; title: string; rationale: string; uncertainty?: string | undefined; priority?: number | undefined; prioritySource?: "user" | undefined; dedupeKey?: string | undefined; evidence?: Array<{ id: string; provenance: { sourceKind: ("manual") | ("research_result") | ("rank_snapshot") | ("search_console") | ("tracked_keyword") | ("ai_suggestion") | ("audit_finding"); sourceOperationId: string; sourceResourceId?: string | undefined; provider?: string | undefined; capturedAt: string; locator?: string | undefined; }; completeness: ("complete") | ("partial") | ("unknown"); observed: Array<{ field: string; value: (string) | (number) | (boolean) | (null); unit?: string | undefined; }>; limitation?: string | undefined; }> | undefined; sourceResultIds?: Array<string> | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; seoSiteId: string; siteDomain: string; market: ({ locationCode: number; languageCode: string; }) | (null); kind: ("keyword") | ("content") | ("page") | ("technical") | ("investigate"); keyword: (string) | (null); targetUrl: (string) | (null); title: string; rationale: string; uncertainty: (string) | (null); priority: number; prioritySource: ("derived") | ("user"); pageScore: ({ total: number; components: { demand: SitesSeoOpportunitiesAssignOutputDemand; businessValue: SitesSeoOpportunitiesAssignOutputDemand; reachability: SitesSeoOpportunitiesAssignOutputDemand; }; pageCount: number; disclosure: string; }) | (null); evidence: Array<SitesSeoAuditFindingsAssignOutputEvidence>; sourceResultIds: Array<string>; decision: ("unreviewed") | ("selected") | ("dismissed") | ("deferred") | ("adopted"); decisionRecord: ({ decision: ("unreviewed") | ("selected") | ("dismissed") | ("deferred") | ("adopted"); decidedAt: string; decidedByUserId: (string) | (null); note: (string) | (null); }) | (null); planOrder: number; revision: number; linkedWorkId: (string) | (null); linkedActionId: (string) | (null); linkedTrackedKeywordId: (string) | (null); dedupeKey: string; createdAt: string; updatedAt: string; duplicate: boolean; replay: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT")>;
  };
  "sites.seo.opportunities.delete": {
    input: { opportunityId: string; expectedRevision: number; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_ALREADY_LINKED") | ("SEO_OPPORTUNITY_CONFLICT") | ("SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT") | ("SEO_OPPORTUNITY_NOT_FOUND")>;
  };
  "sites.seo.opportunities.generate": {
    input: { siteDomain: string; market?: { locationCode: number; languageCode: string; } | undefined; resultIds: Array<string>; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { opportunities: Array<SitesSeoOpportunitiesAssignOutputOpportunity>; duplicates: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT") | ("SEO_RESEARCH_NOT_FOUND") | ("SEO_RESEARCH_UNAVAILABLE")>;
  };
  "sites.seo.opportunities.generatePages": {
    input: { seoSiteId?: string | undefined; market?: { locationCode: number; languageCode: string; } | undefined; fromDate?: string | undefined; toDate?: string | undefined; maxPages?: number | undefined; } & { confirm?: true | undefined; };
    output: { opportunities: Array<SitesSeoOpportunitiesAssignOutputOpportunity>; duplicates: number; unscoredPages: number; basis: { pageCount: number; outcomesMeasured: boolean; window: { fromDate: string; toDate: string; }; requestedWindow: { fromDate: string; toDate: string; }; windowMatch: ("requested") | ("nearby") | ("fallback"); collectedAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT") | ("SEO_PAGE_SCORING_NO_OBSERVATIONS") | ("SEO_PAGE_SCORING_UNAVAILABLE") | ("SEO_SITE_CONTEXT_INCOMPLETE") | ("SEO_SITE_CONTEXT_NOT_FOUND")>;
  };
  "sites.seo.opportunities.get": {
    input: { opportunityId: string; seoSiteId?: string | undefined; };
    output: SitesSeoOpportunitiesAssignOutputOpportunity;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_NOT_FOUND")>;
  };
  "sites.seo.opportunities.keyword.assign": {
    input: { opportunityId: string; expectedRevision: number; keywordId: string; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoOpportunitiesAssignOutputOpportunity;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_CONFLICT") | ("SEO_OPPORTUNITY_NOT_FOUND")>;
  };
  "sites.seo.opportunities.list": {
    input: { siteDomain?: string | undefined; decision?: ("unreviewed") | ("selected") | ("dismissed") | ("deferred") | ("adopted") | undefined; limit?: number | undefined; cursor?: string | undefined; seoSiteId?: string | undefined; };
    output: { items: Array<SitesSeoOpportunitiesAssignOutputOpportunity>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.opportunities.update": {
    input: { opportunityId: string; expectedRevision: number; title?: string | undefined; rationale?: string | undefined; uncertainty?: (string) | (null) | undefined; priority?: number | undefined; targetUrl?: (string) | (null) | undefined; keyword?: (string) | (null) | undefined; kind?: ("keyword") | ("content") | ("page") | ("technical") | ("investigate") | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoOpportunitiesAssignOutputOpportunity;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_CONFLICT") | ("SEO_OPPORTUNITY_NOT_FOUND")>;
  };
  "sites.seo.opportunityPlans.update": {
    input: { planId: string; expectedRevision: number; orderedOpportunityIds: Array<string>; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; seoSiteId: string; siteDomain: string; revision: number; orderedOpportunityIds: Array<string>; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_OPPORTUNITY_PLAN_CONFLICT") | ("SEO_OPPORTUNITY_PLAN_NOT_FOUND")>;
  };
  "sites.seo.outcomeEvents.import": {
    input: { siteUrl: string; landingPageUrl?: (string) | (null) | undefined; fromDate: string; toDate: string; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { replayed: boolean; records: Array<{ id: string; provider: string; eventId: (string) | (null); dedupeKey: string; eventName: string; occurredAt: string; siteUrl: string; landingPageUrl: (string) | (null); channel: ("organic_search") | ("paid_search") | ("organic_social") | ("paid_social") | ("direct") | ("referral") | ("email") | ("unknown"); traffic: { source: (string) | (null); medium: (string) | (null); campaign: (string) | (null); gclid: (string) | (null); }; clientId: (ApiClientId) | (null); emailHash: (string) | (null); valueCents: (number) | (null); currency: (string) | (null); provenance: { provider: string; sourceOperationId: string; sourceResultId: string; collectedAt: string; propertyUrl: string; disclosure: (string) | (null); }; recordedAt: string; }>; aiAssistant: ({ sessions: Array<{ dedupeKey: string; occurredDate: string; landingPageUrl: string; source: string; medium: string; sessions: number; }>; keyEvents: Array<{ dedupeKey: string; occurredDate: string; landingPageUrl: string; eventName: string; source: string; medium: string; keyEvents: number; }>; provenance: { provider: string; sourceOperationId: string; sourceResultId: string; collectedAt: string; propertyUrl: string; disclosure: (string) | (null); }; }) | (null); source: ("owned_analytics") | ("google_analytics"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SEO_OUTCOMES_INGESTION_FAILED") | ("SEO_KEY_EVENT_INSTRUMENTATION_UNAVAILABLE")>;
  };
  "sites.seo.outcomes.create": {
    input: { siteUrl: string; landingPageUrl?: (string) | (null) | undefined; fromDate: string; toDate: string; seoSiteId?: string | undefined; attributionModel?: ("first_touch") | ("last_non_direct") | ("linear") | ("provider_reported") | ("not_available") | undefined; crmCaptureStatus?: ("complete") | ("partial") | ("not_measured") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; report: SitesSeoOutcomesCreateOutputReport; recordedAt: string; replayed: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SEO_OUTCOME_REPORT_FAILED")>;
  };
  "sites.seo.outcomes.list": {
    input: { siteUrl?: string | undefined; fromDate?: string | undefined; toDate?: string | undefined; limit?: number | undefined; cursor?: string | undefined; seoSiteId?: string | undefined; };
    output: { items: Array<{ id: string; report: SitesSeoOutcomesCreateOutputReport; recordedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.overview.get": {
    input: { seoSiteId?: string | undefined; };
    output: { id: string; providerConfigured: boolean; market: ({ locationCode: number; languageCode: string; }) | (null); trackedKeywordCount: number; trackedPromptCount: number; work: Array<SitesSeoOverviewGetOutputWork>; supportedActions: Array<{ kind: string; }>; unsupportedActions: Array<{ kind: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.pages.get": {
    input: { seoSiteId?: string | undefined; siteUrl: string; pageId?: string | undefined; url?: string | undefined; };
    output: SitesSeoIndexCoverageScheduleRechecksOutputScheduled;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PAGE_NOT_FOUND")>;
  };
  "sites.seo.pages.list": {
    input: { seoSiteId?: string | undefined; siteUrl: string; lifecycle?: (string) | (Array<("new") | ("inspected_indexed") | ("inspected_not_indexed") | ("fix_in_progress") | ("submitted") | ("awaiting_recheck") | ("indexed") | ("stalled") | ("excluded")>) | undefined; coverage?: ("indexed") | ("not_indexed") | ("awaiting_recheck") | ("excluded") | undefined; excluded?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoIndexCoverageScheduleRechecksOutputScheduled>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.pages.reconcileDiagnosis": {
    input: { seoSiteId?: string | undefined; siteUrl: string; url: string; } & { confirm?: true | undefined; };
    output: SitesSeoIndexCoverageScheduleRechecksOutputScheduled;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PAGE_NOT_FOUND") | ("SEO_PAGE_REVISION_CONFLICT")>;
  };
  "sites.seo.pages.summary.get": {
    input: { seoSiteId?: string | undefined; siteUrl: string; };
    output: { id: "summary"; total: number; indexed: number; notIndexed: number; awaitingRecheck: number; excluded: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.pages.update": {
    input: { seoSiteId?: string | undefined; siteUrl: string; url: string; excluded: boolean; expectedRevision?: number | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoIndexCoverageScheduleRechecksOutputScheduled;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PAGE_NOT_FOUND") | ("SEO_PAGE_REVISION_CONFLICT") | ("SEO_PAGE_INVALID_TRANSITION")>;
  };
  "sites.seo.pageSpeed.checks.create": {
    input: { siteDomain?: string | undefined; urls?: Array<string> | undefined; devices?: Array<("desktop") | ("mobile")> | undefined; siteId?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoPageSpeedChecksCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PAGE_SPEED_URL_OUTSIDE_SITE") | ("SEO_PAGE_SPEED_RUN_NOT_FOUND") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("SEO_PAGE_SPEED_PROVIDER_UNAVAILABLE") | ("SEO_PAGE_SPEED_RUN_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.pageSpeed.checks.estimate": {
    input: { siteDomain?: string | undefined; urls?: Array<string> | undefined; devices?: Array<("desktop") | ("mobile")> | undefined; siteId?: string | undefined; };
    output: { id: string; pageCount: number; deviceCount: number; taskCount: number; estimatedCostCents: number; estimatedCostMicroCents: number; currency: "USD"; estimatedChargeCents: number; chargeCurrency: "EUR"; estimatedChargeMicroCents: number; ceilingCents: number; pages: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PAGE_SPEED_URL_OUTSIDE_SITE")>;
  };
  "sites.seo.pageSpeed.checks.list": {
    input: { siteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoPageSpeedChecksCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.pageSpeed.checks.update": {
    input: { runId: string; };
    output: SitesSeoPageSpeedChecksCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PAGE_SPEED_RUN_NOT_FOUND")>;
  };
  "sites.seo.pageSpeed.results.list": {
    input: { siteDomain?: string | undefined; url?: string | undefined; device?: ("desktop") | ("mobile") | undefined; runId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoPageSpeedChecksCreateOutputResults>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.performance.comparisons.create": {
    input: { siteUrl: string; scopeKey: string; baselinePeriod: { fromDate: string; toDate: string; }; currentPeriod: { fromDate: string; toDate: string; }; publication: { state: ("pending") | ("live") | ("unknown") | ("blocked"); canonicalUrl: (string) | (null); evidenceId: (string) | (null); sourceOperationId: (string) | (null); verifiedAt: (string) | (null); disclosure: string; }; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; siteUrl: string; scopeKey: string; baselinePeriod: { fromDate: string; toDate: string; }; currentPeriod: { fromDate: string; toDate: string; }; comparison: { status: ("measured") | ("partial") | ("stale") | ("unknown") | ("not_ready"); reason: ("publication_not_live") | ("waiting_for_post_publication_window") | ("equivalent_period_required") | ("insufficient_observations") | ("freshness_limit_exceeded") | ("partial_provider_data") | ("unknown_provider_data") | ("ready"); siteUrl: string; scopeKey: string; baseline: { period: { fromDate: string; toDate: string; }; aggregate: SitesSeoPerformanceComparisonsCreateOutputAggregate; }; current: { period: { fromDate: string; toDate: string; }; aggregate: SitesSeoPerformanceComparisonsCreateOutputAggregate; }; changes: { clicks: (number) | (null); impressions: (number) | (null); ctr: (number) | (null); position: (number) | (null); }; publication: { state: ("pending") | ("live") | ("unknown") | ("blocked"); canonicalUrl: (string) | (null); evidenceId: (string) | (null); sourceOperationId: (string) | (null); verifiedAt: (string) | (null); disclosure: string; }; disclosure: { interpretation: "descriptive_comparison_not_causality"; equivalentPeriods: boolean; freshness: string; coverage: string; }; }; recordedAt: string; replayed: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SEO_PERFORMANCE_COMPARISON_FAILED")>;
  };
  "sites.seo.performance.observations.import": {
    input: { siteUrl: string; fromDate: string; toDate: string; dimensions?: Array<("date") | ("query") | ("page") | ("country") | ("device") | ("search_appearance")> | undefined; searchType?: ("web") | ("image") | ("video") | ("news") | ("discover") | ("google_news") | undefined; expectedRows?: (number) | (null) | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { replayed: boolean; records: Array<SitesSeoPerformanceObservationsImportOutputRecords>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SEO_PERFORMANCE_INGESTION_FAILED")>;
  };
  "sites.seo.performance.observations.list": {
    input: { siteUrl: string; fromDate?: string | undefined; toDate?: string | undefined; scopeKey?: string | undefined; limit?: number | undefined; cursor?: string | undefined; seoSiteId?: string | undefined; };
    output: { items: Array<SitesSeoPerformanceObservationsImportOutputRecords>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.plans.get": {
    input: { planId: string; };
    output: SitesSeoPlansGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PLAN_NOT_FOUND")>;
  };
  "sites.seo.plans.list": {
    input: { seoSiteId?: string | undefined; status?: ("draft") | ("running") | ("completed") | ("failed") | ("canceled") | undefined; include?: Array<("proposals") | ("accepted") | ("rejected")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoPlansGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.plans.propose": {
    input: { seoSiteId: string; mode?: ("approve_first") | ("autopilot") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; seoSiteId: string; evidenceDigest: string; evidenceSummary: ({ digest: string; truncated: boolean; sourceCounts: Record<string, number>; }) | (null); mode: ("approve_first") | ("autopilot") | ("full_autonomy"); status: ("draft") | ("running") | ("completed") | ("failed") | ("canceled"); proposals: Array<SitesSeoPlansGetOutputProposals>; accepted: Array<SitesSeoPlansGetOutputAccepted>; rejected: Array<(SitesSeoPlansGetOutputRejected) | ({ pageUrl: string; playbook: string; reason: string; recovery: (string) | (null); })>; actionIds: Array<string>; createdAt: string; updatedAt: string; lastRunAt: (string) | (null); error: (string) | (null); evidence: { digest: string; truncated: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PLAN_SPONSOR_REQUIRED") | ("SEO_PLANNER_UNAVAILABLE") | ("AI_QUOTA_EXCEEDED") | ("SEO_PLANNER_FAILED") | ("SEO_PLANNER_INVALID_OUTPUT") | ("SEO_PLAN_IDEMPOTENCY_CONFLICT")>;
  };
  "sites.seo.plans.run": {
    input: { planId: string; } & { confirm?: true | undefined; };
    output: { id: string; seoSiteId: string; evidenceDigest: string; evidenceSummary: ({ digest: string; truncated: boolean; sourceCounts: Record<string, number>; }) | (null); mode: ("approve_first") | ("autopilot") | ("full_autonomy"); status: ("draft") | ("running") | ("completed") | ("failed") | ("canceled"); proposals: Array<SitesSeoPlansGetOutputProposals>; accepted: Array<SitesSeoPlansGetOutputAccepted>; rejected: Array<(SitesSeoPlansGetOutputRejected) | ({ pageUrl: string; playbook: string; reason: string; recovery: (string) | (null); })>; actionIds: Array<string>; createdAt: string; updatedAt: string; lastRunAt: (string) | (null); error: (string) | (null); started: Array<string>; skipped: Array<{ actionId: string; reason: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PLAN_NOT_FOUND") | ("SEO_PLAN_CONFLICT")>;
  };
  "sites.seo.publications.create": {
    input: { seoSiteId?: string | undefined; articleId?: (string) | (null) | undefined; articleRevisionId?: (string) | (null) | undefined; targetId: string; repositoryChangeId?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoPublicationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sites.seo.publications.get": {
    input: { seoSiteId?: string | undefined; publicationId: string; };
    output: SitesSeoPublicationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PUBLICATION_NOT_FOUND")>;
  };
  "sites.seo.publications.list": {
    input: { seoSiteId?: string | undefined; statuses?: Array<("prepared") | ("approved") | ("merged") | ("deploy_not_seen") | ("live") | ("measuring") | ("rolled_back") | ("failed") | ("external")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; articleId: (string) | (null); articleRevisionId: (string) | (null); targetId: string; repositoryChangeId: (string) | (null); status: ("prepared") | ("approved") | ("merged") | ("deploy_not_seen") | ("live") | ("measuring") | ("rolled_back") | ("failed") | ("external"); source: ("repository_provider") | ("deployment_provider") | ("user_reported"); commitSha: (string) | (null); liveUrl: (string) | (null); deploymentId: (string) | (null); lastEventId: (string) | (null); lastEventAt: (string) | (null); failureReason: (string) | (null); userReported: boolean; createdAt: string; updatedAt: string; verification: (SitesSeoPublicationsCreateOutputVerification) | (null); stateTimestamps: (Record<string, string>) | (null); liveCheck: ({ mergedAt: string; attempts: number; lastCheckedAt: (string) | (null); lastReason: (string) | (null); nextCheckAt: (string) | (null); windowEndsAt: string; }) | (null); validation: ({ kind: ("repository_checks") | ("structured_reapply_parse") | ("post_deploy_watch"); repositoryChecks: ("configured") | ("none"); }) | (null); rollback: ({ repositoryChangeId: string; mergeSha: (string) | (null); }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.publications.reconcile": {
    input: { seoSiteId?: string | undefined; publicationId: string; occurredAt: string; liveUrl?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; articleId: (string) | (null); articleRevisionId: (string) | (null); targetId: string; repositoryChangeId: (string) | (null); status: ("prepared") | ("approved") | ("merged") | ("deploy_not_seen") | ("live") | ("measuring") | ("rolled_back") | ("failed") | ("external"); source: ("repository_provider") | ("deployment_provider") | ("user_reported"); commitSha: (string) | (null); liveUrl: (string) | (null); deploymentId: (string) | (null); lastEventId: (string) | (null); lastEventAt: (string) | (null); failureReason: (string) | (null); userReported: boolean; createdAt: string; updatedAt: string; verification: (SitesSeoPublicationsCreateOutputVerification) | (null); stateTimestamps: (Record<string, string>) | (null); liveCheck: ({ mergedAt: string; attempts: number; lastCheckedAt: (string) | (null); lastReason: (string) | (null); nextCheckAt: (string) | (null); windowEndsAt: string; }) | (null); validation: ({ kind: ("repository_checks") | ("structured_reapply_parse") | ("post_deploy_watch"); repositoryChecks: ("configured") | ("none"); }) | (null); rollback: ({ repositoryChangeId: string; mergeSha: (string) | (null); }) | (null); applied: boolean; reconciliation: ("applied") | ("duplicate") | ("out_of_order") | ("terminal"); nextAction: ({ operation: string; reason: string; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PUBLICATION_NOT_FOUND")>;
  };
  "sites.seo.publications.verify": {
    input: { seoSiteId?: string | undefined; publicationId: string; } & { confirm?: true | undefined; };
    output: SitesSeoPublicationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_DEPLOYMENT_EVIDENCE_UNAVAILABLE") | ("SEO_PUBLICATION_DEPLOY_NOT_SEEN") | ("SEO_PUBLICATION_NOT_FOUND") | ("SEO_PUBLICATION_NOT_LIVE") | ("SEO_PUBLICATION_REVISION_MISMATCH")>;
  };
  "sites.seo.rankTracking.estimate": {
    input: { seoSiteId?: string | undefined; devices?: number | undefined; depth?: number | undefined; cadence?: ("daily") | ("weekly") | ("monthly") | ("manual") | undefined; method?: ("queued") | ("live") | undefined; };
    output: { perCheckCents: number; monthlyCents: number; currency: "USD"; checksPerMonth: number; method: string; message: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR")>;
  };
  "sites.seo.rankTracking.keywords.create": {
    input: { seoSiteId?: string | undefined; keyword: string; device?: ("desktop") | ("mobile") | undefined; locationCode?: number | undefined; languageCode?: string | undefined; locationName?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; keyword: string; device: ("desktop") | ("mobile"); locationCode: number; languageCode: string; locationName: (string) | (null); createdAt: string; removedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_RANK_TRACKING_UNAVAILABLE") | ("SEO_AI_UNAVAILABLE") | ("SEO_RANK_TRACKING_KEYWORD_LIMIT")>;
  };
  "sites.seo.rankTracking.keywords.delete": {
    input: { seoSiteId?: string | undefined; keywordId: string; } & { confirm?: true | undefined; };
    output: { id: string; keyword: string; device: ("desktop") | ("mobile"); locationCode: number; languageCode: string; locationName: (string) | (null); createdAt: string; removedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RANK_TRACKING_UNAVAILABLE") | ("SEO_RANK_KEYWORD_NOT_FOUND")>;
  };
  "sites.seo.rankTracking.keywords.get": {
    input: { keywordId: string; seoSiteId?: string | undefined; };
    output: { id: string; keyword: string; device: ("desktop") | ("mobile"); locationCode: number; languageCode: string; createdAt: string; locationName: (string) | (null); removedAt: (string) | (null); stats: { position: (number) | (null); previousPosition: (number) | (null); bestPosition: (number) | (null); worstPosition: (number) | (null); averagePosition: (number) | (null); movement7d: (number) | (null); movement28d: (number) | (null); checks: number; firstCheckedAt: (string) | (null); lastCheckedAt: (string) | (null); trend: ("up") | ("down") | ("flat") | ("new") | ("unranked"); }; history: Array<{ checkedAt: string; position: (number) | (null); url: (string) | (null); serpFeatures: Array<string>; aiOverview: ({ present: boolean; ownCited: boolean; citedDomains: Array<string>; }) | (null); costCents: number; costMicroCents: number; currency: "USD"; }>; urlChanges: Array<{ checkedAt: string; from: (string) | (null); to: (string) | (null); }>; serpFeatures: Array<{ feature: string; checks: number; share: number; current: boolean; firstSeenAt: string; lastSeenAt: string; }>; aiOverview: ({ checks: number; present: number; cited: number; currentlyPresent: boolean; currentlyCited: boolean; citedDomains: Array<{ domain: string; count: number; }>; }) | (null); sibling: ({ id: string; device: ("desktop") | ("mobile"); position: (number) | (null); movement7d: (number) | (null); url: (string) | (null); lastCheckedAt: (string) | (null); history: Array<{ checkedAt: string; position: (number) | (null); }>; }) | (null); totalCostCents: number; totalCostMicroCents: number; currency: "USD"; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RANK_TRACKING_UNAVAILABLE") | ("SEO_RANK_KEYWORD_NOT_FOUND")>;
  };
  "sites.seo.rankTracking.keywords.import": {
    input: { seoSiteId?: string | undefined; keywords: Array<string>; devices?: Array<("desktop") | ("mobile")> | undefined; locationCode?: number | undefined; languageCode?: string | undefined; locationName?: string | undefined; } & { confirm?: true | undefined; };
    output: { added: Array<{ id: string; keyword: string; device: ("desktop") | ("mobile"); locationCode: number; languageCode: string; locationName: (string) | (null); createdAt: string; removedAt: (string) | (null); }>; skipped: Array<{ keyword: string; device: ("desktop") | ("mobile"); reason: ("already_tracked") | ("limit_reached"); }>; trackedKeywords: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_RANK_TRACKING_UNAVAILABLE") | ("SEO_AI_UNAVAILABLE")>;
  };
  "sites.seo.rankTracking.keywords.list": {
    input: { seoSiteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; keyword: string; device: ("desktop") | ("mobile"); locationCode: number; languageCode: string; locationName: (string) | (null); createdAt: string; removedAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.rankTracking.overview.get": {
    input: { seoSiteId?: string | undefined; };
    output: { id: string; summary: { trackedKeywords: number; desktopKeywords: number; mobileKeywords: number; ranked: number; unranked: number; unchecked: number; top3: number; top10: number; averagePosition: (number) | (null); visibilityScore: number; improved: number; declined: number; aiOverviewPresent: number; aiOverviewCited: number; lastCheckedAt: (string) | (null); nextCheckAt: (string) | (null); cadence: (("daily") | ("weekly") | ("monthly") | ("manual")) | (null); monthToDateCostCents: number; monthToDateCostMicroCents: number; currency: "USD"; }; keywords: Array<SitesSeoRankTrackingOverviewGetOutputKeywords>; movers: { winners: Array<SitesSeoRankTrackingOverviewGetOutputKeywords>; losers: Array<SitesSeoRankTrackingOverviewGetOutputKeywords>; }; highlights: Array<{ code: ("big_win") | ("big_drop") | ("entered_top10") | ("left_top10") | ("striking_distance") | ("ai_overview_not_cited") | ("missing_mobile") | ("no_check_yet") | ("check_stale") | ("last_run_skipped"); tone: ("positive") | ("negative") | ("neutral"); message: string; keywordIds: Array<string>; value: (number) | (null); }>; };
    error: ApiOperationError<("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN")>;
  };
  "sites.seo.rankTracking.run": {
    input: { seoSiteId?: string | undefined; maxCostCents?: (number) | (null) | undefined; currency?: "USD" | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoRankTrackingRunOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED") | ("SEO_RANK_TRACKING_UNAVAILABLE") | ("SEO_RANK_TRACKING_NO_KEYWORDS") | ("SEO_RANK_TRACKING_OVER_CEILING") | ("SEO_RANK_TRACKING_RUN_ACTIVE") | ("SEO_RANK_TRACKING_RUN_LEASE_LOST")>;
  };
  "sites.seo.rankTracking.runs.get": {
    input: { seoSiteId?: string | undefined; runId: string; };
    output: SitesSeoRankTrackingRunOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RESEARCH_NOT_FOUND")>;
  };
  "sites.seo.rankTracking.schedule.get": {
    input: { seoSiteId?: string | undefined; };
    output: { id: string; cadence: ("daily") | ("weekly") | ("monthly") | ("manual"); depth: number; maxMonthlyCostCents: (number) | (null); currency: "USD"; nextCheckAt: (string) | (null); lastRunAt: (string) | (null); lastSkipReason: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR")>;
  };
  "sites.seo.rankTracking.schedule.update": {
    input: { seoSiteId?: string | undefined; cadence?: ("daily") | ("weekly") | ("monthly") | ("manual") | undefined; depth?: number | undefined; maxMonthlyCostCents?: (number) | (null) | undefined; currency?: "USD" | undefined; } & { confirm?: true | undefined; };
    output: { id: string; cadence: ("daily") | ("weekly") | ("monthly") | ("manual"); depth: number; maxMonthlyCostCents: (number) | (null); currency: "USD"; nextCheckAt: (string) | (null); lastRunAt: (string) | (null); lastSkipReason: (string) | (null); estimate: { perCheckCents: number; monthlyCents: number; currency: "USD"; checksPerMonth: number; method: string; message: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RANK_TRACKING_UNAVAILABLE") | ("SEO_RANK_TRACKING_OVER_CEILING")>;
  };
  "sites.seo.rankTracking.snapshots.list": {
    input: { seoSiteId?: string | undefined; keywordId?: string | undefined; startDate?: string | undefined; endDate?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoRankTrackingRunOutputSnapshots>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RANK_TRACKING_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "sites.seo.rankTracking.trend.get": {
    input: { seoSiteId?: string | undefined; days?: (7) | (28) | (90) | undefined; };
    output: { id: string; days: (7) | (28) | (90); points: Array<{ top3: number; top4to10: number; top11to20: number; top21plus: number; unranked: number; unchecked: number; tracked: number; visibilityScore: number; averagePosition: (number) | (null); checkedDate: string; }>; current: ({ top3: number; top4to10: number; top11to20: number; top21plus: number; unranked: number; unchecked: number; tracked: number; visibilityScore: number; averagePosition: (number) | (null); }) | (null); start: ({ top3: number; top4to10: number; top11to20: number; top21plus: number; unranked: number; unchecked: number; tracked: number; visibilityScore: number; averagePosition: (number) | (null); }) | (null); change: { visibilityScore: (number) | (null); averagePosition: (number) | (null); top10: (number) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RANK_TRACKING_UNAVAILABLE")>;
  };
  "sites.seo.research.funnel.get": {
    input: { seoSiteId?: string | undefined; resultId?: string | undefined; };
    output: { total: number; intents: Array<{ intent: ("informational") | ("navigational") | ("commercial") | ("transactional") | ("unknown"); count: number; volume: number; ideas: Array<SitesSeoResearchFunnelGetOutputIdeas>; }>; scatter: Array<{ keyword: string; searchVolume: number; difficulty: number; intent: ("informational") | ("navigational") | ("commercial") | ("transactional") | ("unknown"); tracked: boolean; }>; buckets: { quickWins: Array<SitesSeoResearchFunnelGetOutputIdeas>; highValue: Array<SitesSeoResearchFunnelGetOutputIdeas>; longShots: Array<SitesSeoResearchFunnelGetOutputIdeas>; lowData: Array<SitesSeoResearchFunnelGetOutputIdeas>; }; tracked: number; id: string; currency: "USD"; resultId: (string) | (null); fetchedAt: (string) | (null); dataAsOfAt: (string) | (null); seeds: Array<string>; costCents: number; costMicroCents: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RESEARCH_NOT_FOUND")>;
  };
  "sites.seo.research.history.get": {
    input: { resultId: string; };
    output: SitesSeoBacklinksOverviewGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_RESEARCH_NOT_FOUND")>;
  };
  "sites.seo.research.history.list": {
    input: { seoSiteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; kind: string; inputs: string; rowCount: number; fetchedAt: string; costCents: number; costMicroCents: number; currency: "USD"; providerPath: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.research.opportunities.get": {
    input: { seoSiteId?: string | undefined; domain: string; competitor?: string | undefined; forceRefresh?: boolean | undefined; locationCode?: number | undefined; languageCode?: string | undefined; };
    output: { id: string; currency: "USD"; competitor: (string) | (null); strikingDistance: Array<{ keywordId: string; keyword: string; device: ("desktop") | ("mobile"); position: number; movement7d: (number) | (null); url: (string) | (null); searchVolume: (number) | (null); }>; competitorGaps: Array<{ keyword: string; competitorPosition: (number) | (null); searchVolume: (number) | (null); url: (string) | (null); intent: ("informational") | ("navigational") | ("commercial") | ("transactional") | ("unknown"); ownPosition: (number) | (null); }>; costCents: (number) | (null); costMicroCents: (number) | (null); fromCache: boolean; fetchedAt: string; dataAsOfAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.serp.competitors.list": {
    input: { forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; locationCode?: number | undefined; languageCode?: string | undefined; keywords: Array<string>; limit?: number | undefined; cursor?: string | undefined; maxResults?: number | undefined; };
    output: { items: Array<({ id: string; researchId: string; }) & (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED") | ("SEO_RESEARCH_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.seo.serp.get": {
    input: { forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; locationCode?: number | undefined; languageCode?: string | undefined; keyword: string; depth?: number | undefined; device?: ("desktop") | ("mobile") | undefined; };
    output: { id: string; items: Array<{ type: (string) | (null); rank: (number) | (null); organicRank: (number) | (null); title: (string) | (null); url: (string) | (null); domain: (string) | (null); description: (string) | (null); etv: (number) | (null); }>; totalCount: number; sourceTotalCount: (number) | (null); costCents: (number) | (null); costMicroCents: (number) | (null); currency: "USD"; fetchedAt: string; dataAsOfAt: string; fromCache: boolean; providerPath: (string) | (null); researchLog: Array<{ kind: string; inputs: (string) | (null); rows: (number) | (null); rendered: (string) | (null); fetchedAt: (string) | (null); costCents: (number) | (null); costMicroCents: (number) | (null); currency: "USD"; }>; failures: Array<{ seed: string; message: string; code: (string) | (null); }>; serpFeatures: Array<string>; depth: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.shareOfVoice.get": {
    input: { seoSiteId?: string | undefined; domain: string; competitors?: Array<string> | undefined; forceRefresh?: boolean | undefined; locationCode?: number | undefined; languageCode?: string | undefined; };
    output: { id: string; keywords: Array<string>; domains: Array<{ domain: string; share: number; averagePosition: (number) | (null); keywordsCount: number; etv: (number) | (null); role: ("own") | ("competitor") | ("other"); }>; own: ({ domain: string; share: number; averagePosition: (number) | (null); keywordsCount: number; etv: (number) | (null); role: ("own") | ("competitor") | ("other"); }) | (null); competitors: Array<{ domain: string; share: number; averagePosition: (number) | (null); keywordsCount: number; etv: (number) | (null); role: ("own") | ("competitor") | ("other"); }>; basis: ("etv") | ("keywords"); items: Array<Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; costCents: (number) | (null); costMicroCents: (number) | (null); currency: "USD"; fetchedAt: string; dataAsOfAt: string; fromCache: boolean; researchResultId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_MARKET_MISSING") | ("SEO_MARKET_LANGUAGE_UNSUPPORTED") | ("SEO_PROVIDER_RATE_LIMITED") | ("SEO_PROVIDER_AUTH_FAILED") | ("SEO_PROVIDER_ERROR") | ("SEO_BILLING_SETTLEMENT_FAILED") | ("AI_QUOTA_EXCEEDED") | ("SEO_RANK_TRACKING_UNAVAILABLE") | ("SEO_RANK_TRACKING_NO_KEYWORDS")>;
  };
  "sites.seo.siteContext.create": {
    input: { name: string; companyId?: string | undefined; websiteUrl?: string | undefined; domain?: string | undefined; targetDomain?: string | undefined; goals?: Array<string> | undefined; competitors?: Array<string> | undefined; brandAliases?: Array<string> | undefined; market?: { locationCode: string; languageCode: string; locationName?: string | undefined; } | undefined; searchConsoleProperty?: { siteUrl: string; integrationId?: string | undefined; } | undefined; analyticsProperty?: { propertyId: string; displayName?: string | undefined; integrationId?: string | undefined; } | undefined; repositoryConnectionId?: string | undefined; origin?: ("account_default") | ("user_selected") | ("legacy_backfill") | undefined; siteId?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoSiteContextCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_SITE_CONTEXT_EXISTS")>;
  };
  "sites.seo.siteContext.get": {
    input: { seoSiteId?: string | undefined; siteId?: string | undefined; };
    output: SitesSeoSiteContextGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_SITE_CONTEXT_NOT_FOUND")>;
  };
  "sites.seo.siteContext.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoSiteContextGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "sites.seo.siteContext.readiness.get": {
    input: { seoSiteId?: string | undefined; requirements?: Array<("website") | ("search_console") | ("analytics") | ("repository")> | undefined; availability?: { searchConsole?: ("connected") | ("missing") | ("disconnected") | ("expired") | ("unverified") | ("unknown") | undefined; analytics?: ("connected") | ("missing") | ("disconnected") | ("expired") | ("unverified") | ("unknown") | undefined; repository?: ("connected") | ("missing") | ("disconnected") | ("expired") | ("unverified") | ("unknown") | undefined; } | undefined; };
    output: { ready: boolean; requirements: Array<("website") | ("search_console") | ("analytics") | ("repository")>; missing: Array<SitesSeoSiteContextGetOutputMissing>; id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_SITE_CONTEXT_NOT_FOUND")>;
  };
  "sites.seo.siteContext.update": {
    input: { seoSiteId: string; expectedRevision: number; name?: string | undefined; companyId?: (string) | (null) | undefined; websiteUrl?: (string) | (null) | undefined; domain?: (string) | (null) | undefined; targetDomain?: (string) | (null) | undefined; goals?: Array<string> | undefined; competitors?: Array<string> | undefined; brandAliases?: Array<string> | undefined; market?: ({ locationCode?: string | undefined; languageCode?: string | undefined; locationName?: (string) | (null) | undefined; }) | (null) | undefined; searchConsoleProperty?: ({ siteUrl?: string | undefined; integrationId?: (string) | (null) | undefined; }) | (null) | undefined; analyticsProperty?: ({ propertyId?: string | undefined; displayName?: (string) | (null) | undefined; integrationId?: (string) | (null) | undefined; }) | (null) | undefined; repositoryConnectionId?: (string) | (null) | undefined; origin?: (("account_default") | ("user_selected") | ("legacy_backfill")) | (null) | undefined; siteId?: (string) | (null) | undefined; automationMode?: ("approve_first") | ("autopilot") | undefined; indexingApiOptIn?: boolean | undefined; publicRoot?: (string) | (null) | undefined; automationPaused?: boolean | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoSiteContextCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_SITE_CONTEXT_NOT_FOUND") | ("SEO_SITE_CONTEXT_CONFLICT") | ("OBJECTIVE_OWNS_SETTING")>;
  };
  "sites.seo.targets.create": {
    input: { seoSiteId?: string | undefined; connectionId: string; publicUrl: string; candidates?: Array<{ publicUrl: string; canonicalUrl?: (string) | (null) | undefined; locale?: (string) | (null) | undefined; sourcePath: string; contentType: ("page") | ("blog_article") | ("technical_fix"); baseSha?: (string) | (null) | undefined; configFingerprint: string; supportedEditActions: Array<("create_article") | ("update_content") | ("update_metadata") | ("technical_fix")>; dynamicRoute?: boolean | undefined; readOnly?: boolean | undefined; supported?: boolean | undefined; }> | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoTargetsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_REPOSITORY_CONNECTION_NOT_FOUND") | ("SEO_REPOSITORY_CONNECTION_UNAVAILABLE") | ("SEO_REPOSITORY_CONNECTION_UNSUPPORTED") | ("SEO_REPOSITORY_CONNECTION_UNVERIFIED") | ("SEO_TARGET_AMBIGUOUS") | ("SEO_TARGET_DYNAMIC_ROUTE") | ("SEO_TARGET_FORBIDDEN_PATH") | ("SEO_TARGET_INVALID_URL") | ("SEO_TARGET_NOT_FOUND") | ("SEO_TARGET_READ_ONLY") | ("SEO_TARGET_REVALIDATION_UNAVAILABLE") | ("SEO_TARGET_SOURCE_NOT_ALLOWED") | ("SEO_TARGET_UNSUPPORTED")>;
  };
  "sites.seo.targets.get": {
    input: { seoSiteId?: string | undefined; targetId: string; };
    output: SitesSeoTargetsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_TARGET_NOT_FOUND") | ("SEO_TARGET_REVALIDATION_UNAVAILABLE") | ("SEO_TARGET_REFRESH_CONFLICT")>;
  };
  "sites.seo.targets.reconcile": {
    input: { seoSiteId: string; limit?: number | undefined; } & { confirm?: true | undefined; };
    output: { seoSiteId: string; connectionId: string; created: Array<{ targetId: string; publicUrl: string; sourcePath: string; }>; alreadyMapped: number; unresolved: Array<{ publicUrl: string; reason: ("no_source") | ("ambiguous_source") | ("source_not_allowed") | ("source_unreadable") | ("unsafe_source"); }>; remaining: number; treeTruncated: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_SITE_CONTEXT_NOT_FOUND") | ("SEO_SITE_REPOSITORY_NOT_LINKED") | ("SEO_REPOSITORY_CONNECTION_NOT_FOUND") | ("SEO_REPOSITORY_CONNECTION_UNAVAILABLE") | ("SEO_REPOSITORY_CONNECTION_UNSUPPORTED") | ("SEO_REPOSITORY_CONNECTION_UNVERIFIED") | ("SEO_TARGET_READ_ONLY") | ("SEO_TARGET_SOURCE_TREE_UNAVAILABLE") | ("SEO_TARGET_SOURCE_NOT_ALLOWED")>;
  };
  "sites.seo.websiteAnalysis.create": {
    input: { websiteUrl?: string | undefined; language?: ("de") | ("en") | undefined; forceRefresh?: boolean | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: SitesSeoWebsiteAnalysisCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WEBSITE_ANALYSIS_UNAVAILABLE") | ("SEO_WEBSITE_MISSING") | ("SEO_WEBSITE_UNREACHABLE") | ("SEO_WEBSITE_ANALYSIS_FAILED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "sites.seo.websiteAnalysis.get": {
    input: { seoSiteId?: string | undefined; };
    output: SitesSeoWebsiteAnalysisCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WEBSITE_ANALYSIS_NOT_FOUND")>;
  };
  "sites.seo.websiteChanges.create": {
    input: { seoSiteId?: string | undefined; targetId?: string | undefined; publicUrl?: string | undefined; structuredEdit?: RepositoriesChangesProposeInputSeoEdit | undefined; connectionId?: string | undefined; action?: ("create_article") | ("update_content") | ("update_metadata") | ("technical_fix") | undefined; articleId?: string | undefined; articleRevision?: number | undefined; articleRevisionId?: (string) | (null) | undefined; goal: string; targetPaths?: Array<string> | undefined; requestPullRequest?: boolean | undefined; evidence?: { targetId?: string | undefined; actionId?: string | undefined; actionAuthorityRevision?: number | undefined; actionFenceToken?: string | undefined; editKinds?: Array<("headline") | ("title") | ("content") | ("internal_link") | ("meta_description") | ("faq") | ("json_ld")> | undefined; baselineId?: (string) | (null) | undefined; evidenceRefs?: Array<string> | undefined; publicUrl?: string | undefined; action?: ("create_article") | ("update_content") | ("update_metadata") | ("technical_fix") | undefined; articleId?: (string) | (null) | undefined; articleRevision?: (number) | (null) | undefined; } | undefined; currentSource?: { baseSha?: (string) | (null) | undefined; configFingerprint?: (string) | (null) | undefined; sourcePath?: (string) | (null) | undefined; readOnly?: boolean | undefined; supported?: boolean | undefined; } | undefined; } & { confirm?: true | undefined; };
    output: { preparedChangeId: string; targetId: string; connectionId: string; repositoryChangeId: string; articleRevisionId: (string) | (null); targetPaths: Array<string>; state: ("queued") | ("running") | ("gate_failed") | ("review_required") | ("cancelled") | ("prepared") | ("failed"); humanRequiredReason: (("review") | ("gate_failure") | ("execution_failure") | ("unsupported") | ("stale_mapping") | ("authority_revoked")) | (null); previewUrl: (string) | (null); pullRequestUrl: (string) | (null); diffUrl: (string) | (null); createdAt: string; updatedAt: string; id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_ARTICLE_REVISION_NOT_APPROVED") | ("SEO_ARTICLE_REVISION_REQUIRED") | ("SEO_BASELINE_REQUIRED") | ("SEO_EDIT_AMBIGUOUS") | ("SEO_EDIT_EVIDENCE_REQUIRED") | ("SEO_EDIT_FORBIDDEN_PATH") | ("SEO_EDIT_LINK_TARGET_REQUIRED") | ("SEO_EDIT_NO_CHANGE") | ("SEO_EDIT_SCOPE_EXPANSION") | ("SEO_EDIT_SEMANTIC_TARGET") | ("SEO_EDIT_STALE_REVISION") | ("SEO_EDIT_TEXT_NOT_APPROVED") | ("SEO_EDIT_UNSUPPORTED_FORMAT") | ("SEO_REPOSITORY_CONNECTION_NOT_FOUND") | ("SEO_REPOSITORY_CONNECTION_UNAVAILABLE") | ("SEO_REPOSITORY_CONNECTION_UNSUPPORTED") | ("SEO_REPOSITORY_CONNECTION_UNVERIFIED") | ("SEO_TARGET_ACTION_UNSUPPORTED") | ("SEO_TARGET_AMBIGUOUS") | ("SEO_TARGET_CONNECTION_MISMATCH") | ("SEO_TARGET_DYNAMIC_ROUTE") | ("SEO_TARGET_NOT_FOUND") | ("SEO_TARGET_READ_ONLY") | ("SEO_TARGET_REFRESH_CONFLICT") | ("SEO_TARGET_REVALIDATION_UNAVAILABLE") | ("SEO_TARGET_SCOPE_EXPANSION") | ("SEO_TARGET_SHARED_TEMPLATE") | ("SEO_TARGET_SOURCE_NOT_ALLOWED") | ("SEO_TARGET_STALE_MAPPING") | ("SEO_TARGET_UNSUPPORTED") | ("SEO_WEBSITE_CHANGE_INVALID") | ("SEO_WEBSITE_CHANGE_UNAVAILABLE") | ("SEO_WEBSITE_EDITING_REQUIRES_GITHUB") | ("SEO_WEBSITE_EXECUTION_ROUTE_REQUIRED")>;
  };
  "sites.seo.work.activity.list": {
    input: { workId: string; seoSiteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoWorkActivityListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WORK_UNAVAILABLE") | ("SEO_WORK_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.seo.work.create": {
    input: { seoSiteId?: string | undefined; title?: string | undefined; goal: string; control?: ("delegated") | ("manual") | undefined; scope?: { targetDomain?: string | undefined; market?: { locationCode: number; languageCode: string; } | undefined; keywordIds?: Array<string> | undefined; promptIds?: Array<string> | undefined; } | undefined; constraints?: { maxMonthlyCostCents: number; allowedOperationIds?: Array<string> | undefined; currency?: "EUR" | undefined; } | undefined; schedule?: { frequency: ("daily") | ("weekly") | ("weekdays") | ("monthly"); localTime: string; timeZone: string; weekDay?: number | undefined; weekDays?: Array<number> | undefined; monthDay?: number | undefined; } | undefined; } & { confirm?: true | undefined; };
    output: { id: string; createdByUserId: string; title: string; goal: string; scope: { targetDomain: (string) | (null); market: ({ locationCode: number; languageCode: string; }) | (null); keywordIds: Array<string>; promptIds: Array<string>; }; constraints: { maxMonthlyCostCents: number; allowedOperationIds: Array<string>; currency: "EUR"; }; control: ("delegated") | ("manual"); status: ("active") | ("paused") | ("blocked") | ("completed") | ("redirected"); revision: number; nextAction: { kind: ("research") | ("measure") | ("review") | ("unsupported"); label: string; operationIds: Array<string>; }; scheduledGoalId: (string) | (null); createdAt: string; updatedAt: string; lastProgressAt: (string) | (null); seoSiteId: string; schedule: ({ frequency: ("daily") | ("weekly") | ("weekdays") | ("monthly"); localTime: string; timeZone: string; weekDay: (number) | (null); weekDays: Array<number>; monthDay: (number) | (null); nextRunAt: string; status: ("active") | ("paused") | ("archived"); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WORK_UNAVAILABLE") | ("SEO_WORK_SCHEDULE_REQUIRES_FLOW") | ("SEO_FLOW_SCHEDULE_UNAVAILABLE") | ("SEO_FLOW_SCHEDULE_FAILED")>;
  };
  "sites.seo.work.evidence.create": {
    input: { workId: string; seoSiteId?: string | undefined; expectedRevision: number; sourceOperationId: string; kind: ("action") | ("measurement") | ("blocker"); executed: boolean; claim?: ("none") | ("improved") | ("declined") | ("unchanged") | undefined; summary: string; observations?: Array<{ metric: string; baselineValue?: number | undefined; currentValue?: number | undefined; targetValue?: number | undefined; unit?: string | undefined; }> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; workId: string; eventId: (string) | (null); sourceOperationId: string; kind: ("action") | ("measurement") | ("blocker"); executed: boolean; claim: ("none") | ("improved") | ("declined") | ("unchanged"); summary: string; observations: Array<{ metric: string; baselineValue: (number) | (null); currentValue: (number) | (null); targetValue: (number) | (null); unit: (string) | (null); }>; recordedAt: string; event: SitesSeoWorkActivityListOutputItems; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WORK_UNAVAILABLE") | ("SEO_WORK_NOT_FOUND") | ("SEO_WORK_MANUAL_CONTROL") | ("SEO_WORK_CONFLICT") | ("SEO_EVIDENCE_OPERATION_INVALID") | ("SEO_EVIDENCE_INVALID")>;
  };
  "sites.seo.work.evidence.list": {
    input: { workId: string; seoSiteId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoWorkEvidenceListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WORK_UNAVAILABLE") | ("SEO_WORK_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.seo.work.get": {
    input: { workId: string; seoSiteId?: string | undefined; };
    output: { id: string; createdByUserId: string; title: string; goal: string; scope: { targetDomain: (string) | (null); market: ({ locationCode: number; languageCode: string; }) | (null); keywordIds: Array<string>; promptIds: Array<string>; }; constraints: { maxMonthlyCostCents: number; allowedOperationIds: Array<string>; currency: "EUR"; }; control: ("delegated") | ("manual"); status: ("active") | ("paused") | ("blocked") | ("completed") | ("redirected"); revision: number; nextAction: { kind: ("research") | ("measure") | ("review") | ("unsupported"); label: string; operationIds: Array<string>; }; scheduledGoalId: (string) | (null); createdAt: string; updatedAt: string; lastProgressAt: (string) | (null); seoSiteId: string; schedule: ({ frequency: ("daily") | ("weekly") | ("weekdays") | ("monthly"); localTime: string; timeZone: string; weekDay: (number) | (null); weekDays: Array<number>; monthDay: (number) | (null); nextRunAt: string; status: ("active") | ("paused") | ("archived"); }) | (null); activityNextCursor: (string) | (null); supportedActions: Array<{ kind: string; }>; unsupportedActions: Array<{ kind: string; }>; events: Array<SitesSeoWorkActivityListOutputItems>; evidence: Array<SitesSeoWorkEvidenceListOutputItems>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WORK_UNAVAILABLE") | ("SEO_WORK_NOT_FOUND")>;
  };
  "sites.seo.work.list": {
    input: { seoSiteId?: string | undefined; status?: ("active") | ("paused") | ("blocked") | ("completed") | ("redirected") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<SitesSeoOverviewGetOutputWork>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WORK_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "sites.seo.work.update": {
    input: { workId: string; seoSiteId?: string | undefined; expectedRevision: number; status?: ("active") | ("paused") | ("blocked") | ("completed") | ("redirected") | undefined; title?: string | undefined; goal?: string | undefined; control?: ("delegated") | ("manual") | undefined; scope?: { targetDomain?: (string) | (null) | undefined; market?: ({ locationCode?: number | undefined; languageCode?: string | undefined; }) | (null) | undefined; keywordIds?: Array<string> | undefined; promptIds?: Array<string> | undefined; } | undefined; constraints?: { maxMonthlyCostCents?: number | undefined; allowedOperationIds?: Array<string> | undefined; currency?: "EUR" | undefined; } | undefined; nextAction?: { kind?: ("research") | ("measure") | ("review") | ("unsupported") | undefined; label?: string | undefined; operationIds?: Array<string> | undefined; } | undefined; summary?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; createdByUserId: string; title: string; goal: string; scope: { targetDomain: (string) | (null); market: ({ locationCode: number; languageCode: string; }) | (null); keywordIds: Array<string>; promptIds: Array<string>; }; constraints: { maxMonthlyCostCents: number; allowedOperationIds: Array<string>; currency: "EUR"; }; control: ("delegated") | ("manual"); status: ("active") | ("paused") | ("blocked") | ("completed") | ("redirected"); revision: number; nextAction: { kind: ("research") | ("measure") | ("review") | ("unsupported"); label: string; operationIds: Array<string>; }; scheduledGoalId: (string) | (null); createdAt: string; updatedAt: string; lastProgressAt: (string) | (null); seoSiteId: string; event: SitesSeoWorkActivityListOutputItems; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SEO_WORK_UNAVAILABLE") | ("SEO_WORK_NOT_FOUND") | ("SEO_WORK_MANUAL_CONTROL") | ("SEO_WORK_CONFLICT") | ("SEO_FLOW_SCHEDULE_NOT_FOUND")>;
  };
  "sites.slots.list": {
    input: { siteId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; kind: ("text") | ("link") | ("image"); group: string; description: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "sites.update": {
    input: { siteId: string; name?: string | undefined; productionBranch?: string | undefined; propertyId?: (string) | (null) | undefined; rootDirectory?: (string) | (null) | undefined; installCommand?: (string) | (null) | undefined; buildCommand?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: SitesAnalyticsDisableOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_ANALYTICS_SITE_NOT_FOUND")>;
  };
  "sites.variables.delete": {
    input: { siteId: string; name: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_ENV_VAR_NOT_FOUND") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.variables.grants.create": {
    input: { siteId: string; name: string; action: ("set") | ("delete"); } & { confirm?: true | undefined; };
    output: { id: string; grant: string; expiresAt: string; request: { method: ("PUT") | ("DELETE"); url: string; headers: { authorization: string; "content-type": "application/json"; }; body: ({ valueField: "value"; maxLength: 5000; }) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_SECRETS_NOT_CONFIGURED") | ("SITE_ENV_VAR_LIMIT_REACHED") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR")>;
  };
  "sites.variables.list": {
    input: { siteId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ name: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("SITE_NOT_FOUND") | ("SITE_HOSTING_NOT_CONFIGURED") | ("SITE_HOSTING_PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
};

export type SitesOperationId = keyof SitesContractMap;

export const sitesOperationIds = [
  "sites.analytics.disable",
  "sites.analytics.enable",
  "sites.audits.create",
  "sites.buildVariables.delete",
  "sites.buildVariables.list",
  "sites.buildVariables.update",
  "sites.capabilities.get",
  "sites.changes.propose",
  "sites.create",
  "sites.delete",
  "sites.deployments.approve",
  "sites.deployments.cancel",
  "sites.deployments.create",
  "sites.deployments.get",
  "sites.deployments.list",
  "sites.deployments.logs.list",
  "sites.deployments.publish",
  "sites.deployments.rollback",
  "sites.domains.create",
  "sites.domains.delete",
  "sites.domains.list",
  "sites.domains.update",
  "sites.domains.verify",
  "sites.get",
  "sites.list",
  "sites.logs.list",
  "sites.migrations.builds.create",
  "sites.migrations.builds.get",
  "sites.migrations.cancel",
  "sites.migrations.crawls.create",
  "sites.migrations.crawls.get",
  "sites.migrations.create",
  "sites.migrations.delete",
  "sites.migrations.estimate",
  "sites.migrations.get",
  "sites.migrations.handOver.run",
  "sites.migrations.list",
  "sites.migrations.ownership.verify",
  "sites.migrations.plans.generate",
  "sites.migrations.plans.get",
  "sites.migrations.plans.update",
  "sites.migrations.publish",
  "sites.migrations.staging.delete",
  "sites.migrations.start",
  "sites.parity.run",
  "sites.parity.visual.run",
  "sites.previews.protection.update",
  "sites.searchConsole.connection.status.get",
  "sites.searchConsole.diagnosis.get",
  "sites.searchConsole.indexingRequests.create",
  "sites.searchConsole.list",
  "sites.searchConsole.performance.get",
  "sites.searchConsole.sitemaps.create",
  "sites.searchConsole.sitemaps.list",
  "sites.searchConsole.urlInspection.get",
  "sites.seo.actions.create",
  "sites.seo.actions.execute",
  "sites.seo.actions.get",
  "sites.seo.actions.list",
  "sites.seo.actions.reconcile",
  "sites.seo.actions.update",
  "sites.seo.ai.answers.generate",
  "sites.seo.ai.answers.propose",
  "sites.seo.ai.answers.verify",
  "sites.seo.ai.improvements.create",
  "sites.seo.ai.improvements.get",
  "sites.seo.ai.keywords.volume.get",
  "sites.seo.ai.mentions.get",
  "sites.seo.ai.offsite.complete",
  "sites.seo.ai.offsite.propose",
  "sites.seo.ai.prompts.create",
  "sites.seo.ai.prompts.delete",
  "sites.seo.ai.prompts.estimate",
  "sites.seo.ai.prompts.list",
  "sites.seo.ai.prompts.run",
  "sites.seo.ai.prompts.runs.get",
  "sites.seo.ai.prompts.schedule.get",
  "sites.seo.ai.prompts.schedule.update",
  "sites.seo.ai.prompts.snapshots.list",
  "sites.seo.ai.prompts.suggestions.list",
  "sites.seo.ai.visibilityMatrix.get",
  "sites.seo.articles.approve",
  "sites.seo.articles.create",
  "sites.seo.articles.generate",
  "sites.seo.articles.generateRevision",
  "sites.seo.articles.get",
  "sites.seo.articles.list",
  "sites.seo.articles.update",
  "sites.seo.auditFindings.assign",
  "sites.seo.auditFindings.deferrals.create",
  "sites.seo.auditFindings.dismissals.create",
  "sites.seo.auditFindings.get",
  "sites.seo.auditFindings.list",
  "sites.seo.auditFindings.summary.get",
  "sites.seo.audits.create",
  "sites.seo.audits.get",
  "sites.seo.audits.list",
  "sites.seo.audits.run",
  "sites.seo.backlinks.overview.get",
  "sites.seo.backlinks.referringDomains.list",
  "sites.seo.connection.status.get",
  "sites.seo.content.get",
  "sites.seo.costHints.get",
  "sites.seo.crmOutcomes.import",
  "sites.seo.domain.overview.get",
  "sites.seo.domain.rankedKeywords.list",
  "sites.seo.indexCoverage.get",
  "sites.seo.indexCoverage.scheduleRechecks",
  "sites.seo.indexCoverage.submit",
  "sites.seo.indexCoverage.update",
  "sites.seo.indexNow.create",
  "sites.seo.indexNow.verify",
  "sites.seo.insights.generate",
  "sites.seo.inspections.run",
  "sites.seo.inventory.reconcile",
  "sites.seo.keywords.metrics.get",
  "sites.seo.keywords.search",
  "sites.seo.livePages.verify",
  "sites.seo.local.gridRuns.create",
  "sites.seo.local.gridRuns.estimate",
  "sites.seo.local.gridRuns.get",
  "sites.seo.local.gridRuns.list",
  "sites.seo.local.gridRuns.reconcile",
  "sites.seo.local.keywords.create",
  "sites.seo.local.keywords.delete",
  "sites.seo.local.locations.create",
  "sites.seo.local.locations.delete",
  "sites.seo.local.locations.list",
  "sites.seo.local.locations.update",
  "sites.seo.market.update",
  "sites.seo.opportunities.assign",
  "sites.seo.opportunities.create",
  "sites.seo.opportunities.delete",
  "sites.seo.opportunities.generate",
  "sites.seo.opportunities.generatePages",
  "sites.seo.opportunities.get",
  "sites.seo.opportunities.keyword.assign",
  "sites.seo.opportunities.list",
  "sites.seo.opportunities.update",
  "sites.seo.opportunityPlans.update",
  "sites.seo.outcomeEvents.import",
  "sites.seo.outcomes.create",
  "sites.seo.outcomes.list",
  "sites.seo.overview.get",
  "sites.seo.pages.get",
  "sites.seo.pages.list",
  "sites.seo.pages.reconcileDiagnosis",
  "sites.seo.pages.summary.get",
  "sites.seo.pages.update",
  "sites.seo.pageSpeed.checks.create",
  "sites.seo.pageSpeed.checks.estimate",
  "sites.seo.pageSpeed.checks.list",
  "sites.seo.pageSpeed.checks.update",
  "sites.seo.pageSpeed.results.list",
  "sites.seo.performance.comparisons.create",
  "sites.seo.performance.observations.import",
  "sites.seo.performance.observations.list",
  "sites.seo.plans.get",
  "sites.seo.plans.list",
  "sites.seo.plans.propose",
  "sites.seo.plans.run",
  "sites.seo.publications.create",
  "sites.seo.publications.get",
  "sites.seo.publications.list",
  "sites.seo.publications.reconcile",
  "sites.seo.publications.verify",
  "sites.seo.rankTracking.estimate",
  "sites.seo.rankTracking.keywords.create",
  "sites.seo.rankTracking.keywords.delete",
  "sites.seo.rankTracking.keywords.get",
  "sites.seo.rankTracking.keywords.import",
  "sites.seo.rankTracking.keywords.list",
  "sites.seo.rankTracking.overview.get",
  "sites.seo.rankTracking.run",
  "sites.seo.rankTracking.runs.get",
  "sites.seo.rankTracking.schedule.get",
  "sites.seo.rankTracking.schedule.update",
  "sites.seo.rankTracking.snapshots.list",
  "sites.seo.rankTracking.trend.get",
  "sites.seo.research.funnel.get",
  "sites.seo.research.history.get",
  "sites.seo.research.history.list",
  "sites.seo.research.opportunities.get",
  "sites.seo.serp.competitors.list",
  "sites.seo.serp.get",
  "sites.seo.shareOfVoice.get",
  "sites.seo.siteContext.create",
  "sites.seo.siteContext.get",
  "sites.seo.siteContext.list",
  "sites.seo.siteContext.readiness.get",
  "sites.seo.siteContext.update",
  "sites.seo.targets.create",
  "sites.seo.targets.get",
  "sites.seo.targets.reconcile",
  "sites.seo.websiteAnalysis.create",
  "sites.seo.websiteAnalysis.get",
  "sites.seo.websiteChanges.create",
  "sites.seo.work.activity.list",
  "sites.seo.work.create",
  "sites.seo.work.evidence.create",
  "sites.seo.work.evidence.list",
  "sites.seo.work.get",
  "sites.seo.work.list",
  "sites.seo.work.update",
  "sites.slots.list",
  "sites.update",
  "sites.variables.delete",
  "sites.variables.grants.create",
  "sites.variables.list",
] as const satisfies readonly SitesOperationId[];

export const sitesOperationMetadata: Readonly<Record<SitesOperationId, PublicApiOperationMetadata>> = {
  "sites.analytics.disable": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesAnalyticsDisable",
    contractUri: "moreflow://operations/sites.analytics.disable/contract",
    outputSchemaUri: "moreflow://operations/sites.analytics.disable/output-schema",
    errors: declaredErrors("sites.analytics.disable", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1426,1427])
  },
  "sites.analytics.enable": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesAnalyticsEnable",
    contractUri: "moreflow://operations/sites.analytics.enable/contract",
    outputSchemaUri: "moreflow://operations/sites.analytics.enable/output-schema",
    errors: declaredErrors("sites.analytics.enable", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1428,1429,1430,1426,1427])
  },
  "sites.audits.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesAuditsCreate",
    contractUri: "moreflow://operations/sites.audits.create/contract",
    outputSchemaUri: "moreflow://operations/sites.audits.create/output-schema",
    errors: declaredErrors("sites.audits.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1431,1432])
  },
  "sites.buildVariables.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesBuildVariablesDelete",
    contractUri: "moreflow://operations/sites.buildVariables.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.buildVariables.delete/output-schema",
    errors: declaredErrors("sites.buildVariables.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1433])
  },
  "sites.buildVariables.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesBuildVariablesList",
    contractUri: "moreflow://operations/sites.buildVariables.list/contract",
    outputSchemaUri: "moreflow://operations/sites.buildVariables.list/output-schema",
    errors: declaredErrors("sites.buildVariables.list", [0,1,2,3,4,5,6,7,8,9,10,11,1425,1434])
  },
  "sites.buildVariables.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesBuildVariablesUpdate",
    contractUri: "moreflow://operations/sites.buildVariables.update/contract",
    outputSchemaUri: "moreflow://operations/sites.buildVariables.update/output-schema",
    errors: declaredErrors("sites.buildVariables.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1435,1436])
  },
  "sites.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesCapabilitiesGet",
    contractUri: "moreflow://operations/sites.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/sites.capabilities.get/output-schema",
    errors: declaredErrors("sites.capabilities.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "sites.changes.propose": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesChangesPropose",
    contractUri: "moreflow://operations/sites.changes.propose/contract",
    outputSchemaUri: "moreflow://operations/sites.changes.propose/output-schema",
    errors: declaredErrors("sites.changes.propose", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1437,1438,1439,1440,1356,1357,1358,1359,1360,1361,1353,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375])
  },
  "sites.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesCreate",
    contractUri: "moreflow://operations/sites.create/contract",
    outputSchemaUri: "moreflow://operations/sites.create/output-schema",
    errors: declaredErrors("sites.create", [0,1,2,3,12,4,5,6,13,14,8,9,10,11,1441,1442,1443,1444,1445])
  },
  "sites.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDelete",
    contractUri: "moreflow://operations/sites.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.delete/output-schema",
    errors: declaredErrors("sites.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1446,1426,1427])
  },
  "sites.deployments.approve": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDeploymentsApprove",
    contractUri: "moreflow://operations/sites.deployments.approve/contract",
    outputSchemaUri: "moreflow://operations/sites.deployments.approve/output-schema",
    errors: declaredErrors("sites.deployments.approve", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1425,1447,1448])
  },
  "sites.deployments.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDeploymentsCancel",
    contractUri: "moreflow://operations/sites.deployments.cancel/contract",
    outputSchemaUri: "moreflow://operations/sites.deployments.cancel/output-schema",
    errors: declaredErrors("sites.deployments.cancel", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1447,1449,1450])
  },
  "sites.deployments.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDeploymentsCreate",
    contractUri: "moreflow://operations/sites.deployments.create/contract",
    outputSchemaUri: "moreflow://operations/sites.deployments.create/output-schema",
    errors: declaredErrors("sites.deployments.create", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1451])
  },
  "sites.deployments.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesDeploymentsGet",
    contractUri: "moreflow://operations/sites.deployments.get/contract",
    outputSchemaUri: "moreflow://operations/sites.deployments.get/output-schema",
    errors: declaredErrors("sites.deployments.get", [0,1,2,3,4,5,6,7,8,9,10,11,1425,1447])
  },
  "sites.deployments.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesDeploymentsList",
    contractUri: "moreflow://operations/sites.deployments.list/contract",
    outputSchemaUri: "moreflow://operations/sites.deployments.list/output-schema",
    errors: declaredErrors("sites.deployments.list", [0,1,2,3,4,5,6,7,8,9,10,11,1425,19])
  },
  "sites.deployments.logs.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesDeploymentsLogsList",
    contractUri: "moreflow://operations/sites.deployments.logs.list/contract",
    outputSchemaUri: "moreflow://operations/sites.deployments.logs.list/output-schema",
    errors: declaredErrors("sites.deployments.logs.list", [0,1,2,3,4,5,6,7,8,9,10,11,1425,1447,1452])
  },
  "sites.deployments.publish": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDeploymentsPublish",
    contractUri: "moreflow://operations/sites.deployments.publish/contract",
    outputSchemaUri: "moreflow://operations/sites.deployments.publish/output-schema",
    errors: declaredErrors("sites.deployments.publish", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1447,1453,1451,1426,1427])
  },
  "sites.deployments.rollback": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDeploymentsRollback",
    contractUri: "moreflow://operations/sites.deployments.rollback/contract",
    outputSchemaUri: "moreflow://operations/sites.deployments.rollback/output-schema",
    errors: declaredErrors("sites.deployments.rollback", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1447,1453,1451,1426,1427,1454])
  },
  "sites.domains.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDomainsCreate",
    contractUri: "moreflow://operations/sites.domains.create/contract",
    outputSchemaUri: "moreflow://operations/sites.domains.create/output-schema",
    errors: declaredErrors("sites.domains.create", [0,2,3,4,5,6,13,14,7,8,9,10,11,1425,1455,1456,1457,1458,1459,1460,1461,1451,1426,1427])
  },
  "sites.domains.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDomainsDelete",
    contractUri: "moreflow://operations/sites.domains.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.domains.delete/output-schema",
    errors: declaredErrors("sites.domains.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1462,1426,1427])
  },
  "sites.domains.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesDomainsList",
    contractUri: "moreflow://operations/sites.domains.list/contract",
    outputSchemaUri: "moreflow://operations/sites.domains.list/output-schema",
    errors: declaredErrors("sites.domains.list", [0,1,2,3,4,5,6,7,8,9,10,11,1425,19])
  },
  "sites.domains.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDomainsUpdate",
    contractUri: "moreflow://operations/sites.domains.update/contract",
    outputSchemaUri: "moreflow://operations/sites.domains.update/output-schema",
    errors: declaredErrors("sites.domains.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1462,1463,1464,1426,1427])
  },
  "sites.domains.verify": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesDomainsVerify",
    contractUri: "moreflow://operations/sites.domains.verify/contract",
    outputSchemaUri: "moreflow://operations/sites.domains.verify/output-schema",
    errors: declaredErrors("sites.domains.verify", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1462,1426,1427])
  },
  "sites.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesGet",
    contractUri: "moreflow://operations/sites.get/contract",
    outputSchemaUri: "moreflow://operations/sites.get/output-schema",
    errors: declaredErrors("sites.get", [0,1,2,3,4,5,6,7,8,9,10,11,1425])
  },
  "sites.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesList",
    contractUri: "moreflow://operations/sites.list/contract",
    outputSchemaUri: "moreflow://operations/sites.list/output-schema",
    errors: declaredErrors("sites.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.logs.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesLogsList",
    contractUri: "moreflow://operations/sites.logs.list/contract",
    outputSchemaUri: "moreflow://operations/sites.logs.list/output-schema",
    errors: declaredErrors("sites.logs.list", [0,1,2,3,4,5,6,7,8,9,10,11,1425,1426,1427,1465,1466,1434])
  },
  "sites.migrations.builds.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsBuildsCreate",
    contractUri: "moreflow://operations/sites.migrations.builds.create/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.builds.create/output-schema",
    errors: declaredErrors("sites.migrations.builds.create", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476])
  },
  "sites.migrations.builds.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesMigrationsBuildsGet",
    contractUri: "moreflow://operations/sites.migrations.builds.get/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.builds.get/output-schema",
    errors: declaredErrors("sites.migrations.builds.get", [0,2,3,4,5,6,7,8,9,10,11,1467,1477])
  },
  "sites.migrations.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsCancel",
    contractUri: "moreflow://operations/sites.migrations.cancel/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.cancel/output-schema",
    errors: declaredErrors("sites.migrations.cancel", [0,2,3,4,5,6,13,14,7,8,9,10,11,1467,1468,1478])
  },
  "sites.migrations.crawls.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsCrawlsCreate",
    contractUri: "moreflow://operations/sites.migrations.crawls.create/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.crawls.create/output-schema",
    errors: declaredErrors("sites.migrations.crawls.create", [0,2,3,4,5,6,13,14,7,8,9,10,11,1467,1468,1469,1479,1480,1481,1482])
  },
  "sites.migrations.crawls.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesMigrationsCrawlsGet",
    contractUri: "moreflow://operations/sites.migrations.crawls.get/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.crawls.get/output-schema",
    errors: declaredErrors("sites.migrations.crawls.get", [0,2,3,4,5,6,7,8,9,10,11,1467,1483])
  },
  "sites.migrations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsCreate",
    contractUri: "moreflow://operations/sites.migrations.create/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.create/output-schema",
    errors: declaredErrors("sites.migrations.create", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1467,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493])
  },
  "sites.migrations.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsDelete",
    contractUri: "moreflow://operations/sites.migrations.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.delete/output-schema",
    errors: declaredErrors("sites.migrations.delete", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1467,1468,1494])
  },
  "sites.migrations.estimate": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesMigrationsEstimate",
    contractUri: "moreflow://operations/sites.migrations.estimate/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.estimate/output-schema",
    errors: declaredErrors("sites.migrations.estimate", [0,3,4,5,6,7,8,9,10,11,1467,1495,1496,1468,1470])
  },
  "sites.migrations.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesMigrationsGet",
    contractUri: "moreflow://operations/sites.migrations.get/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.get/output-schema",
    errors: declaredErrors("sites.migrations.get", [0,2,3,4,5,6,7,8,9,10,11,1467,1468])
  },
  "sites.migrations.handOver.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsHandOverRun",
    contractUri: "moreflow://operations/sites.migrations.handOver.run/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.handOver.run/output-schema",
    errors: declaredErrors("sites.migrations.handOver.run", [0,2,3,12,4,5,6,13,14,7,9,10,11,1497,1468,1469,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511])
  },
  "sites.migrations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesMigrationsList",
    contractUri: "moreflow://operations/sites.migrations.list/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.list/output-schema",
    errors: declaredErrors("sites.migrations.list", [0,2,3,4,5,6,7,8,9,10,11,1467,19])
  },
  "sites.migrations.ownership.verify": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsOwnershipVerify",
    contractUri: "moreflow://operations/sites.migrations.ownership.verify/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.ownership.verify/output-schema",
    errors: declaredErrors("sites.migrations.ownership.verify", [0,2,3,4,5,6,13,14,7,8,9,10,11,1467,1468,1512])
  },
  "sites.migrations.plans.generate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsPlansGenerate",
    contractUri: "moreflow://operations/sites.migrations.plans.generate/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.plans.generate/output-schema",
    errors: declaredErrors("sites.migrations.plans.generate", [0,3,4,5,6,13,14,7,8,9,10,11,1467,1468,1483,1513,1514,1470,1515,1516,1517,1518])
  },
  "sites.migrations.plans.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesMigrationsPlansGet",
    contractUri: "moreflow://operations/sites.migrations.plans.get/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.plans.get/output-schema",
    errors: declaredErrors("sites.migrations.plans.get", [0,2,3,4,5,6,7,8,9,10,11,1467,1519])
  },
  "sites.migrations.plans.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsPlansUpdate",
    contractUri: "moreflow://operations/sites.migrations.plans.update/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.plans.update/output-schema",
    errors: declaredErrors("sites.migrations.plans.update", [0,2,3,4,5,6,13,14,7,8,9,10,11,1467,1468,1519,1520,1521])
  },
  "sites.migrations.publish": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsPublish",
    contractUri: "moreflow://operations/sites.migrations.publish/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.publish/output-schema",
    errors: declaredErrors("sites.migrations.publish", [0,2,3,4,5,6,13,14,7,8,9,10,11,1467,1468,1469,1522,1523,1524,1525,1526,1527,1528,1529,1530,1460,1531,1532,1458,1533,1426,1427])
  },
  "sites.migrations.staging.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsStagingDelete",
    contractUri: "moreflow://operations/sites.migrations.staging.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.staging.delete/output-schema",
    errors: declaredErrors("sites.migrations.staging.delete", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1467,1468,1534,1535])
  },
  "sites.migrations.start": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesMigrationsStart",
    contractUri: "moreflow://operations/sites.migrations.start/contract",
    outputSchemaUri: "moreflow://operations/sites.migrations.start/output-schema",
    errors: declaredErrors("sites.migrations.start", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1467,1468,1469,1536,1478,1537,1538])
  },
  "sites.parity.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesParityRun",
    contractUri: "moreflow://operations/sites.parity.run/contract",
    outputSchemaUri: "moreflow://operations/sites.parity.run/output-schema",
    errors: declaredErrors("sites.parity.run", [0,2,3,4,5,6,13,14,7,8,9,10,11,1425,1539,1540,1541,1542,1543,1544,1545])
  },
  "sites.parity.visual.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesParityVisualRun",
    contractUri: "moreflow://operations/sites.parity.visual.run/contract",
    outputSchemaUri: "moreflow://operations/sites.parity.visual.run/output-schema",
    errors: declaredErrors("sites.parity.visual.run", [0,2,3,4,5,6,13,14,7,8,9,10,11,1425,1539,1540,1541,1542,1543,1546,1547,1548,1545])
  },
  "sites.previews.protection.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesPreviewsProtectionUpdate",
    contractUri: "moreflow://operations/sites.previews.protection.update/contract",
    outputSchemaUri: "moreflow://operations/sites.previews.protection.update/output-schema",
    errors: declaredErrors("sites.previews.protection.update", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1549,1451,1426,1427])
  },
  "sites.searchConsole.connection.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSearchConsoleConnectionStatusGet",
    contractUri: "moreflow://operations/sites.searchConsole.connection.status.get/contract",
    outputSchemaUri: "moreflow://operations/sites.searchConsole.connection.status.get/output-schema",
    errors: declaredErrors("sites.searchConsole.connection.status.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "sites.searchConsole.diagnosis.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSearchConsoleDiagnosisGet",
    contractUri: "moreflow://operations/sites.searchConsole.diagnosis.get/contract",
    outputSchemaUri: "moreflow://operations/sites.searchConsole.diagnosis.get/output-schema",
    errors: declaredErrors("sites.searchConsole.diagnosis.get", [0,1,2,3,4,5,6,7,8,9,10,11,1550,1551,1552,1553,1554,1555])
  },
  "sites.searchConsole.indexingRequests.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSearchConsoleIndexingRequestsCreate",
    contractUri: "moreflow://operations/sites.searchConsole.indexingRequests.create/contract",
    outputSchemaUri: "moreflow://operations/sites.searchConsole.indexingRequests.create/output-schema",
    errors: declaredErrors("sites.searchConsole.indexingRequests.create", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1556])
  },
  "sites.searchConsole.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSearchConsoleList",
    contractUri: "moreflow://operations/sites.searchConsole.list/contract",
    outputSchemaUri: "moreflow://operations/sites.searchConsole.list/output-schema",
    errors: declaredErrors("sites.searchConsole.list", [0,1,2,3,4,5,6,7,8,9,10,11,1550,1551,1553,1557,1555,19])
  },
  "sites.searchConsole.performance.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSearchConsolePerformanceGet",
    contractUri: "moreflow://operations/sites.searchConsole.performance.get/contract",
    outputSchemaUri: "moreflow://operations/sites.searchConsole.performance.get/output-schema",
    errors: declaredErrors("sites.searchConsole.performance.get", [0,1,2,3,4,5,6,7,8,9,10,11,1550,1551,1552,1553,1554,1555])
  },
  "sites.searchConsole.sitemaps.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSearchConsoleSitemapsCreate",
    contractUri: "moreflow://operations/sites.searchConsole.sitemaps.create/contract",
    outputSchemaUri: "moreflow://operations/sites.searchConsole.sitemaps.create/output-schema",
    errors: declaredErrors("sites.searchConsole.sitemaps.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1558,1559,1560,1561,1562,1563,1564,1565])
  },
  "sites.searchConsole.sitemaps.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSearchConsoleSitemapsList",
    contractUri: "moreflow://operations/sites.searchConsole.sitemaps.list/contract",
    outputSchemaUri: "moreflow://operations/sites.searchConsole.sitemaps.list/output-schema",
    errors: declaredErrors("sites.searchConsole.sitemaps.list", [0,1,2,3,4,5,6,7,8,9,10,11,1550,1551,1552,1553,1554,1555,19])
  },
  "sites.searchConsole.urlInspection.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSearchConsoleUrlInspectionGet",
    contractUri: "moreflow://operations/sites.searchConsole.urlInspection.get/contract",
    outputSchemaUri: "moreflow://operations/sites.searchConsole.urlInspection.get/output-schema",
    errors: declaredErrors("sites.searchConsole.urlInspection.get", [0,1,2,3,4,5,6,7,8,9,10,11,1550,1551,1552,1553,1554,1555,1566])
  },
  "sites.seo.actions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoActionsCreate",
    contractUri: "moreflow://operations/sites.seo.actions.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.actions.create/output-schema",
    errors: declaredErrors("sites.seo.actions.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1567,1568,1569])
  },
  "sites.seo.actions.execute": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoActionsExecute",
    contractUri: "moreflow://operations/sites.seo.actions.execute/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.actions.execute/output-schema",
    errors: declaredErrors("sites.seo.actions.execute", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592])
  },
  "sites.seo.actions.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoActionsGet",
    contractUri: "moreflow://operations/sites.seo.actions.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.actions.get/output-schema",
    errors: declaredErrors("sites.seo.actions.get", [0,1,2,3,4,5,6,7,8,9,10,11,1593,1594,1595,1596,1597,1598])
  },
  "sites.seo.actions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoActionsList",
    contractUri: "moreflow://operations/sites.seo.actions.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.actions.list/output-schema",
    errors: declaredErrors("sites.seo.actions.list", [0,1,2,3,4,5,6,7,8,9,10,11,19,1594,1595,1596,1597])
  },
  "sites.seo.actions.reconcile": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoActionsReconcile",
    contractUri: "moreflow://operations/sites.seo.actions.reconcile/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.actions.reconcile/output-schema",
    errors: declaredErrors("sites.seo.actions.reconcile", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1599,1600,1601,1602,1603,1604])
  },
  "sites.seo.actions.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoActionsUpdate",
    contractUri: "moreflow://operations/sites.seo.actions.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.actions.update/output-schema",
    errors: declaredErrors("sites.seo.actions.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1567,1568,1569,1598,1605,1606,1607])
  },
  "sites.seo.ai.answers.generate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiAnswersGenerate",
    contractUri: "moreflow://operations/sites.seo.ai.answers.generate/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.answers.generate/output-schema",
    errors: declaredErrors("sites.seo.ai.answers.generate", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1608,1609,1610,1611])
  },
  "sites.seo.ai.answers.propose": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiAnswersPropose",
    contractUri: "moreflow://operations/sites.seo.ai.answers.propose/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.answers.propose/output-schema",
    errors: declaredErrors("sites.seo.ai.answers.propose", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1608,1612,1613,1614,1615,1616])
  },
  "sites.seo.ai.answers.verify": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiAnswersVerify",
    contractUri: "moreflow://operations/sites.seo.ai.answers.verify/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.answers.verify/output-schema",
    errors: declaredErrors("sites.seo.ai.answers.verify", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1617,1618,1619,1620,1621])
  },
  "sites.seo.ai.improvements.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiImprovementsCreate",
    contractUri: "moreflow://operations/sites.seo.ai.improvements.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.improvements.create/output-schema",
    errors: declaredErrors("sites.seo.ai.improvements.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11])
  },
  "sites.seo.ai.improvements.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAiImprovementsGet",
    contractUri: "moreflow://operations/sites.seo.ai.improvements.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.improvements.get/output-schema",
    errors: declaredErrors("sites.seo.ai.improvements.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "sites.seo.ai.keywords.volume.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAiKeywordsVolumeGet",
    contractUri: "moreflow://operations/sites.seo.ai.keywords.volume.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.keywords.volume.get/output-schema",
    errors: declaredErrors("sites.seo.ai.keywords.volume.get", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628])
  },
  "sites.seo.ai.mentions.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAiMentionsGet",
    contractUri: "moreflow://operations/sites.seo.ai.mentions.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.mentions.get/output-schema",
    errors: declaredErrors("sites.seo.ai.mentions.get", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628])
  },
  "sites.seo.ai.offsite.complete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiOffsiteComplete",
    contractUri: "moreflow://operations/sites.seo.ai.offsite.complete/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.offsite.complete/output-schema",
    errors: declaredErrors("sites.seo.ai.offsite.complete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1617,1629,1630,1631])
  },
  "sites.seo.ai.offsite.propose": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiOffsitePropose",
    contractUri: "moreflow://operations/sites.seo.ai.offsite.propose/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.offsite.propose/output-schema",
    errors: declaredErrors("sites.seo.ai.offsite.propose", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1608,1612,1632,1614,1633,1616])
  },
  "sites.seo.ai.prompts.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiPromptsCreate",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.create/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1634])
  },
  "sites.seo.ai.prompts.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiPromptsDelete",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.delete/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1634])
  },
  "sites.seo.ai.prompts.estimate": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAiPromptsEstimate",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.estimate/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.estimate/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.estimate", [0,1,2,3,4,5,6,7,8,9,10,11,1634])
  },
  "sites.seo.ai.prompts.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoAiPromptsList",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.list/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.list", [0,1,2,3,4,5,6,7,8,9,10,11,1634,19])
  },
  "sites.seo.ai.prompts.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiPromptsRun",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.run/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.run/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.run", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628,1634,1635,1636,1637,1638])
  },
  "sites.seo.ai.prompts.runs.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAiPromptsRunsGet",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.runs.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.runs.get/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.runs.get", [0,1,2,3,4,5,6,7,8,9,10,11,1639])
  },
  "sites.seo.ai.prompts.schedule.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAiPromptsScheduleGet",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.schedule.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.schedule.get/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.schedule.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "sites.seo.ai.prompts.schedule.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAiPromptsScheduleUpdate",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.schedule.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.schedule.update/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.schedule.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1634,1640])
  },
  "sites.seo.ai.prompts.snapshots.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoAiPromptsSnapshotsList",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.snapshots.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.snapshots.list/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.snapshots.list", [0,1,2,3,4,5,6,7,8,9,10,11,1634,19])
  },
  "sites.seo.ai.prompts.suggestions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoAiPromptsSuggestionsList",
    contractUri: "moreflow://operations/sites.seo.ai.prompts.suggestions.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.prompts.suggestions.list/output-schema",
    errors: declaredErrors("sites.seo.ai.prompts.suggestions.list", [0,1,2,3,4,5,6,7,8,9,10,11,1634,19])
  },
  "sites.seo.ai.visibilityMatrix.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAiVisibilityMatrixGet",
    contractUri: "moreflow://operations/sites.seo.ai.visibilityMatrix.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.ai.visibilityMatrix.get/output-schema",
    errors: declaredErrors("sites.seo.ai.visibilityMatrix.get", [0,1,2,3,4,5,6,7,8,9,10,11,1634])
  },
  "sites.seo.articles.approve": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoArticlesApprove",
    contractUri: "moreflow://operations/sites.seo.articles.approve/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.articles.approve/output-schema",
    errors: declaredErrors("sites.seo.articles.approve", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1641,1642])
  },
  "sites.seo.articles.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoArticlesCreate",
    contractUri: "moreflow://operations/sites.seo.articles.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.articles.create/output-schema",
    errors: declaredErrors("sites.seo.articles.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1643,1644,1645,1646,1642])
  },
  "sites.seo.articles.generate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoArticlesGenerate",
    contractUri: "moreflow://operations/sites.seo.articles.generate/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.articles.generate/output-schema",
    errors: declaredErrors("sites.seo.articles.generate", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1643,1647,1648,1649,1644,1645,1646,1642])
  },
  "sites.seo.articles.generateRevision": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoArticlesGenerateRevision",
    contractUri: "moreflow://operations/sites.seo.articles.generateRevision/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.articles.generateRevision/output-schema",
    errors: declaredErrors("sites.seo.articles.generateRevision", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1644,1645,1646,1650,1651,1652,1641,1642])
  },
  "sites.seo.articles.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoArticlesGet",
    contractUri: "moreflow://operations/sites.seo.articles.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.articles.get/output-schema",
    errors: declaredErrors("sites.seo.articles.get", [0,1,2,3,4,5,6,7,8,9,10,11,1646])
  },
  "sites.seo.articles.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoArticlesList",
    contractUri: "moreflow://operations/sites.seo.articles.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.articles.list/output-schema",
    errors: declaredErrors("sites.seo.articles.list", [0,1,2,3,4,5,6,7,8,9,10,11,1653])
  },
  "sites.seo.articles.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoArticlesUpdate",
    contractUri: "moreflow://operations/sites.seo.articles.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.articles.update/output-schema",
    errors: declaredErrors("sites.seo.articles.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1644,1645,1646,1642])
  },
  "sites.seo.auditFindings.assign": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAuditFindingsAssign",
    contractUri: "moreflow://operations/sites.seo.auditFindings.assign/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.auditFindings.assign/output-schema",
    errors: declaredErrors("sites.seo.auditFindings.assign", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1654,1655,1656,1657,1658])
  },
  "sites.seo.auditFindings.deferrals.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAuditFindingsDeferralsCreate",
    contractUri: "moreflow://operations/sites.seo.auditFindings.deferrals.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.auditFindings.deferrals.create/output-schema",
    errors: declaredErrors("sites.seo.auditFindings.deferrals.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1659,1656])
  },
  "sites.seo.auditFindings.dismissals.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAuditFindingsDismissalsCreate",
    contractUri: "moreflow://operations/sites.seo.auditFindings.dismissals.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.auditFindings.dismissals.create/output-schema",
    errors: declaredErrors("sites.seo.auditFindings.dismissals.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1659,1656])
  },
  "sites.seo.auditFindings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAuditFindingsGet",
    contractUri: "moreflow://operations/sites.seo.auditFindings.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.auditFindings.get/output-schema",
    errors: declaredErrors("sites.seo.auditFindings.get", [0,1,2,3,4,5,6,7,8,9,10,11,1660,1656])
  },
  "sites.seo.auditFindings.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoAuditFindingsList",
    contractUri: "moreflow://operations/sites.seo.auditFindings.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.auditFindings.list/output-schema",
    errors: declaredErrors("sites.seo.auditFindings.list", [0,1,2,3,4,5,6,7,8,9,10,11,1653])
  },
  "sites.seo.auditFindings.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAuditFindingsSummaryGet",
    contractUri: "moreflow://operations/sites.seo.auditFindings.summary.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.auditFindings.summary.get/output-schema",
    errors: declaredErrors("sites.seo.auditFindings.summary.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "sites.seo.audits.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAuditsCreate",
    contractUri: "moreflow://operations/sites.seo.audits.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.audits.create/output-schema",
    errors: declaredErrors("sites.seo.audits.create", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,1661,1662,1663,1664,1665,1666,1667])
  },
  "sites.seo.audits.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoAuditsGet",
    contractUri: "moreflow://operations/sites.seo.audits.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.audits.get/output-schema",
    errors: declaredErrors("sites.seo.audits.get", [0,1,2,3,4,5,6,7,8,9,10,11,1663])
  },
  "sites.seo.audits.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoAuditsList",
    contractUri: "moreflow://operations/sites.seo.audits.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.audits.list/output-schema",
    errors: declaredErrors("sites.seo.audits.list", [0,1,2,3,4,5,6,7,8,9,10,11,1653])
  },
  "sites.seo.audits.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoAuditsRun",
    contractUri: "moreflow://operations/sites.seo.audits.run/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.audits.run/output-schema",
    errors: declaredErrors("sites.seo.audits.run", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1657,1663,1664,1665,1666,1667])
  },
  "sites.seo.backlinks.overview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoBacklinksOverviewGet",
    contractUri: "moreflow://operations/sites.seo.backlinks.overview.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.backlinks.overview.get/output-schema",
    errors: declaredErrors("sites.seo.backlinks.overview.get", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628])
  },
  "sites.seo.backlinks.referringDomains.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoBacklinksReferringDomainsList",
    contractUri: "moreflow://operations/sites.seo.backlinks.referringDomains.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.backlinks.referringDomains.list/output-schema",
    errors: declaredErrors("sites.seo.backlinks.referringDomains.list", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628,1668,1669])
  },
  "sites.seo.connection.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoConnectionStatusGet",
    contractUri: "moreflow://operations/sites.seo.connection.status.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.connection.status.get/output-schema",
    errors: declaredErrors("sites.seo.connection.status.get", [2,3,4,5,6,7,8,9,10,11,1670,1671])
  },
  "sites.seo.content.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoContentGet",
    contractUri: "moreflow://operations/sites.seo.content.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.content.get/output-schema",
    errors: declaredErrors("sites.seo.content.get", [0,1,2,3,4,5,6,7,8,9,10,11,1672])
  },
  "sites.seo.costHints.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoCostHintsGet",
    contractUri: "moreflow://operations/sites.seo.costHints.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.costHints.get/output-schema",
    errors: declaredErrors("sites.seo.costHints.get", [0,2,3,4,5,6,7,8,9,10,11,1673])
  },
  "sites.seo.crmOutcomes.import": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoCrmOutcomesImport",
    contractUri: "moreflow://operations/sites.seo.crmOutcomes.import/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.crmOutcomes.import/output-schema",
    errors: declaredErrors("sites.seo.crmOutcomes.import", [0,1,2,3,12,4,5,6,13,7,8,9,10,11,1674,1675,1676])
  },
  "sites.seo.domain.overview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoDomainOverviewGet",
    contractUri: "moreflow://operations/sites.seo.domain.overview.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.domain.overview.get/output-schema",
    errors: declaredErrors("sites.seo.domain.overview.get", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628,1668,1669])
  },
  "sites.seo.domain.rankedKeywords.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoDomainRankedKeywordsList",
    contractUri: "moreflow://operations/sites.seo.domain.rankedKeywords.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.domain.rankedKeywords.list/output-schema",
    errors: declaredErrors("sites.seo.domain.rankedKeywords.list", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628,1668,1669])
  },
  "sites.seo.indexCoverage.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoIndexCoverageGet",
    contractUri: "moreflow://operations/sites.seo.indexCoverage.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.indexCoverage.get/output-schema",
    errors: declaredErrors("sites.seo.indexCoverage.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "sites.seo.indexCoverage.scheduleRechecks": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoIndexCoverageScheduleRechecks",
    contractUri: "moreflow://operations/sites.seo.indexCoverage.scheduleRechecks/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.indexCoverage.scheduleRechecks/output-schema",
    errors: declaredErrors("sites.seo.indexCoverage.scheduleRechecks", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11])
  },
  "sites.seo.indexCoverage.submit": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoIndexCoverageSubmit",
    contractUri: "moreflow://operations/sites.seo.indexCoverage.submit/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.indexCoverage.submit/output-schema",
    errors: declaredErrors("sites.seo.indexCoverage.submit", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1677,1678,1679,1680,1681,1682,1683,1684])
  },
  "sites.seo.indexCoverage.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoIndexCoverageUpdate",
    contractUri: "moreflow://operations/sites.seo.indexCoverage.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.indexCoverage.update/output-schema",
    errors: declaredErrors("sites.seo.indexCoverage.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1685])
  },
  "sites.seo.indexNow.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoIndexNowCreate",
    contractUri: "moreflow://operations/sites.seo.indexNow.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.indexNow.create/output-schema",
    errors: declaredErrors("sites.seo.indexNow.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11])
  },
  "sites.seo.indexNow.verify": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoIndexNowVerify",
    contractUri: "moreflow://operations/sites.seo.indexNow.verify/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.indexNow.verify/output-schema",
    errors: declaredErrors("sites.seo.indexNow.verify", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1686])
  },
  "sites.seo.insights.generate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoInsightsGenerate",
    contractUri: "moreflow://operations/sites.seo.insights.generate/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.insights.generate/output-schema",
    errors: declaredErrors("sites.seo.insights.generate", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1687,1688,1689])
  },
  "sites.seo.inspections.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoInspectionsRun",
    contractUri: "moreflow://operations/sites.seo.inspections.run/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.inspections.run/output-schema",
    errors: declaredErrors("sites.seo.inspections.run", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1677,1678,1679,1680,1681,1682,1683,1690])
  },
  "sites.seo.inventory.reconcile": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoInventoryReconcile",
    contractUri: "moreflow://operations/sites.seo.inventory.reconcile/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.inventory.reconcile/output-schema",
    errors: declaredErrors("sites.seo.inventory.reconcile", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1677,1678,1679,1680,1681,1682,1683,1691])
  },
  "sites.seo.keywords.metrics.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoKeywordsMetricsGet",
    contractUri: "moreflow://operations/sites.seo.keywords.metrics.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.keywords.metrics.get/output-schema",
    errors: declaredErrors("sites.seo.keywords.metrics.get", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628])
  },
  "sites.seo.keywords.search": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoKeywordsSearch",
    contractUri: "moreflow://operations/sites.seo.keywords.search/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.keywords.search/output-schema",
    errors: declaredErrors("sites.seo.keywords.search", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628,1668,1692])
  },
  "sites.seo.livePages.verify": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoLivePagesVerify",
    contractUri: "moreflow://operations/sites.seo.livePages.verify/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.livePages.verify/output-schema",
    errors: declaredErrors("sites.seo.livePages.verify", [0,1,2,3,4,5,6,7,8,9,10,11,1693])
  },
  "sites.seo.local.gridRuns.create": {
    kind: "job",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoLocalGridRunsCreate",
    contractUri: "moreflow://operations/sites.seo.local.gridRuns.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.gridRuns.create/output-schema",
    errors: declaredErrors("sites.seo.local.gridRuns.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703])
  },
  "sites.seo.local.gridRuns.estimate": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoLocalGridRunsEstimate",
    contractUri: "moreflow://operations/sites.seo.local.gridRuns.estimate/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.gridRuns.estimate/output-schema",
    errors: declaredErrors("sites.seo.local.gridRuns.estimate", [0,1,2,3,4,5,6,7,8,9,10,11,1704,1694,1695])
  },
  "sites.seo.local.gridRuns.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoLocalGridRunsGet",
    contractUri: "moreflow://operations/sites.seo.local.gridRuns.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.gridRuns.get/output-schema",
    errors: declaredErrors("sites.seo.local.gridRuns.get", [0,1,2,3,4,5,6,7,8,9,10,11,1705])
  },
  "sites.seo.local.gridRuns.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoLocalGridRunsList",
    contractUri: "moreflow://operations/sites.seo.local.gridRuns.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.gridRuns.list/output-schema",
    errors: declaredErrors("sites.seo.local.gridRuns.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.seo.local.gridRuns.reconcile": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoLocalGridRunsReconcile",
    contractUri: "moreflow://operations/sites.seo.local.gridRuns.reconcile/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.gridRuns.reconcile/output-schema",
    errors: declaredErrors("sites.seo.local.gridRuns.reconcile", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1705])
  },
  "sites.seo.local.keywords.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoLocalKeywordsCreate",
    contractUri: "moreflow://operations/sites.seo.local.keywords.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.keywords.create/output-schema",
    errors: declaredErrors("sites.seo.local.keywords.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1706,1707])
  },
  "sites.seo.local.keywords.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoLocalKeywordsDelete",
    contractUri: "moreflow://operations/sites.seo.local.keywords.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.keywords.delete/output-schema",
    errors: declaredErrors("sites.seo.local.keywords.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1708])
  },
  "sites.seo.local.locations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoLocalLocationsCreate",
    contractUri: "moreflow://operations/sites.seo.local.locations.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.locations.create/output-schema",
    errors: declaredErrors("sites.seo.local.locations.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1706,1709,1710])
  },
  "sites.seo.local.locations.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoLocalLocationsDelete",
    contractUri: "moreflow://operations/sites.seo.local.locations.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.locations.delete/output-schema",
    errors: declaredErrors("sites.seo.local.locations.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1706])
  },
  "sites.seo.local.locations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoLocalLocationsList",
    contractUri: "moreflow://operations/sites.seo.local.locations.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.locations.list/output-schema",
    errors: declaredErrors("sites.seo.local.locations.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.seo.local.locations.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoLocalLocationsUpdate",
    contractUri: "moreflow://operations/sites.seo.local.locations.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.local.locations.update/output-schema",
    errors: declaredErrors("sites.seo.local.locations.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1706,1709])
  },
  "sites.seo.market.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoMarketUpdate",
    contractUri: "moreflow://operations/sites.seo.market.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.market.update/output-schema",
    errors: declaredErrors("sites.seo.market.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1711])
  },
  "sites.seo.opportunities.assign": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOpportunitiesAssign",
    contractUri: "moreflow://operations/sites.seo.opportunities.assign/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.assign/output-schema",
    errors: declaredErrors("sites.seo.opportunities.assign", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1712,1713,1714,1715,1658])
  },
  "sites.seo.opportunities.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOpportunitiesCreate",
    contractUri: "moreflow://operations/sites.seo.opportunities.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.create/output-schema",
    errors: declaredErrors("sites.seo.opportunities.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1714])
  },
  "sites.seo.opportunities.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOpportunitiesDelete",
    contractUri: "moreflow://operations/sites.seo.opportunities.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.delete/output-schema",
    errors: declaredErrors("sites.seo.opportunities.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1712,1713,1714,1715])
  },
  "sites.seo.opportunities.generate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOpportunitiesGenerate",
    contractUri: "moreflow://operations/sites.seo.opportunities.generate/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.generate/output-schema",
    errors: declaredErrors("sites.seo.opportunities.generate", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1714,1716,1717])
  },
  "sites.seo.opportunities.generatePages": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOpportunitiesGeneratePages",
    contractUri: "moreflow://operations/sites.seo.opportunities.generatePages/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.generatePages/output-schema",
    errors: declaredErrors("sites.seo.opportunities.generatePages", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1714,1718,1719,1720,1721])
  },
  "sites.seo.opportunities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoOpportunitiesGet",
    contractUri: "moreflow://operations/sites.seo.opportunities.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.get/output-schema",
    errors: declaredErrors("sites.seo.opportunities.get", [0,1,2,3,4,5,6,7,8,9,10,11,1715])
  },
  "sites.seo.opportunities.keyword.assign": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOpportunitiesKeywordAssign",
    contractUri: "moreflow://operations/sites.seo.opportunities.keyword.assign/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.keyword.assign/output-schema",
    errors: declaredErrors("sites.seo.opportunities.keyword.assign", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1713,1715])
  },
  "sites.seo.opportunities.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoOpportunitiesList",
    contractUri: "moreflow://operations/sites.seo.opportunities.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.list/output-schema",
    errors: declaredErrors("sites.seo.opportunities.list", [0,1,2,3,4,5,6,7,8,9,10,11,1653])
  },
  "sites.seo.opportunities.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOpportunitiesUpdate",
    contractUri: "moreflow://operations/sites.seo.opportunities.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunities.update/output-schema",
    errors: declaredErrors("sites.seo.opportunities.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1713,1715])
  },
  "sites.seo.opportunityPlans.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOpportunityPlansUpdate",
    contractUri: "moreflow://operations/sites.seo.opportunityPlans.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.opportunityPlans.update/output-schema",
    errors: declaredErrors("sites.seo.opportunityPlans.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1722,1723])
  },
  "sites.seo.outcomeEvents.import": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOutcomeEventsImport",
    contractUri: "moreflow://operations/sites.seo.outcomeEvents.import/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.outcomeEvents.import/output-schema",
    errors: declaredErrors("sites.seo.outcomeEvents.import", [0,1,2,3,12,4,5,6,13,7,8,9,10,11,1674,1724,1725])
  },
  "sites.seo.outcomes.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoOutcomesCreate",
    contractUri: "moreflow://operations/sites.seo.outcomes.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.outcomes.create/output-schema",
    errors: declaredErrors("sites.seo.outcomes.create", [0,1,2,3,12,4,5,6,13,7,8,9,10,11,1674,1726])
  },
  "sites.seo.outcomes.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoOutcomesList",
    contractUri: "moreflow://operations/sites.seo.outcomes.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.outcomes.list/output-schema",
    errors: declaredErrors("sites.seo.outcomes.list", [0,1,2,3,4,5,6,7,8,9,10,11,1653])
  },
  "sites.seo.overview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoOverviewGet",
    contractUri: "moreflow://operations/sites.seo.overview.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.overview.get/output-schema",
    errors: declaredErrors("sites.seo.overview.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "sites.seo.pages.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoPagesGet",
    contractUri: "moreflow://operations/sites.seo.pages.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pages.get/output-schema",
    errors: declaredErrors("sites.seo.pages.get", [0,1,2,3,4,5,6,7,8,9,10,11,1727])
  },
  "sites.seo.pages.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoPagesList",
    contractUri: "moreflow://operations/sites.seo.pages.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pages.list/output-schema",
    errors: declaredErrors("sites.seo.pages.list", [0,1,2,3,4,5,6,7,8,9,10,11,1728])
  },
  "sites.seo.pages.reconcileDiagnosis": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPagesReconcileDiagnosis",
    contractUri: "moreflow://operations/sites.seo.pages.reconcileDiagnosis/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pages.reconcileDiagnosis/output-schema",
    errors: declaredErrors("sites.seo.pages.reconcileDiagnosis", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1727,1729])
  },
  "sites.seo.pages.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoPagesSummaryGet",
    contractUri: "moreflow://operations/sites.seo.pages.summary.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pages.summary.get/output-schema",
    errors: declaredErrors("sites.seo.pages.summary.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "sites.seo.pages.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPagesUpdate",
    contractUri: "moreflow://operations/sites.seo.pages.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pages.update/output-schema",
    errors: declaredErrors("sites.seo.pages.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1727,1729,1730])
  },
  "sites.seo.pageSpeed.checks.create": {
    kind: "job",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPageSpeedChecksCreate",
    contractUri: "moreflow://operations/sites.seo.pageSpeed.checks.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pageSpeed.checks.create/output-schema",
    errors: declaredErrors("sites.seo.pageSpeed.checks.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1731,1732,1733,1734,1735,1736])
  },
  "sites.seo.pageSpeed.checks.estimate": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoPageSpeedChecksEstimate",
    contractUri: "moreflow://operations/sites.seo.pageSpeed.checks.estimate/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pageSpeed.checks.estimate/output-schema",
    errors: declaredErrors("sites.seo.pageSpeed.checks.estimate", [0,1,2,3,4,5,6,7,8,9,10,11,1737])
  },
  "sites.seo.pageSpeed.checks.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoPageSpeedChecksList",
    contractUri: "moreflow://operations/sites.seo.pageSpeed.checks.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pageSpeed.checks.list/output-schema",
    errors: declaredErrors("sites.seo.pageSpeed.checks.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.seo.pageSpeed.checks.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPageSpeedChecksUpdate",
    contractUri: "moreflow://operations/sites.seo.pageSpeed.checks.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pageSpeed.checks.update/output-schema",
    errors: declaredErrors("sites.seo.pageSpeed.checks.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1732])
  },
  "sites.seo.pageSpeed.results.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoPageSpeedResultsList",
    contractUri: "moreflow://operations/sites.seo.pageSpeed.results.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.pageSpeed.results.list/output-schema",
    errors: declaredErrors("sites.seo.pageSpeed.results.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.seo.performance.comparisons.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPerformanceComparisonsCreate",
    contractUri: "moreflow://operations/sites.seo.performance.comparisons.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.performance.comparisons.create/output-schema",
    errors: declaredErrors("sites.seo.performance.comparisons.create", [0,1,2,3,12,4,5,6,13,7,8,9,10,11,1674,1738])
  },
  "sites.seo.performance.observations.import": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPerformanceObservationsImport",
    contractUri: "moreflow://operations/sites.seo.performance.observations.import/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.performance.observations.import/output-schema",
    errors: declaredErrors("sites.seo.performance.observations.import", [0,1,2,3,12,4,5,6,13,7,8,9,10,11,1674,1739])
  },
  "sites.seo.performance.observations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoPerformanceObservationsList",
    contractUri: "moreflow://operations/sites.seo.performance.observations.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.performance.observations.list/output-schema",
    errors: declaredErrors("sites.seo.performance.observations.list", [0,1,2,3,4,5,6,7,8,9,10,11,1653])
  },
  "sites.seo.plans.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoPlansGet",
    contractUri: "moreflow://operations/sites.seo.plans.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.plans.get/output-schema",
    errors: declaredErrors("sites.seo.plans.get", [0,1,2,3,4,5,6,7,8,9,10,11,1740])
  },
  "sites.seo.plans.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoPlansList",
    contractUri: "moreflow://operations/sites.seo.plans.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.plans.list/output-schema",
    errors: declaredErrors("sites.seo.plans.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.seo.plans.propose": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPlansPropose",
    contractUri: "moreflow://operations/sites.seo.plans.propose/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.plans.propose/output-schema",
    errors: declaredErrors("sites.seo.plans.propose", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1741,1742,1743,1744,1745,1746])
  },
  "sites.seo.plans.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPlansRun",
    contractUri: "moreflow://operations/sites.seo.plans.run/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.plans.run/output-schema",
    errors: declaredErrors("sites.seo.plans.run", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1740,1747])
  },
  "sites.seo.publications.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPublicationsCreate",
    contractUri: "moreflow://operations/sites.seo.publications.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.publications.create/output-schema",
    errors: declaredErrors("sites.seo.publications.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11])
  },
  "sites.seo.publications.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoPublicationsGet",
    contractUri: "moreflow://operations/sites.seo.publications.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.publications.get/output-schema",
    errors: declaredErrors("sites.seo.publications.get", [0,1,2,3,4,5,6,7,8,9,10,11,1748])
  },
  "sites.seo.publications.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoPublicationsList",
    contractUri: "moreflow://operations/sites.seo.publications.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.publications.list/output-schema",
    errors: declaredErrors("sites.seo.publications.list", [0,1,2,3,4,5,6,7,8,9,10,11,1653])
  },
  "sites.seo.publications.reconcile": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPublicationsReconcile",
    contractUri: "moreflow://operations/sites.seo.publications.reconcile/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.publications.reconcile/output-schema",
    errors: declaredErrors("sites.seo.publications.reconcile", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1748])
  },
  "sites.seo.publications.verify": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoPublicationsVerify",
    contractUri: "moreflow://operations/sites.seo.publications.verify/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.publications.verify/output-schema",
    errors: declaredErrors("sites.seo.publications.verify", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1749,1750,1748,1751,1752])
  },
  "sites.seo.rankTracking.estimate": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoRankTrackingEstimate",
    contractUri: "moreflow://operations/sites.seo.rankTracking.estimate/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.estimate/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.estimate", [0,1,3,4,5,6,7,8,9,10,11,1753])
  },
  "sites.seo.rankTracking.keywords.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoRankTrackingKeywordsCreate",
    contractUri: "moreflow://operations/sites.seo.rankTracking.keywords.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.keywords.create/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.keywords.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1622,1623,1754,1634,1755])
  },
  "sites.seo.rankTracking.keywords.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoRankTrackingKeywordsDelete",
    contractUri: "moreflow://operations/sites.seo.rankTracking.keywords.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.keywords.delete/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.keywords.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1754,1756])
  },
  "sites.seo.rankTracking.keywords.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoRankTrackingKeywordsGet",
    contractUri: "moreflow://operations/sites.seo.rankTracking.keywords.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.keywords.get/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.keywords.get", [0,1,2,3,4,5,6,7,8,9,10,11,1754,1756])
  },
  "sites.seo.rankTracking.keywords.import": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoRankTrackingKeywordsImport",
    contractUri: "moreflow://operations/sites.seo.rankTracking.keywords.import/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.keywords.import/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.keywords.import", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1622,1623,1754,1634])
  },
  "sites.seo.rankTracking.keywords.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoRankTrackingKeywordsList",
    contractUri: "moreflow://operations/sites.seo.rankTracking.keywords.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.keywords.list/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.keywords.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.seo.rankTracking.overview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoRankTrackingOverviewGet",
    contractUri: "moreflow://operations/sites.seo.rankTracking.overview.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.overview.get/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.overview.get", [2,3,4,5,6,7,8,9,10,11,1670,1671])
  },
  "sites.seo.rankTracking.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoRankTrackingRun",
    contractUri: "moreflow://operations/sites.seo.rankTracking.run/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.run/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.run", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1624,1625,1626,1627,1628,1754,1757,1758,1759,1760])
  },
  "sites.seo.rankTracking.runs.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoRankTrackingRunsGet",
    contractUri: "moreflow://operations/sites.seo.rankTracking.runs.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.runs.get/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.runs.get", [0,1,2,3,4,5,6,7,8,9,10,11,1761])
  },
  "sites.seo.rankTracking.schedule.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoRankTrackingScheduleGet",
    contractUri: "moreflow://operations/sites.seo.rankTracking.schedule.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.schedule.get/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.schedule.get", [0,1,3,4,5,6,7,8,9,10,11,1753])
  },
  "sites.seo.rankTracking.schedule.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoRankTrackingScheduleUpdate",
    contractUri: "moreflow://operations/sites.seo.rankTracking.schedule.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.schedule.update/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.schedule.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1754,1758])
  },
  "sites.seo.rankTracking.snapshots.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoRankTrackingSnapshotsList",
    contractUri: "moreflow://operations/sites.seo.rankTracking.snapshots.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.snapshots.list/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.snapshots.list", [0,1,2,3,4,5,6,7,8,9,10,11,1754,19])
  },
  "sites.seo.rankTracking.trend.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoRankTrackingTrendGet",
    contractUri: "moreflow://operations/sites.seo.rankTracking.trend.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.rankTracking.trend.get/output-schema",
    errors: declaredErrors("sites.seo.rankTracking.trend.get", [0,1,2,3,4,5,6,7,8,9,10,11,1754])
  },
  "sites.seo.research.funnel.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoResearchFunnelGet",
    contractUri: "moreflow://operations/sites.seo.research.funnel.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.research.funnel.get/output-schema",
    errors: declaredErrors("sites.seo.research.funnel.get", [0,1,2,3,4,5,6,7,8,9,10,11,1668])
  },
  "sites.seo.research.history.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoResearchHistoryGet",
    contractUri: "moreflow://operations/sites.seo.research.history.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.research.history.get/output-schema",
    errors: declaredErrors("sites.seo.research.history.get", [0,1,2,3,4,5,6,7,8,9,10,11,1668])
  },
  "sites.seo.research.history.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoResearchHistoryList",
    contractUri: "moreflow://operations/sites.seo.research.history.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.research.history.list/output-schema",
    errors: declaredErrors("sites.seo.research.history.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.seo.research.opportunities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoResearchOpportunitiesGet",
    contractUri: "moreflow://operations/sites.seo.research.opportunities.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.research.opportunities.get/output-schema",
    errors: declaredErrors("sites.seo.research.opportunities.get", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628])
  },
  "sites.seo.serp.competitors.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoSerpCompetitorsList",
    contractUri: "moreflow://operations/sites.seo.serp.competitors.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.serp.competitors.list/output-schema",
    errors: declaredErrors("sites.seo.serp.competitors.list", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628,1668,1762])
  },
  "sites.seo.serp.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoSerpGet",
    contractUri: "moreflow://operations/sites.seo.serp.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.serp.get/output-schema",
    errors: declaredErrors("sites.seo.serp.get", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628])
  },
  "sites.seo.shareOfVoice.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoShareOfVoiceGet",
    contractUri: "moreflow://operations/sites.seo.shareOfVoice.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.shareOfVoice.get/output-schema",
    errors: declaredErrors("sites.seo.shareOfVoice.get", [0,1,2,3,4,5,6,7,8,9,10,11,1622,1623,1624,1625,1626,1627,1628,1754,1757])
  },
  "sites.seo.siteContext.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoSiteContextCreate",
    contractUri: "moreflow://operations/sites.seo.siteContext.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.siteContext.create/output-schema",
    errors: declaredErrors("sites.seo.siteContext.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1763])
  },
  "sites.seo.siteContext.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoSiteContextGet",
    contractUri: "moreflow://operations/sites.seo.siteContext.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.siteContext.get/output-schema",
    errors: declaredErrors("sites.seo.siteContext.get", [0,1,2,3,4,5,6,7,8,9,10,11,1764])
  },
  "sites.seo.siteContext.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoSiteContextList",
    contractUri: "moreflow://operations/sites.seo.siteContext.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.siteContext.list/output-schema",
    errors: declaredErrors("sites.seo.siteContext.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "sites.seo.siteContext.readiness.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoSiteContextReadinessGet",
    contractUri: "moreflow://operations/sites.seo.siteContext.readiness.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.siteContext.readiness.get/output-schema",
    errors: declaredErrors("sites.seo.siteContext.readiness.get", [0,1,2,3,4,5,6,7,8,9,10,11,1765])
  },
  "sites.seo.siteContext.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoSiteContextUpdate",
    contractUri: "moreflow://operations/sites.seo.siteContext.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.siteContext.update/output-schema",
    errors: declaredErrors("sites.seo.siteContext.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1765,1766,1767])
  },
  "sites.seo.targets.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoTargetsCreate",
    contractUri: "moreflow://operations/sites.seo.targets.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.targets.create/output-schema",
    errors: declaredErrors("sites.seo.targets.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780])
  },
  "sites.seo.targets.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoTargetsGet",
    contractUri: "moreflow://operations/sites.seo.targets.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.targets.get/output-schema",
    errors: declaredErrors("sites.seo.targets.get", [0,1,2,3,4,5,6,7,8,9,10,11,1781,1782,1783])
  },
  "sites.seo.targets.reconcile": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoTargetsReconcile",
    contractUri: "moreflow://operations/sites.seo.targets.reconcile/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.targets.reconcile/output-schema",
    errors: declaredErrors("sites.seo.targets.reconcile", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1784,1785,1786,1787,1788,1789,1790,1791,1792])
  },
  "sites.seo.websiteAnalysis.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoWebsiteAnalysisCreate",
    contractUri: "moreflow://operations/sites.seo.websiteAnalysis.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.websiteAnalysis.create/output-schema",
    errors: declaredErrors("sites.seo.websiteAnalysis.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1793,1794,1795,1796,1797])
  },
  "sites.seo.websiteAnalysis.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoWebsiteAnalysisGet",
    contractUri: "moreflow://operations/sites.seo.websiteAnalysis.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.websiteAnalysis.get/output-schema",
    errors: declaredErrors("sites.seo.websiteAnalysis.get", [0,1,2,3,4,5,6,7,8,9,10,11,1798])
  },
  "sites.seo.websiteChanges.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoWebsiteChangesCreate",
    contractUri: "moreflow://operations/sites.seo.websiteChanges.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.websiteChanges.create/output-schema",
    errors: declaredErrors("sites.seo.websiteChanges.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1768,1769,1770,1771,1812,1772,1813,1773,1814,1777,1815,1778,1816,1817,1779,1818,1780,1819,1820,1821,1822])
  },
  "sites.seo.work.activity.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoWorkActivityList",
    contractUri: "moreflow://operations/sites.seo.work.activity.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.work.activity.list/output-schema",
    errors: declaredErrors("sites.seo.work.activity.list", [0,1,2,3,4,5,6,7,8,9,10,11,1823,1824,1825])
  },
  "sites.seo.work.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoWorkCreate",
    contractUri: "moreflow://operations/sites.seo.work.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.work.create/output-schema",
    errors: declaredErrors("sites.seo.work.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1823,1826,1827,1828])
  },
  "sites.seo.work.evidence.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoWorkEvidenceCreate",
    contractUri: "moreflow://operations/sites.seo.work.evidence.create/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.work.evidence.create/output-schema",
    errors: declaredErrors("sites.seo.work.evidence.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1823,1824,1829,1830,1831,1832])
  },
  "sites.seo.work.evidence.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoWorkEvidenceList",
    contractUri: "moreflow://operations/sites.seo.work.evidence.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.work.evidence.list/output-schema",
    errors: declaredErrors("sites.seo.work.evidence.list", [0,1,2,3,4,5,6,7,8,9,10,11,1823,1824,1825])
  },
  "sites.seo.work.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "sitesSeoWorkGet",
    contractUri: "moreflow://operations/sites.seo.work.get/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.work.get/output-schema",
    errors: declaredErrors("sites.seo.work.get", [0,1,2,3,4,5,6,7,8,9,10,11,1823,1824])
  },
  "sites.seo.work.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSeoWorkList",
    contractUri: "moreflow://operations/sites.seo.work.list/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.work.list/output-schema",
    errors: declaredErrors("sites.seo.work.list", [0,1,2,3,4,5,6,7,8,9,10,11,1823,19])
  },
  "sites.seo.work.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesSeoWorkUpdate",
    contractUri: "moreflow://operations/sites.seo.work.update/contract",
    outputSchemaUri: "moreflow://operations/sites.seo.work.update/output-schema",
    errors: declaredErrors("sites.seo.work.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1823,1824,1829,1830,1833])
  },
  "sites.slots.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesSlotsList",
    contractUri: "moreflow://operations/sites.slots.list/contract",
    outputSchemaUri: "moreflow://operations/sites.slots.list/output-schema",
    errors: declaredErrors("sites.slots.list", [0,1,2,3,4,5,6,7,8,9,10,11,1425,1434])
  },
  "sites.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesUpdate",
    contractUri: "moreflow://operations/sites.update/contract",
    outputSchemaUri: "moreflow://operations/sites.update/output-schema",
    errors: declaredErrors("sites.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1834])
  },
  "sites.variables.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesVariablesDelete",
    contractUri: "moreflow://operations/sites.variables.delete/contract",
    outputSchemaUri: "moreflow://operations/sites.variables.delete/output-schema",
    errors: declaredErrors("sites.variables.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1835,1426,1427])
  },
  "sites.variables.grants.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "sitesVariablesGrantsCreate",
    contractUri: "moreflow://operations/sites.variables.grants.create/contract",
    outputSchemaUri: "moreflow://operations/sites.variables.grants.create/output-schema",
    errors: declaredErrors("sites.variables.grants.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1425,1836,1837,1426,1427])
  },
  "sites.variables.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sitesVariablesList",
    contractUri: "moreflow://operations/sites.variables.list/contract",
    outputSchemaUri: "moreflow://operations/sites.variables.list/output-schema",
    errors: declaredErrors("sites.variables.list", [0,1,2,3,4,5,6,7,8,9,10,11,1425,1426,1427,1434])
  },
};

export interface SitesModuleClient {
  /**
   * Unlinks the analytics site and rewrites the routing of the live deployment, so the router no
   * longer injects the tracker and no longer assigns the analytics site’s experiments or flags. The
   * analytics site and its data stay; sites.analytics.enable links it again. Disabling a website
   * without analytics only repeats the routing write.
   *
   * Operation `sites.analytics.disable` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Disable analytics
   * ```ts
   * await moreflow.sitesAnalyticsDisable({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesAnalyticsDisable(
    input: SitesContractMap["sites.analytics.disable"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.analytics.disable"]['output']>;

  /**
   * Keeps a linked analytics site; otherwise links the active analytics site of the website’s
   * serving hostname (its custom domain, else the default production host) or creates one named
   * after the website. Then rewrites the routing of the live deployment, so the router injects the
   * tracker script into every HTML page from now on; without a live deployment the next deployment
   * picks it up. Calling it again repairs a failed routing write. Installing @moreflow/analytics in
   * the website stays optional (identify, custom events, experiments in code).
   *
   * Operation `sites.analytics.enable` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_ANALYTICS_NOT_CONFIGURED`: Website analytics is not wired on this API; an operator must
   *   configure it. Recovery: `sites.get`.
   * - `SITE_ANALYTICS_HOSTNAME_UNAVAILABLE`: The website has no hostname analytics could track (no
   *   custom domain and no default production host); connect a domain first. Recovery:
   *   `sites.domains.create`.
   * - `CONFLICT`: Another request changed the analytics site of this hostname at the same time; call
   *   sites.analytics.enable again. Recovery: `sites.analytics.enable`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Enable analytics
   * ```ts
   * await moreflow.sitesAnalyticsEnable({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesAnalyticsEnable(
    input: SitesContractMap["sites.analytics.enable"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.analytics.enable"]['output']>;

  /**
   * Sites Audits Create.
   *
   * Fetch a bounded set of public pages from a sitemap or URL list and report technical SEO and GEO
   * findings, including crawl access, canonicals, JSON-LD, llms.txt, entity statements, FAQ
   * coverage, AI bot directives, article authors, dates, and broken links. A run that exhausts its
   * time budget returns a partial report with truncated true and truncationReason deadline.
   *
   * Operation `sites.audits.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `WEBSITE_AUDIT_INPUT_INVALID`: Neither sitemapUrl nor at least one URL in urls was provided.
   *   Recovery: `sites.audits.create`.
   * - `WEBSITE_AUDIT_SITEMAP_UNREACHABLE`: The provided sitemapUrl could not be fetched or was
   *   rejected. Recovery: `sites.audits.create`.
   *
   * @example Audit the public marketing site
   * ```ts
   * await moreflow.sitesAuditsCreate({
   *   sitemapUrl: "https://acme.example/sitemap.xml",
   *   maximumPages: 25,
   *   checkLinks: true
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.sitesAuditsCreate({
   *   sitemapUrl: "https://beispiel-coaching.de/seite",
   *   llmsTxtUrl: "https://beispiel-coaching.de/seite",
   *   entityName: "Autumn coaching report",
   *   trackedPrompts: [
   *     "trackedPrompt_value"
   *   ],
   *   urls: [
   *     "https://beispiel-coaching.de/seite"
   *   ],
   *   maximumPages: 1,
   *   crawlHistory: [
   *     {
   *       url: "https://beispiel-coaching.de/seite",
   *       crawledAt: "2026-11-18T09:30:00.000Z"
   *     }
   *   ],
   *   priorityUrls: [
   *     "https://beispiel-coaching.de/seite"
   *   ],
   *   checkLinks: false,
   *   maximumLinkChecks: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesAuditsCreate(
    input?: SitesContractMap["sites.audits.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.audits.create"]['output']>;

  /**
   * Deletes the public build variable; the next build runs without it.
   *
   * Operation `sites.buildVariables.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_BUILD_VARIABLE_NOT_FOUND`: The site has no public build variable with this name. Recovery:
   *   `sites.buildVariables.list`.
   *
   * @example Unset public build variable
   * ```ts
   * await moreflow.sitesBuildVariablesDelete({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   name: "VITE_API_URL"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesBuildVariablesDelete(
    input: SitesContractMap["sites.buildVariables.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.buildVariables.delete"]['output']>;

  /**
   * Returns name, plaintext value, target and timestamps of each public build variable. Values are
   * public: they are inlined into the browser bundle, so they are never secrets. Secrets are listed
   * by sites.variables.list instead.
   *
   * Operation `sites.buildVariables.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("sites.buildVariables.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.buildVariables.list`.
   *
   * @example List public build variables
   * ```ts
   * await moreflow.sitesBuildVariablesList({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesBuildVariablesList(
    input: SitesContractMap["sites.buildVariables.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.buildVariables.list"]['output']>;

  /**
   * Creates or replaces one public build variable. The value is stored in plaintext and inlined into
   * the JavaScript bundle of the next build whose target matches; never store a secret here, use
   * sites.variables.grants.create (write-only production secrets) for secrets.
   *
   * Operation `sites.buildVariables.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_BUILD_VARIABLE_NAME_NOT_PUBLIC`: The name does not start with VITE_ or PUBLIC_; it may be
   *   a secret. Recovery: `sites.variables.grants.create`.
   * - `SITE_BUILD_VARIABLE_LIMIT_REACHED`: The site already has the maximum number of public build
   *   variables. Recovery: `sites.buildVariables.list`.
   *
   * @example Set public build variable
   * ```ts
   * await moreflow.sitesBuildVariablesUpdate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   name: "VITE_API_URL",
   *   value: "https://api.example.com"
   * });
   * ```
   *
   * @example Set preview-only public variable
   * ```ts
   * await moreflow.sitesBuildVariablesUpdate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   name: "PUBLIC_CHECKOUT_MODE",
   *   value: "test",
   *   target: "preview"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesBuildVariablesUpdate(
    input: SitesContractMap["sites.buildVariables.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.buildVariables.update"]['output']>;

  /**
   * Returns canManage, the hosted-site allowance (siteLimit), whether a site can be created now
   * (canCreateSite) and, when not, why (createSiteBlockedReason), the hosting state of the
   * subscription (hostingState, suspendsAt), domainsPerSiteLimit, migrationPreviewLimit,
   * activeUnverifiedMigrations, serverSecrets (whether write-only server secrets can be stored on
   * this API, with the reason when not; check it before sending secret values) and previewSignIn
   * (whether sign_in preview protection is ready on this API, with the reason when not; check it
   * before choosing sign_in).
   *
   * Operation `sites.capabilities.get` (query, beta, contract v2).
   *
   * @example Site capabilities
   * ```ts
   * await moreflow.sitesCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesCapabilitiesGet(
    input?: SitesContractMap["sites.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.capabilities.get"]['output']>;

  /**
   * This is how a person or agent asks for a change to the text or content of a hosted website.
   * Moreflow runs it as a metered AI repository change (normal account AI usage, billed apart from
   * hosting) on the site repository, limited to the target files: the text and content files under
   * content/ and src/content/ unless targetPaths name others. The result is a preview deployment of
   * a pull request. Follow the change with repositories.changes.get, find the preview with
   * sites.deployments.list, and publish it in the moreflow web app (only a signed-in person can
   * publish it).
   *
   * Operation `sites.changes.propose` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_CHANGE_PREVIEW_UNAVAILABLE`: The repository policy would not end the change as a pull
   *   request preview: pull requests are never opened, or changes push to the production branch.
   *   Recovery: `repositories.update`.
   * - `SITE_CHANGE_TARGETS_REQUIRED`: No targetPaths were given and no text or content file under
   *   content/ or src/content/ is allowed by the repository policy. Recovery: `sites.changes.propose`.
   * - `SITE_CHANGE_REPOSITORY_UNREADABLE`: The production branch tree could not be read through the
   *   GitHub App, so target files cannot be picked. Recovery: `repositories.verify`.
   * - `SITE_CHANGE_NOT_CONFIGURED`: Repository changes are not wired on this API. Recovery:
   *   `sites.list`.
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The connection is absent or disconnected. Recovery:
   *   `repositories.list`.
   * - `REPOSITORY_LANE_PURPOSE_MISMATCH`: The connection purpose does not authorize the requested
   *   lane. Recovery: `repositories.list`.
   * - `REPOSITORY_CONNECTION_UNVERIFIED`: The connection must be verified before proposing a change.
   *   Recovery: `repositories.verify`.
   * - `REPOSITORY_READ_ONLY`: The connection has no configured push strategy. Recovery:
   *   `repositories.update`.
   * - `REPOSITORY_SUPPORT_POLICY_INVALID`: A support-remediation change needs a connection policy that
   *   satisfies the support lane requirements. Recovery: `repositories.update`.
   * - `REPOSITORY_CHANGE_ACTIVE`: Another change is still active on the connection. Recovery:
   *   `repositories.changes.get`.
   * - `REPOSITORY_CHANGE_NOT_FOUND`: The change is not available in this account. Recovery:
   *   `repositories.changes.list`.
   * - `REPOSITORY_CHANGE_QUOTA_EXCEEDED`: The account reached its active change-run limit or its
   *   rolling 24-hour start limit. Recovery: `repositories.changes.list`.
   * - `TEMPORAL_START_FAILED`: Temporal could not start the persisted change workflow. Recovery:
   *   `repositories.changes.get`.
   * - `SEO_PUBLICATION_AUTHORITY_REQUIRED`: The exact revision, baseline or current user authority
   *   could not be validated. Recovery: `repositories.list`.
   * - `SEO_FULL_AUTONOMY_MARKER_FORBIDDEN`: A caller supplied evidence reserved for the trusted SEO
   *   executor. Recovery: `operations.discovery.get`.
   * - `SEO_FULL_AUTONOMY_AUTHORITY_REQUIRED`: The trusted consent or its current publication authority
   *   is invalid. Recovery: `operations.discovery.get`.
   * - `SEO_ARTIFACT_BINDING_INVALID`: The artifact evidence does not match persisted content and file
   *   writes. Recovery: `sites.seo.content.get`.
   * - `WEBSITE_TASK_ROUTE_UNAVAILABLE`: Account policy cannot supply a paid agent website route.
   *   Recovery: `billing.entitlements.get`.
   * - `REPOSITORY_PATH_FORBIDDEN_PATH`: The proposed paths include unsafe or forbidden files.
   *   Recovery: `repositories.get`.
   * - `REPOSITORY_PATH_SCOPE_EXPANSION`: The plan is empty or exceeds the permitted path count.
   *   Recovery: `repositories.get`.
   * - `REPOSITORY_PATH_SKILLS_TOUCHED`: The plan modifies an immutable skills tree. Recovery:
   *   `repositories.get`.
   * - `REPOSITORY_PATH_MIGRATION_OR_SCHEMA_CHANGE`: The plan modifies database schema or migrations.
   *   Recovery: `repositories.get`.
   * - `REPOSITORY_PATH_SENSITIVE_TOPIC_DETECTED`: The plan includes secrets or credential files.
   *   Recovery: `repositories.get`.
   * - `REPOSITORY_PATH_CHANGED_TEST_MISSING`: The connection requires a regression test in the plan.
   *   Recovery: `repositories.get`.
   * - `REPOSITORY_PATH_PATH_NOT_ALLOWLISTED`: A proposed path is outside the connection allowlist.
   *   Recovery: `repositories.get`.
   *
   * @example Change a headline
   * ```ts
   * await moreflow.sitesChangesPropose({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   description: "Change the pricing page headline to \"Plans for every team\".",
   *   targetPaths: [
   *     "content/pricing.mdx"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesChangesPropose(
    input: SitesContractMap["sites.changes.propose"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.changes.propose"]['output']>;

  /**
   * Import step after repositories.github.list (reuse its connectionId) or repositories.connect
   * (purpose website, the repositories.github.inspection.get proposal). Refused with
   * SUBSCRIPTION_INACTIVE while the subscription is lapsed, and with SITE_LIMIT_REACHED once the
   * account hosts as many sites as its plan includes (sites.list reports siteLimit and
   * canCreateSite). Records the site with its build settings, then builds the head of the production
   * branch as the first production deployment, which goes live when ready (deploy false skips it).
   * When that deployment cannot start, the site is still created and initialDeployment.problem names
   * the recovery. Deployability is not re-checked here: repositories.github.inspection.get reports
   * it, and an undeployable repository fails its build with the reason in the build log. With
   * migrationId (the website migration hand-over) the new site is linked to that verified migration
   * and its first deployment is a preview: production happens only through sites.migrations.publish;
   * staging is then removed with sites.migrations.staging.delete.
   *
   * Operation `sites.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The repository connection does not exist or is disconnected.
   *   Recovery: `repositories.list`.
   * - `SITE_REPOSITORY_PURPOSE_MISMATCH`: The repository connection does not have purpose website.
   *   Recovery: `repositories.update`.
   * - `SITE_ALREADY_EXISTS`: The connection already has a site (recovery reads it), or the slug is
   *   taken. Recovery: `sites.get`.
   * - `SITE_LIMIT_REACHED`: The account hosts as many sites as its plan includes plus its extra sites
   *   (context.limit, context.current): buy an extra site (EUR 10 net/month) or choose a larger plan.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Import site
   * ```ts
   * await moreflow.sitesCreate({
   *   repositoryConnectionId: "52000000-0000-4000-8000-000000000101",
   *   productionBranch: "main"
   * });
   * ```
   *
   * @example Import monorepo app
   * ```ts
   * await moreflow.sitesCreate({
   *   repositoryConnectionId: "52000000-0000-4000-8000-000000000101",
   *   productionBranch: "main",
   *   rootDirectory: "apps/web"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesCreate(
    input: SitesContractMap["sites.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.create"]['output']>;

  /**
   * Irreversible. Detaches every domain and removes its routing, removes the default production host
   * and each deployment preview host, deletes each deployment worker script, then deletes the site
   * with its deployments, domains, server variables and build logs. Refused with
   * SITE_DEPLOYMENT_IN_PROGRESS while a deployment is queued, building or uploading. The GitHub
   * repository and the repository connection stay (repositories.disconnect removes the connection).
   * Managed DNS zones and records stay unchanged, and the analytics site stays. A provider failure
   * leaves the site intact; repeat the call to resume.
   *
   * Operation `sites.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DEPLOYMENT_IN_PROGRESS`: A deployment is queued, building or uploading. Wait until it is
   *   ready or failed, then delete the site. Recovery: `sites.deployments.list`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Delete website
   * ```ts
   * await moreflow.sitesDelete({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDelete(
    input: SitesContractMap["sites.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.delete"]['output']>;

  /**
   * Fork pull requests never build on their own: their preview stays queued with awaitingApproval
   * true. Approving queues the build of exactly that commit; it runs without any site variables
   * (runtime or build-time). A newer push to the pull request needs its own approval.
   *
   * Operation `sites.deployments.approve` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DEPLOYMENT_NOT_FOUND`: The deployment does not belong to this site. Recovery:
   *   `sites.deployments.list`.
   * - `SITE_DEPLOYMENT_NOT_AWAITING_APPROVAL`: The deployment is not a fork preview waiting for
   *   approval (already approved, built or superseded). Recovery: `sites.deployments.get`.
   *
   * @example Approve fork preview
   * ```ts
   * await moreflow.sitesDeploymentsApprove({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   deploymentId: "52000000-0000-4000-8000-000000000401"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDeploymentsApprove(
    input: SitesContractMap["sites.deployments.approve"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.deployments.approve"]['output']>;

  /**
   * Cancels the build workflow, which stops the build sandbox and deletes the checkout, then marks
   * the deployment failed with cancelledAt and "Cancelled by <member>" as error. Only queued
   * (including awaiting approval), building and uploading deployments can be cancelled (see
   * cancellable); a finished one answers SITE_DEPLOYMENT_NOT_CANCELLABLE. Build the commit again
   * with sites.deployments.create.
   *
   * Operation `sites.deployments.cancel` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DEPLOYMENT_NOT_FOUND`: The deployment does not belong to this site. Recovery:
   *   `sites.deployments.list`.
   * - `SITE_DEPLOYMENT_NOT_CANCELLABLE`: The build already finished (ready, failed or superseded); a
   *   ready deployment that went live is undone with sites.deployments.rollback. Recovery:
   *   `sites.deployments.get`.
   * - `SITE_BUILD_PIPELINE_UNAVAILABLE`: The build pipeline could not be reached to stop the build;
   *   nothing changed, retry. Recovery: `sites.deployments.cancel`.
   *
   * @example Cancel build
   * ```ts
   * await moreflow.sitesDeploymentsCancel({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   deploymentId: "52000000-0000-4000-8000-000000000401"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDeploymentsCancel(
    input: SitesContractMap["sites.deployments.cancel"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.deployments.cancel"]['output']>;

  /**
   * Records a queued deployment with its worker script name and starts the build pipeline when it is
   * available. Without commitSha it builds the current head of branch, read through the GitHub App
   * like the first deployment of sites.create; this is the deploy step after sites.create with
   * deploy false and the variable operations (sites.variables.grants.create for secrets,
   * sites.buildVariables.update for public build variables). A head that cannot be read fails with
   * NOT_FOUND (reason SITE_PRODUCTION_BRANCH_NOT_FOUND, SITE_BRANCH_NOT_FOUND or
   * GITHUB_INSTALLATION_NOT_FOUND) or VALIDATION_ERROR (reason SITE_DEPLOY_SOURCE_UNSUPPORTED or
   * SITE_BRANCH_HEAD_UNAVAILABLE: retry, or pass commitSha), with the recovery to follow. While the
   * site has no live deployment, a production build goes live by itself once ready; after that,
   * production deployments go live only through publish.
   *
   * Operation `sites.deployments.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   *
   * @example Preview deployment
   * ```ts
   * await moreflow.sitesDeploymentsCreate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   commitSha: "a1b2c3d",
   *   branch: "feature/hero",
   *   pullRequestNumber: 12
   * });
   * ```
   *
   * @example Deploy production branch head
   * ```ts
   * await moreflow.sitesDeploymentsCreate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   branch: "main",
   *   kind: "production"
   * });
   * ```
   *
   * @example Redeploy a ready commit
   * ```ts
   * await moreflow.sitesDeploymentsCreate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   commitSha: "a1b2c3d",
   *   branch: "main",
   *   redeploy: true
   * });
   * ```
   *
   * @example Build an experiment variant
   * ```ts
   * await moreflow.sitesDeploymentsCreate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   commitSha: "a1b2c3d",
   *   branch: "feature/hero",
   *   pullRequestNumber: 12,
   *   kind: "production",
   *   promote: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDeploymentsCreate(
    input: SitesContractMap["sites.deployments.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.deployments.create"]['output']>;

  /**
   * Poll this while a deployment builds; it reports status, error and preview URL.
   *
   * Operation `sites.deployments.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DEPLOYMENT_NOT_FOUND`: The deployment does not belong to this site. Recovery:
   *   `sites.deployments.list`.
   *
   * @example Get deployment
   * ```ts
   * await moreflow.sitesDeploymentsGet({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   deploymentId: "52000000-0000-4000-8000-000000000401"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDeploymentsGet(
    input: SitesContractMap["sites.deployments.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.deployments.get"]['output']>;

  /**
   * Returns preview and production deployments with their siteId, status, preview URL, which one is
   * live, and the commit message (the pull request title for previews) and GitHub author from the
   * webhook that started them. Without siteId it returns the newest deployments across every site of
   * the account.
   *
   * Operation `sites.deployments.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("sites.deployments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.deployments.list`.
   *
   * @example List deployments
   * ```ts
   * await moreflow.sitesDeploymentsList({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @example List the newest deployments of the account
   * ```ts
   * await moreflow.sitesDeploymentsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDeploymentsList(
    input?: SitesContractMap["sites.deployments.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.deployments.list"]['output']>;

  /**
   * Step entries mark clone, install, build and upload starting, succeeding or failing; output
   * entries carry the sanitized command output. Page with cursor = nextCursor; while the deployment
   * runs, poll with the last nextCursor for new entries. nextCursor is null once the deployment is
   * finished and the last entry was returned.
   *
   * Operation `sites.deployments.logs.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("sites.deployments.logs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DEPLOYMENT_NOT_FOUND`: The deployment does not belong to this site. Recovery:
   *   `sites.deployments.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.deployments.logs.list`.
   *
   * @example Read build log
   * ```ts
   * await moreflow.sitesDeploymentsLogsList({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   deploymentId: "52000000-0000-4000-8000-000000000401"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDeploymentsLogsList(
    input: SitesContractMap["sites.deployments.logs.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.deployments.logs.list"]['output']>;

  /**
   * Promotes the deployment onto the site's stable production script (its retained build, with the
   * current server variables kept there), rewrites the routing config of every site domain to it,
   * then moves the production pointer. Server variables are never rebuilt into a script, so a
   * changed variable applies at once. Only deployments with restorable true can go live: outside the
   * rollback window (the live one, the newest 10 other ready production deployments, and any ready
   * within 30 days) the script is deleted and the call answers SITE_DEPLOYMENT_NOT_READY with reason
   * SITE_DEPLOYMENT_SCRIPT_DELETED.
   *
   * Operation `sites.deployments.publish` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DEPLOYMENT_NOT_FOUND`: The deployment does not belong to this site. Recovery:
   *   `sites.deployments.list`.
   * - `SITE_DEPLOYMENT_NOT_READY`: The deployment has not finished building or failed, or (reason
   *   SITE_DEPLOYMENT_SCRIPT_DELETED) it is outside the rollback window and its worker script was
   *   deleted; then the recovery builds the commit again. Recovery: `sites.deployments.get`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Promote
   * ```ts
   * await moreflow.sitesDeploymentsPublish({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   deploymentId: "52000000-0000-4000-8000-000000000401"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDeploymentsPublish(
    input: SitesContractMap["sites.deployments.publish"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.deployments.publish"]['output']>;

  /**
   * One operation: without a deploymentId it returns to the previously live deployment whose worker
   * script is still uploaded. The restored build runs with the current server variables (they live
   * on the stable production script and are kept across promotions). Deployments outside the
   * rollback window (restorable false) answer SITE_DEPLOYMENT_NOT_READY with reason
   * SITE_DEPLOYMENT_SCRIPT_DELETED.
   *
   * Operation `sites.deployments.rollback` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DEPLOYMENT_NOT_FOUND`: The deployment does not belong to this site. Recovery:
   *   `sites.deployments.list`.
   * - `SITE_DEPLOYMENT_NOT_READY`: The deployment has not finished building or failed, or (reason
   *   SITE_DEPLOYMENT_SCRIPT_DELETED) it is outside the rollback window and its worker script was
   *   deleted; then the recovery builds the commit again. Recovery: `sites.deployments.get`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   * - `SITE_ROLLBACK_TARGET_MISSING`: No earlier live deployment exists to return to. Recovery:
   *   `sites.deployments.list`.
   *
   * @example Rollback
   * ```ts
   * await moreflow.sitesDeploymentsRollback({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDeploymentsRollback(
    input: SitesContractMap["sites.deployments.rollback"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.deployments.rollback"]['output']>;

  /**
   * The given hostname becomes primary. A root domain must be a zone in moreflow DNS (no CNAME at
   * the apex): the routing worker is attached to it and to www, which answers 308 to the root. A,
   * AAAA or CNAME records already on those hosts answer CONFIRMATION_REQUIRED (reason
   * SITE_DOMAIN_DNS_RECORDS_EXIST) until the call is repeated with replaceDnsRecords: true, which
   * replaces exactly those records and keeps them for sites.domains.delete to restore. A www
   * hostname in a managed zone is primary with the root redirecting to it. A subdomain at external
   * DNS gets a Cloudflare for SaaS custom hostname and returns the exact CNAME and TXT records; poll
   * sites.domains.verify until active. Switch the primary with sites.domains.update.
   *
   * Operation `sites.domains.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DOMAIN_INVALID`: The hostname is not a valid domain name. Recovery:
   *   `sites.domains.create`.
   * - `SITE_DOMAIN_MODE_INVALID`: custom_hostname was requested for a root domain, which cannot be a
   *   CNAME. Recovery: `sites.domains.create`.
   * - `SITE_DOMAIN_TAKEN`: Another site or Cloudflare zone already serves the hostname; when it is the
   *   redirect host of a domain of this site, recovery makes it primary. Recovery:
   *   `sites.domains.list`.
   * - `SITE_DOMAIN_LIMIT_REACHED`: The site already has the maximum number of domains. Recovery:
   *   `sites.domains.delete`.
   * - `SITE_DOMAIN_ZONE_NOT_FOUND`: The root domain is not a zone in moreflow DNS; import it first.
   *   Recovery: `domains.dns.zones.import`.
   * - `SITE_DOMAIN_ZONE_NOT_ACTIVE`: The zone exists but its nameservers do not point to moreflow yet.
   *   Recovery: `domains.dns.zones.import`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Reason
   *   SITE_DOMAIN_DNS_RECORDS_EXIST: A, AAAA or CNAME records on the hostname or its root/www
   *   counterpart point elsewhere (details.records); repeat with replaceDnsRecords: true after the
   *   person confirmed. Recovery: `sites.domains.create`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Root domain
   * ```ts
   * await moreflow.sitesDomainsCreate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   hostname: "example.de"
   * });
   * ```
   *
   * @example Subdomain at external DNS
   * ```ts
   * await moreflow.sitesDomainsCreate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   hostname: "shop.example.de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDomainsCreate(
    input: SitesContractMap["sites.domains.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.domains.create"]['output']>;

  /**
   * Detaches the routing worker or deletes the custom hostname, restores the DNS records
   * sites.domains.create replaced (replaceDnsRecords), removes the routing config and deletes the
   * domain. Other DNS records in moreflow DNS are left unchanged.
   *
   * Operation `sites.domains.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DOMAIN_NOT_FOUND`: The domain does not belong to this site. Recovery:
   *   `sites.domains.list`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Remove domain
   * ```ts
   * await moreflow.sitesDomainsDelete({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   domainId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDomainsDelete(
    input: SitesContractMap["sites.domains.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.domains.delete"]['output']>;

  /**
   * Returns each domain with its site, mode, status and the DNS records still to create. Without
   * siteId it lists the domains of every site in the account, for example to show which website each
   * domain serves.
   *
   * Operation `sites.domains.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("sites.domains.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.domains.list`.
   *
   * @example List domains
   * ```ts
   * await moreflow.sitesDomainsList({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @example List every domain of the account
   * ```ts
   * await moreflow.sitesDomainsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDomainsList(
    input?: SitesContractMap["sites.domains.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.domains.list"]['output']>;

  /**
   * Swaps the primary hostname with its root/www counterpart from redirectHostnames and rewrites the
   * routing config: the primary serves the live deployment, the counterpart answers 308 to it.
   * Passing the current primary re-applies the routing.
   *
   * Operation `sites.domains.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DOMAIN_NOT_FOUND`: The domain does not belong to this site. Recovery:
   *   `sites.domains.list`.
   * - `SITE_DOMAIN_PRIMARY_INVALID`: primaryHostname is neither the domain's hostname nor one of its
   *   redirectHostnames. Recovery: `sites.domains.update`.
   * - `SITE_DOMAIN_NOT_VERIFIED`: The domain is not active yet, so its hosts cannot serve HTTPS;
   *   verify it first. Recovery: `sites.domains.verify`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Make www primary
   * ```ts
   * await moreflow.sitesDomainsUpdate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   domainId: "52000000-0000-4000-8000-000000000501",
   *   primaryHostname: "www.example.de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDomainsUpdate(
    input: SitesContractMap["sites.domains.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.domains.update"]['output']>;

  /**
   * Polls Cloudflare and stores the current status, the records still to create and any validation
   * errors.
   *
   * Operation `sites.domains.verify` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_DOMAIN_NOT_FOUND`: The domain does not belong to this site. Recovery:
   *   `sites.domains.list`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Verify domain
   * ```ts
   * await moreflow.sitesDomainsVerify({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   domainId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesDomainsVerify(
    input: SitesContractMap["sites.domains.verify"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.domains.verify"]['output']>;

  /**
   * Returns the site with its repository connection, production branch and live deployment.
   *
   * Operation `sites.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   *
   * @example Get site
   * ```ts
   * await moreflow.sitesGet({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesGet(
    input: SitesContractMap["sites.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.get"]['output']>;

  /**
   * Returns the sites with their production pointer, repository (owner/repo) and most recent
   * deployment. The manage capability, the hosted-site allowance and the hosting state:
   * sites.capabilities.get.
   *
   * Operation `sites.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("sites.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.list`.
   *
   * @example List sites
   * ```ts
   * await moreflow.sitesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesList(
    input?: SitesContractMap["sites.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.list"]['output']>;

  /**
   * Every request to the site’s production hosts and deployment URLs from the last 7 days: method,
   * host, path, status, duration, country, Cloudflare colo, cache status, the deployment that served
   * it and its console output and exceptions. Filter by time window, environment, status class or
   * exact status, method, host, deployment, colo, ray id, URL text and console text; page with
   * cursor = nextCursor. Build logs of a deployment are sites.deployments.logs.list.
   *
   * Operation `sites.logs.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.logs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   * - `SITE_REQUEST_LOGS_NOT_CONFIGURED`: Request logs are not configured on this API (Cloudflare
   *   token or Workers Observability access missing). Build logs stay readable. Recovery:
   *   `sites.deployments.list`.
   * - `SITE_REQUEST_LOGS_PROVIDER_ERROR`: Cloudflare Workers Logs failed or did not answer; retry the
   *   operation. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.logs.list`.
   *
   * @example Latest requests
   * ```ts
   * await moreflow.sitesLogsList({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @example Server errors today
   * ```ts
   * await moreflow.sitesLogsList({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   statusClass: "5xx",
   *   startAt: "2026-11-07T00:00:00.000Z"
   * });
   * ```
   *
   * @example Requests one deployment served
   * ```ts
   * await moreflow.sitesLogsList({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   deploymentId: "52000000-0000-4000-8000-000000000401"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesLogsList(
    input: SitesContractMap["sites.logs.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.logs.list"]['output']>;

  /**
   * Writes the plan into the repository as site_migration lane coding-agent sessions over the
   * website starter: content/*.ts with the source text word for word, src/styles/tokens.css, the
   * redirect map, the page list behind sitemap and llms.txt, and the routes and sections. npm run
   * lint (design check) and npm run build must pass. preview builds the key pages into the moreflow
   * staging repository (a signed-in, noindex preview); its contact forms render without submitting
   * and booking links out. full needs verified ownership and the handed-over customer repository; it
   * creates the moreflow forms and covers every page and post. Keep as is compares each preview with
   * the source (sites.parity.visual.run) and repeats the session on the worst URLs until parity
   * passes or the cap is spent; the result reports the verdict per URL. Runs in the background: poll
   * sites.migrations.builds.get; the ready preview URL also appears on sites.migrations.get. A build
   * already queued or running is returned instead of a second one.
   *
   * Operation `sites.migrations.builds.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_OWNERSHIP_UNVERIFIED`: Ownership of the source website is not verified yet;
   *   publish the DNS TXT record, meta tag or well-known file from sites.migrations.get, then verify.
   *   Recovery: `sites.migrations.ownership.verify`.
   * - `SITE_MIGRATION_CREDITS_INSUFFICIENT`: The AI usage balance is below the low estimate, or cannot
   *   hold the confirmed maxChargeMicroCents. Nothing is charged; top up the wallet and repeat the
   *   call. Recovery: `operations.discovery.get`.
   * - `SITE_MIGRATION_STAGING_NOT_CONFIGURED`: Operator action: website migration staging storage (R2
   *   object storage) is not configured on this environment, so no migration preview can be built. The
   *   migration itself is kept. Recovery: `sites.migrations.get`.
   * - `SITE_MIGRATION_BUILD_PLAN_MISSING`: The build scope has no plan yet (preview: the key_pages
   *   plan, full: the full plan). Recovery: `sites.migrations.plans.generate`.
   * - `SITE_MIGRATION_BUILD_PLAN_STALE`: planRevision is not the current plan revision; read the plan
   *   again and confirm the build of the current one. Recovery: `sites.migrations.plans.get`.
   * - `SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED`: A full build writes into the customer repository:
   *   hand the migration over first, so it has a site on a customer-held connection. Recovery:
   *   `sites.migrations.handOver.run`.
   * - `SITE_MIGRATION_BUILD_NOT_CONFIGURED`: This runtime has no build worker (Temporal) wired.
   *   Recovery: `sites.migrations.get`.
   * - `SITE_MIGRATION_BUILD_START_FAILED`: The build could not be queued; it is recorded as failed and
   *   its hold released. Retry. Recovery: `sites.migrations.builds.create`.
   *
   * @example Build the preview
   * ```ts
   * await moreflow.sitesMigrationsBuildsCreate({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   scope: "preview",
   *   maxChargeMicroCents: 400000000
   * });
   * ```
   *
   * @example Build the full site
   * ```ts
   * await moreflow.sitesMigrationsBuildsCreate({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   scope: "full",
   *   planRevision: 3,
   *   maxChargeMicroCents: 2000000000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsBuildsCreate(
    input: SitesContractMap["sites.migrations.builds.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.builds.create"]['output']>;

  /**
   * Returns the build with its status. Once succeeded, result carries the preview URL, why the build
   * stopped, each agent session (repository change, gates, parity), the last parity verdict per URL
   * (Keep as is), the moreflow forms created (full) and what was charged. A failed build carries
   * error {code, message}.
   *
   * Operation `sites.migrations.builds.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_BUILD_NOT_FOUND`: No build with this id exists on the migration. Recovery:
   *   `sites.migrations.get`.
   *
   * @example Get build
   * ```ts
   * await moreflow.sitesMigrationsBuildsGet({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   buildId: "52000000-0000-4000-8000-000000000701"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsBuildsGet(
    input: SitesContractMap["sites.migrations.builds.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.builds.get"]['output']>;

  /**
   * Cancels the migration sequence started by sites.migrations.start or sites.migrations.create
   * (start preview) and the crawl or build it waits on, and returns once they have stopped, so a
   * start right after is safe. The current stage is recorded as failed with
   * SITE_MIGRATION_CANCELLED. A migration with nothing running is returned unchanged. Plans, crawls,
   * builds and the preview stay.
   *
   * Operation `sites.migrations.cancel` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_WORKFLOW_NOT_CONFIGURED`: This runtime has no migration worker (Temporal) wired;
   *   run the steps one by one instead. Recovery: `sites.migrations.crawls.create`.
   *
   * @example Cancel
   * ```ts
   * await moreflow.sitesMigrationsCancel({
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsCancel(
    input: SitesContractMap["sites.migrations.cancel"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.cancel"]['output']>;

  /**
   * key_pages: the home page and the main navigation pages, at most 10, allowed before ownership is
   * verified. full: every sitemap URL, linked page and WordPress post, at most 500; needs verified
   * ownership. Each page yields its text structure, images with sizes, meta, canonical, structured
   * data, internal links, forms, booking embeds, shop/membership/course plugins and fonts with a
   * license class; Keep as is adds desktop and mobile screenshots of the key pages. Before
   * verification robots.txt Disallow is respected. Runs in the background with at most two requests
   * in flight; a crawl already queued or running for the same target and scope is returned instead
   * of a second one.
   *
   * Operation `sites.migrations.crawls.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_OWNERSHIP_UNVERIFIED`: Ownership of the source website is not verified yet;
   *   publish the DNS TXT record, meta tag or well-known file from sites.migrations.get, then verify.
   *   Recovery: `sites.migrations.ownership.verify`.
   * - `SITE_MIGRATION_REFERENCE_CRAWL_NOT_AVAILABLE`: target reference needs a match_style migration
   *   and scope key_pages (the reference site contributes its home page only). Recovery:
   *   `sites.migrations.crawls.create`.
   * - `SITE_MIGRATION_URL_NOT_PUBLIC`: The site to crawl no longer resolves to a public address
   *   (private or local targets are refused). Recovery: `sites.migrations.delete`.
   * - `SITE_MIGRATION_CRAWL_NOT_CONFIGURED`: This runtime has no crawl worker (Temporal) wired.
   *   Recovery: `operations.discovery.get`.
   * - `SITE_MIGRATION_CRAWL_START_FAILED`: The crawl could not be queued; the crawl is recorded as
   *   failed. Retry. Recovery: `sites.migrations.crawls.create`.
   *
   * @example Crawl the key pages
   * ```ts
   * await moreflow.sitesMigrationsCrawlsCreate({
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @example Crawl the reference style
   * ```ts
   * await moreflow.sitesMigrationsCrawlsCreate({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   target: "reference"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsCrawlsCreate(
    input: SitesContractMap["sites.migrations.crawls.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.crawls.create"]['output']>;

  /**
   * Returns the crawl with its status. Once succeeded, result lists every page (status, title,
   * counts, forms, booking, plugins, screenshot keys, artefact key), the paths skipped by robots.txt
   * or the page cap, fonts with license class, flagged items and, for a reference crawl, its style
   * values. A failed crawl carries error {code, message}.
   *
   * Operation `sites.migrations.crawls.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_CRAWL_NOT_FOUND`: No crawl with this id exists for the migration (it was deleted
   *   with its migration). Recovery: `sites.migrations.crawls.create`.
   *
   * @example Get crawl
   * ```ts
   * await moreflow.sitesMigrationsCrawlsGet({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   crawlId: "52000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsCrawlsGet(
    input: SitesContractMap["sites.migrations.crawls.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.crawls.get"]['output']>;

  /**
   * Validates sourceUrl (and referenceUrl for match_style) as a public HTTPS website and stores its
   * canonical form with the mode and a fresh ownership challenge token (ownership.token) for the DNS
   * TXT record _moreflow-verification.<host>, the meta tag moreflow-site-verification or
   * /.well-known/moreflow-verification.txt. The migration starts at stage created. While ownership
   * is unverified it expires 14 days after creation, and an account holds at most 3 unverified
   * migrations (SITE_MIGRATION_PREVIEW_LIMIT).
   *
   * Operation `sites.migrations.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_MIGRATION_URL_INVALID`: sourceUrl or referenceUrl (context.field) is not a website address
   *   (a domain such as example.com, or an http(s):// URL) without credentials; bare domains and
   *   http:// are read as https://. Recovery: `sites.migrations.create`.
   * - `SITE_MIGRATION_URL_NOT_PUBLIC`: The host of sourceUrl or referenceUrl (context.field) does not
   *   resolve, or resolves to a private or reserved address. Recovery: `sites.migrations.create`.
   * - `SITE_MIGRATION_REFERENCE_REQUIRED`: mode match_style needs referenceUrl, the site whose style
   *   is taken over. Recovery: `sites.migrations.create`.
   * - `SITE_MIGRATION_REFERENCE_NOT_ALLOWED`: referenceUrl is only used by mode match_style; leave it
   *   out or choose match_style. Recovery: `sites.migrations.create`.
   * - `SITE_MIGRATION_PREVIEW_LIMIT`: The account already holds 3 unverified migrations
   *   (context.active, context.limit). Verify ownership of one or delete one. Recovery:
   *   `sites.migrations.list`.
   * - `SITE_MIGRATION_OWNERSHIP_UNVERIFIED`: start preview needs verified ownership of the source
   *   website; create without start, publish an ownership proof, verify it, then start. Recovery:
   *   `sites.migrations.create`.
   * - `SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED`: The requested start builds into the customer
   *   repository, which the new migration does not have yet. Recovery: `sites.migrations.create`.
   * - `SITE_MIGRATION_WORKFLOW_ACTOR_REQUIRED`: start preview runs its steps as the signed-in member;
   *   an integration without a user creates the migration without start and runs the steps one by one.
   *   Recovery: `sites.migrations.create`.
   * - `SITE_MIGRATION_WORKFLOW_NOT_CONFIGURED`: This runtime has no migration worker, so start preview
   *   is unavailable; create without start and run the steps one by one. Recovery:
   *   `sites.migrations.create`.
   * - `SITE_MIGRATION_WORKFLOW_START_FAILED`: The migration is saved, but its preview sequence could
   *   not be queued; the failure is recorded on the migration. Start it again. Recovery:
   *   `sites.migrations.start`.
   *
   * @example Modernize a site
   * ```ts
   * await moreflow.sitesMigrationsCreate({
   *   sourceUrl: "https://mpu-west.nrw",
   *   mode: "modernize"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsCreate(
    input: SitesContractMap["sites.migrations.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.create"]['output']>;

  /**
   * Irreversible. Removes the staging repository, its preview scripts and routing and the crawl
   * artefacts, then the migration. A failure removing them keeps the migration
   * (SITE_MIGRATION_RESOURCES_UNAVAILABLE); repeat the call to resume. The same cleanup runs when an
   * unverified migration expires.
   *
   * Operation `sites.migrations.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_RESOURCES_UNAVAILABLE`: The staging repository, preview or crawl artefacts could
   *   not be removed; the migration is kept, so repeat the delete. Recovery:
   *   `sites.migrations.delete`.
   *
   * @example Delete migration
   * ```ts
   * await moreflow.sitesMigrationsDelete({
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsDelete(
    input: SitesContractMap["sites.migrations.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.delete"]['output']>;

  /**
   * Pricing is AI usage only. Quotes the expected plan and build tokens per page and mode at catalog
   * prices; keep includes one to three parity iterations per page, so it costs more than modernize
   * for the same pages. With a migrationId it prices the pages of the latest succeeded crawl and
   * leaves out the plan when the scope already has a stored one (regeneratePlan true quotes it
   * again). Returns lowMicroCents and highMicroCents and the remaining balance (for a wallet
   * account, its available wallet balance). Confirm a cap (maxChargeMicroCents, usually
   * highMicroCents) on sites.migrations.plans.generate and sites.migrations.builds.create: the
   * reservation holds at most it and settlement charges actual usage only. A balance below
   * lowMicroCents fails with SITE_MIGRATION_CREDITS_INSUFFICIENT; top up the usage wallet in the
   * moreflow web app.
   *
   * Operation `sites.migrations.estimate` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_URL_INVALID`: sourceUrl is not a website address (a domain such as example.com,
   *   or an http(s):// URL) without credentials; bare domains and http:// are read as https://.
   *   Recovery: `sites.migrations.estimate`.
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_CREDITS_INSUFFICIENT`: The AI usage balance is below the low estimate, or cannot
   *   hold the confirmed maxChargeMicroCents. Nothing is charged; top up the wallet and repeat the
   *   call. Recovery: `operations.discovery.get`.
   *
   * @example Estimate a preview
   * ```ts
   * await moreflow.sitesMigrationsEstimate({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   mode: "keep",
   *   scope: "key_pages"
   * });
   * ```
   *
   * @example Estimate before creating
   * ```ts
   * await moreflow.sitesMigrationsEstimate({
   *   sourceUrl: "https://mpu-west.nrw",
   *   mode: "modernize",
   *   scope: "full",
   *   pageCount: 18
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsEstimate(
    input: SitesContractMap["sites.migrations.estimate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.estimate"]['output']>;

  /**
   * Returns the migration with its stage and stage status, the ownership challenge and state, the
   * staging connection, the preview URL, when it expires unverified, and the newest preview and full
   * build (id, status) for sites.migrations.builds.get.
   *
   * Operation `sites.migrations.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   *
   * @example Get migration
   * ```ts
   * await moreflow.sitesMigrationsGet({
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsGet(
    input: SitesContractMap["sites.migrations.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.get"]['output']>;

  /**
   * Needs verified ownership and a ready staging preview. Runs the steps in order and records its
   * progress on the migration (handOver.state, nextStep, lastError): repositories.github.create with
   * the migration (the staging tree becomes the first commit), repositories.github.inspection.get
   * and repositories.connect, sites.create with migrationId and deploy false (production happens
   * only through sites.migrations.publish), repositories.verify (the full build runs only on a
   * verified connection; poll repositories.get) and sites.migrations.staging.delete. A failure at
   * any step is returned with its own navigational error and kept in handOver.lastError; call this
   * operation again (with installationId and name while no repository exists yet) and it reuses the
   * repository, connection and site that already exist and runs the steps that did not finish, so
   * nothing is created twice and staging is never left behind. Repeating it after it completed
   * changes nothing. A migration whose customer site was deleted is closed
   * (SITE_MIGRATION_SITE_DELETED).
   *
   * Operation `sites.migrations.handOver.run` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_OWNERSHIP_UNVERIFIED`: Ownership of the source website is not verified yet;
   *   publish the DNS TXT record, meta tag or well-known file from sites.migrations.get, then verify.
   *   Recovery: `sites.migrations.ownership.verify`.
   * - `SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED`: Reason SITE_MIGRATION_SITE_DELETED: the customer
   *   site of this migration was deleted, which closes the migration. Start a new migration. Recovery:
   *   `sites.migrations.create`.
   * - `SITE_ALREADY_EXISTS`: The repository already has a site, or the migration is linked to another
   *   one (reason SITE_MIGRATION_ALREADY_HANDED_OVER); a retry of the same hand-over links an existing
   *   site itself. Recovery: `sites.migrations.handOver.run`.
   * - `GITHUB_INSTALLATION_UNKNOWN`: The installation is not registered to this account
   *   (repositories.github.installations.list). Recovery: `sites.migrations.handOver.run`.
   * - `GITHUB_REPOSITORY_NAME_TAKEN`: The installation account has a repository with this name that
   *   this hand-over did not create; choose another name. Recovery: `sites.migrations.handOver.run`.
   * - `GITHUB_REPOSITORY_STARTER_COMMIT_FAILED`: The repository was created but the staging tree could
   *   not be pushed; the repository is empty and the same call again retries the push. Recovery:
   *   `sites.migrations.handOver.run`.
   * - `GITHUB_APP_PERMISSION_MISSING`: The moreflow GitHub App lacks the Repository creation
   *   permission on this installation. Recovery: `sites.migrations.handOver.run`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `sites.migrations.handOver.run`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request; repeat the call.
   *   Recovery: `sites.migrations.handOver.run`.
   * - `REPOSITORY_CONNECTION_LIMIT_REACHED`: The account already has the maximum number of connected
   *   repositories. Recovery: `sites.migrations.handOver.run`.
   * - `SITE_LIMIT_REACHED`: The plan has no capacity for another hosted site. Recovery:
   *   `sites.migrations.handOver.run`.
   * - `SITE_MIGRATION_STAGING_DELETE_FAILED`: Staging could not be removed; the customer site exists,
   *   and the same call again resumes at that step. Recovery: `sites.migrations.handOver.run`.
   * - `TEMPORAL_START_FAILED`: The verification workflow could not be started; the same call again
   *   repeats that step. Recovery: `sites.migrations.handOver.run`.
   * - `SITE_MIGRATION_HAND_OVER_UNAVAILABLE`: A step of the hand-over is not available on this API.
   *   Recovery: `sites.migrations.handOver.run`.
   *
   * @example Hand over
   * ```ts
   * await moreflow.sitesMigrationsHandOverRun({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   installationId: "4711",
   *   name: "acme-website",
   *   private: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsHandOverRun(
    input: SitesContractMap["sites.migrations.handOver.run"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.handOver.run"]['output']>;

  /**
   * Returns the migrations, newest first. The unverified preview cap and how much of it is used:
   * sites.capabilities.get.
   *
   * Operation `sites.migrations.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("sites.migrations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.migrations.list`.
   *
   * @example List migrations
   * ```ts
   * await moreflow.sitesMigrationsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsList(
    input?: SitesContractMap["sites.migrations.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.list"]['output']>;

  /**
   * Checks one method, or all of them in the order dns_txt, meta_tag, well_known_file, against the
   * registrable host of sourceUrl (www and apex count as the same site). The first match marks the
   * migration verified with that method and time, which unlocks the full crawl, hand-over and
   * publish and ends the 14-day expiry. Already verified: returns the migration unchanged. No match:
   * SITE_MIGRATION_OWNERSHIP_NOT_FOUND naming the exact record, tag or file to publish.
   *
   * Operation `sites.migrations.ownership.verify` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_OWNERSHIP_NOT_FOUND`: No checked proof matched (context.checks). The message
   *   names the exact DNS TXT record, meta tag or file to publish; publish it and call again.
   *   Recovery: `sites.migrations.ownership.verify`.
   *
   * @example Verify by any method
   * ```ts
   * await moreflow.sitesMigrationsOwnershipVerify({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   method: "all"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsOwnershipVerify(
    input: SitesContractMap["sites.migrations.ownership.verify"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.ownership.verify"]['output']>;

  /**
   * Plans from the latest succeeded source crawl (and, for Match a style, the reference crawl, whose
   * captures are deleted once the plan exists). The model chooses sections and design tokens only.
   * Rules checked by moreflow on every plan: the text of each page is the crawl's, word for word
   * (sections only split it); Match a style takes nothing from the reference site but colours, type
   * scale, spacing and section types and order; site-specific sections only in Keep as is; fonts are
   * open-license and self-hosted (commercial or unknown fonts are replaced and flagged "upload your
   * licensed files to switch back"); media over 5 MB stays at its original URL, flagged; forms
   * become moreflow forms at the full build, booking a moreflow scheduling link,
   * shop/membership/course a flagged link to the old system. Replaces the stored plan of the crawl's
   * scope.
   *
   * Operation `sites.migrations.plans.generate` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_CRAWL_NOT_FOUND`: No crawl with this id exists for the migration (it was deleted
   *   with its migration). Recovery: `sites.migrations.crawls.create`.
   * - `SITE_MIGRATION_PLAN_CRAWL_MISSING`: No succeeded source crawl exists for the migration (or the
   *   given crawlId has not succeeded). Recovery: `sites.migrations.crawls.create`.
   * - `SITE_MIGRATION_PLAN_REFERENCE_CRAWL_MISSING`: A Match a style plan needs a succeeded crawl of
   *   the reference site. Recovery: `sites.migrations.crawls.create`.
   * - `SITE_MIGRATION_CREDITS_INSUFFICIENT`: The AI usage balance is below the low estimate, or cannot
   *   hold the confirmed maxChargeMicroCents. Nothing is charged; top up the wallet and repeat the
   *   call. Recovery: `operations.discovery.get`.
   * - `SITE_MIGRATION_PLAN_NOT_CONFIGURED`: This runtime has no plan model or artefact storage.
   *   Recovery: `operations.discovery.get`.
   * - `SITE_MIGRATION_PLAN_MODEL_FAILED`: The model call failed; measured usage was charged. Retry.
   *   Recovery: `sites.migrations.plans.generate`.
   * - `SITE_MIGRATION_PLAN_INVALID_OUTPUT`: The model answered a plan that breaks the schema or the
   *   mode rules (context.violations); nothing was stored and its usage was charged. Retry. Recovery:
   *   `sites.migrations.plans.generate`.
   *
   * @example Generate the preview plan
   * ```ts
   * await moreflow.sitesMigrationsPlansGenerate({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   maxChargeMicroCents: 250000000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsPlansGenerate(
    input: SitesContractMap["sites.migrations.plans.generate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.plans.generate"]['output']>;

  /**
   * Returns the stored plan of the migration for the scope (key_pages by default) with its revision;
   * pass the revision to plans.update.
   *
   * Operation `sites.migrations.plans.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_PLAN_NOT_FOUND`: No plan exists for the migration and scope yet. Recovery:
   *   `sites.migrations.plans.generate`.
   *
   * @example Get the preview plan
   * ```ts
   * await moreflow.sitesMigrationsPlansGet({
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsPlansGet(
    input: SitesContractMap["sites.migrations.plans.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.plans.get"]['output']>;

  /**
   * Applies page changes (included, route, content sections) and optionally replaces the redirects;
   * routes, URL map and content files follow. Text, images, forms, booking and link-outs stay as the
   * crawl gave them. Rules checked by moreflow on every plan: the text of each page is the crawl's,
   * word for word (sections only split it); Match a style takes nothing from the reference site but
   * colours, type scale, spacing and section types and order; site-specific sections only in Keep as
   * is; fonts are open-license and self-hosted (commercial or unknown fonts are replaced and flagged
   * "upload your licensed files to switch back"); media over 5 MB stays at its original URL,
   * flagged; forms become moreflow forms at the full build, booking a moreflow scheduling link,
   * shop/membership/course a flagged link to the old system. Rebuild the preview afterwards.
   *
   * Operation `sites.migrations.plans.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_PLAN_NOT_FOUND`: No plan exists for the migration and scope yet. Recovery:
   *   `sites.migrations.plans.generate`.
   * - `SITE_MIGRATION_PLAN_RULES_VIOLATED`: The change breaks a plan rule (context.violations lists
   *   path, rule and message) or names a page the plan does not have; nothing was saved. Recovery:
   *   `sites.migrations.plans.get`.
   * - `SITE_MIGRATION_PLAN_REVISION_CONFLICT`: The plan changed since expectedRevision; read it again
   *   and repeat the change. Recovery: `sites.migrations.plans.get`.
   *
   * @example Exclude a page
   * ```ts
   * await moreflow.sitesMigrationsPlansUpdate({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   expectedRevision: 1,
   *   pages: [
   *     {
   *       sourcePath: "/impressum-alt/",
   *       included: false
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsPlansUpdate(
    input: SitesContractMap["sites.migrations.plans.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.plans.update"]['output']>;

  /**
   * The customer presses Go live after verification and parity. One publish of a migration runs at a
   * time (SITE_MIGRATION_PUBLISH_IN_PROGRESS). Gates, each a navigational error: verified ownership
   * (sites.migrations.ownership.verify), the hand-over to a site on your own repository
   * (sites.migrations.handOver.run; REPOSITORY_CONNECTION_UNVERIFIED names repositories.verify), a
   * succeeded full build of the current plan with its ready preview
   * (sites.migrations.builds.create), and the parity report the full sequence recorded for exactly
   * that build (SITE_MIGRATION_PARITY_REQUIRED while it is running or newer than the last check;
   * SITE_MIGRATION_PARITY_FAILED or SITE_MIGRATION_VISUAL_PARITY_FAILED when it failed). Parity is
   * never run inside this call. Then the source host is checked without writing anything: its mode,
   * an active zone in moreflow DNS for a root domain (SITE_DOMAIN_ZONE_NOT_FOUND:
   * domains.dns.zones.import), the address records that need confirmation (CONFIRMATION_REQUIRED:
   * repeat with replaceDnsRecords) and whether another site serves it; a refusal leaves the
   * production branch and the live site untouched. Only then it lands the built commit on the
   * production branch of the site through the GitHub App (a fast-forward, or a merge commit when the
   * branch only gained commits without file changes; changes of yours the build does not contain are
   * never overwritten: SITE_MIGRATION_PUBLISH_BUILD_REQUIRED with reason
   * SITE_MIGRATION_PRODUCTION_BRANCH_DIVERGED asks for a new build, which starts from the production
   * branch) and deploys that commit to production (the 301s ship in public/_redirects and were just
   * checked), attaches the source host through sites.domains.create and returns the exact DNS
   * records. Production for a migration happens only here; builds deploy previews. Repeat it safely,
   * also after a failed deployment, DNS or 404 watch: nothing is built or attached twice and the
   * watch restarts. Afterwards the baseline SEO audit runs on its own after the production deploy,
   * and once DNS points to the site parity runs again on the live host and 404s on the old URLs are
   * reported on the migration for 14 days (stage publish: pending, running, succeeded or failed with
   * stageError).
   *
   * Operation `sites.migrations.publish` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_OWNERSHIP_UNVERIFIED`: Ownership of the source website is not verified yet;
   *   publish the DNS TXT record, meta tag or well-known file from sites.migrations.get, then verify.
   *   Recovery: `sites.migrations.ownership.verify`.
   * - `SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED`: The migration is not handed over to a site on
   *   your own repository yet. Recovery: `sites.migrations.handOver.run`.
   * - `SITE_MIGRATION_PUBLISH_BUILD_REQUIRED`: No full build succeeded on the customer site, the
   *   newest one failed, its preview deployment is gone, or (reason
   *   SITE_MIGRATION_PRODUCTION_BRANCH_DIVERGED) the production branch gained changes the build does
   *   not contain. Recovery: `sites.migrations.builds.create`.
   * - `SITE_MIGRATION_PUBLISH_BUILD_IN_PROGRESS`: The newest full build is still queued or running, or
   *   (reason SITE_MIGRATION_SEQUENCE_RUNNING) the full sequence is still crawling, planning, building
   *   or checking parity. Recovery: `sites.migrations.builds.get`.
   * - `SITE_MIGRATION_PUBLISH_BUILD_STALE`: The full plan changed after the newest full build; build
   *   the current plan before going live. Recovery: `sites.migrations.builds.create`.
   * - `SITE_MIGRATION_PARITY_FAILED`: The full sequence found the build different from the source site
   *   page by page, or a 301 of the URL map missing (the message and sites.parity.run list them);
   *   reason SITE_MIGRATION_PARITY_REQUIRED: no passed parity report covers the newest full build yet,
   *   so the full phase has to run again. Recovery: `sites.parity.run`.
   * - `SITE_MIGRATION_VISUAL_PARITY_FAILED`: Keep as is: the full sequence found the build not
   *   visually identical to the source (sites.parity.visual.run); a new full build iterates on the
   *   worst pages. Recovery: `sites.migrations.builds.create`.
   * - `SITE_MIGRATION_PARITY_UNAVAILABLE`: The parity check (fetcher, or the browser worker for Keep
   *   as is) is not available on this API. Recovery: `sites.migrations.get`.
   * - `SITE_DEPLOYMENT_NOT_READY`: The production deployment could not be promoted
   *   (sites.deployments.publish rules); the recovery reads or rebuilds it. Recovery:
   *   `sites.deployments.get`.
   * - `SITE_DOMAIN_ZONE_NOT_FOUND`: The source host is a root domain that is not a zone in moreflow
   *   DNS: import the zone, or use the www host at your DNS provider. Recovery:
   *   `domains.dns.zones.import`.
   * - `SITE_DOMAIN_ZONE_NOT_ACTIVE`: The zone exists but its nameservers do not point to moreflow yet.
   *   Recovery: `domains.dns.zones.import`.
   * - `SITE_DOMAIN_MODE_INVALID`: custom_hostname was requested for a root domain, which cannot be a
   *   CNAME. Recovery: `sites.migrations.publish`.
   * - `SITE_DOMAIN_TAKEN`: Another site or Cloudflare zone already serves the source host. Recovery:
   *   `sites.domains.list`.
   * - `SITE_DOMAIN_LIMIT_REACHED`: The site already has the maximum number of domains. Recovery:
   *   `sites.domains.delete`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Reason
   *   SITE_DOMAIN_DNS_RECORDS_EXIST: address records on the source host point elsewhere; repeat with
   *   replaceDnsRecords: true after the person confirmed. Recovery: `sites.migrations.publish`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Go live
   * ```ts
   * await moreflow.sitesMigrationsPublish({
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsPublish(
    input: SitesContractMap["sites.migrations.publish"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.publish"]['output']>;

  /**
   * Runs after sites.create with migrationId linked the migration to the customer site
   * (migration.siteId). Deletes the staging site (scripts, routing), the staging git bundles in
   * object storage and the moreflow_staging connection; the migration record, its crawls and plans
   * stay for the full build on the customer site. Refused with
   * SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED before the customer site exists. Repeating it after
   * success changes nothing.
   *
   * Operation `sites.migrations.staging.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED`: Staging is kept until the customer site exists:
   *   hand the migration over first (sites.migrations.handOver.run). Recovery:
   *   `sites.migrations.handOver.run`.
   * - `SITE_MIGRATION_STAGING_DELETE_FAILED`: The staging site, repository or connection could not be
   *   removed; what was removed stays removed, so repeat the call. Recovery:
   *   `sites.migrations.staging.delete`.
   *
   * @example Release staging
   * ```ts
   * await moreflow.sitesMigrationsStagingDelete({
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsStagingDelete(
    input: SitesContractMap["sites.migrations.staging.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.staging.delete"]['output']>;

  /**
   * preview: crawl the key pages (and the reference style for match_style), generate the plan, build
   * the preview. full, after hand-over: crawl everything, plan, build into your repository, then
   * check parity with the live site (and visual parity for keep). Each step is the same operation
   * you can call alone; the migration records stage, stageStatus and the navigational stageError of
   * a failed step, which ends the sequence. One sequence runs per migration, whatever the phase:
   * while one is running the start is refused with FORBIDDEN (reason SITE_MIGRATION_IN_PROGRESS),
   * cancel it first; a finished or failed phase may be started again. When the phase's scope already
   * has a stored plan, it starts at the build from that plan, keeping the plan's edits (crawl and
   * plan are not run or charged again). With regeneratePlan: true it ignores the stored plan and
   * runs a fresh crawl and plan generation (charged) before the build. Cancel with
   * sites.migrations.cancel.
   *
   * Operation `sites.migrations.start` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_MIGRATION_NOT_FOUND`: No website migration with this id exists in the account (it was
   *   deleted, or expired unverified). Recovery: `sites.migrations.list`.
   * - `SITE_MIGRATION_OWNERSHIP_UNVERIFIED`: Ownership of the source website is not verified yet;
   *   publish the DNS TXT record, meta tag or well-known file from sites.migrations.get, then verify.
   *   Recovery: `sites.migrations.ownership.verify`.
   * - `SITE_MIGRATION_CUSTOMER_REPOSITORY_REQUIRED`: phase full builds into the customer repository:
   *   hand the migration over first, so it has a site on a customer-held connection. Recovery:
   *   `sites.migrations.handOver.run`.
   * - `SITE_MIGRATION_WORKFLOW_NOT_CONFIGURED`: This runtime has no migration worker (Temporal) wired;
   *   run the steps one by one instead. Recovery: `sites.migrations.crawls.create`.
   * - `SITE_MIGRATION_WORKFLOW_ACTOR_REQUIRED`: The sequence runs its steps as a signed-in member; an
   *   integration without a user runs the steps one by one. Recovery:
   *   `sites.migrations.crawls.create`.
   * - `SITE_MIGRATION_WORKFLOW_START_FAILED`: The sequence could not be queued; the failure is
   *   recorded on the migration. Retry. Recovery: `sites.migrations.start`.
   *
   * @example Straight to the preview
   * ```ts
   * await moreflow.sitesMigrationsStart({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   phase: "preview",
   *   maxChargeMicroCents: 600000000
   * });
   * ```
   *
   * @example Full migration after hand-over
   * ```ts
   * await moreflow.sitesMigrationsStart({
   *   migrationId: "52000000-0000-4000-8000-000000000501",
   *   phase: "full",
   *   maxChargeMicroCents: 2500000000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesMigrationsStart(
    input: SitesContractMap["sites.migrations.start"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.migrations.start"]['output']>;

  /**
   * Fetches each URL (default: the reference sitemap) on both origins with GET only, at most two at
   * a time, and returns every check with both values. Candidate values have the candidate origin
   * replaced by the reference origin; JSON-LD is key-sorted. A run has a time budget and a window
   * (cursor, limit); nextCursor continues it. Sitemap, robots.txt and the 301 map are checked in the
   * first window. Screenshots are compared by sites.parity.visual.run over the same URL list and
   * windows.
   *
   * Operation `sites.parity.run` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_PARITY_CANDIDATE_NOT_PREVIEW`: The candidate origin is not the preview URL of a deployment
   *   of the given site. Recovery: `sites.deployments.list`.
   * - `SITE_PARITY_SAME_ORIGIN`: Reference and candidate are the same origin. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_PARITY_SITEMAP_UNAVAILABLE`: The reference sitemap could not be read; pass urls instead.
   *   Recovery: `sites.parity.run`.
   * - `SITE_PARITY_NO_URLS`: No URL on the reference origin was found to check. Recovery:
   *   `sites.parity.run`.
   * - `SITE_PARITY_NOT_CONFIGURED`: The outbound fetcher for parity checks is not wired on this API.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.parity.run`.
   *
   * @example Preview against the live site
   * ```ts
   * await moreflow.sitesParityRun({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   referenceOrigin: "https://mpu-west.nrw",
   *   candidateOrigin: "https://a1b2c3d-mpu-west.preview.example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesParityRun(
    input: SitesContractMap["sites.parity.run"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.parity.run"]['output']>;

  /**
   * Loads each URL (default: the reference sitemap, the same list and windows as sites.parity.run)
   * on both origins in one isolated browser session on the browser worker, one page at a time, at
   * desktop 1440×900, mobile 390×844. Full-page screenshots up to 6000 px high are compared pixel by
   * pixel; the compared area is the larger of both sizes, so a page that changed size differs by the
   * missing area. A viewport passes when its differenceRatio is at most threshold; differenceBounds
   * locates the change. maskSelectors hides dynamic regions on both sides. Screenshots are not
   * stored. A run has a time budget and a window (cursor, limit); nextCursor continues it.
   *
   * Operation `sites.parity.visual.run` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_PARITY_CANDIDATE_NOT_PREVIEW`: The candidate origin is not the preview URL of a deployment
   *   of the given site. Recovery: `sites.deployments.list`.
   * - `SITE_PARITY_SAME_ORIGIN`: Reference and candidate are the same origin. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_PARITY_SITEMAP_UNAVAILABLE`: The reference sitemap could not be read; pass urls instead.
   *   Recovery: `sites.parity.visual.run`.
   * - `SITE_PARITY_NO_URLS`: No URL on the reference origin was found to check. Recovery:
   *   `sites.parity.visual.run`.
   * - `SITE_PARITY_NOT_CONFIGURED`: The outbound fetcher that reads the sitemap is not wired on this
   *   API. Recovery: `operations.discovery.get`.
   * - `SITE_PARITY_VISUAL_NOT_CONFIGURED`: This runtime has no browser worker for screenshots; the SEO
   *   check still runs. Recovery: `sites.parity.run`.
   * - `SITE_PARITY_VISUAL_BROWSER_UNAVAILABLE`: The browser worker could not start a session
   *   (capacity, drain or launch failure); retry later. Recovery: `sites.parity.visual.run`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.parity.visual.run`.
   *
   * @example Preview against the live site
   * ```ts
   * await moreflow.sitesParityVisualRun({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   referenceOrigin: "https://mpu-west.nrw",
   *   candidateOrigin: "https://a1b2c3d-mpu-west.preview.example.com"
   * });
   * ```
   *
   * @example Next window, desktop only, with a cookie banner masked
   * ```ts
   * await moreflow.sitesParityVisualRun({
   *   referenceOrigin: "https://mpu-west.nrw",
   *   candidateOrigin: "https://a1b2c3d-mpu-west.preview.example.com",
   *   viewports: [
   *     "desktop"
   *   ],
   *   maskSelectors: [
   *     "#cookie-banner"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesParityVisualRun(
    input: SitesContractMap["sites.parity.visual.run"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.parity.visual.run"]['output']>;

  /**
   * Preview hosts (each deployment URL on the platform zone) are always noindex. Mode off lets
   * everyone in; sign_in sends visitors through moreflow sign-in and admits members of this account;
   * password asks for a shared password, stored only as a hash. Rewrites the routing of every ready
   * preview at once. Mode password without password keeps the current one.
   *
   * Operation `sites.previews.protection.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_PREVIEW_PASSWORD_REQUIRED`: Mode password was chosen without a password and the site has
   *   none yet. Recovery: `sites.previews.protection.update`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Password protect previews
   * ```ts
   * await moreflow.sitesPreviewsProtectionUpdate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   mode: "password",
   *   password: "correct horse battery"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesPreviewsProtectionUpdate(
    input: SitesContractMap["sites.previews.protection.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.previews.protection.update"]['output']>;

  /**
   * Get Search Console connection status.
   *
   * Reports the account Google Search Console connection: status (disconnected,
   * needs_site_selection, connected, needs_reconnect), the selected site, granted scopes, whether
   * indexing and sitemap-write scopes were granted, missing scopes, whether a scope upgrade is
   * required, when sites were last synced, a recovery operation id when action is needed, and
   * whether the caller can manage the connection. Read-only; use it before listing sites, submitting
   * sitemaps, or requesting indexing.
   *
   * Operation `sites.searchConsole.connection.status.get` (query, beta, contract v2).
   *
   * @example Check Search Console readiness for an account
   * ```ts
   * await moreflow.sitesSearchConsoleConnectionStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSearchConsoleConnectionStatusGet(
    input?: SitesContractMap["sites.searchConsole.connection.status.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.searchConsole.connection.status.get"]['output']>;

  /**
   * Get Search Console diagnosis.
   *
   * Reads Search Console performance for startDate..endDate and the equally long period before it
   * (plus brandedClassification when supported by the property) and the sitemap list, and runs
   * backend rules that produce anomaly signals plus positive-pattern and non-branded highlights.
   * limit controls how many rows per dimension are read before the rules run. Nothing is changed.
   *
   * Operation `sites.searchConsole.diagnosis.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected for this account.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored Google Search Console credential is
   *   missing, ambiguous, or was rejected. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_SELECTION_REQUIRED`: No Search Console site property is selected for this
   *   account. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: Google Search Console API quota is exhausted. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The connected Google account lacks verified access to the
   *   selected property. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: Google Search Console returned an unexpected provider error.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   *
   * @example Diagnose the last 28 days
   * ```ts
   * await moreflow.sitesSearchConsoleDiagnosisGet({
   *   startDate: "2026-08-17",
   *   endDate: "2026-09-13",
   *   limit: 500
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSearchConsoleDiagnosisGet(
    input: SitesContractMap["sites.searchConsole.diagnosis.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.searchConsole.diagnosis.get"]['output']>;

  /**
   * Search Console Indexing Requests Create.
   *
   * Retained for compatibility. After checking account management access, returns
   * SEARCH_CONSOLE_INDEXING_API_DISABLED without resolving credentials, consuming quota, or
   * contacting Google. Use sites.searchConsole.sitemaps.list and sites.searchConsole.sitemaps.create
   * for page discovery.
   *
   * Operation `sites.searchConsole.indexingRequests.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEARCH_CONSOLE_INDEXING_API_DISABLED`: Google Indexing API submissions are disabled; submit or
   *   inspect sitemaps instead. Recovery: `sites.searchConsole.sitemaps.list`.
   *
   * @example Request indexing of an updated page
   * ```ts
   * await moreflow.sitesSearchConsoleIndexingRequestsCreate({
   *   url: "https://coaching-mueller.de/angebot/fuehrungskraefte-coaching",
   *   type: "url_updated"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSearchConsoleIndexingRequestsCreate(
    input: SitesContractMap["sites.searchConsole.indexingRequests.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.searchConsole.indexingRequests.create"]['output']>;

  /**
   * List Search Console sites.
   *
   * Refreshes the list of Google Search Console properties (site URLs with permission level) visible
   * to the tenant’s connected Google account. Requires a completed Search Console connection;
   * otherwise a connection-status recovery is suggested.
   *
   * Operation `sites.searchConsole.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.searchConsole.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected for this account.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored Google Search Console credential is
   *   missing, ambiguous, or was rejected. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: Google Search Console API quota is exhausted. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The connected Google account lacks verified access.
   *   Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: Google Search Console returned an unexpected provider error.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.searchConsole.list`.
   *
   * @example Pick the website property to report on
   * ```ts
   * await moreflow.sitesSearchConsoleList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSearchConsoleList(
    input?: SitesContractMap["sites.searchConsole.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.searchConsole.list"]['output']>;

  /**
   * Get Search Console performance.
   *
   * Queries the Search Analytics of the connected Google Search Console site for startDate..endDate
   * (YYYY-MM-DD) and returns rows with clicks, impressions, CTR, and average position, grouped by up
   * to four dimensions (date, query, page, country, device, search_appearance; default date) and
   * optionally filtered by dimension expressions or brandedClassification (branded or non_branded;
   * cannot be combined with a query filter). searchType selects web, image, video, news, discover,
   * or google_news. Returns up to limit rows unpaginated plus a reusable artifact reference.
   *
   * Operation `sites.searchConsole.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected for this account.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored Google Search Console credential is
   *   missing, ambiguous, or was rejected. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_SELECTION_REQUIRED`: No Search Console site property is selected for this
   *   account. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: Google Search Console API quota is exhausted. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The connected Google account lacks verified access to the
   *   selected property. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: Google Search Console returned an unexpected provider error.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   *
   * @example Top queries of the last four weeks
   * ```ts
   * await moreflow.sitesSearchConsolePerformanceGet({
   *   startDate: "2026-08-17",
   *   endDate: "2026-09-13",
   *   dimensions: [
   *     "query"
   *   ],
   *   filters: [
   *     {
   *       dimension: "country",
   *       operator: "equals",
   *       expression: "deu"
   *     }
   *   ],
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSearchConsolePerformanceGet(
    input: SitesContractMap["sites.searchConsole.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.searchConsole.performance.get"]['output']>;

  /**
   * Search Console Sitemaps Create.
   *
   * Submits feedpath to the selected Google Search Console property. Existing connections with only
   * the read-only Search Console scope remain usable for reads, but must reconnect before this write
   * is allowed.
   *
   * Operation `sites.searchConsole.sitemaps.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected for this account.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The Google Search Console OAuth connection expired
   *   or was revoked. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_INSUFFICIENT_SCOPE`: The Search Console connection only has read-only scope and
   *   must be reconnected for sitemap writes. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_SELECTION_REQUIRED`: No Google Search Console property is selected for this
   *   account. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The selected Google Search Console property is not verified.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE`: The connected Google account no longer has access to the
   *   selected Search Console property. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: Google Search Console API quota was exceeded. Recovery:
   *   `operations.discovery.get`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: Google Search Console returned an unexpected provider error.
   *   Recovery: `sites.searchConsole.sitemaps.list`.
   *
   * @example Submit the public sitemap after a site change
   * ```ts
   * await moreflow.sitesSearchConsoleSitemapsCreate({
   *   feedpath: "https://www.nordlicht-consulting.example/sitemap.xml"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSearchConsoleSitemapsCreate(
    input: SitesContractMap["sites.searchConsole.sitemaps.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.searchConsole.sitemaps.create"]['output']>;

  /**
   * List Search Console sitemaps.
   *
   * Reads the sitemaps registered in Google Search Console for the connected site and returns each
   * sitemap path with its type, last submission and download times, whether it is pending, and its
   * error and warning counts. Requires a completed Search Console connection with a selected site.
   *
   * Operation `sites.searchConsole.sitemaps.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.searchConsole.sitemaps.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected for this account.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored Google Search Console credential is
   *   missing, ambiguous, or was rejected. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_SELECTION_REQUIRED`: No Search Console site property is selected for this
   *   account. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: Google Search Console API quota is exhausted. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The connected Google account lacks verified access to the
   *   selected property. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: Google Search Console returned an unexpected provider error.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.searchConsole.sitemaps.list`.
   *
   * @example Check sitemap health
   * ```ts
   * await moreflow.sitesSearchConsoleSitemapsList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSearchConsoleSitemapsList(
    input?: SitesContractMap["sites.searchConsole.sitemaps.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.searchConsole.sitemaps.list"]['output']>;

  /**
   * Inspect Search Console URL.
   *
   * Calls the Search Console URL Inspection API for url, which must belong to the connected site,
   * and returns whether it is indexed (verdict PASS), its coverage state, the Google-selected and
   * user-declared canonical URLs, last crawl time, robots and indexing states, and the sitemaps that
   * reference it. languageCode localizes the human-readable messages. Google Indexing API
   * submissions are disabled; use the sitemap operations for page discovery.
   *
   * Operation `sites.searchConsole.urlInspection.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected for this account.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored Google Search Console credential is
   *   missing, ambiguous, or was rejected. Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_SELECTION_REQUIRED`: No Search Console site property is selected for this
   *   account. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: Google Search Console API quota is exhausted. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The connected Google account lacks verified access to the
   *   selected property. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: Google Search Console returned an unexpected provider error.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE`: The requested URL does not belong to the selected Search
   *   Console site property. Recovery: `sites.searchConsole.list`.
   *
   * @example Is the pricing page indexed
   * ```ts
   * await moreflow.sitesSearchConsoleUrlInspectionGet({
   *   url: "https://www.nordlicht-consulting.example/preise",
   *   languageCode: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSearchConsoleUrlInspectionGet(
    input: SitesContractMap["sites.searchConsole.urlInspection.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.searchConsole.urlInspection.get"]['output']>;

  /**
   * Manage a fenced SEO action from planning through trusted evidence. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.actions.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_IDEMPOTENCY_CONFLICT`: The idempotency key was used with different action input.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_OPERATION_INVALID`: The operation allowlist contains an unknown or disallowed
   *   operation. Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_BUDGET_EXCEEDED`: The estimate exceeds the configured action budget. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoActionsCreate({
   *   workId: "seo-work-1",
   *   title: "Measure the CRM page",
   *   kind: "measurement",
   *   allowedOperationIds: [
   *     "sites.seo.performance.observations.list"
   *   ],
   *   fenceToken: "fence-1",
   *   operationId: "sites.seo.performance.observations.list",
   *   summary: "Capture a Search Console baseline."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoActionsCreate(
    input: SitesContractMap["sites.seo.actions.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.actions.create"]['output']>;

  /**
   * Execute one approved SEO action through its typed executor. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.actions.execute` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_NOT_FOUND`: The action id does not exist in the current tenant. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_REVIEW_REQUIRED`: The current action revision requires approval before execution.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_EXECUTOR_MISSING`: The action has no stored executor specification. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_EXECUTOR_INVALID`: The stored executor is not registered. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_EXECUTOR_PARAMS_INVALID`: The stored executor parameters no longer validate, or an
   *   AI recheck names no tracked question or one that is no longer tracked. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_OPERATION_INVALID`: The selected operation is not authorized by this action.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_EXECUTOR_UNAVAILABLE`: The canonical dispatch or repository adapter is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_TAKEN_OVER`: A manual action cannot be dispatched by Flow or a service. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUTOMATION_PAUSED`: A service or Flow tries to dispatch while site automation is paused.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_FULL_AUTONOMY_APPROVAL_REVOKED`: The consent that approved this action is no longer valid.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_START_CONFLICT`: The action changes while starting or rechecking consent. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_FULL_AUTONOMY_REVERT_PENDING`: A broken full-autonomy change must be reverted before new
   *   work. Recovery: `operations.discovery.get`.
   * - `SEO_IMPROVEMENT_BASELINE_REQUIRED`: The page improvement adapter cannot capture a valid
   *   baseline. Recovery: `operations.discovery.get`.
   * - `SEO_PLAN_REPOSITORY_REQUIRED`: The executor needs an active connected website repository.
   *   Recovery: `sites.seo.siteContext.update`.
   * - `SEO_ARTIFACT_BINDING_INVALID`: A file does not match the persisted artifact and approved path.
   *   Recovery: `sites.seo.content.get`.
   * - `SEO_ACTION_EXECUTION_LINK_FAILED`: The execution or its completed result cannot be durably
   *   linked. Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_AUTHORITY_REVOKED`: The authority revision, fence, delegation or member permission
   *   changes before dispatch. Recovery: `operations.discovery.get`.
   * - `SEO_EXECUTOR_FAILED`: The invoked executor fails without a more specific declared domain
   *   reason. Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_TARGET_REQUIRED`: The executor needs an exact editable website page. Recovery:
   *   `sites.seo.targets.create`.
   * - `SEO_BASELINE_REQUIRED`: A structured page edit requires an immutable baseline. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_SEARCH_CONSOLE_PROPERTY_REQUIRED`: Index executors need the connected site Search Console
   *   property. Recovery: `sites.seo.siteContext.update`.
   * - `SEO_ACTION_ALREADY_TERMINAL`: A completed or cancelled action cannot start again. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_TRANSITION_INVALID`: The current action planning or execution state cannot start.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoActionsExecute({
   *   actionId: "seo-action-1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoActionsExecute(
    input: SitesContractMap["sites.seo.actions.execute"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.actions.execute"]['output']>;

  /**
   * Manage a fenced SEO action from planning through trusted evidence. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.actions.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.actions.get`.
   * - `SEO_ACTION_INVALID_CURSOR`: Never returned any more; an unusable cursor returns INVALID_CURSOR.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_READ_FAILED`: The action repository is unavailable; retry the read. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_EVENT_INVALID`: The stored action history contains an event the read cannot apply.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_EXECUTION_CONFLICT`: A concurrent execution changed the action while it was read;
   *   retry the read. Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_NOT_FOUND`: The action does not exist in the credential tenant. Recovery:
   *   `sites.seo.actions.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoActionsGet({
   *   actionId: "seo-action-1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoActionsGet(
    input: SitesContractMap["sites.seo.actions.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.actions.get"]['output']>;

  /**
   * Manage a fenced SEO action from planning through trusted evidence. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.actions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.actions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.actions.list`.
   * - `SEO_ACTION_INVALID_CURSOR`: Never returned any more; an unusable cursor returns INVALID_CURSOR.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_READ_FAILED`: The action repository is unavailable; retry the read. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_EVENT_INVALID`: The stored action history contains an event the read cannot apply.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_EXECUTION_CONFLICT`: A concurrent execution changed the action while it was read;
   *   retry the read. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoActionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoActionsList(
    input?: SitesContractMap["sites.seo.actions.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.actions.list"]['output']>;

  /**
   * Reconcile a repository-backed SEO action from its durable change state. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.actions.reconcile` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RECONCILE_UNAVAILABLE`: Repository reconciliation is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_NOT_FOUND`: The action does not exist in the tenant. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_REPOSITORY_CHANGE_MISMATCH`: The change is not linked to this action. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_REPOSITORY_CHANGE_NOT_FOUND`: The linked repository change does not exist. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_IDEMPOTENCY_CONFLICT`: The idempotency key has already been used for different
   *   input. Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_REVISION_CONFLICT`: The action revision changes while recording reconciliation.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoActionsReconcile({
   *   actionId: "seo-action-1",
   *   repositoryChangeId: "repository-change-1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoActionsReconcile(
    input: SitesContractMap["sites.seo.actions.reconcile"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.actions.reconcile"]['output']>;

  /**
   * Manage a fenced SEO action from planning through trusted evidence. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.actions.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_IDEMPOTENCY_CONFLICT`: The idempotency key was used with different action input.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_OPERATION_INVALID`: The operation allowlist contains an unknown or disallowed
   *   operation. Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_BUDGET_EXCEEDED`: The estimate exceeds the configured action budget. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_NOT_FOUND`: The action does not exist in the credential tenant. Recovery:
   *   `sites.seo.actions.list`.
   * - `SEO_ACTION_ALREADY_TERMINAL`: Completed or cancelled actions cannot be changed. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_CONTROL_DENIED`: Flow cannot take over work or assign manual control. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_REVISION_CONFLICT`: The action revision changed. Recovery: `sites.seo.actions.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoActionsUpdate({
   *   actionId: "seo-action-1",
   *   expectedRevision: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoActionsUpdate(
    input: SitesContractMap["sites.seo.actions.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.actions.update"]['output']>;

  /**
   * SEO managers only. Takes a tracked `promptId` (from sites.seo.ai.prompts.list) and the `pageUrl`
   * that should carry the answer, grounds the answer in the saved website profile and the page text,
   * and returns the answer with its JSON-LD. When the facts cannot support an answer it fails with
   * SEO_AI_ANSWER_UNSUPPORTED; add offer and services with marketing.businessContext.update.
   *
   * Operation `sites.seo.ai.answers.generate` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_PROMPT_NOT_FOUND`: The tracked question does not exist or is no longer tracked.
   *   Recovery: `sites.seo.ai.prompts.list`.
   * - `SEO_SITE_CONTEXT_REQUIRED`: No website profile is saved for the account. Recovery:
   *   `sites.seo.siteContext.create`.
   * - `SEO_AI_ANSWER_UNSUPPORTED`: The saved business facts cannot answer the question without
   *   inventing claims. Recovery: `marketing.businessContext.update`.
   * - `SEO_AI_ANSWER_UNAVAILABLE`: Answer generation is not configured or the model call failed.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Generate a ready-to-paste FAQ answer and FAQPage JSON-LD for a tracked AI question from verified business facts. Paid model call; nothing is stored or published.
   * ```ts
   * await moreflow.sitesSeoAiAnswersGenerate({
   *   promptId: "prompt_id",
   *   pageUrl: "https://beispiel-coaching.de/page"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiAnswersGenerate(
    input: SitesContractMap["sites.seo.ai.answers.generate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.answers.generate"]['output']>;

  /**
   * SEO managers only. Takes a tracked `promptId`, diagnoses why current AI answers do not cite the
   * website, and creates an SEO action on the matched page (or the home page). Needs a saved website
   * domain and current answers: run sites.seo.ai.prompts.run first on SEO_AI_BASELINE_REQUIRED.
   * Follow a paste-ready to-do with sites.seo.ai.answers.verify.
   *
   * Operation `sites.seo.ai.answers.propose` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_PROMPT_NOT_FOUND`: The tracked question does not exist or is no longer tracked.
   *   Recovery: `sites.seo.ai.prompts.list`.
   * - `SEO_SITE_CONTEXT_REQUIRED`: No website profile with a domain is saved for the account.
   *   Recovery: `sites.seo.siteContext.create`.
   * - `SEO_AI_BASELINE_REQUIRED`: The question has no current AI answers to improve on. Recovery:
   *   `sites.seo.ai.prompts.run`.
   * - `SEO_AI_ANSWER_ALREADY_CITED`: Every current answer already cites the website. Recovery:
   *   `sites.seo.ai.prompts.snapshots.list`.
   * - `SEO_AI_ANSWER_NO_PAGE`: No page of the website is known to put the answer on. Recovery:
   *   `sites.seo.audits.run`.
   * - `SEO_ACTION_CREATE_FAILED`: The action could not be created. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Turn one tracked AI question the assistants answer without citing the website into the same action the autopilot plans: a repository change on a verified page, or a paste-ready answer to-do. Returns an open action for the question instead of creating a second one. No paid call.
   * ```ts
   * await moreflow.sitesSeoAiAnswersPropose({
   *   promptId: "prompt_id"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiAnswersPropose(
    input: SitesContractMap["sites.seo.ai.answers.propose"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.answers.propose"]['output']>;

  /**
   * SEO managers only. Fetches the handoff page of the answer action `actionId` and, when the answer
   * is found, marks the action live with its verification time. Returns SEO_AI_ANSWER_NOT_LIVE until
   * the page is published; call it again after the customer pastes the answer. An already verified
   * action is returned unchanged.
   *
   * Operation `sites.seo.ai.answers.verify` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_NOT_FOUND`: The action does not exist in the current tenant. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_ANSWER_HANDOFF_MISSING`: The action has no generated answer waiting to be added to the
   *   website. Recovery: `sites.seo.actions.execute`.
   * - `SEO_LIVE_FETCH_FAILED`: The page could not be read. Recovery: `sites.seo.ai.answers.verify`.
   * - `SEO_AI_ANSWER_NOT_LIVE`: The live page does not show the answer yet. Recovery:
   *   `sites.seo.ai.answers.verify`.
   * - `SEO_ACTION_REVISION_CONFLICT`: The action changed while the page was checked. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Check that the customer added the generated answer to the live page; once seen, the action is live and its AI recheck is scheduled.
   * ```ts
   * await moreflow.sitesSeoAiAnswersVerify({
   *   actionId: "action_id"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiAnswersVerify(
    input: SitesContractMap["sites.seo.ai.answers.verify"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.answers.verify"]['output']>;

  /**
   * Create or reopen the editable content brief for a tracked AI prompt, preserving saved answer
   * evidence and its baseline. No generation, publication or paid visibility check. Price rule:
   * cached reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.improvements.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Improve a tracked question
   * ```ts
   * await moreflow.sitesSeoAiImprovementsCreate({
   *   promptId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiImprovementsCreate(
    input: SitesContractMap["sites.seo.ai.improvements.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.improvements.create"]['output']>;

  /**
   * Read a tracked AI prompt improvement brief, linked article and subsequent same-model
   * observations against its saved baseline. Read-only; no provider call. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.improvements.get` (query, beta, contract v1).
   *
   * @example Improve a tracked question
   * ```ts
   * await moreflow.sitesSeoAiImprovementsGet({
   *   promptId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiImprovementsGet(
    input: SitesContractMap["sites.seo.ai.improvements.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.improvements.get"]['output']>;

  /**
   * Read AI keyword search volume. Price rule: cached reads cost zero; provider calls stay within
   * the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.keywords.volume.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiKeywordsVolumeGet({
   *   keywords: [
   *     "seo"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiKeywordsVolumeGet(
    input: SitesContractMap["sites.seo.ai.keywords.volume.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.keywords.volume.get"]['output']>;

  /**
   * Measure assistant mentions and cited sources. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.mentions.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiMentionsGet({
   *   domain: "example.com",
   *   competitors: [
   *     "competitor.example"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiMentionsGet(
    input: SitesContractMap["sites.seo.ai.mentions.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.mentions.get"]['output']>;

  /**
   * Use after the owner claimed, earned or contested the cited third-party page of an off-site AEO
   * to-do from sites.seo.ai.offsite.propose. Marks the to-do live, keeps the optional completionNote
   * on it and schedules a recheck of the same AI question on the same models 14 days later. The call
   * itself makes no paid request.
   *
   * Operation `sites.seo.ai.offsite.complete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ACTION_NOT_FOUND`: The action does not exist in the current tenant. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_OFFSITE_HANDOFF_MISSING`: The action is not an off-site to-do, or it is not prepared
   *   yet. Recovery: `sites.seo.actions.execute`.
   * - `SEO_ACTION_ALREADY_TERMINAL`: The to-do was canceled. Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_REVISION_CONFLICT`: The action changed while it was marked done. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Mark a claimed profile done
   * ```ts
   * await moreflow.sitesSeoAiOffsiteComplete({
   *   actionId: "12345678-1234-4234-8234-123456789abe",
   *   completionNote: "Claimed the hotel profile and updated the description."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiOffsiteComplete(
    input: SitesContractMap["sites.seo.ai.offsite.complete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.offsite.complete"]['output']>;

  /**
   * Use when a tracked AI question is lost to third-party sources. Creates one manual off-site to-do
   * on an exact cited page (claim the profile, earn a mention or contest the claim); pass sourceUrl
   * to pick one of the cited sources, otherwise the top cited source is used. Returns the existing
   * open or recent action for the question instead of a duplicate. No paid call; the owner marks it
   * done with sites.seo.ai.offsite.complete.
   *
   * Operation `sites.seo.ai.offsite.propose` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_PROMPT_NOT_FOUND`: The tracked question does not exist or is no longer tracked.
   *   Recovery: `sites.seo.ai.prompts.list`.
   * - `SEO_SITE_CONTEXT_REQUIRED`: No website profile with a domain is saved for the account.
   *   Recovery: `sites.seo.siteContext.create`.
   * - `SEO_AI_BASELINE_REQUIRED`: The question has no current AI answers to act on. Recovery:
   *   `sites.seo.ai.prompts.run`.
   * - `SEO_AI_ANSWER_ALREADY_CITED`: Every current answer already cites the website. Recovery:
   *   `sites.seo.ai.prompts.snapshots.list`.
   * - `SEO_AI_OFFSITE_SOURCE_REQUIRED`: The diagnosis does not call for off-site work, or names no
   *   exact third-party page (or not the requested one). Recovery: `operations.discovery.get`.
   * - `SEO_ACTION_CREATE_FAILED`: The action could not be created. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Create the off-site to-do for a tracked question
   * ```ts
   * await moreflow.sitesSeoAiOffsitePropose({
   *   promptId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiOffsitePropose(
    input: SitesContractMap["sites.seo.ai.offsite.propose"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.offsite.propose"]['output']>;

  /**
   * Track a prompt for AI visibility. Price rule: cached reads cost zero; provider calls stay within
   * the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.create` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiPromptsCreate({
   *   prompt: "best seo tools",
   *   models: [
   *     "chat_gpt:gpt-5.6-luna"
   *   ],
   *   webSearch: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsCreate(
    input: SitesContractMap["sites.seo.ai.prompts.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.create"]['output']>;

  /**
   * Remove a prompt while preserving its history. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.delete` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiPromptsDelete({
   *   promptId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsDelete(
    input: SitesContractMap["sites.seo.ai.prompts.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.delete"]['output']>;

  /**
   * Estimate tracked AI prompt spend. Price rule: cached reads cost zero; provider calls stay within
   * the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.estimate` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiPromptsEstimate({
   *   cadence: "monthly"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsEstimate(
    input?: SitesContractMap["sites.seo.ai.prompts.estimate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.estimate"]['output']>;

  /**
   * List tracked AI visibility prompts. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("sites.seo.ai.prompts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.ai.prompts.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiPromptsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsList(
    input?: SitesContractMap["sites.seo.ai.prompts.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.list"]['output']>;

  /**
   * Run tracked AI prompts under a caller ceiling. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.run` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   * - `SEO_AI_RUN_OVER_CEILING`: The fresh AI prompt run estimate exceeds the requested run ceiling.
   *   Recovery: `sites.seo.ai.prompts.estimate`.
   * - `SEO_AI_CHECK_CANCELLED`: Cancellation stops the remaining paid prompt checks; completed charges
   *   and snapshots are retained. Recovery: `operations.discovery.get`.
   * - `SEO_AI_EMPTY_ANSWER`: An assistant returns no answer text; this is recorded in the per-model
   *   failures and excluded from coverage. Recovery: `operations.discovery.get`.
   * - `SEO_AI_CHECK_NOT_RUN`: Provider access, billing or cancellation stops queued checks; each
   *   unstarted check is recorded in per-model failures. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiPromptsRun({
   *   domain: "example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsRun(
    input?: SitesContractMap["sites.seo.ai.prompts.run"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.run"]['output']>;

  /**
   * Read the durable completed AI visibility prompt run, its full snapshots, per-check failures and
   * measured cost without contacting a provider. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.runs.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_RESEARCH_NOT_FOUND`: The saved run is missing, belongs to another account, or has a
   *   different run kind. Recovery: `sites.seo.ai.prompts.run`.
   *
   * @example Read a completed run
   * ```ts
   * await moreflow.sitesSeoAiPromptsRunsGet({
   *   runId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsRunsGet(
    input: SitesContractMap["sites.seo.ai.prompts.runs.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.runs.get"]['output']>;

  /**
   * Read the saved AI prompt schedule. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.schedule.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiPromptsScheduleGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsScheduleGet(
    input?: SitesContractMap["sites.seo.ai.prompts.schedule.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.schedule.get"]['output']>;

  /**
   * Set an approved AI prompt schedule. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.schedule.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   * - `SEO_AI_OVER_CEILING`: The AI schedule estimate exceeds its monthly ceiling. Recovery:
   *   `sites.seo.ai.prompts.estimate`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiPromptsScheduleUpdate({
   *   cadence: "monthly"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsScheduleUpdate(
    input?: SitesContractMap["sites.seo.ai.prompts.schedule.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.schedule.update"]['output']>;

  /**
   * List AI prompt visibility snapshots. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.snapshots.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("sites.seo.ai.prompts.snapshots.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.ai.prompts.snapshots.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiPromptsSnapshotsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsSnapshotsList(
    input?: SitesContractMap["sites.seo.ai.prompts.snapshots.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.snapshots.list"]['output']>;

  /**
   * Suggest buyer-decision AI questions to track (shortlist, comparison, pricing, use case,
   * objection) from the site services, audience, competitors, tracked keywords and recurring CRM
   * customer questions. At most 12 in total (paged with limit and cursor), balanced across the
   * intents, each in the market language (item.language); questions already tracked are left out,
   * and no question names the business brand or domain. Track one with sites.seo.ai.prompts.create,
   * passing its intent and linkedKeyword. No provider call. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.prompts.suggestions.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("sites.seo.ai.prompts.suggestions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.ai.prompts.suggestions.list`.
   *
   * @example Suggest buyer questions
   * ```ts
   * await moreflow.sitesSeoAiPromptsSuggestionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiPromptsSuggestionsList(
    input?: SitesContractMap["sites.seo.ai.prompts.suggestions.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.prompts.suggestions.list"]['output']>;

  /**
   * Read the prompts-by-assistant visibility matrix with excerpts and run trend. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.ai.visibilityMatrix.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAiVisibilityMatrixGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAiVisibilityMatrixGet(
    input?: SitesContractMap["sites.seo.ai.visibilityMatrix.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.ai.visibilityMatrix.get"]['output']>;

  /**
   * Approve the exact current SEO article revision for publication review. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.articles.approve` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_REVISION_NOT_FOUND`: The requested article revision was not found. Recovery:
   *   `sites.seo.articles.get`.
   * - `SEO_ARTICLE_STALE_REVISION`: The current article revision does not match the expected revision.
   *   Recovery: `sites.seo.articles.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoArticlesApprove({
   *   articleId: "12345678-1234-4234-8234-123456789abe",
   *   expectedRevision: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoArticlesApprove(
    input: SitesContractMap["sites.seo.articles.approve"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.articles.approve"]['output']>;

  /**
   * Creates or replays a tenant-scoped article and validates the selected keyword is grounded in the
   * submitted content. Price rule: cached reads cost zero; provider calls stay within the declared
   * boundary and record billed cost.
   *
   * Operation `sites.seo.articles.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_CREATE_FAILED`: The SEO article could not be created. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_IDEMPOTENCY_CONFLICT`: The article or revision idempotency key was already used for
   *   different data. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_KEYWORD_GROUNDING`: The submitted or generated content is not grounded in the
   *   article primary keyword. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_NOT_FOUND`: The article was not found. Recovery: `sites.seo.articles.list`.
   * - `SEO_ARTICLE_STALE_REVISION`: The current article revision does not match the expected revision.
   *   Recovery: `sites.seo.articles.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoArticlesCreate({
   *   targetId: "12345678-1234-4234-8234-123456789ac3",
   *   brief: {
   *     primaryKeyword: "crm software",
   *     secondaryKeywords: [
   *       "customer relationships"
   *     ],
   *     searchIntent: "commercial",
   *     locale: "en",
   *     businessContext: "A SaaS company serving growing teams.",
   *     sourceEvidence: [],
   *     unsupportedFacts: []
   *   },
   *   content: {
   *     title: "CRM software for growing teams",
   *     slug: "crm-software",
   *     metaTitle: "CRM software for growing teams",
   *     metaDescription: "Compare CRM software for growing teams.",
   *     outline: [
   *       "What CRM software does",
   *       "How to choose a CRM"
   *     ],
   *     body: "CRM software helps growing teams organize customer relationships."
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoArticlesCreate(
    input: SitesContractMap["sites.seo.articles.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.articles.create"]['output']>;

  /**
   * Uses the configured SEO article generation port, validates its structured result and records an
   * immutable revision. Retries replay the stored revision before invoking AI again. Price rule:
   * cached reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.articles.generate` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_CREATE_FAILED`: The SEO article could not be created. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_GENERATION_FAILED`: The SEO article could not be generated. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_GENERATION_INVALID`: The AI generation response did not match the SEO article
   *   contract. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_GENERATION_UNAVAILABLE`: The SEO article generation port is unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_IDEMPOTENCY_CONFLICT`: The article or revision idempotency key was already used for
   *   different data. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_KEYWORD_GROUNDING`: The submitted or generated content is not grounded in the
   *   article primary keyword. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_NOT_FOUND`: The article was not found. Recovery: `sites.seo.articles.list`.
   * - `SEO_ARTICLE_STALE_REVISION`: The current article revision does not match the expected revision.
   *   Recovery: `sites.seo.articles.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoArticlesGenerate({
   *   targetId: "12345678-1234-4234-8234-123456789ac3",
   *   targetUrl: "https://example.com/crm-software",
   *   brief: {
   *     primaryKeyword: "crm software",
   *     secondaryKeywords: [
   *       "customer relationships"
   *     ],
   *     searchIntent: "commercial",
   *     locale: "en",
   *     businessContext: "A SaaS company serving growing teams.",
   *     sourceEvidence: [],
   *     unsupportedFacts: []
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoArticlesGenerate(
    input: SitesContractMap["sites.seo.articles.generate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.articles.generate"]['output']>;

  /**
   * Refine one exact article revision while asking the AI to preserve user edits. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.articles.generateRevision` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_IDEMPOTENCY_CONFLICT`: The article or revision idempotency key was already used for
   *   different data. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_KEYWORD_GROUNDING`: The submitted or generated content is not grounded in the
   *   article primary keyword. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_NOT_FOUND`: The article was not found. Recovery: `sites.seo.articles.list`.
   * - `SEO_ARTICLE_REFINEMENT_FAILED`: The SEO article could not be refined. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_REFINEMENT_INVALID`: The AI generation response did not match the SEO article
   *   contract. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_REFINEMENT_UNAVAILABLE`: The SEO article refinement port is unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_REVISION_NOT_FOUND`: The requested article revision was not found. Recovery:
   *   `sites.seo.articles.get`.
   * - `SEO_ARTICLE_STALE_REVISION`: The current article revision does not match the expected revision.
   *   Recovery: `sites.seo.articles.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoArticlesGenerateRevision({
   *   articleId: "12345678-1234-4234-8234-123456789abe",
   *   targetUrl: "https://example.com/crm-software",
   *   expectedRevision: 1,
   *   instruction: "Improve the introduction."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoArticlesGenerateRevision(
    input: SitesContractMap["sites.seo.articles.generateRevision"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.articles.generateRevision"]['output']>;

  /**
   * Read one SEO article and its current immutable revision. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.articles.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_ARTICLE_NOT_FOUND`: The article was not found. Recovery: `sites.seo.articles.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoArticlesGet({
   *   articleId: "12345678-1234-4234-8234-123456789abe"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoArticlesGet(
    input: SitesContractMap["sites.seo.articles.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.articles.get"]['output']>;

  /**
   * List tenant-scoped SEO articles and their review status. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.articles.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.articles.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed; omit it to restart pagination. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoArticlesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoArticlesList(
    input?: SitesContractMap["sites.seo.articles.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.articles.list"]['output']>;

  /**
   * Append a human edit only against the exact current revision. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.articles.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_IDEMPOTENCY_CONFLICT`: The article or revision idempotency key was already used for
   *   different data. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_KEYWORD_GROUNDING`: The submitted or generated content is not grounded in the
   *   article primary keyword. Recovery: `operations.discovery.get`.
   * - `SEO_ARTICLE_NOT_FOUND`: The article was not found. Recovery: `sites.seo.articles.list`.
   * - `SEO_ARTICLE_STALE_REVISION`: The current article revision does not match the expected revision.
   *   Recovery: `sites.seo.articles.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoArticlesUpdate({
   *   articleId: "12345678-1234-4234-8234-123456789abe",
   *   expectedRevision: 1,
   *   content: {
   *     title: "CRM software for growing teams",
   *     slug: "crm-software",
   *     metaTitle: "CRM software for growing teams",
   *     metaDescription: "Compare CRM software for growing teams.",
   *     outline: [
   *       "What CRM software does",
   *       "How to choose a CRM"
   *     ],
   *     body: "CRM software helps growing teams organize customer relationships."
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoArticlesUpdate(
    input: SitesContractMap["sites.seo.articles.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.articles.update"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.auditFindings.assign` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_FINDING_ALREADY_LINKED`: Audit finding already linked. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_FINDING_CONFLICT`: Audit finding conflict. Recovery: `sites.seo.auditFindings.get`.
   * - `SEO_AUDIT_FINDING_NOT_FOUND`: The audit finding was not found. Recovery:
   *   `sites.seo.auditFindings.list`.
   * - `SEO_AUDIT_IDEMPOTENCY_CONFLICT`: The idempotency key belongs to a recheck. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_WORK_ACTION_UNAVAILABLE`: An authenticated user and task adapter are required. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditFindingsAssign({
   *   findingId: "12345678-1234-4234-8234-123456789ac0",
   *   expectedRevision: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditFindingsAssign(
    input: SitesContractMap["sites.seo.auditFindings.assign"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.auditFindings.assign"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.auditFindings.deferrals.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_FINDING_CONFLICT`: The audit finding revision is stale. Recovery:
   *   `sites.seo.auditFindings.get`.
   * - `SEO_AUDIT_FINDING_NOT_FOUND`: The audit finding was not found. Recovery:
   *   `sites.seo.auditFindings.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditFindingsDeferralsCreate({
   *   findingId: "12345678-1234-4234-8234-123456789ac0",
   *   expectedRevision: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditFindingsDeferralsCreate(
    input: SitesContractMap["sites.seo.auditFindings.deferrals.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.auditFindings.deferrals.create"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.auditFindings.dismissals.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_FINDING_CONFLICT`: The audit finding revision is stale. Recovery:
   *   `sites.seo.auditFindings.get`.
   * - `SEO_AUDIT_FINDING_NOT_FOUND`: The audit finding was not found. Recovery:
   *   `sites.seo.auditFindings.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditFindingsDismissalsCreate({
   *   findingId: "12345678-1234-4234-8234-123456789ac0",
   *   expectedRevision: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditFindingsDismissalsCreate(
    input: SitesContractMap["sites.seo.auditFindings.dismissals.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.auditFindings.dismissals.create"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.auditFindings.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_AUDIT_FINDING_CONFLICT`: Audit finding conflict. Recovery: `sites.seo.auditFindings.get`.
   * - `SEO_AUDIT_FINDING_NOT_FOUND`: The audit finding was not found. Recovery:
   *   `sites.seo.auditFindings.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditFindingsGet({
   *   findingId: "12345678-1234-4234-8234-123456789ac0"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditFindingsGet(
    input: SitesContractMap["sites.seo.auditFindings.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.auditFindings.get"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.auditFindings.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.auditFindings.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed; omit it to restart pagination. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditFindingsList({
   *   auditId: "12345678-1234-4234-8234-123456789abf"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditFindingsList(
    input?: SitesContractMap["sites.seo.auditFindings.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.auditFindings.list"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.auditFindings.summary.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditFindingsSummaryGet({
   *   auditId: "12345678-1234-4234-8234-123456789abf"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditFindingsSummaryGet(
    input?: SitesContractMap["sites.seo.auditFindings.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.auditFindings.summary.get"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.audits.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_IDEMPOTENCY_CONFLICT`: The idempotency key belongs to a recheck, or to another
   *   website. Recovery: `operations.discovery.get`.
   * - `SEO_AUDIT_NOT_FOUND`: The source audit report was not found. Recovery: `sites.seo.audits.list`.
   * - `SEO_AUDIT_RESULT_INVALID`: Audit result invalid. Recovery: `operations.discovery.get`.
   * - `SEO_AUDIT_RUN_FAILED`: The website audit could not be completed. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_SCOPE_MISMATCH`: Audit scope mismatch. Recovery: `operations.discovery.get`.
   * - `SEO_AUDIT_UNAVAILABLE`: The bounded audit runner is not configured. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditsCreate({
   *   siteDomain: "example.com",
   *   requestedUrls: [
   *     "https://example.com/"
   *   ],
   *   maximumPages: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditsCreate(
    input?: SitesContractMap["sites.seo.audits.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.audits.create"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.audits.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_AUDIT_NOT_FOUND`: The source audit report was not found. Recovery: `sites.seo.audits.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditsGet({
   *   auditId: "12345678-1234-4234-8234-123456789abf"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditsGet(
    input: SitesContractMap["sites.seo.audits.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.audits.get"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.audits.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.audits.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed; omit it to restart pagination. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditsList(
    input?: SitesContractMap["sites.seo.audits.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.audits.list"]['output']>;

  /**
   * Run and manage bounded, evidence-backed SEO audit findings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.audits.run` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_IDEMPOTENCY_CONFLICT`: The idempotency key belongs to a recheck. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_NOT_FOUND`: The source audit report was not found. Recovery: `sites.seo.audits.list`.
   * - `SEO_AUDIT_RESULT_INVALID`: Audit result invalid. Recovery: `operations.discovery.get`.
   * - `SEO_AUDIT_RUN_FAILED`: The website audit could not be completed. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AUDIT_SCOPE_MISMATCH`: Audit scope mismatch. Recovery: `operations.discovery.get`.
   * - `SEO_AUDIT_UNAVAILABLE`: The bounded audit runner is not configured. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoAuditsRun({
   *   auditId: "12345678-1234-4234-8234-123456789abf"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoAuditsRun(
    input: SitesContractMap["sites.seo.audits.run"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.audits.run"]['output']>;

  /**
   * Read backlink summary and monthly history for a domain. A fresh read contacts the paid SEO
   * provider and stores a complete research snapshot; a cache hit replays it without a provider
   * call. Price rule: cached reads cost zero; provider calls stay within the declared boundary and
   * record billed cost.
   *
   * Operation `sites.seo.backlinks.overview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoBacklinksOverviewGet({
   *   target: "example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoBacklinksOverviewGet(
    input: SitesContractMap["sites.seo.backlinks.overview.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.backlinks.overview.get"]['output']>;

  /**
   * Read referring domains while hiding spam by default. A fresh read contacts the paid SEO provider
   * and stores a complete research snapshot; a cache hit replays it without a provider call.
   * maxResults bounds the initial provider selection; limit and cursor page only that saved
   * selection. nextCursor is null when the selected snapshot is exhausted. Each row names its
   * researchId; sites.seo.research.history.get returns the snapshot cost, freshness, provider corpus
   * count (sourceTotalCount), log and failures. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.backlinks.referringDomains.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.backlinks.referringDomains.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   * - `SEO_RESEARCH_NOT_FOUND`: The saved result does not belong to this account, no longer exists, or
   *   is the wrong research kind. Recovery: `sites.seo.research.history.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.backlinks.referringDomains.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoBacklinksReferringDomainsList({
   *   target: "example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoBacklinksReferringDomainsList(
    input: SitesContractMap["sites.seo.backlinks.referringDomains.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.backlinks.referringDomains.list"]['output']>;

  /**
   * Read DataForSEO connection and market readiness. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.connection.status.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoConnectionStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoConnectionStatusGet(
    input?: SitesContractMap["sites.seo.connection.status.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.connection.status.get"]['output']>;

  /**
   * Read a persisted SEO content artifact. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.content.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_CONTENT_ARTIFACT_NOT_FOUND`: No artifact with the requested id exists in the authenticated
   *   tenant. Recovery: `sites.seo.actions.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoContentGet({
   *   artifactId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoContentGet(
    input: SitesContractMap["sites.seo.content.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.content.get"]['output']>;

  /**
   * Read list-price cost hints and month-to-date SEO spend without a provider call. Price rule:
   * cached reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.costHints.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoCostHintsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoCostHintsGet(
    input?: SitesContractMap["sites.seo.costHints.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.costHints.get"]['output']>;

  /**
   * Reads optional CRM instrumentation and stores only explicitly matched lead, booking, and revenue
   * outcomes. Price rule: cached reads cost zero; provider calls stay within the declared boundary
   * and record billed cost.
   *
   * Operation `sites.seo.crmOutcomes.import` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_CRM_INSTRUMENTATION_UNAVAILABLE`: No CRM outcome adapter is configured; lead and revenue
   *   measurement remains unavailable. Recovery: `operations.discovery.get`.
   * - `SEO_CRM_OUTCOMES_INGESTION_FAILED`: CRM outcomes were not stored because the CRM read failed.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Collect CRM outcomes
   * ```ts
   * await moreflow.sitesSeoCrmOutcomesImport({
   *   siteUrl: "https://acme.test",
   *   fromDate: "2026-09-01",
   *   toDate: "2026-09-07"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoCrmOutcomesImport(
    input: SitesContractMap["sites.seo.crmOutcomes.import"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.crmOutcomes.import"]['output']>;

  /**
   * Read organic visibility for a domain. A fresh read contacts the paid SEO provider and stores a
   * complete research snapshot; a cache hit replays it without a provider call. maxResults bounds
   * the initial provider selection; limit and cursor page only that saved selection. nextCursor is
   * null when the selected snapshot is exhausted. Each row names its researchId;
   * sites.seo.research.history.get returns the snapshot cost, freshness, provider corpus count
   * (sourceTotalCount), log and failures. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.domain.overview.get` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.domain.overview.get", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   * - `SEO_RESEARCH_NOT_FOUND`: The saved result does not belong to this account, no longer exists, or
   *   is the wrong research kind. Recovery: `sites.seo.research.history.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.domain.overview.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoDomainOverviewGet({
   *   target: "example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoDomainOverviewGet(
    input: SitesContractMap["sites.seo.domain.overview.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.domain.overview.get"]['output']>;

  /**
   * Read the keywords a domain ranks for. A fresh read contacts the paid SEO provider and stores a
   * complete research snapshot; a cache hit replays it without a provider call. maxResults bounds
   * the initial provider selection; limit and cursor page only that saved selection. nextCursor is
   * null when the selected snapshot is exhausted. Each row names its researchId;
   * sites.seo.research.history.get returns the snapshot cost, freshness, provider corpus count
   * (sourceTotalCount), log and failures. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.domain.rankedKeywords.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.domain.rankedKeywords.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   * - `SEO_RESEARCH_NOT_FOUND`: The saved result does not belong to this account, no longer exists, or
   *   is the wrong research kind. Recovery: `sites.seo.research.history.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.domain.rankedKeywords.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoDomainRankedKeywordsList({
   *   target: "example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoDomainRankedKeywordsList(
    input: SitesContractMap["sites.seo.domain.rankedKeywords.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.domain.rankedKeywords.list"]['output']>;

  /**
   * Read index coverage inspection and IndexNow settings. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.indexCoverage.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoIndexCoverageGet({
   *   siteUrl: "https://acme.test"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoIndexCoverageGet(
    input: SitesContractMap["sites.seo.indexCoverage.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.indexCoverage.get"]['output']>;

  /**
   * Schedule Search Console rechecks after a fix or submission. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.indexCoverage.scheduleRechecks` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoIndexCoverageScheduleRechecks({
   *   siteUrl: "https://acme.test",
   *   urls: [
   *     "https://acme.test/services"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoIndexCoverageScheduleRechecks(
    input: SitesContractMap["sites.seo.indexCoverage.scheduleRechecks"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.indexCoverage.scheduleRechecks"]['output']>;

  /**
   * Submit eligible URLs through IndexNow or a sitemap. Direct Google Indexing API submissions are
   * disabled. Price rule: cached reads cost zero; provider calls stay within the declared boundary
   * and record billed cost.
   *
   * Operation `sites.seo.indexCoverage.submit` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: No usable selected Search Console connection exists.
   *   Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE`: The requested property or URL differs from the selected
   *   accessible property. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_SITE_SELECTION_REQUIRED`: The connection has no selected site. Recovery:
   *   `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored credential cannot be refreshed. Recovery:
   *   `operations.discovery.get`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: The Search Console credential provider is unavailable; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: The provider rejected the credential refresh quota; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The provider rejected access to the selected property.
   *   Recovery: `sites.searchConsole.list`.
   * - `SEO_INDEXING_API_NOT_ENABLED`: Direct Google Indexing API submissions are disabled, including
   *   for old grants and saved opt-ins. Recovery: `sites.searchConsole.sitemaps.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoIndexCoverageSubmit({
   *   siteUrl: "https://acme.test",
   *   urls: [
   *     "https://acme.test/services"
   *   ],
   *   channels: [
   *     "indexnow"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoIndexCoverageSubmit(
    input: SitesContractMap["sites.seo.indexCoverage.submit"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.indexCoverage.submit"]['output']>;

  /**
   * Update the bounded daily URL Inspection budget. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.indexCoverage.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_SETTINGS_REVISION_CONFLICT`: Inspection settings changed concurrently. Recovery:
   *   `sites.seo.indexCoverage.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoIndexCoverageUpdate({
   *   siteUrl: "https://acme.test",
   *   dailyInspectionBudget: 300
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoIndexCoverageUpdate(
    input: SitesContractMap["sites.seo.indexCoverage.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.indexCoverage.update"]['output']>;

  /**
   * Create the IndexNow key artifact to add to the connected repository. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.indexNow.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoIndexNowCreate({
   *   siteUrl: "https://acme.test"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoIndexNowCreate(
    input: SitesContractMap["sites.seo.indexNow.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.indexNow.create"]['output']>;

  /**
   * Verify the published IndexNow key file on the site. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.indexNow.verify` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_INDEXNOW_KEY_NOT_PREPARED`: No prepared key or live-page fetch adapter exists. Recovery:
   *   `sites.seo.indexNow.create`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoIndexNowVerify({
   *   siteUrl: "https://acme.test"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoIndexNowVerify(
    input: SitesContractMap["sites.seo.indexNow.verify"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.indexNow.verify"]['output']>;

  /**
   * Generate an AI narrative with keyword and prompt suggestions. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.insights.generate` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_INSIGHTS_UNAVAILABLE`: The metered AI insight adapter is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_INSIGHTS_FAILED`: Generation fails or returns an invalid structured result. Recovery:
   *   `sites.seo.rankTracking.overview.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot fund generation. Recovery:
   *   `sites.seo.rankTracking.overview.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoInsightsGenerate({
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoInsightsGenerate(
    input?: SitesContractMap["sites.seo.insights.generate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.insights.generate"]['output']>;

  /**
   * Inspect due URLs against Google Search Console within the daily budget. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.inspections.run` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: No usable selected Search Console connection exists.
   *   Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE`: The requested property or URL differs from the selected
   *   accessible property. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_SITE_SELECTION_REQUIRED`: The connection has no selected site. Recovery:
   *   `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored credential cannot be refreshed. Recovery:
   *   `operations.discovery.get`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: The Search Console credential provider is unavailable; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: The provider rejected the credential refresh quota; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The provider rejected access to the selected property.
   *   Recovery: `sites.searchConsole.list`.
   * - `SEO_INDEX_INSPECTION_BUDGET_EXHAUSTED`: No daily inspection capacity remains. Recovery:
   *   `sites.seo.indexCoverage.update`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoInspectionsRun({
   *   siteUrl: "https://acme.test",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoInspectionsRun(
    input: SitesContractMap["sites.seo.inspections.run"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.inspections.run"]['output']>;

  /**
   * Synchronize Search Console, sitemap, analytics, and crawl page inventory. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.inventory.reconcile` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: No usable selected Search Console connection exists.
   *   Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_ACCESSIBLE`: The requested property or URL differs from the selected
   *   accessible property. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_SITE_SELECTION_REQUIRED`: The connection has no selected site. Recovery:
   *   `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored credential cannot be refreshed. Recovery:
   *   `operations.discovery.get`.
   * - `SEARCH_CONSOLE_PROVIDER_ERROR`: The Search Console credential provider is unavailable; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_QUOTA_EXCEEDED`: The provider rejected the credential refresh quota; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `SEARCH_CONSOLE_SITE_NOT_VERIFIED`: The provider rejected access to the selected property.
   *   Recovery: `sites.searchConsole.list`.
   * - `SEO_SITE_URL_REQUIRED`: No requested site or saved context identifies a website. Recovery:
   *   `sites.seo.siteContext.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoInventoryReconcile({
   *   siteUrl: "https://acme.test"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoInventoryReconcile(
    input?: SitesContractMap["sites.seo.inventory.reconcile"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.inventory.reconcile"]['output']>;

  /**
   * Read keyword demand and competition metrics. A fresh read contacts the paid SEO provider and
   * stores a complete research snapshot; a cache hit replays it without a provider call. Price rule:
   * cached reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.keywords.metrics.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoKeywordsMetricsGet({
   *   keywords: [
   *     "seo"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoKeywordsMetricsGet(
    input: SitesContractMap["sites.seo.keywords.metrics.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.keywords.metrics.get"]['output']>;

  /**
   * Research SEO keyword ideas from bounded seeds. A fresh read contacts the paid SEO provider and
   * stores a complete research snapshot; a cache hit replays it without a provider call. maxResults
   * bounds the initial provider selection; limit and cursor page only that saved selection.
   * nextCursor is null when the selected snapshot is exhausted. Each row names its researchId;
   * sites.seo.research.history.get returns the snapshot cost, freshness, provider corpus count
   * (sourceTotalCount), log and failures. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.keywords.search` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.keywords.search", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   * - `SEO_RESEARCH_NOT_FOUND`: The saved result does not belong to this account, no longer exists, or
   *   is the wrong research kind. Recovery: `sites.seo.research.history.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.keywords.search`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoKeywordsSearch({
   *   seeds: [
   *     "seo"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoKeywordsSearch(
    input: SitesContractMap["sites.seo.keywords.search"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.keywords.search"]['output']>;

  /**
   * Verify a live URL status and content hash through the safe page-fetch adapter. Price rule:
   * cached reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.livePages.verify` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_LIVE_FETCH_FAILED`: Safe URL fetching rejects the URL or cannot read the page. Recovery:
   *   `sites.seo.livePages.verify`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLivePagesVerify({
   *   url: "https://acme.test/services"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLivePagesVerify(
    input: SitesContractMap["sites.seo.livePages.verify"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.livePages.verify"]['output']>;

  /**
   * Run an on-demand 5x5 or 7x7 Maps rank grid after confirming its estimate. Maps rank grids are
   * list-priced per point; the provider cost is recorded per run. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.gridRuns.create` (job, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_LOCAL_KEYWORD_NOT_FOUND`: The requested keyword does not exist or has been removed.
   *   Recovery: `sites.seo.local.locations.list`.
   * - `SEO_LOCAL_LOCATION_NOT_FOUND`: The keyword location does not exist or has been removed.
   *   Recovery: `sites.seo.local.locations.list`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: The provider charge for this grid run could not be recorded;
   *   reconcile billing before retrying paid work. Recovery: `operations.discovery.get`.
   * - `LOCAL_GRID_ESTIMATE_TOKEN_EXPIRED`: The estimate token expired; request a fresh estimate.
   *   Recovery: `sites.seo.local.gridRuns.estimate`.
   * - `LOCAL_GRID_ESTIMATE_TOKEN_INVALID`: The estimate token does not match this keyword or account;
   *   request a fresh estimate. Recovery: `sites.seo.local.gridRuns.estimate`.
   * - `SEO_LOCAL_COST_NOT_CONFIRMED`: confirmedCostCents differs from the estimate; a reused run is
   *   not charged. Recovery: `sites.seo.local.gridRuns.estimate`.
   * - `SEO_LOCAL_LOCATION_COORDINATE_INVALID`: The saved coordinates cannot form a supported grid.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_LOCAL_PROVIDER_UNAVAILABLE`: The Maps provider is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account cannot reserve the confirmed provider charge. Recovery:
   *   `sites.seo.local.gridRuns.estimate`.
   * - `SEO_LOCAL_PROVIDER_ERROR`: No provider post outcome was recorded; read existing runs before
   *   retrying. Recovery: `sites.seo.local.gridRuns.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalGridRunsCreate({
   *   keywordId: "12345678-1234-4234-8234-123456789abd",
   *   size: 7,
   *   spacingMeters: 1000,
   *   confirmedCostCents: 1,
   *   estimateToken: "lgest1.example.signature"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalGridRunsCreate(
    input: SitesContractMap["sites.seo.local.gridRuns.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.gridRuns.create"]['output']>;

  /**
   * Estimate the list-price cost of an on-demand Maps rank grid. Maps rank grids are list-priced per
   * point; the provider cost is recorded per run. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.gridRuns.estimate` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `LOCAL_GRID_ESTIMATE_UNAVAILABLE`: The grid cost cannot be estimated right now; retry the
   *   estimate. Recovery: `operations.discovery.get`.
   * - `SEO_LOCAL_KEYWORD_NOT_FOUND`: The requested keyword does not exist or has been removed.
   *   Recovery: `sites.seo.local.locations.list`.
   * - `SEO_LOCAL_LOCATION_NOT_FOUND`: The keyword location does not exist or has been removed.
   *   Recovery: `sites.seo.local.locations.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalGridRunsEstimate({
   *   keywordId: "12345678-1234-4234-8234-123456789abd",
   *   size: 7,
   *   spacingMeters: 1000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalGridRunsEstimate(
    input: SitesContractMap["sites.seo.local.gridRuns.estimate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.gridRuns.estimate"]['output']>;

  /**
   * Read one Maps rank grid run with its points and summary metrics. Maps rank grids are list-priced
   * per point; the provider cost is recorded per run. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.gridRuns.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_LOCAL_RUN_NOT_FOUND`: The run does not exist in the credential tenant. Recovery:
   *   `sites.seo.local.gridRuns.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalGridRunsGet({
   *   runId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalGridRunsGet(
    input: SitesContractMap["sites.seo.local.gridRuns.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.gridRuns.get"]['output']>;

  /**
   * List Maps rank grid runs for trend reading. Maps rank grids are list-priced per point; the
   * provider cost is recorded per run. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.gridRuns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.local.gridRuns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.local.gridRuns.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalGridRunsList({
   *   keywordId: "12345678-1234-4234-8234-123456789abd",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalGridRunsList(
    input?: SitesContractMap["sites.seo.local.gridRuns.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.gridRuns.list"]['output']>;

  /**
   * Collect finished results of a queued Maps rank grid run. Maps rank grids are list-priced per
   * point; the provider cost is recorded per run. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.gridRuns.reconcile` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_LOCAL_RUN_NOT_FOUND`: The run does not exist in the credential tenant. Recovery:
   *   `sites.seo.local.gridRuns.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalGridRunsReconcile({
   *   runId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalGridRunsReconcile(
    input: SitesContractMap["sites.seo.local.gridRuns.reconcile"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.gridRuns.reconcile"]['output']>;

  /**
   * Track a local keyword for a location. Local rank grids are list-priced Google Maps checks;
   * provider cost is recorded per run. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.keywords.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_LOCAL_LOCATION_NOT_FOUND`: The location does not exist or has been removed. Recovery:
   *   `sites.seo.local.locations.list`.
   * - `SEO_LOCAL_KEYWORD_LIMIT`: The location already tracks fifty keywords. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalKeywordsCreate({
   *   locationId: "12345678-1234-4234-8234-123456789abd",
   *   keyword: "zahnarzt berlin mitte",
   *   languageCode: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalKeywordsCreate(
    input: SitesContractMap["sites.seo.local.keywords.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.keywords.create"]['output']>;

  /**
   * Stop tracking a local keyword; stored grid runs are kept. Local rank grids are list-priced
   * Google Maps checks; provider cost is recorded per run. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.keywords.delete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_LOCAL_KEYWORD_NOT_FOUND`: The keyword does not exist in the credential tenant. Recovery:
   *   `sites.seo.local.locations.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalKeywordsDelete({
   *   keywordId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalKeywordsDelete(
    input: SitesContractMap["sites.seo.local.keywords.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.keywords.delete"]['output']>;

  /**
   * Add a business location for Google Maps rank grids. Local rank grids are list-priced Google Maps
   * checks; provider cost is recorded per run. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.locations.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_LOCAL_LOCATION_NOT_FOUND`: The location does not exist or has been removed. Recovery:
   *   `sites.seo.local.locations.list`.
   * - `SEO_LOCAL_LOCATION_COORDINATE_INVALID`: The coordinates cannot form a supported grid. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_LOCAL_LOCATION_LIMIT`: The account already has fifty locations. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalLocationsCreate({
   *   name: "Filiale Mitte",
   *   lat: 52.52,
   *   lng: 13.405,
   *   websiteDomain: "example.de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalLocationsCreate(
    input: SitesContractMap["sites.seo.local.locations.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.locations.create"]['output']>;

  /**
   * Remove a local location while keeping its grid history. Local rank grids are list-priced Google
   * Maps checks; provider cost is recorded per run. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.locations.delete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_LOCAL_LOCATION_NOT_FOUND`: The location does not exist or has been removed. Recovery:
   *   `sites.seo.local.locations.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalLocationsDelete({
   *   locationId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalLocationsDelete(
    input: SitesContractMap["sites.seo.local.locations.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.locations.delete"]['output']>;

  /**
   * List local SEO locations and their tracked keywords. Local rank grids are list-priced Google
   * Maps checks; provider cost is recorded per run. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.locations.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.local.locations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.local.locations.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalLocationsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalLocationsList(
    input?: SitesContractMap["sites.seo.local.locations.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.locations.list"]['output']>;

  /**
   * Update a local business location. Local rank grids are list-priced Google Maps checks; provider
   * cost is recorded per run. Price rule: cached reads cost zero; provider calls stay within the
   * declared boundary and record billed cost.
   *
   * Operation `sites.seo.local.locations.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_LOCAL_LOCATION_NOT_FOUND`: The location does not exist or has been removed. Recovery:
   *   `sites.seo.local.locations.list`.
   * - `SEO_LOCAL_LOCATION_COORDINATE_INVALID`: The coordinates cannot form a supported grid. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoLocalLocationsUpdate({
   *   locationId: "12345678-1234-4234-8234-123456789abd",
   *   lat: 52.52
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoLocalLocationsUpdate(
    input: SitesContractMap["sites.seo.local.locations.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.local.locations.update"]['output']>;

  /**
   * Set the account market used by SEO research. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.market.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The selected location does not support the requested market
   *   language. Recovery: `sites.seo.market.update`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoMarketUpdate({
   *   locationCode: 2276,
   *   languageCode: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoMarketUpdate(
    input: SitesContractMap["sites.seo.market.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.market.update"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.assign` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_ALREADY_LINKED`: The opportunity already has linked work. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_CONFLICT`: The opportunity changed; refresh and retry. Recovery:
   *   `sites.seo.opportunities.get`.
   * - `SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT`: The idempotency key was reused for different opportunity
   *   input. Recovery: `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_NOT_FOUND`: The SEO opportunity was not found. Recovery:
   *   `sites.seo.opportunities.list`.
   * - `SEO_WORK_ACTION_UNAVAILABLE`: An authenticated user and task adapter are required. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesAssign({
   *   opportunityId: "12345678-1234-4234-8234-123456789ac1",
   *   expectedRevision: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesAssign(
    input: SitesContractMap["sites.seo.opportunities.assign"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.assign"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.create` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT`: The idempotency key was reused for different opportunity
   *   input. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesCreate({
   *   siteDomain: "example.com",
   *   title: "Improve CRM page",
   *   rationale: "The page targets a relevant commercial query."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesCreate(
    input: SitesContractMap["sites.seo.opportunities.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.create"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.delete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_ALREADY_LINKED`: The opportunity already has linked work. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_CONFLICT`: The opportunity changed; refresh and retry. Recovery:
   *   `sites.seo.opportunities.get`.
   * - `SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT`: The idempotency key was reused for different opportunity
   *   input. Recovery: `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_NOT_FOUND`: The SEO opportunity was not found. Recovery:
   *   `sites.seo.opportunities.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesDelete({
   *   opportunityId: "12345678-1234-4234-8234-123456789ac1",
   *   expectedRevision: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesDelete(
    input: SitesContractMap["sites.seo.opportunities.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.delete"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.generate` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT`: The idempotency key was reused for different opportunity
   *   input. Recovery: `operations.discovery.get`.
   * - `SEO_RESEARCH_NOT_FOUND`: One or more saved research results were not found. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RESEARCH_UNAVAILABLE`: Saved SEO research storage is not configured. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesGenerate({
   *   siteDomain: "example.com",
   *   resultIds: [
   *     "12345678-1234-4234-8234-123456789ac6"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesGenerate(
    input: SitesContractMap["sites.seo.opportunities.generate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.generate"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.generatePages` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_IDEMPOTENCY_CONFLICT`: The idempotency key was reused for different opportunity
   *   input. Recovery: `operations.discovery.get`.
   * - `SEO_PAGE_SCORING_NO_OBSERVATIONS`: No Search Console property is linked to this SEO site, so
   *   there are no stored page observations to score. Recovery:
   *   `sites.seo.performance.observations.import`.
   * - `SEO_PAGE_SCORING_UNAVAILABLE`: Search Console observation, outcome and site context storage are
   *   required to score pages. Recovery: `operations.discovery.get`.
   * - `SEO_SITE_CONTEXT_INCOMPLETE`: The SEO site has no domain to score pages for. Recovery:
   *   `sites.seo.siteContext.update`.
   * - `SEO_SITE_CONTEXT_NOT_FOUND`: The SEO site was not found for this account. Recovery:
   *   `sites.seo.siteContext.create`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesGeneratePages({
   *   seoSiteId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesGeneratePages(
    input?: SitesContractMap["sites.seo.opportunities.generatePages"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.generatePages"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_OPPORTUNITY_NOT_FOUND`: The SEO opportunity was not found. Recovery:
   *   `sites.seo.opportunities.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesGet({
   *   opportunityId: "12345678-1234-4234-8234-123456789ac1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesGet(
    input: SitesContractMap["sites.seo.opportunities.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.get"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.keyword.assign` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_CONFLICT`: The opportunity changed; refresh and retry. Recovery:
   *   `sites.seo.opportunities.get`.
   * - `SEO_OPPORTUNITY_NOT_FOUND`: The SEO opportunity was not found. Recovery:
   *   `sites.seo.opportunities.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesKeywordAssign({
   *   opportunityId: "12345678-1234-4234-8234-123456789ac1",
   *   expectedRevision: 1,
   *   keywordId: "keyword-1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesKeywordAssign(
    input: SitesContractMap["sites.seo.opportunities.keyword.assign"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.keyword.assign"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("sites.seo.opportunities.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed; omit it to restart pagination. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesList(
    input?: SitesContractMap["sites.seo.opportunities.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.list"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunities.update` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_CONFLICT`: The opportunity changed; refresh and retry. Recovery:
   *   `sites.seo.opportunities.get`.
   * - `SEO_OPPORTUNITY_NOT_FOUND`: The SEO opportunity was not found. Recovery:
   *   `sites.seo.opportunities.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunitiesUpdate({
   *   opportunityId: "12345678-1234-4234-8234-123456789ac1",
   *   expectedRevision: 1,
   *   title: "Improve CRM page"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunitiesUpdate(
    input: SitesContractMap["sites.seo.opportunities.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunities.update"]['output']>;

  /**
   * Manage durable SEO opportunities and editable plans. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.opportunityPlans.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OPPORTUNITY_PLAN_CONFLICT`: Opportunity plan conflict. Recovery:
   *   `sites.seo.opportunities.list`.
   * - `SEO_OPPORTUNITY_PLAN_NOT_FOUND`: Opportunity plan not found. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOpportunityPlansUpdate({
   *   planId: "12345678-1234-4234-8234-123456789ac2",
   *   expectedRevision: 1,
   *   orderedOpportunityIds: [
   *     "12345678-1234-4234-8234-123456789ac1"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOpportunityPlansUpdate(
    input: SitesContractMap["sites.seo.opportunityPlans.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.opportunityPlans.update"]['output']>;

  /**
   * Reads key events from the site's owned analytics when the account tracks the site (no Google
   * connection needed), otherwise from its GA4 connection; `source` names which. Stores
   * provider-scoped events; AI-assistant referral sessions and key events are stored apart from them
   * as aggregates in aiAssistant (null when the source did not read AI-assistant traffic); days the
   * source did not cover stay not measured; page views and search clicks never become CRM outcomes.
   * Price rule: cached reads cost zero; provider calls stay within the declared boundary and record
   * billed cost.
   *
   * Operation `sites.seo.outcomeEvents.import` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OUTCOMES_INGESTION_FAILED`: Key events were not stored because the analytics read failed.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_KEY_EVENT_INSTRUMENTATION_UNAVAILABLE`: Analytics key events cannot be read: connect Google
   *   Analytics for this SEO site context or configure key events on the property, then retry the
   *   import. Recovery: `sites.seo.siteContext.get`.
   *
   * @example Collect key events
   * ```ts
   * await moreflow.sitesSeoOutcomeEventsImport({
   *   siteUrl: "https://example.com",
   *   fromDate: "2026-09-01",
   *   toDate: "2026-09-07"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOutcomeEventsImport(
    input: SitesContractMap["sites.seo.outcomeEvents.import"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.outcomeEvents.import"]['output']>;

  /**
   * Uses scoped, deduplicated organic-search events and explicit CRM identity evidence. AI-assistant
   * referral sessions and key events are reported separately in aiAssistant and never counted as
   * organic. For a tracked site, organic bookings, contracts and payments (first touch of the linked
   * visitors, identify and the D15 visit link) are in organicOutcomes, per landing page, and set
   * counts.bookings and revenueByCurrency; unlinked outcomes are never organic. Missing
   * instrumentation returns null outcome counts, never zero leads from traffic. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.outcomes.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_OUTCOME_REPORT_FAILED`: The SEO outcome report could not be persisted. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Build report
   * ```ts
   * await moreflow.sitesSeoOutcomesCreate({
   *   siteUrl: "https://acme.test",
   *   fromDate: "2026-09-01",
   *   toDate: "2026-09-07",
   *   crmCaptureStatus: "not_measured"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOutcomesCreate(
    input: SitesContractMap["sites.seo.outcomes.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.outcomes.create"]['output']>;

  /**
   * List stored SEO outcome reports for reload-safe workspace continuity. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.outcomes.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.outcomes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed; omit it to restart pagination. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoOutcomesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOutcomesList(
    input?: SitesContractMap["sites.seo.outcomes.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.outcomes.list"]['output']>;

  /**
   * Read the saved SEO market, tracked resources, active work, and explicit supported or unavailable
   * actions that Flow uses to establish an SEO goal. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.overview.get` (query, beta, contract v2).
   *
   * @example Read SEO context
   * ```ts
   * await moreflow.sitesSeoOverviewGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoOverviewGet(
    input?: SitesContractMap["sites.seo.overview.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.overview.get"]['output']>;

  /**
   * Read one index coverage page. Price rule: cached reads cost zero; provider calls stay within the
   * declared boundary and record billed cost.
   *
   * Operation `sites.seo.pages.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_PAGE_NOT_FOUND`: The page does not exist in the credential tenant. Recovery:
   *   `sites.seo.pages.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPagesGet({
   *   siteUrl: "https://acme.test",
   *   url: "https://acme.test/services"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPagesGet(
    input: SitesContractMap["sites.seo.pages.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pages.get"]['output']>;

  /**
   * List index coverage pages with lifecycle, coverage group, and exclusion filters. Price rule:
   * cached reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.pages.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("sites.seo.pages.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.pages.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPagesList({
   *   siteUrl: "https://acme.test",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPagesList(
    input: SitesContractMap["sites.seo.pages.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pages.list"]['output']>;

  /**
   * Recompute the diagnosis for one URL from stored crawl and inspection signals. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.pages.reconcileDiagnosis` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PAGE_NOT_FOUND`: The page does not exist in the credential tenant. Recovery:
   *   `sites.seo.pages.list`.
   * - `SEO_PAGE_REVISION_CONFLICT`: The page changed during the write. Recovery:
   *   `sites.seo.pages.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPagesReconcileDiagnosis({
   *   siteUrl: "https://acme.test",
   *   url: "https://acme.test/services"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPagesReconcileDiagnosis(
    input: SitesContractMap["sites.seo.pages.reconcileDiagnosis"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pages.reconcileDiagnosis"]['output']>;

  /**
   * Count the index coverage pages of a site by coverage group (the groups sites.seo.pages.list
   * filters by). Price rule: cached reads cost zero; provider calls stay within the declared
   * boundary and record billed cost.
   *
   * Operation `sites.seo.pages.summary.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPagesSummaryGet({
   *   siteUrl: "https://acme.test"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPagesSummaryGet(
    input: SitesContractMap["sites.seo.pages.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pages.summary.get"]['output']>;

  /**
   * Exclude or include a URL from index coverage automation. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.pages.update` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PAGE_NOT_FOUND`: The page does not exist in the credential tenant. Recovery:
   *   `sites.seo.pages.list`.
   * - `SEO_PAGE_REVISION_CONFLICT`: The page changed during the write. Recovery:
   *   `sites.seo.pages.get`.
   * - `SEO_PAGE_INVALID_TRANSITION`: Stored lifecycle facts cannot admit the requested change.
   *   Recovery: `sites.seo.pages.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPagesUpdate({
   *   siteUrl: "https://acme.test",
   *   url: "https://acme.test/services",
   *   excluded: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPagesUpdate(
    input: SitesContractMap["sites.seo.pages.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pages.update"]['output']>;

  /**
   * Post bounded Lighthouse page speed tasks for pages and devices; collect them later. Price rule:
   * cached reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.pageSpeed.checks.create` (job, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PAGE_SPEED_URL_OUTSIDE_SITE`: A supplied URL is not an HTTP page on the requested site.
   *   Recovery: `sites.seo.pageSpeed.checks.estimate`.
   * - `SEO_PAGE_SPEED_RUN_NOT_FOUND`: The run does not exist in the credential tenant. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: The provider charge for this page speed check could not be
   *   recorded; reconcile billing before retrying paid work. Recovery: `operations.discovery.get`.
   * - `SEO_PAGE_SPEED_PROVIDER_UNAVAILABLE`: The provider refused the task post; retry with a fresh
   *   estimate. Recovery: `operations.discovery.get`.
   * - `SEO_PAGE_SPEED_RUN_FAILED`: A replayed run never had a provider task accepted. Recovery:
   *   `sites.seo.pageSpeed.checks.estimate`.
   * - `AI_QUOTA_EXCEEDED`: The account cannot reserve the bounded provider charge. Recovery:
   *   `billing.entitlements.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPageSpeedChecksCreate({
   *   siteDomain: "example.com",
   *   urls: [
   *     "https://example.com/"
   *   ],
   *   devices: [
   *     "mobile"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPageSpeedChecksCreate(
    input?: SitesContractMap["sites.seo.pageSpeed.checks.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pageSpeed.checks.create"]['output']>;

  /**
   * Estimate the cost of a page speed check before any provider task is posted. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.pageSpeed.checks.estimate` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_PAGE_SPEED_URL_OUTSIDE_SITE`: A supplied URL is not an HTTP page on the requested site.
   *   Recovery: `sites.seo.pageSpeed.checks.estimate`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPageSpeedChecksEstimate({
   *   siteDomain: "example.com",
   *   urls: [
   *     "https://example.com/"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPageSpeedChecksEstimate(
    input?: SitesContractMap["sites.seo.pageSpeed.checks.estimate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pageSpeed.checks.estimate"]['output']>;

  /**
   * List page speed checks, newest first, optionally only those linked to one hosted website; each
   * run carries its lab results and field vitals. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.pageSpeed.checks.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("sites.seo.pageSpeed.checks.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.pageSpeed.checks.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPageSpeedChecksList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPageSpeedChecksList(
    input?: SitesContractMap["sites.seo.pageSpeed.checks.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pageSpeed.checks.list"]['output']>;

  /**
   * Collect finished page speed tasks; when every task is done, record the findings as an audit
   * report. Price rule: cached reads cost zero; provider calls stay within the declared boundary and
   * record billed cost.
   *
   * Operation `sites.seo.pageSpeed.checks.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_PAGE_SPEED_RUN_NOT_FOUND`: The run does not exist in the credential tenant. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPageSpeedChecksUpdate({
   *   runId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPageSpeedChecksUpdate(
    input: SitesContractMap["sites.seo.pageSpeed.checks.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pageSpeed.checks.update"]['output']>;

  /**
   * List page speed lab results, newest first, optionally for one URL to compare over time. Price
   * rule: cached reads cost zero; provider calls stay within the declared boundary and record billed
   * cost.
   *
   * Operation `sites.seo.pageSpeed.results.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.pageSpeed.results.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.pageSpeed.results.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPageSpeedResultsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPageSpeedResultsList(
    input?: SitesContractMap["sites.seo.pageSpeed.results.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.pageSpeed.results.list"]['output']>;

  /**
   * Uses stored observations and preserves measured, partial, stale, unknown, and not-ready states;
   * differences are descriptive and not causal proof. Price rule: cached reads cost zero; provider
   * calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.performance.comparisons.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PERFORMANCE_COMPARISON_FAILED`: The comparison could not be persisted. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPerformanceComparisonsCreate({
   *   siteUrl: "sc-domain:acme.test",
   *   scopeKey: "page:seo",
   *   baselinePeriod: {
   *     fromDate: "2026-08-24",
   *     toDate: "2026-08-30"
   *   },
   *   currentPeriod: {
   *     fromDate: "2026-09-01",
   *     toDate: "2026-09-07"
   *   },
   *   publication: {
   *     state: "live",
   *     canonicalUrl: "https://acme.test/seo",
   *     evidenceId: "live-1",
   *     sourceOperationId: "sites.seo.publications.get",
   *     verifiedAt: "2026-09-01T00:00:00Z",
   *     disclosure: "verified"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPerformanceComparisonsCreate(
    input: SitesContractMap["sites.seo.performance.comparisons.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.performance.comparisons.create"]['output']>;

  /**
   * Reads an injected Search Console adapter and stores normalized rows. Provider failures write
   * nothing and repeated idempotency keys replay the same batch. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.performance.observations.import` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PERFORMANCE_INGESTION_FAILED`: Search Console observations were not stored because the
   *   provider read failed. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPerformanceObservationsImport({
   *   siteUrl: "sc-domain:acme.test",
   *   fromDate: "2026-09-01",
   *   toDate: "2026-09-07",
   *   dimensions: [
   *     "page"
   *   ],
   *   searchType: "web"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPerformanceObservationsImport(
    input: SitesContractMap["sites.seo.performance.observations.import"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.performance.observations.import"]['output']>;

  /**
   * Read tenant-scoped normalized Search Console observations. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.performance.observations.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.performance.observations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed; omit it to restart pagination. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPerformanceObservationsList({
   *   siteUrl: "sc-domain:acme.test"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPerformanceObservationsList(
    input: SitesContractMap["sites.seo.performance.observations.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.performance.observations.list"]['output']>;

  /**
   * Read a specific SEO plan. Price rule: cached reads cost zero; provider calls stay within the
   * declared boundary and record billed cost.
   *
   * Operation `sites.seo.plans.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_PLAN_NOT_FOUND`: No matching saved plan exists. Recovery: `sites.seo.plans.propose`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPlansGet({
   *   planId: "seo-plan-1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPlansGet(
    input: SitesContractMap["sites.seo.plans.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.plans.get"]['output']>;

  /**
   * List recent SEO plans. Price rule: cached reads cost zero; provider calls stay within the
   * declared boundary and record billed cost.
   *
   * Operation `sites.seo.plans.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.plans.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.plans.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPlansList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPlansList(
    input?: SitesContractMap["sites.seo.plans.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.plans.list"]['output']>;

  /**
   * Propose a typed, site-specific SEO action plan from bounded evidence. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.plans.propose` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PLAN_SPONSOR_REQUIRED`: No active owner or administrator can sponsor the proposed work.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PLANNER_UNAVAILABLE`: Planner evidence is not configured; retry when it is available.
   *   Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: Deprecated: never returned since planning became deterministic; kept for
   *   existing clients. Recovery: `billing.entitlements.get`.
   * - `SEO_PLANNER_FAILED`: Deprecated: never returned since planning became deterministic; kept for
   *   existing clients. Recovery: `operations.discovery.get`.
   * - `SEO_PLANNER_INVALID_OUTPUT`: The playbook proposals do not satisfy the typed proposal contract.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PLAN_IDEMPOTENCY_CONFLICT`: The key was used with different plan input. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPlansPropose({
   *   seoSiteId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPlansPropose(
    input: SitesContractMap["sites.seo.plans.propose"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.plans.propose"]['output']>;

  /**
   * Start eligible actions from an SEO plan. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.plans.run` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PLAN_NOT_FOUND`: No matching saved plan exists. Recovery: `sites.seo.plans.propose`.
   * - `SEO_PLAN_CONFLICT`: The plan changed during queue admission. Recovery: `sites.seo.plans.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPlansRun({
   *   planId: "seo-plan-1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPlansRun(
    input: SitesContractMap["sites.seo.plans.run"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.plans.run"]['output']>;

  /**
   * Link one exact article revision and prepared change to a publication receipt. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.publications.create` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPublicationsCreate({
   *   targetId: "12345678-1234-4234-8234-123456789ac3"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPublicationsCreate(
    input: SitesContractMap["sites.seo.publications.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.publications.create"]['output']>;

  /**
   * Read publication state without treating a PR or preview as live. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.publications.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_PUBLICATION_NOT_FOUND`: The publication receipt was not found. Recovery:
   *   `sites.seo.publications.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPublicationsGet({
   *   publicationId: "12345678-1234-4234-8234-123456789ac4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPublicationsGet(
    input: SitesContractMap["sites.seo.publications.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.publications.get"]['output']>;

  /**
   * List tenant-scoped publication receipts for workspace continuity. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.publications.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("sites.seo.publications.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed; omit it to restart pagination. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPublicationsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPublicationsList(
    input?: SitesContractMap["sites.seo.publications.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.publications.list"]['output']>;

  /**
   * Record a user-reported publication made outside moreflow; verified provider evidence arrives
   * through sites.seo.publications.verify. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.publications.reconcile` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PUBLICATION_NOT_FOUND`: The publication receipt was not found. Recovery:
   *   `sites.seo.publications.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoPublicationsReconcile({
   *   publicationId: "12345678-1234-4234-8234-123456789ac4",
   *   occurredAt: "2026-09-10T10:00:00.000Z",
   *   liveUrl: "https://example.com/blog/seo-article"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPublicationsReconcile(
    input: SitesContractMap["sites.seo.publications.reconcile"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.publications.reconcile"]['output']>;

  /**
   * Fetch provider-owned deployment evidence and the canonical page before recording live state.
   * Pending deployment and stale caches remain retryable. Repeated verification uses the same
   * deployment/commit event identity and returns an existing live receipt unchanged. Price rule:
   * cached reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.publications.verify` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_DEPLOYMENT_EVIDENCE_UNAVAILABLE`: Configure a supported production deployment evidence
   *   adapter. Recovery: `operations.discovery.get`.
   * - `SEO_PUBLICATION_DEPLOY_NOT_SEEN`: The change is on the default branch, but the public page does
   *   not show it yet. Check that the website deployment runs, then verify again. Recovery:
   *   `sites.seo.publications.verify`.
   * - `SEO_PUBLICATION_NOT_FOUND`: The publication receipt was not found. Recovery:
   *   `sites.seo.publications.list`.
   * - `SEO_PUBLICATION_NOT_LIVE`: Publication not live. Recovery: `sites.seo.publications.verify`.
   * - `SEO_PUBLICATION_REVISION_MISMATCH`: The deployment must prove the exact approved article
   *   revision or reviewed code change linked to this publication. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Verify publication
   * ```ts
   * await moreflow.sitesSeoPublicationsVerify({
   *   publicationId: "publication-example"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoPublicationsVerify(
    input: SitesContractMap["sites.seo.publications.verify"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.publications.verify"]['output']>;

  /**
   * Estimate rank tracking cost without running a check. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.estimate` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingEstimate({
   *   cadence: "monthly",
   *   depth: 20,
   *   devices: 1,
   *   method: "queued"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingEstimate(
    input?: SitesContractMap["sites.seo.rankTracking.estimate"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.estimate"]['output']>;

  /**
   * Add a keyword to rank tracking. Price rule: cached reads cost zero; provider calls stay within
   * the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.keywords.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   * - `SEO_RANK_TRACKING_KEYWORD_LIMIT`: Creating a tracked keyword would exceed 500 active
   *   keyword/device pairs. Recovery: `sites.seo.rankTracking.keywords.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingKeywordsCreate({
   *   keyword: "seo"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingKeywordsCreate(
    input: SitesContractMap["sites.seo.rankTracking.keywords.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.keywords.create"]['output']>;

  /**
   * Remove a keyword while retaining history. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.keywords.delete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RANK_KEYWORD_NOT_FOUND`: The tracked keyword does not belong to this account or has been
   *   removed. Recovery: `sites.seo.rankTracking.keywords.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingKeywordsDelete({
   *   keywordId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingKeywordsDelete(
    input: SitesContractMap["sites.seo.rankTracking.keywords.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.keywords.delete"]['output']>;

  /**
   * Read one tracked keyword's full ranking history, URL changes, SERP features, and AI Overview
   * citations. Price rule: cached reads cost zero; provider calls stay within the declared boundary
   * and record billed cost.
   *
   * Operation `sites.seo.rankTracking.keywords.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RANK_KEYWORD_NOT_FOUND`: The tracked keyword does not belong to this account or has been
   *   removed. Recovery: `sites.seo.rankTracking.keywords.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingKeywordsGet({
   *   keywordId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingKeywordsGet(
    input: SitesContractMap["sites.seo.rankTracking.keywords.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.keywords.get"]['output']>;

  /**
   * Track several keywords on desktop and/or mobile at once. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.keywords.import` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_AI_UNAVAILABLE`: AI prompt storage is not configured. Recovery: `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingKeywordsImport({
   *   keywords: [
   *     "crm software",
   *     "rechnung schreiben"
   *   ],
   *   devices: [
   *     "desktop",
   *     "mobile"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingKeywordsImport(
    input: SitesContractMap["sites.seo.rankTracking.keywords.import"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.keywords.import"]['output']>;

  /**
   * List tracked ranking keywords. Price rule: cached reads cost zero; provider calls stay within
   * the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.keywords.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.rankTracking.keywords.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.rankTracking.keywords.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingKeywordsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingKeywordsList(
    input?: SitesContractMap["sites.seo.rankTracking.keywords.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.keywords.list"]['output']>;

  /**
   * Read visibility score, keyword movement, movers, and highlights. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.overview.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingOverviewGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingOverviewGet(
    input?: SitesContractMap["sites.seo.rankTracking.overview.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.overview.get"]['output']>;

  /**
   * Run a bounded rank check. Price rule: cached reads cost zero; provider calls stay within the
   * declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.run` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RANK_TRACKING_NO_KEYWORDS`: The account has no tracked keywords to check. Recovery:
   *   `sites.seo.rankTracking.keywords.import`.
   * - `SEO_RANK_TRACKING_OVER_CEILING`: The fresh rank check estimate exceeds the requested cost
   *   ceiling. Recovery: `sites.seo.rankTracking.estimate`.
   * - `SEO_RANK_TRACKING_RUN_ACTIVE`: Another rank check holds this account run lease. Recovery:
   *   `sites.seo.rankTracking.snapshots.list`.
   * - `SEO_RANK_TRACKING_RUN_LEASE_LOST`: Another rank check took over this run lease before
   *   completion. Recovery: `sites.seo.rankTracking.snapshots.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingRun({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingRun(
    input?: SitesContractMap["sites.seo.rankTracking.run"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.run"]['output']>;

  /**
   * Read the durable completed rank-tracking run, its full snapshots, per-check failures and
   * measured cost without contacting a provider. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.runs.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_RESEARCH_NOT_FOUND`: The saved run is missing, belongs to another account, or has a
   *   different run kind. Recovery: `sites.seo.rankTracking.run`.
   *
   * @example Read a completed run
   * ```ts
   * await moreflow.sitesSeoRankTrackingRunsGet({
   *   runId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingRunsGet(
    input: SitesContractMap["sites.seo.rankTracking.runs.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.runs.get"]['output']>;

  /**
   * Read the saved rank tracking schedule. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.schedule.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingScheduleGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingScheduleGet(
    input?: SitesContractMap["sites.seo.rankTracking.schedule.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.schedule.get"]['output']>;

  /**
   * Set an approved rank tracking schedule. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.schedule.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RANK_TRACKING_OVER_CEILING`: The fresh rank check estimate exceeds the requested cost
   *   ceiling. Recovery: `sites.seo.rankTracking.estimate`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingScheduleUpdate({
   *   cadence: "monthly",
   *   depth: 20,
   *   method: "queued"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingScheduleUpdate(
    input?: SitesContractMap["sites.seo.rankTracking.schedule.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.schedule.update"]['output']>;

  /**
   * List ranking snapshots and period changes. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.snapshots.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.rankTracking.snapshots.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.rankTracking.snapshots.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingSnapshotsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingSnapshotsList(
    input?: SitesContractMap["sites.seo.rankTracking.snapshots.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.snapshots.list"]['output']>;

  /**
   * Read the daily visibility, average position, and position band trend. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.rankTracking.trend.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoRankTrackingTrendGet({
   *   days: 28
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoRankTrackingTrendGet(
    input?: SitesContractMap["sites.seo.rankTracking.trend.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.rankTracking.trend.get"]['output']>;

  /**
   * Group a saved keyword research result by intent, demand, and difficulty. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.research.funnel.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_RESEARCH_NOT_FOUND`: The saved result does not belong to this account, no longer exists, or
   *   is the wrong research kind. Recovery: `sites.seo.research.history.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoResearchFunnelGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoResearchFunnelGet(
    input?: SitesContractMap["sites.seo.research.funnel.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.research.funnel.get"]['output']>;

  /**
   * Read a saved SEO research result. Price rule: cached reads cost zero; provider calls stay within
   * the declared boundary and record billed cost.
   *
   * Operation `sites.seo.research.history.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_RESEARCH_NOT_FOUND`: The saved result does not belong to this account, no longer exists, or
   *   is the wrong research kind. Recovery: `sites.seo.research.history.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoResearchHistoryGet({
   *   resultId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoResearchHistoryGet(
    input: SitesContractMap["sites.seo.research.history.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.research.history.get"]['output']>;

  /**
   * List saved SEO research results. Price rule: cached reads cost zero; provider calls stay within
   * the declared boundary and record billed cost.
   *
   * Operation `sites.seo.research.history.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.research.history.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.research.history.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoResearchHistoryList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoResearchHistoryList(
    input?: SitesContractMap["sites.seo.research.history.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.research.history.list"]['output']>;

  /**
   * List striking-distance keywords and competitor keyword gaps. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.research.opportunities.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoResearchOpportunitiesGet({
   *   domain: "example.com",
   *   competitor: "competitor.example"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoResearchOpportunitiesGet(
    input: SitesContractMap["sites.seo.research.opportunities.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.research.opportunities.get"]['output']>;

  /**
   * Find domains competing for keywords. A fresh read contacts the paid SEO provider and stores a
   * complete research snapshot; a cache hit replays it without a provider call. maxResults bounds
   * the initial provider selection; limit and cursor page only that saved selection. nextCursor is
   * null when the selected snapshot is exhausted. Each row names its researchId;
   * sites.seo.research.history.get returns the snapshot cost, freshness, provider corpus count
   * (sourceTotalCount), log and failures. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.serp.competitors.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.serp.competitors.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   * - `SEO_RESEARCH_NOT_FOUND`: The saved result does not belong to this account, no longer exists, or
   *   is the wrong research kind. Recovery: `sites.seo.research.history.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.serp.competitors.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoSerpCompetitorsList({
   *   keywords: [
   *     "seo"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoSerpCompetitorsList(
    input: SitesContractMap["sites.seo.serp.competitors.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.serp.competitors.list"]['output']>;

  /**
   * Read organic SERP results for a keyword. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.serp.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoSerpGet({
   *   keyword: "seo"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoSerpGet(
    input: SitesContractMap["sites.seo.serp.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.serp.get"]['output']>;

  /**
   * Compare organic share of voice against competitors on tracked keywords. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.shareOfVoice.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_MARKET_MISSING`: No saved market and no complete market override exists. Recovery:
   *   `sites.seo.market.update`.
   * - `SEO_MARKET_LANGUAGE_UNSUPPORTED`: The requested location and language pair is unsupported.
   *   Recovery: `sites.seo.market.update`.
   * - `SEO_PROVIDER_RATE_LIMITED`: DataForSEO refuses a request because its rate limit is reached.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_AUTH_FAILED`: DataForSEO credentials are rejected; an operator must repair
   *   provider access. Recovery: `operations.discovery.get`.
   * - `SEO_PROVIDER_ERROR`: DataForSEO returns a failed request or cannot be reached. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_BILLING_SETTLEMENT_FAILED`: A provider charge cannot be recorded; reconcile billing before
   *   retrying paid work. Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account AI allowance cannot reserve the provider cost ceiling.
   *   Recovery: `billing.entitlements.get`.
   * - `SEO_RANK_TRACKING_UNAVAILABLE`: Rank tracking storage is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_RANK_TRACKING_NO_KEYWORDS`: The account has no tracked keywords to check. Recovery:
   *   `sites.seo.rankTracking.keywords.import`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoShareOfVoiceGet({
   *   domain: "example.com",
   *   competitors: [
   *     "competitor.example"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoShareOfVoiceGet(
    input: SitesContractMap["sites.seo.shareOfVoice.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.shareOfVoice.get"]['output']>;

  /**
   * Create the account-owned SEO site context for a hosted website (siteId from sites.list) and
   * connector selections. Price rule: cached reads cost zero; provider calls stay within the
   * declared boundary and record billed cost.
   *
   * Operation `sites.seo.siteContext.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_SITE_CONTEXT_EXISTS`: This account already has a saved SEO context. Recovery:
   *   `sites.seo.siteContext.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoSiteContextCreate({
   *   name: "Example website",
   *   domain: "example.com",
   *   goals: [
   *     "Increase organic visibility"
   *   ],
   *   competitors: [],
   *   origin: "user_selected"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoSiteContextCreate(
    input: SitesContractMap["sites.seo.siteContext.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.siteContext.create"]['output']>;

  /**
   * Read the saved website, source links, and SEO setup requirements; audience, offer and services
   * are read with marketing.businessContext.get. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.siteContext.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_SITE_CONTEXT_NOT_FOUND`: The credential tenant has no matching saved context. Recovery:
   *   `sites.seo.siteContext.create`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoSiteContextGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoSiteContextGet(
    input?: SitesContractMap["sites.seo.siteContext.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.siteContext.get"]['output']>;

  /**
   * List the account’s SEO website contexts one page at a time, oldest first, with the hosted
   * website each one is linked to; follow nextCursor for the rest. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.siteContext.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.siteContext.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.siteContext.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoSiteContextList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoSiteContextList(
    input?: SitesContractMap["sites.seo.siteContext.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.siteContext.list"]['output']>;

  /**
   * Check missing website, connector, repository, and content prerequisites. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.siteContext.readiness.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_SITE_CONTEXT_NOT_FOUND`: The credential tenant has no matching saved context. Recovery:
   *   `sites.seo.siteContext.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoSiteContextReadinessGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoSiteContextReadinessGet(
    input?: SitesContractMap["sites.seo.siteContext.readiness.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.siteContext.readiness.get"]['output']>;

  /**
   * Update the SEO site context with an exact revision; siteId links or unlinks the hosted website.
   * Price rule: cached reads cost zero; provider calls stay within the declared boundary and record
   * billed cost.
   *
   * Operation `sites.seo.siteContext.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_SITE_CONTEXT_NOT_FOUND`: The credential tenant has no matching saved context. Recovery:
   *   `sites.seo.siteContext.get`.
   * - `SEO_SITE_CONTEXT_CONFLICT`: The expected revision is stale. Recovery:
   *   `sites.seo.siteContext.get`.
   * - `OBJECTIVE_OWNS_SETTING`: A Flow objective governs the automation mode or indexing opt-in being
   *   changed; details.fields names them. Take the setting over from the objective first. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoSiteContextUpdate({
   *   seoSiteId: "12345678-1234-4234-8234-123456789ac5",
   *   expectedRevision: 1,
   *   competitors: [
   *     "competitor.example"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoSiteContextUpdate(
    input: SitesContractMap["sites.seo.siteContext.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.siteContext.update"]['output']>;

  /**
   * Persist an exact URL-to-source mapping only when the source is unambiguous, editable, and inside
   * the connected repository path policy. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.targets.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_REPOSITORY_CONNECTION_NOT_FOUND`: Repository connection not found. Recovery:
   *   `repositories.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNAVAILABLE`: The repository connection could not be verified; no SEO
   *   target was created. Recovery: `operations.discovery.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNSUPPORTED`: Repository connection unsupported. Recovery:
   *   `repositories.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNVERIFIED`: Repository connection unverified. Recovery:
   *   `repositories.get`.
   * - `SEO_TARGET_AMBIGUOUS`: The target mapping is ambiguous and requires human resolution. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_TARGET_DYNAMIC_ROUTE`: Dynamic routes require explicit human resolution. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_TARGET_FORBIDDEN_PATH`: The resolved source path is forbidden. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_TARGET_INVALID_URL`: The requested public page URL is invalid. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_TARGET_NOT_FOUND`: The SEO target mapping was not found. Recovery:
   *   `sites.seo.targets.create`.
   * - `SEO_TARGET_READ_ONLY`: The target is read-only and cannot be changed. Recovery:
   *   `repositories.get`.
   * - `SEO_TARGET_REVALIDATION_UNAVAILABLE`: The repository source could not be revalidated; no change
   *   was prepared. Recovery: `sites.seo.targets.get`.
   * - `SEO_TARGET_SOURCE_NOT_ALLOWED`: The matched source is outside the connected repository editable
   *   path policy. Recovery: `repositories.get`.
   * - `SEO_TARGET_UNSUPPORTED`: The target does not have a supported SEO edit action. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoTargetsCreate({
   *   connectionId: "repository-connection-1",
   *   publicUrl: "https://example.com/crm-software",
   *   candidates: [
   *     {
   *       publicUrl: "https://example.com/crm-software",
   *       sourcePath: "content/crm-software.md",
   *       contentType: "blog_article",
   *       configFingerprint: "config-1",
   *       supportedEditActions: [
   *         "update_content"
   *       ]
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoTargetsCreate(
    input: SitesContractMap["sites.seo.targets.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.targets.create"]['output']>;

  /**
   * Read a target mapping and revalidate its current repository base and configuration when
   * possible. Price rule: cached reads cost zero; provider calls stay within the declared boundary
   * and record billed cost.
   *
   * Operation `sites.seo.targets.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_TARGET_NOT_FOUND`: The target mapping was not found in the authenticated account. Recovery:
   *   `sites.seo.targets.create`.
   * - `SEO_TARGET_REVALIDATION_UNAVAILABLE`: The current repository source could not be read for
   *   revalidation. Recovery: `sites.seo.targets.get`.
   * - `SEO_TARGET_REFRESH_CONFLICT`: The saved target changed while it was being refreshed; resolve
   *   the same URL again before retrying. Recovery: `sites.seo.targets.create`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoTargetsGet({
   *   targetId: "12345678-1234-4234-8234-123456789ac3"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoTargetsGet(
    input: SitesContractMap["sites.seo.targets.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.targets.get"]['output']>;

  /**
   * Reads the linked website repository's file list once, matches each sitemap, Search Console or
   * crawl page to its static Next.js or TanStack Start source, and saves a verified target for each
   * unambiguous match. Pages already mapped are kept; dynamic routes and ambiguous sources are
   * reported, never guessed.
   *
   * Operation `sites.seo.targets.reconcile` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_SITE_CONTEXT_NOT_FOUND`: The SEO site does not exist in this account. Recovery:
   *   `sites.seo.siteContext.get`.
   * - `SEO_SITE_REPOSITORY_NOT_LINKED`: The site has no linked website repository, so no page can be
   *   mapped. Recovery: `sites.seo.siteContext.update`.
   * - `SEO_REPOSITORY_CONNECTION_NOT_FOUND`: The linked repository connection is not active. Recovery:
   *   `repositories.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNAVAILABLE`: Repository connections cannot be read in this
   *   environment. Recovery: `operations.discovery.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNSUPPORTED`: The linked repository is not a website repository.
   *   Recovery: `repositories.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNVERIFIED`: The linked repository is not verified. Recovery:
   *   `repositories.get`.
   * - `SEO_TARGET_READ_ONLY`: The linked repository is read-only. Recovery: `repositories.get`.
   * - `SEO_TARGET_SOURCE_TREE_UNAVAILABLE`: The repository file list could not be read; retry later.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_TARGET_SOURCE_NOT_ALLOWED`: A matched source file is outside the connected repository
   *   editable path policy. Recovery: `repositories.get`.
   *
   * @example Map the pages of a site
   * ```ts
   * await moreflow.sitesSeoTargetsReconcile({
   *   seoSiteId: "22345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoTargetsReconcile(
    input: SitesContractMap["sites.seo.targets.reconcile"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.targets.reconcile"]['output']>;

  /**
   * Read a website and suggest the search terms to track. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.websiteAnalysis.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_WEBSITE_ANALYSIS_UNAVAILABLE`: Website fetch or metered generation is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_WEBSITE_MISSING`: Neither the input nor saved site or company has a website. Recovery:
   *   `sites.seo.siteContext.create`.
   * - `SEO_WEBSITE_UNREACHABLE`: The safe page fetch rejects or cannot read the website. Recovery:
   *   `sites.seo.siteContext.update`.
   * - `SEO_WEBSITE_ANALYSIS_FAILED`: Generation fails or returns an invalid structured analysis.
   *   Recovery: `sites.seo.websiteAnalysis.create`.
   * - `AI_QUOTA_EXCEEDED`: The account cannot fund the metered analysis. Recovery:
   *   `sites.seo.websiteAnalysis.create`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoWebsiteAnalysisCreate({
   *   websiteUrl: "https://example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWebsiteAnalysisCreate(
    input?: SitesContractMap["sites.seo.websiteAnalysis.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.websiteAnalysis.create"]['output']>;

  /**
   * Read the newest saved website analysis. Price rule: cached reads cost zero; provider calls stay
   * within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.websiteAnalysis.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_WEBSITE_ANALYSIS_NOT_FOUND`: No recent saved website analysis exists. Recovery:
   *   `sites.seo.websiteAnalysis.create`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoWebsiteAnalysisGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWebsiteAnalysisGet(
    input?: SitesContractMap["sites.seo.websiteAnalysis.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.websiteAnalysis.get"]['output']>;

  /**
   * Revalidate target freshness and connection policy, then delegate to the existing
   * repository-change proposer. This operation never runs repository code itself. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.websiteChanges.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_ARTICLE_REVISION_NOT_APPROVED`: The linked article revision is not the current approved
   *   revision. Recovery: `sites.seo.articles.approve`.
   * - `SEO_ARTICLE_REVISION_REQUIRED`: An article ID and its approved revision are required together.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_BASELINE_REQUIRED`: Capture an immutable baseline for this page before preparing the
   *   change. Recovery: `operations.discovery.get`.
   * - `SEO_EDIT_AMBIGUOUS`: The approved source text must occur exactly once. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_EDIT_EVIDENCE_REQUIRED`: The approved revision requires business facts and source evidence.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_EDIT_FORBIDDEN_PATH`: Shared templates and configuration require explicit manual review.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_EDIT_LINK_TARGET_REQUIRED`: The internal link must point to a verified existing page.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_EDIT_NO_CHANGE`: The approved edit has no effect. Recovery: `operations.discovery.get`.
   * - `SEO_EDIT_SCOPE_EXPANSION`: Headlines must contain literal text only. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_EDIT_SEMANTIC_TARGET`: The exact reviewed text is not a static page headline. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_EDIT_STALE_REVISION`: The repository base or exact source changed; review a fresh revision.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_EDIT_TEXT_NOT_APPROVED`: The replacement must be the exact text from the approved revision.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_EDIT_UNSUPPORTED_FORMAT`: Resolve a static Next.js page or Markdown/MDX document for this
   *   edit. Recovery: `operations.discovery.get`.
   * - `SEO_REPOSITORY_CONNECTION_NOT_FOUND`: Repository connection not found. Recovery:
   *   `repositories.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNAVAILABLE`: The repository connection could not be verified; no SEO
   *   target was created. Recovery: `operations.discovery.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNSUPPORTED`: Repository connection unsupported. Recovery:
   *   `repositories.get`.
   * - `SEO_REPOSITORY_CONNECTION_UNVERIFIED`: Repository connection unverified. Recovery:
   *   `repositories.get`.
   * - `SEO_TARGET_ACTION_UNSUPPORTED`: The exact target does not allow this SEO edit action. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_TARGET_AMBIGUOUS`: The target mapping is ambiguous and requires human resolution. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_TARGET_CONNECTION_MISMATCH`: The supplied repository connection does not match the target
   *   mapping. Recovery: `operations.discovery.get`.
   * - `SEO_TARGET_DYNAMIC_ROUTE`: Dynamic routes require explicit human resolution. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_TARGET_NOT_FOUND`: The SEO target mapping was not found. Recovery:
   *   `sites.seo.targets.create`.
   * - `SEO_TARGET_READ_ONLY`: The target is read-only and cannot be changed. Recovery:
   *   `repositories.get`.
   * - `SEO_TARGET_REFRESH_CONFLICT`: The saved target changed while it was being refreshed. Resolve
   *   the same URL again and review the current source before retrying. Recovery:
   *   `sites.seo.targets.create`.
   * - `SEO_TARGET_REVALIDATION_UNAVAILABLE`: The repository source could not be revalidated; no change
   *   was prepared. Recovery: `sites.seo.targets.get`.
   * - `SEO_TARGET_SCOPE_EXPANSION`: A website change may target only the resolved source path.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_TARGET_SHARED_TEMPLATE`: This source serves multiple verified pages; review the shared
   *   impact before editing. Recovery: `operations.discovery.get`.
   * - `SEO_TARGET_SOURCE_NOT_ALLOWED`: The matched source is outside the connected repository editable
   *   path policy. Recovery: `repositories.get`.
   * - `SEO_TARGET_STALE_MAPPING`: The repository source path or authority changed. Resolve this same
   *   public URL against the current repository, then update the action to the reviewed target before
   *   retrying. Recovery: `sites.seo.targets.create`.
   * - `SEO_TARGET_UNSUPPORTED`: The target does not have a supported SEO edit action. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_WEBSITE_CHANGE_INVALID`: The repository change proposer returned an invalid safe result.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_WEBSITE_CHANGE_UNAVAILABLE`: The repository change proposer is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_WEBSITE_EDITING_REQUIRES_GITHUB`: Website changes need a GitHub repository in this test;
   *   tracking and planning keep running. Recovery: `repositories.github.installLinks.create`.
   * - `SEO_WEBSITE_EXECUTION_ROUTE_REQUIRED`: Website execution route required. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.sitesSeoWebsiteChangesCreate({
   *   targetId: "12345678-1234-4234-8234-123456789ac3",
   *   goal: "Improve the SEO content on the resolved page.",
   *   targetPaths: [
   *     "content/crm-software.md"
   *   ],
   *   requestPullRequest: true,
   *   evidence: {}
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWebsiteChangesCreate(
    input: SitesContractMap["sites.seo.websiteChanges.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.websiteChanges.create"]['output']>;

  /**
   * List the persisted Flow and manual activity trail of one SEO work loop, newest first.
   * Executed-action evidence: sites.seo.work.evidence.list. Price rule: cached reads cost zero;
   * provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.work.activity.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.work.activity.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_WORK_UNAVAILABLE`: Durable work storage is not configured; retry after service recovery.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_WORK_NOT_FOUND`: The work does not exist in the credential tenant. Recovery:
   *   `sites.seo.work.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.work.activity.list`.
   *
   * @example Read activity
   * ```ts
   * await moreflow.sitesSeoWorkActivityList({
   *   workId: "12345678-1234-4234-8234-123456789abd",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWorkActivityList(
    input: SitesContractMap["sites.seo.work.activity.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.work.activity.list"]['output']>;

  /**
   * Start a manual or Flow-delegated SEO work loop with explicit scope, budget, evidence rules, and
   * optional recurring Flow review. The result's schedule is the stored recurring review (weekDay 1
   * = Monday) with its next run; describe that, not the requested arguments. Price rule: cached
   * reads cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.work.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_WORK_UNAVAILABLE`: Durable work storage is not configured; retry after service recovery.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_WORK_SCHEDULE_REQUIRES_FLOW`: Recurring review requires delegated work. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_FLOW_SCHEDULE_UNAVAILABLE`: No authenticated human or Flow scheduler can own the recurring
   *   review. Recovery: `operations.discovery.get`.
   * - `SEO_FLOW_SCHEDULE_FAILED`: Work was saved but recurring review setup failed. Recovery:
   *   `sites.seo.work.get`.
   *
   * @example Delegate ongoing SEO
   * ```ts
   * await moreflow.sitesSeoWorkCreate({
   *   goal: "Improve organic visibility for our service pages",
   *   control: "delegated",
   *   constraints: {
   *     maxMonthlyCostCents: 3000,
   *     allowedOperationIds: []
   *   },
   *   scope: {
   *     targetDomain: "example.com",
   *     keywordIds: [],
   *     promptIds: []
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWorkCreate(
    input: SitesContractMap["sites.seo.work.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.work.create"]['output']>;

  /**
   * Record a bounded SEO action or measurement and reject improvement claims that lack an executed
   * action and baseline/current measurements. Price rule: cached reads cost zero; provider calls
   * stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.work.evidence.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_WORK_UNAVAILABLE`: Durable work storage is not configured; retry after service recovery.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_WORK_NOT_FOUND`: The work does not exist in the credential tenant. Recovery:
   *   `sites.seo.work.list`.
   * - `SEO_WORK_MANUAL_CONTROL`: Flow cannot change manual or paused work. Recovery:
   *   `sites.seo.work.get`.
   * - `SEO_WORK_CONFLICT`: The revision or delegated authority changed. Recovery:
   *   `sites.seo.work.get`.
   * - `SEO_EVIDENCE_OPERATION_INVALID`: The evidence source is not an SEO operation. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_EVIDENCE_INVALID`: The claimed outcome lacks executed work or comparable observations.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Record measurement
   * ```ts
   * await moreflow.sitesSeoWorkEvidenceCreate({
   *   workId: "12345678-1234-4234-8234-123456789abd",
   *   expectedRevision: 1,
   *   sourceOperationId: "sites.seo.domain.overview.get",
   *   kind: "measurement",
   *   executed: true,
   *   claim: "unchanged",
   *   summary: "Visibility baseline recorded.",
   *   observations: [
   *     {
   *       metric: "organic_visibility",
   *       baselineValue: 10,
   *       currentValue: 10,
   *       unit: "score"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWorkEvidenceCreate(
    input: SitesContractMap["sites.seo.work.evidence.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.work.evidence.create"]['output']>;

  /**
   * List the executed-action evidence of one SEO work loop, newest first. Price rule: cached reads
   * cost zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.work.evidence.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.work.evidence.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_WORK_UNAVAILABLE`: Durable work storage is not configured; retry after service recovery.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_WORK_NOT_FOUND`: The work does not exist in the credential tenant. Recovery:
   *   `sites.seo.work.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.work.evidence.list`.
   *
   * @example Read evidence
   * ```ts
   * await moreflow.sitesSeoWorkEvidenceList({
   *   workId: "12345678-1234-4234-8234-123456789abd",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWorkEvidenceList(
    input: SitesContractMap["sites.seo.work.evidence.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.work.evidence.list"]['output']>;

  /**
   * Inspect the current SEO goal, authority, status, next action, stored Flow schedule (including
   * its status and next run), activity, and evidence without changing autonomy. Describe the stored
   * schedule in replies. Price rule: cached reads cost zero; provider calls stay within the declared
   * boundary and record billed cost.
   *
   * Operation `sites.seo.work.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_WORK_UNAVAILABLE`: Durable work storage is not configured; retry after service recovery.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_WORK_NOT_FOUND`: The work does not exist in the credential tenant. Recovery:
   *   `sites.seo.work.list`.
   *
   * @example Inspect work
   * ```ts
   * await moreflow.sitesSeoWorkGet({
   *   workId: "12345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWorkGet(
    input: SitesContractMap["sites.seo.work.get"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.work.get"]['output']>;

  /**
   * List persisted SEO work loops and their current autonomy status so Flow and manual UI share the
   * same state. Price rule: cached reads cost zero; provider calls stay within the declared boundary
   * and record billed cost.
   *
   * Operation `sites.seo.work.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sites.seo.work.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SEO_WORK_UNAVAILABLE`: Durable work storage is not configured; retry after service recovery.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.seo.work.list`.
   *
   * @example List active work
   * ```ts
   * await moreflow.sitesSeoWorkList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWorkList(
    input?: SitesContractMap["sites.seo.work.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.work.list"]['output']>;

  /**
   * Explicitly steer, pause, resume, complete, redirect, block, or take over a persisted SEO work
   * loop with revision checks; manual takeover pauses Flow scheduling. Price rule: cached reads cost
   * zero; provider calls stay within the declared boundary and record billed cost.
   *
   * Operation `sites.seo.work.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SEO_WORK_UNAVAILABLE`: Durable work storage is not configured; retry after service recovery.
   *   Recovery: `operations.discovery.get`.
   * - `SEO_WORK_NOT_FOUND`: The work does not exist in the credential tenant. Recovery:
   *   `sites.seo.work.list`.
   * - `SEO_WORK_MANUAL_CONTROL`: Flow cannot change manual or paused work. Recovery:
   *   `sites.seo.work.get`.
   * - `SEO_WORK_CONFLICT`: The revision or delegated authority changed. Recovery:
   *   `sites.seo.work.get`.
   * - `SEO_FLOW_SCHEDULE_NOT_FOUND`: The linked recurring Flow review no longer exists. Recovery:
   *   `sites.seo.work.get`.
   *
   * @example Pause Flow
   * ```ts
   * await moreflow.sitesSeoWorkUpdate({
   *   workId: "12345678-1234-4234-8234-123456789abd",
   *   expectedRevision: 1,
   *   status: "paused",
   *   summary: "Pause while we review the site changes."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSeoWorkUpdate(
    input: SitesContractMap["sites.seo.work.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.seo.work.update"]['output']>;

  /**
   * Slots come from moreflow.slots.json at the site's app root, recorded by each deploy; the live
   * production deployment's manifest is returned. Experiment content may only name these slot ids.
   * kind says how the plain string value is meant: text copy, a link href, or an image media asset
   * id.
   *
   * Operation `sites.slots.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("sites.slots.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.slots.list`.
   *
   * @example List slots
   * ```ts
   * await moreflow.sitesSlotsList({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesSlotsList(
    input: SitesContractMap["sites.slots.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.slots.list"]['output']>;

  /**
   * Linking checks that the analytics site belongs to the same account. Routing picks up the
   * analytics key on the next deployment or publish; to turn analytics on or off at once (the site
   * router injects the tracker), use sites.analytics.enable or sites.analytics.disable. Build
   * settings apply from the next deployment; null returns a setting to detection.
   *
   * Operation `sites.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_ANALYTICS_SITE_NOT_FOUND`: The analytics site does not exist in this account. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Link analytics
   * ```ts
   * await moreflow.sitesUpdate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   propertyId: "52000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesUpdate(
    input: SitesContractMap["sites.update"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.update"]['output']>;

  /**
   * Deletes the secret from the production script in Cloudflare through the secrets broker, with a
   * single-use delete grant this operation issues itself; production runs without it from then on.
   * No value is needed or returned.
   *
   * Operation `sites.variables.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_ENV_VAR_NOT_FOUND`: The production secrets have no secret with this name. Recovery:
   *   `sites.variables.list`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Remove secret
   * ```ts
   * await moreflow.sitesVariablesDelete({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   name: "STRIPE_SECRET_KEY"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesVariablesDelete(
    input: SitesContractMap["sites.variables.delete"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.variables.delete"]['output']>;

  /**
   * For a secret value, use this grant flow: no operation takes a secret value. It returns a grant
   * and the broker request. Send the value yourself, in the body {"value":"..."}, with the returned
   * method, url and headers, within one minute. The value never passes through moreflow: it is not
   * sent to this API, stored or logged here. Set and delete apply to the production script of the
   * site. Each grant works once. A set grant for a new name answers SITE_ENV_VAR_LIMIT_REACHED once
   * the site has 100 secrets; delete one with sites.variables.delete first. A retry with the same
   * idempotency key returns the same grant, which may already be used (the broker then answers
   * GRANT_ALREADY_USED); use a new idempotency key for a new grant.
   *
   * Operation `sites.variables.grants.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_SECRETS_NOT_CONFIGURED`: The secret grant key and the secrets broker URL are not
   *   configured on this API. Recovery: `sites.get`.
   * - `SITE_ENV_VAR_LIMIT_REACHED`: A set grant for a new name while the site already has 100
   *   production secrets; replacing an existing secret is always granted. Recovery:
   *   `sites.variables.list`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   *
   * @example Grant a production secret
   * ```ts
   * await moreflow.sitesVariablesGrantsCreate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   name: "STRIPE_SECRET_KEY",
   *   action: "set"
   * });
   * ```
   *
   * @example Grant removal of a secret
   * ```ts
   * await moreflow.sitesVariablesGrantsCreate({
   *   siteId: "52000000-0000-4000-8000-000000000301",
   *   name: "STRIPE_SECRET_KEY",
   *   action: "delete"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesVariablesGrantsCreate(
    input: SitesContractMap["sites.variables.grants.create"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.variables.grants.create"]['output']>;

  /**
   * Returns the names of the write-only production secrets, read from Cloudflare. Values can never
   * be read back, and preview deployments run without these secrets. To set a value, call
   * sites.variables.grants.create.
   *
   * Operation `sites.variables.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("sites.variables.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `SITE_NOT_FOUND`: The site does not exist in this account. Recovery: `sites.list`.
   * - `SITE_HOSTING_NOT_CONFIGURED`: The Cloudflare site hosting variables are missing on this API.
   *   Recovery: `sites.list`.
   * - `SITE_HOSTING_PROVIDER_ERROR`: Cloudflare rejected or did not answer the request; retry the
   *   operation. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `sites.variables.list`.
   *
   * @example List secrets
   * ```ts
   * await moreflow.sitesVariablesList({
   *   siteId: "52000000-0000-4000-8000-000000000301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sitesVariablesList(
    input: SitesContractMap["sites.variables.list"]['input'],
    options?: RequestOptions
  ): Promise<SitesContractMap["sites.variables.list"]['output']>;
}

export const sitesMethodEntries: ReadonlyArray<readonly [method: string, operationId: SitesOperationId]> = [
  ["sitesAnalyticsDisable", "sites.analytics.disable"],
  ["sitesAnalyticsEnable", "sites.analytics.enable"],
  ["sitesAuditsCreate", "sites.audits.create"],
  ["sitesBuildVariablesDelete", "sites.buildVariables.delete"],
  ["sitesBuildVariablesList", "sites.buildVariables.list"],
  ["sitesBuildVariablesUpdate", "sites.buildVariables.update"],
  ["sitesCapabilitiesGet", "sites.capabilities.get"],
  ["sitesChangesPropose", "sites.changes.propose"],
  ["sitesCreate", "sites.create"],
  ["sitesDelete", "sites.delete"],
  ["sitesDeploymentsApprove", "sites.deployments.approve"],
  ["sitesDeploymentsCancel", "sites.deployments.cancel"],
  ["sitesDeploymentsCreate", "sites.deployments.create"],
  ["sitesDeploymentsGet", "sites.deployments.get"],
  ["sitesDeploymentsList", "sites.deployments.list"],
  ["sitesDeploymentsLogsList", "sites.deployments.logs.list"],
  ["sitesDeploymentsPublish", "sites.deployments.publish"],
  ["sitesDeploymentsRollback", "sites.deployments.rollback"],
  ["sitesDomainsCreate", "sites.domains.create"],
  ["sitesDomainsDelete", "sites.domains.delete"],
  ["sitesDomainsList", "sites.domains.list"],
  ["sitesDomainsUpdate", "sites.domains.update"],
  ["sitesDomainsVerify", "sites.domains.verify"],
  ["sitesGet", "sites.get"],
  ["sitesList", "sites.list"],
  ["sitesLogsList", "sites.logs.list"],
  ["sitesMigrationsBuildsCreate", "sites.migrations.builds.create"],
  ["sitesMigrationsBuildsGet", "sites.migrations.builds.get"],
  ["sitesMigrationsCancel", "sites.migrations.cancel"],
  ["sitesMigrationsCrawlsCreate", "sites.migrations.crawls.create"],
  ["sitesMigrationsCrawlsGet", "sites.migrations.crawls.get"],
  ["sitesMigrationsCreate", "sites.migrations.create"],
  ["sitesMigrationsDelete", "sites.migrations.delete"],
  ["sitesMigrationsEstimate", "sites.migrations.estimate"],
  ["sitesMigrationsGet", "sites.migrations.get"],
  ["sitesMigrationsHandOverRun", "sites.migrations.handOver.run"],
  ["sitesMigrationsList", "sites.migrations.list"],
  ["sitesMigrationsOwnershipVerify", "sites.migrations.ownership.verify"],
  ["sitesMigrationsPlansGenerate", "sites.migrations.plans.generate"],
  ["sitesMigrationsPlansGet", "sites.migrations.plans.get"],
  ["sitesMigrationsPlansUpdate", "sites.migrations.plans.update"],
  ["sitesMigrationsPublish", "sites.migrations.publish"],
  ["sitesMigrationsStagingDelete", "sites.migrations.staging.delete"],
  ["sitesMigrationsStart", "sites.migrations.start"],
  ["sitesParityRun", "sites.parity.run"],
  ["sitesParityVisualRun", "sites.parity.visual.run"],
  ["sitesPreviewsProtectionUpdate", "sites.previews.protection.update"],
  ["sitesSearchConsoleConnectionStatusGet", "sites.searchConsole.connection.status.get"],
  ["sitesSearchConsoleDiagnosisGet", "sites.searchConsole.diagnosis.get"],
  ["sitesSearchConsoleIndexingRequestsCreate", "sites.searchConsole.indexingRequests.create"],
  ["sitesSearchConsoleList", "sites.searchConsole.list"],
  ["sitesSearchConsolePerformanceGet", "sites.searchConsole.performance.get"],
  ["sitesSearchConsoleSitemapsCreate", "sites.searchConsole.sitemaps.create"],
  ["sitesSearchConsoleSitemapsList", "sites.searchConsole.sitemaps.list"],
  ["sitesSearchConsoleUrlInspectionGet", "sites.searchConsole.urlInspection.get"],
  ["sitesSeoActionsCreate", "sites.seo.actions.create"],
  ["sitesSeoActionsExecute", "sites.seo.actions.execute"],
  ["sitesSeoActionsGet", "sites.seo.actions.get"],
  ["sitesSeoActionsList", "sites.seo.actions.list"],
  ["sitesSeoActionsReconcile", "sites.seo.actions.reconcile"],
  ["sitesSeoActionsUpdate", "sites.seo.actions.update"],
  ["sitesSeoAiAnswersGenerate", "sites.seo.ai.answers.generate"],
  ["sitesSeoAiAnswersPropose", "sites.seo.ai.answers.propose"],
  ["sitesSeoAiAnswersVerify", "sites.seo.ai.answers.verify"],
  ["sitesSeoAiImprovementsCreate", "sites.seo.ai.improvements.create"],
  ["sitesSeoAiImprovementsGet", "sites.seo.ai.improvements.get"],
  ["sitesSeoAiKeywordsVolumeGet", "sites.seo.ai.keywords.volume.get"],
  ["sitesSeoAiMentionsGet", "sites.seo.ai.mentions.get"],
  ["sitesSeoAiOffsiteComplete", "sites.seo.ai.offsite.complete"],
  ["sitesSeoAiOffsitePropose", "sites.seo.ai.offsite.propose"],
  ["sitesSeoAiPromptsCreate", "sites.seo.ai.prompts.create"],
  ["sitesSeoAiPromptsDelete", "sites.seo.ai.prompts.delete"],
  ["sitesSeoAiPromptsEstimate", "sites.seo.ai.prompts.estimate"],
  ["sitesSeoAiPromptsList", "sites.seo.ai.prompts.list"],
  ["sitesSeoAiPromptsRun", "sites.seo.ai.prompts.run"],
  ["sitesSeoAiPromptsRunsGet", "sites.seo.ai.prompts.runs.get"],
  ["sitesSeoAiPromptsScheduleGet", "sites.seo.ai.prompts.schedule.get"],
  ["sitesSeoAiPromptsScheduleUpdate", "sites.seo.ai.prompts.schedule.update"],
  ["sitesSeoAiPromptsSnapshotsList", "sites.seo.ai.prompts.snapshots.list"],
  ["sitesSeoAiPromptsSuggestionsList", "sites.seo.ai.prompts.suggestions.list"],
  ["sitesSeoAiVisibilityMatrixGet", "sites.seo.ai.visibilityMatrix.get"],
  ["sitesSeoArticlesApprove", "sites.seo.articles.approve"],
  ["sitesSeoArticlesCreate", "sites.seo.articles.create"],
  ["sitesSeoArticlesGenerate", "sites.seo.articles.generate"],
  ["sitesSeoArticlesGenerateRevision", "sites.seo.articles.generateRevision"],
  ["sitesSeoArticlesGet", "sites.seo.articles.get"],
  ["sitesSeoArticlesList", "sites.seo.articles.list"],
  ["sitesSeoArticlesUpdate", "sites.seo.articles.update"],
  ["sitesSeoAuditFindingsAssign", "sites.seo.auditFindings.assign"],
  ["sitesSeoAuditFindingsDeferralsCreate", "sites.seo.auditFindings.deferrals.create"],
  ["sitesSeoAuditFindingsDismissalsCreate", "sites.seo.auditFindings.dismissals.create"],
  ["sitesSeoAuditFindingsGet", "sites.seo.auditFindings.get"],
  ["sitesSeoAuditFindingsList", "sites.seo.auditFindings.list"],
  ["sitesSeoAuditFindingsSummaryGet", "sites.seo.auditFindings.summary.get"],
  ["sitesSeoAuditsCreate", "sites.seo.audits.create"],
  ["sitesSeoAuditsGet", "sites.seo.audits.get"],
  ["sitesSeoAuditsList", "sites.seo.audits.list"],
  ["sitesSeoAuditsRun", "sites.seo.audits.run"],
  ["sitesSeoBacklinksOverviewGet", "sites.seo.backlinks.overview.get"],
  ["sitesSeoBacklinksReferringDomainsList", "sites.seo.backlinks.referringDomains.list"],
  ["sitesSeoConnectionStatusGet", "sites.seo.connection.status.get"],
  ["sitesSeoContentGet", "sites.seo.content.get"],
  ["sitesSeoCostHintsGet", "sites.seo.costHints.get"],
  ["sitesSeoCrmOutcomesImport", "sites.seo.crmOutcomes.import"],
  ["sitesSeoDomainOverviewGet", "sites.seo.domain.overview.get"],
  ["sitesSeoDomainRankedKeywordsList", "sites.seo.domain.rankedKeywords.list"],
  ["sitesSeoIndexCoverageGet", "sites.seo.indexCoverage.get"],
  ["sitesSeoIndexCoverageScheduleRechecks", "sites.seo.indexCoverage.scheduleRechecks"],
  ["sitesSeoIndexCoverageSubmit", "sites.seo.indexCoverage.submit"],
  ["sitesSeoIndexCoverageUpdate", "sites.seo.indexCoverage.update"],
  ["sitesSeoIndexNowCreate", "sites.seo.indexNow.create"],
  ["sitesSeoIndexNowVerify", "sites.seo.indexNow.verify"],
  ["sitesSeoInsightsGenerate", "sites.seo.insights.generate"],
  ["sitesSeoInspectionsRun", "sites.seo.inspections.run"],
  ["sitesSeoInventoryReconcile", "sites.seo.inventory.reconcile"],
  ["sitesSeoKeywordsMetricsGet", "sites.seo.keywords.metrics.get"],
  ["sitesSeoKeywordsSearch", "sites.seo.keywords.search"],
  ["sitesSeoLivePagesVerify", "sites.seo.livePages.verify"],
  ["sitesSeoLocalGridRunsCreate", "sites.seo.local.gridRuns.create"],
  ["sitesSeoLocalGridRunsEstimate", "sites.seo.local.gridRuns.estimate"],
  ["sitesSeoLocalGridRunsGet", "sites.seo.local.gridRuns.get"],
  ["sitesSeoLocalGridRunsList", "sites.seo.local.gridRuns.list"],
  ["sitesSeoLocalGridRunsReconcile", "sites.seo.local.gridRuns.reconcile"],
  ["sitesSeoLocalKeywordsCreate", "sites.seo.local.keywords.create"],
  ["sitesSeoLocalKeywordsDelete", "sites.seo.local.keywords.delete"],
  ["sitesSeoLocalLocationsCreate", "sites.seo.local.locations.create"],
  ["sitesSeoLocalLocationsDelete", "sites.seo.local.locations.delete"],
  ["sitesSeoLocalLocationsList", "sites.seo.local.locations.list"],
  ["sitesSeoLocalLocationsUpdate", "sites.seo.local.locations.update"],
  ["sitesSeoMarketUpdate", "sites.seo.market.update"],
  ["sitesSeoOpportunitiesAssign", "sites.seo.opportunities.assign"],
  ["sitesSeoOpportunitiesCreate", "sites.seo.opportunities.create"],
  ["sitesSeoOpportunitiesDelete", "sites.seo.opportunities.delete"],
  ["sitesSeoOpportunitiesGenerate", "sites.seo.opportunities.generate"],
  ["sitesSeoOpportunitiesGeneratePages", "sites.seo.opportunities.generatePages"],
  ["sitesSeoOpportunitiesGet", "sites.seo.opportunities.get"],
  ["sitesSeoOpportunitiesKeywordAssign", "sites.seo.opportunities.keyword.assign"],
  ["sitesSeoOpportunitiesList", "sites.seo.opportunities.list"],
  ["sitesSeoOpportunitiesUpdate", "sites.seo.opportunities.update"],
  ["sitesSeoOpportunityPlansUpdate", "sites.seo.opportunityPlans.update"],
  ["sitesSeoOutcomeEventsImport", "sites.seo.outcomeEvents.import"],
  ["sitesSeoOutcomesCreate", "sites.seo.outcomes.create"],
  ["sitesSeoOutcomesList", "sites.seo.outcomes.list"],
  ["sitesSeoOverviewGet", "sites.seo.overview.get"],
  ["sitesSeoPagesGet", "sites.seo.pages.get"],
  ["sitesSeoPagesList", "sites.seo.pages.list"],
  ["sitesSeoPagesReconcileDiagnosis", "sites.seo.pages.reconcileDiagnosis"],
  ["sitesSeoPagesSummaryGet", "sites.seo.pages.summary.get"],
  ["sitesSeoPagesUpdate", "sites.seo.pages.update"],
  ["sitesSeoPageSpeedChecksCreate", "sites.seo.pageSpeed.checks.create"],
  ["sitesSeoPageSpeedChecksEstimate", "sites.seo.pageSpeed.checks.estimate"],
  ["sitesSeoPageSpeedChecksList", "sites.seo.pageSpeed.checks.list"],
  ["sitesSeoPageSpeedChecksUpdate", "sites.seo.pageSpeed.checks.update"],
  ["sitesSeoPageSpeedResultsList", "sites.seo.pageSpeed.results.list"],
  ["sitesSeoPerformanceComparisonsCreate", "sites.seo.performance.comparisons.create"],
  ["sitesSeoPerformanceObservationsImport", "sites.seo.performance.observations.import"],
  ["sitesSeoPerformanceObservationsList", "sites.seo.performance.observations.list"],
  ["sitesSeoPlansGet", "sites.seo.plans.get"],
  ["sitesSeoPlansList", "sites.seo.plans.list"],
  ["sitesSeoPlansPropose", "sites.seo.plans.propose"],
  ["sitesSeoPlansRun", "sites.seo.plans.run"],
  ["sitesSeoPublicationsCreate", "sites.seo.publications.create"],
  ["sitesSeoPublicationsGet", "sites.seo.publications.get"],
  ["sitesSeoPublicationsList", "sites.seo.publications.list"],
  ["sitesSeoPublicationsReconcile", "sites.seo.publications.reconcile"],
  ["sitesSeoPublicationsVerify", "sites.seo.publications.verify"],
  ["sitesSeoRankTrackingEstimate", "sites.seo.rankTracking.estimate"],
  ["sitesSeoRankTrackingKeywordsCreate", "sites.seo.rankTracking.keywords.create"],
  ["sitesSeoRankTrackingKeywordsDelete", "sites.seo.rankTracking.keywords.delete"],
  ["sitesSeoRankTrackingKeywordsGet", "sites.seo.rankTracking.keywords.get"],
  ["sitesSeoRankTrackingKeywordsImport", "sites.seo.rankTracking.keywords.import"],
  ["sitesSeoRankTrackingKeywordsList", "sites.seo.rankTracking.keywords.list"],
  ["sitesSeoRankTrackingOverviewGet", "sites.seo.rankTracking.overview.get"],
  ["sitesSeoRankTrackingRun", "sites.seo.rankTracking.run"],
  ["sitesSeoRankTrackingRunsGet", "sites.seo.rankTracking.runs.get"],
  ["sitesSeoRankTrackingScheduleGet", "sites.seo.rankTracking.schedule.get"],
  ["sitesSeoRankTrackingScheduleUpdate", "sites.seo.rankTracking.schedule.update"],
  ["sitesSeoRankTrackingSnapshotsList", "sites.seo.rankTracking.snapshots.list"],
  ["sitesSeoRankTrackingTrendGet", "sites.seo.rankTracking.trend.get"],
  ["sitesSeoResearchFunnelGet", "sites.seo.research.funnel.get"],
  ["sitesSeoResearchHistoryGet", "sites.seo.research.history.get"],
  ["sitesSeoResearchHistoryList", "sites.seo.research.history.list"],
  ["sitesSeoResearchOpportunitiesGet", "sites.seo.research.opportunities.get"],
  ["sitesSeoSerpCompetitorsList", "sites.seo.serp.competitors.list"],
  ["sitesSeoSerpGet", "sites.seo.serp.get"],
  ["sitesSeoShareOfVoiceGet", "sites.seo.shareOfVoice.get"],
  ["sitesSeoSiteContextCreate", "sites.seo.siteContext.create"],
  ["sitesSeoSiteContextGet", "sites.seo.siteContext.get"],
  ["sitesSeoSiteContextList", "sites.seo.siteContext.list"],
  ["sitesSeoSiteContextReadinessGet", "sites.seo.siteContext.readiness.get"],
  ["sitesSeoSiteContextUpdate", "sites.seo.siteContext.update"],
  ["sitesSeoTargetsCreate", "sites.seo.targets.create"],
  ["sitesSeoTargetsGet", "sites.seo.targets.get"],
  ["sitesSeoTargetsReconcile", "sites.seo.targets.reconcile"],
  ["sitesSeoWebsiteAnalysisCreate", "sites.seo.websiteAnalysis.create"],
  ["sitesSeoWebsiteAnalysisGet", "sites.seo.websiteAnalysis.get"],
  ["sitesSeoWebsiteChangesCreate", "sites.seo.websiteChanges.create"],
  ["sitesSeoWorkActivityList", "sites.seo.work.activity.list"],
  ["sitesSeoWorkCreate", "sites.seo.work.create"],
  ["sitesSeoWorkEvidenceCreate", "sites.seo.work.evidence.create"],
  ["sitesSeoWorkEvidenceList", "sites.seo.work.evidence.list"],
  ["sitesSeoWorkGet", "sites.seo.work.get"],
  ["sitesSeoWorkList", "sites.seo.work.list"],
  ["sitesSeoWorkUpdate", "sites.seo.work.update"],
  ["sitesSlotsList", "sites.slots.list"],
  ["sitesUpdate", "sites.update"],
  ["sitesVariablesDelete", "sites.variables.delete"],
  ["sitesVariablesGrantsCreate", "sites.variables.grants.create"],
  ["sitesVariablesList", "sites.variables.list"],
];

export function createSitesModuleClient(invoker: OperationInvoker): SitesModuleClient {
  return {
    sitesAnalyticsDisable(input, options) {
      return invoker.invokeOperation("sites.analytics.disable", input, options) as Promise<SitesContractMap["sites.analytics.disable"]['output']>;
    },
    sitesAnalyticsEnable(input, options) {
      return invoker.invokeOperation("sites.analytics.enable", input, options) as Promise<SitesContractMap["sites.analytics.enable"]['output']>;
    },
    sitesAuditsCreate(input = {}, options) {
      return invoker.invokeOperation("sites.audits.create", input, options) as Promise<SitesContractMap["sites.audits.create"]['output']>;
    },
    sitesBuildVariablesDelete(input, options) {
      return invoker.invokeOperation("sites.buildVariables.delete", input, options) as Promise<SitesContractMap["sites.buildVariables.delete"]['output']>;
    },
    sitesBuildVariablesList(input, options) {
      return invoker.invokeOperation("sites.buildVariables.list", input, options) as Promise<SitesContractMap["sites.buildVariables.list"]['output']>;
    },
    sitesBuildVariablesUpdate(input, options) {
      return invoker.invokeOperation("sites.buildVariables.update", input, options) as Promise<SitesContractMap["sites.buildVariables.update"]['output']>;
    },
    sitesCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("sites.capabilities.get", input, options) as Promise<SitesContractMap["sites.capabilities.get"]['output']>;
    },
    sitesChangesPropose(input, options) {
      return invoker.invokeOperation("sites.changes.propose", input, options) as Promise<SitesContractMap["sites.changes.propose"]['output']>;
    },
    sitesCreate(input, options) {
      return invoker.invokeOperation("sites.create", input, options) as Promise<SitesContractMap["sites.create"]['output']>;
    },
    sitesDelete(input, options) {
      return invoker.invokeOperation("sites.delete", input, options) as Promise<SitesContractMap["sites.delete"]['output']>;
    },
    sitesDeploymentsApprove(input, options) {
      return invoker.invokeOperation("sites.deployments.approve", input, options) as Promise<SitesContractMap["sites.deployments.approve"]['output']>;
    },
    sitesDeploymentsCancel(input, options) {
      return invoker.invokeOperation("sites.deployments.cancel", input, options) as Promise<SitesContractMap["sites.deployments.cancel"]['output']>;
    },
    sitesDeploymentsCreate(input, options) {
      return invoker.invokeOperation("sites.deployments.create", input, options) as Promise<SitesContractMap["sites.deployments.create"]['output']>;
    },
    sitesDeploymentsGet(input, options) {
      return invoker.invokeOperation("sites.deployments.get", input, options) as Promise<SitesContractMap["sites.deployments.get"]['output']>;
    },
    sitesDeploymentsList(input = {}, options) {
      return invoker.invokeOperation("sites.deployments.list", input, options) as Promise<SitesContractMap["sites.deployments.list"]['output']>;
    },
    sitesDeploymentsLogsList(input, options) {
      return invoker.invokeOperation("sites.deployments.logs.list", input, options) as Promise<SitesContractMap["sites.deployments.logs.list"]['output']>;
    },
    sitesDeploymentsPublish(input, options) {
      return invoker.invokeOperation("sites.deployments.publish", input, options) as Promise<SitesContractMap["sites.deployments.publish"]['output']>;
    },
    sitesDeploymentsRollback(input, options) {
      return invoker.invokeOperation("sites.deployments.rollback", input, options) as Promise<SitesContractMap["sites.deployments.rollback"]['output']>;
    },
    sitesDomainsCreate(input, options) {
      return invoker.invokeOperation("sites.domains.create", input, options) as Promise<SitesContractMap["sites.domains.create"]['output']>;
    },
    sitesDomainsDelete(input, options) {
      return invoker.invokeOperation("sites.domains.delete", input, options) as Promise<SitesContractMap["sites.domains.delete"]['output']>;
    },
    sitesDomainsList(input = {}, options) {
      return invoker.invokeOperation("sites.domains.list", input, options) as Promise<SitesContractMap["sites.domains.list"]['output']>;
    },
    sitesDomainsUpdate(input, options) {
      return invoker.invokeOperation("sites.domains.update", input, options) as Promise<SitesContractMap["sites.domains.update"]['output']>;
    },
    sitesDomainsVerify(input, options) {
      return invoker.invokeOperation("sites.domains.verify", input, options) as Promise<SitesContractMap["sites.domains.verify"]['output']>;
    },
    sitesGet(input, options) {
      return invoker.invokeOperation("sites.get", input, options) as Promise<SitesContractMap["sites.get"]['output']>;
    },
    sitesList(input = {}, options) {
      return invoker.invokeOperation("sites.list", input, options) as Promise<SitesContractMap["sites.list"]['output']>;
    },
    sitesLogsList(input, options) {
      return invoker.invokeOperation("sites.logs.list", input, options) as Promise<SitesContractMap["sites.logs.list"]['output']>;
    },
    sitesMigrationsBuildsCreate(input, options) {
      return invoker.invokeOperation("sites.migrations.builds.create", input, options) as Promise<SitesContractMap["sites.migrations.builds.create"]['output']>;
    },
    sitesMigrationsBuildsGet(input, options) {
      return invoker.invokeOperation("sites.migrations.builds.get", input, options) as Promise<SitesContractMap["sites.migrations.builds.get"]['output']>;
    },
    sitesMigrationsCancel(input, options) {
      return invoker.invokeOperation("sites.migrations.cancel", input, options) as Promise<SitesContractMap["sites.migrations.cancel"]['output']>;
    },
    sitesMigrationsCrawlsCreate(input, options) {
      return invoker.invokeOperation("sites.migrations.crawls.create", input, options) as Promise<SitesContractMap["sites.migrations.crawls.create"]['output']>;
    },
    sitesMigrationsCrawlsGet(input, options) {
      return invoker.invokeOperation("sites.migrations.crawls.get", input, options) as Promise<SitesContractMap["sites.migrations.crawls.get"]['output']>;
    },
    sitesMigrationsCreate(input, options) {
      return invoker.invokeOperation("sites.migrations.create", input, options) as Promise<SitesContractMap["sites.migrations.create"]['output']>;
    },
    sitesMigrationsDelete(input, options) {
      return invoker.invokeOperation("sites.migrations.delete", input, options) as Promise<SitesContractMap["sites.migrations.delete"]['output']>;
    },
    sitesMigrationsEstimate(input, options) {
      return invoker.invokeOperation("sites.migrations.estimate", input, options) as Promise<SitesContractMap["sites.migrations.estimate"]['output']>;
    },
    sitesMigrationsGet(input, options) {
      return invoker.invokeOperation("sites.migrations.get", input, options) as Promise<SitesContractMap["sites.migrations.get"]['output']>;
    },
    sitesMigrationsHandOverRun(input, options) {
      return invoker.invokeOperation("sites.migrations.handOver.run", input, options) as Promise<SitesContractMap["sites.migrations.handOver.run"]['output']>;
    },
    sitesMigrationsList(input = {}, options) {
      return invoker.invokeOperation("sites.migrations.list", input, options) as Promise<SitesContractMap["sites.migrations.list"]['output']>;
    },
    sitesMigrationsOwnershipVerify(input, options) {
      return invoker.invokeOperation("sites.migrations.ownership.verify", input, options) as Promise<SitesContractMap["sites.migrations.ownership.verify"]['output']>;
    },
    sitesMigrationsPlansGenerate(input, options) {
      return invoker.invokeOperation("sites.migrations.plans.generate", input, options) as Promise<SitesContractMap["sites.migrations.plans.generate"]['output']>;
    },
    sitesMigrationsPlansGet(input, options) {
      return invoker.invokeOperation("sites.migrations.plans.get", input, options) as Promise<SitesContractMap["sites.migrations.plans.get"]['output']>;
    },
    sitesMigrationsPlansUpdate(input, options) {
      return invoker.invokeOperation("sites.migrations.plans.update", input, options) as Promise<SitesContractMap["sites.migrations.plans.update"]['output']>;
    },
    sitesMigrationsPublish(input, options) {
      return invoker.invokeOperation("sites.migrations.publish", input, options) as Promise<SitesContractMap["sites.migrations.publish"]['output']>;
    },
    sitesMigrationsStagingDelete(input, options) {
      return invoker.invokeOperation("sites.migrations.staging.delete", input, options) as Promise<SitesContractMap["sites.migrations.staging.delete"]['output']>;
    },
    sitesMigrationsStart(input, options) {
      return invoker.invokeOperation("sites.migrations.start", input, options) as Promise<SitesContractMap["sites.migrations.start"]['output']>;
    },
    sitesParityRun(input, options) {
      return invoker.invokeOperation("sites.parity.run", input, options) as Promise<SitesContractMap["sites.parity.run"]['output']>;
    },
    sitesParityVisualRun(input, options) {
      return invoker.invokeOperation("sites.parity.visual.run", input, options) as Promise<SitesContractMap["sites.parity.visual.run"]['output']>;
    },
    sitesPreviewsProtectionUpdate(input, options) {
      return invoker.invokeOperation("sites.previews.protection.update", input, options) as Promise<SitesContractMap["sites.previews.protection.update"]['output']>;
    },
    sitesSearchConsoleConnectionStatusGet(input = {}, options) {
      return invoker.invokeOperation("sites.searchConsole.connection.status.get", input, options) as Promise<SitesContractMap["sites.searchConsole.connection.status.get"]['output']>;
    },
    sitesSearchConsoleDiagnosisGet(input, options) {
      return invoker.invokeOperation("sites.searchConsole.diagnosis.get", input, options) as Promise<SitesContractMap["sites.searchConsole.diagnosis.get"]['output']>;
    },
    sitesSearchConsoleIndexingRequestsCreate(input, options) {
      return invoker.invokeOperation("sites.searchConsole.indexingRequests.create", input, options) as Promise<SitesContractMap["sites.searchConsole.indexingRequests.create"]['output']>;
    },
    sitesSearchConsoleList(input = {}, options) {
      return invoker.invokeOperation("sites.searchConsole.list", input, options) as Promise<SitesContractMap["sites.searchConsole.list"]['output']>;
    },
    sitesSearchConsolePerformanceGet(input, options) {
      return invoker.invokeOperation("sites.searchConsole.performance.get", input, options) as Promise<SitesContractMap["sites.searchConsole.performance.get"]['output']>;
    },
    sitesSearchConsoleSitemapsCreate(input, options) {
      return invoker.invokeOperation("sites.searchConsole.sitemaps.create", input, options) as Promise<SitesContractMap["sites.searchConsole.sitemaps.create"]['output']>;
    },
    sitesSearchConsoleSitemapsList(input = {}, options) {
      return invoker.invokeOperation("sites.searchConsole.sitemaps.list", input, options) as Promise<SitesContractMap["sites.searchConsole.sitemaps.list"]['output']>;
    },
    sitesSearchConsoleUrlInspectionGet(input, options) {
      return invoker.invokeOperation("sites.searchConsole.urlInspection.get", input, options) as Promise<SitesContractMap["sites.searchConsole.urlInspection.get"]['output']>;
    },
    sitesSeoActionsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.actions.create", input, options) as Promise<SitesContractMap["sites.seo.actions.create"]['output']>;
    },
    sitesSeoActionsExecute(input, options) {
      return invoker.invokeOperation("sites.seo.actions.execute", input, options) as Promise<SitesContractMap["sites.seo.actions.execute"]['output']>;
    },
    sitesSeoActionsGet(input, options) {
      return invoker.invokeOperation("sites.seo.actions.get", input, options) as Promise<SitesContractMap["sites.seo.actions.get"]['output']>;
    },
    sitesSeoActionsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.actions.list", input, options) as Promise<SitesContractMap["sites.seo.actions.list"]['output']>;
    },
    sitesSeoActionsReconcile(input, options) {
      return invoker.invokeOperation("sites.seo.actions.reconcile", input, options) as Promise<SitesContractMap["sites.seo.actions.reconcile"]['output']>;
    },
    sitesSeoActionsUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.actions.update", input, options) as Promise<SitesContractMap["sites.seo.actions.update"]['output']>;
    },
    sitesSeoAiAnswersGenerate(input, options) {
      return invoker.invokeOperation("sites.seo.ai.answers.generate", input, options) as Promise<SitesContractMap["sites.seo.ai.answers.generate"]['output']>;
    },
    sitesSeoAiAnswersPropose(input, options) {
      return invoker.invokeOperation("sites.seo.ai.answers.propose", input, options) as Promise<SitesContractMap["sites.seo.ai.answers.propose"]['output']>;
    },
    sitesSeoAiAnswersVerify(input, options) {
      return invoker.invokeOperation("sites.seo.ai.answers.verify", input, options) as Promise<SitesContractMap["sites.seo.ai.answers.verify"]['output']>;
    },
    sitesSeoAiImprovementsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.ai.improvements.create", input, options) as Promise<SitesContractMap["sites.seo.ai.improvements.create"]['output']>;
    },
    sitesSeoAiImprovementsGet(input, options) {
      return invoker.invokeOperation("sites.seo.ai.improvements.get", input, options) as Promise<SitesContractMap["sites.seo.ai.improvements.get"]['output']>;
    },
    sitesSeoAiKeywordsVolumeGet(input, options) {
      return invoker.invokeOperation("sites.seo.ai.keywords.volume.get", input, options) as Promise<SitesContractMap["sites.seo.ai.keywords.volume.get"]['output']>;
    },
    sitesSeoAiMentionsGet(input, options) {
      return invoker.invokeOperation("sites.seo.ai.mentions.get", input, options) as Promise<SitesContractMap["sites.seo.ai.mentions.get"]['output']>;
    },
    sitesSeoAiOffsiteComplete(input, options) {
      return invoker.invokeOperation("sites.seo.ai.offsite.complete", input, options) as Promise<SitesContractMap["sites.seo.ai.offsite.complete"]['output']>;
    },
    sitesSeoAiOffsitePropose(input, options) {
      return invoker.invokeOperation("sites.seo.ai.offsite.propose", input, options) as Promise<SitesContractMap["sites.seo.ai.offsite.propose"]['output']>;
    },
    sitesSeoAiPromptsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.create", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.create"]['output']>;
    },
    sitesSeoAiPromptsDelete(input, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.delete", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.delete"]['output']>;
    },
    sitesSeoAiPromptsEstimate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.estimate", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.estimate"]['output']>;
    },
    sitesSeoAiPromptsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.list", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.list"]['output']>;
    },
    sitesSeoAiPromptsRun(input = {}, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.run", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.run"]['output']>;
    },
    sitesSeoAiPromptsRunsGet(input, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.runs.get", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.runs.get"]['output']>;
    },
    sitesSeoAiPromptsScheduleGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.schedule.get", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.schedule.get"]['output']>;
    },
    sitesSeoAiPromptsScheduleUpdate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.schedule.update", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.schedule.update"]['output']>;
    },
    sitesSeoAiPromptsSnapshotsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.snapshots.list", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.snapshots.list"]['output']>;
    },
    sitesSeoAiPromptsSuggestionsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.ai.prompts.suggestions.list", input, options) as Promise<SitesContractMap["sites.seo.ai.prompts.suggestions.list"]['output']>;
    },
    sitesSeoAiVisibilityMatrixGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.ai.visibilityMatrix.get", input, options) as Promise<SitesContractMap["sites.seo.ai.visibilityMatrix.get"]['output']>;
    },
    sitesSeoArticlesApprove(input, options) {
      return invoker.invokeOperation("sites.seo.articles.approve", input, options) as Promise<SitesContractMap["sites.seo.articles.approve"]['output']>;
    },
    sitesSeoArticlesCreate(input, options) {
      return invoker.invokeOperation("sites.seo.articles.create", input, options) as Promise<SitesContractMap["sites.seo.articles.create"]['output']>;
    },
    sitesSeoArticlesGenerate(input, options) {
      return invoker.invokeOperation("sites.seo.articles.generate", input, options) as Promise<SitesContractMap["sites.seo.articles.generate"]['output']>;
    },
    sitesSeoArticlesGenerateRevision(input, options) {
      return invoker.invokeOperation("sites.seo.articles.generateRevision", input, options) as Promise<SitesContractMap["sites.seo.articles.generateRevision"]['output']>;
    },
    sitesSeoArticlesGet(input, options) {
      return invoker.invokeOperation("sites.seo.articles.get", input, options) as Promise<SitesContractMap["sites.seo.articles.get"]['output']>;
    },
    sitesSeoArticlesList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.articles.list", input, options) as Promise<SitesContractMap["sites.seo.articles.list"]['output']>;
    },
    sitesSeoArticlesUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.articles.update", input, options) as Promise<SitesContractMap["sites.seo.articles.update"]['output']>;
    },
    sitesSeoAuditFindingsAssign(input, options) {
      return invoker.invokeOperation("sites.seo.auditFindings.assign", input, options) as Promise<SitesContractMap["sites.seo.auditFindings.assign"]['output']>;
    },
    sitesSeoAuditFindingsDeferralsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.auditFindings.deferrals.create", input, options) as Promise<SitesContractMap["sites.seo.auditFindings.deferrals.create"]['output']>;
    },
    sitesSeoAuditFindingsDismissalsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.auditFindings.dismissals.create", input, options) as Promise<SitesContractMap["sites.seo.auditFindings.dismissals.create"]['output']>;
    },
    sitesSeoAuditFindingsGet(input, options) {
      return invoker.invokeOperation("sites.seo.auditFindings.get", input, options) as Promise<SitesContractMap["sites.seo.auditFindings.get"]['output']>;
    },
    sitesSeoAuditFindingsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.auditFindings.list", input, options) as Promise<SitesContractMap["sites.seo.auditFindings.list"]['output']>;
    },
    sitesSeoAuditFindingsSummaryGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.auditFindings.summary.get", input, options) as Promise<SitesContractMap["sites.seo.auditFindings.summary.get"]['output']>;
    },
    sitesSeoAuditsCreate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.audits.create", input, options) as Promise<SitesContractMap["sites.seo.audits.create"]['output']>;
    },
    sitesSeoAuditsGet(input, options) {
      return invoker.invokeOperation("sites.seo.audits.get", input, options) as Promise<SitesContractMap["sites.seo.audits.get"]['output']>;
    },
    sitesSeoAuditsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.audits.list", input, options) as Promise<SitesContractMap["sites.seo.audits.list"]['output']>;
    },
    sitesSeoAuditsRun(input, options) {
      return invoker.invokeOperation("sites.seo.audits.run", input, options) as Promise<SitesContractMap["sites.seo.audits.run"]['output']>;
    },
    sitesSeoBacklinksOverviewGet(input, options) {
      return invoker.invokeOperation("sites.seo.backlinks.overview.get", input, options) as Promise<SitesContractMap["sites.seo.backlinks.overview.get"]['output']>;
    },
    sitesSeoBacklinksReferringDomainsList(input, options) {
      return invoker.invokeOperation("sites.seo.backlinks.referringDomains.list", input, options) as Promise<SitesContractMap["sites.seo.backlinks.referringDomains.list"]['output']>;
    },
    sitesSeoConnectionStatusGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.connection.status.get", input, options) as Promise<SitesContractMap["sites.seo.connection.status.get"]['output']>;
    },
    sitesSeoContentGet(input, options) {
      return invoker.invokeOperation("sites.seo.content.get", input, options) as Promise<SitesContractMap["sites.seo.content.get"]['output']>;
    },
    sitesSeoCostHintsGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.costHints.get", input, options) as Promise<SitesContractMap["sites.seo.costHints.get"]['output']>;
    },
    sitesSeoCrmOutcomesImport(input, options) {
      return invoker.invokeOperation("sites.seo.crmOutcomes.import", input, options) as Promise<SitesContractMap["sites.seo.crmOutcomes.import"]['output']>;
    },
    sitesSeoDomainOverviewGet(input, options) {
      return invoker.invokeOperation("sites.seo.domain.overview.get", input, options) as Promise<SitesContractMap["sites.seo.domain.overview.get"]['output']>;
    },
    sitesSeoDomainRankedKeywordsList(input, options) {
      return invoker.invokeOperation("sites.seo.domain.rankedKeywords.list", input, options) as Promise<SitesContractMap["sites.seo.domain.rankedKeywords.list"]['output']>;
    },
    sitesSeoIndexCoverageGet(input, options) {
      return invoker.invokeOperation("sites.seo.indexCoverage.get", input, options) as Promise<SitesContractMap["sites.seo.indexCoverage.get"]['output']>;
    },
    sitesSeoIndexCoverageScheduleRechecks(input, options) {
      return invoker.invokeOperation("sites.seo.indexCoverage.scheduleRechecks", input, options) as Promise<SitesContractMap["sites.seo.indexCoverage.scheduleRechecks"]['output']>;
    },
    sitesSeoIndexCoverageSubmit(input, options) {
      return invoker.invokeOperation("sites.seo.indexCoverage.submit", input, options) as Promise<SitesContractMap["sites.seo.indexCoverage.submit"]['output']>;
    },
    sitesSeoIndexCoverageUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.indexCoverage.update", input, options) as Promise<SitesContractMap["sites.seo.indexCoverage.update"]['output']>;
    },
    sitesSeoIndexNowCreate(input, options) {
      return invoker.invokeOperation("sites.seo.indexNow.create", input, options) as Promise<SitesContractMap["sites.seo.indexNow.create"]['output']>;
    },
    sitesSeoIndexNowVerify(input, options) {
      return invoker.invokeOperation("sites.seo.indexNow.verify", input, options) as Promise<SitesContractMap["sites.seo.indexNow.verify"]['output']>;
    },
    sitesSeoInsightsGenerate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.insights.generate", input, options) as Promise<SitesContractMap["sites.seo.insights.generate"]['output']>;
    },
    sitesSeoInspectionsRun(input, options) {
      return invoker.invokeOperation("sites.seo.inspections.run", input, options) as Promise<SitesContractMap["sites.seo.inspections.run"]['output']>;
    },
    sitesSeoInventoryReconcile(input = {}, options) {
      return invoker.invokeOperation("sites.seo.inventory.reconcile", input, options) as Promise<SitesContractMap["sites.seo.inventory.reconcile"]['output']>;
    },
    sitesSeoKeywordsMetricsGet(input, options) {
      return invoker.invokeOperation("sites.seo.keywords.metrics.get", input, options) as Promise<SitesContractMap["sites.seo.keywords.metrics.get"]['output']>;
    },
    sitesSeoKeywordsSearch(input, options) {
      return invoker.invokeOperation("sites.seo.keywords.search", input, options) as Promise<SitesContractMap["sites.seo.keywords.search"]['output']>;
    },
    sitesSeoLivePagesVerify(input, options) {
      return invoker.invokeOperation("sites.seo.livePages.verify", input, options) as Promise<SitesContractMap["sites.seo.livePages.verify"]['output']>;
    },
    sitesSeoLocalGridRunsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.local.gridRuns.create", input, options) as Promise<SitesContractMap["sites.seo.local.gridRuns.create"]['output']>;
    },
    sitesSeoLocalGridRunsEstimate(input, options) {
      return invoker.invokeOperation("sites.seo.local.gridRuns.estimate", input, options) as Promise<SitesContractMap["sites.seo.local.gridRuns.estimate"]['output']>;
    },
    sitesSeoLocalGridRunsGet(input, options) {
      return invoker.invokeOperation("sites.seo.local.gridRuns.get", input, options) as Promise<SitesContractMap["sites.seo.local.gridRuns.get"]['output']>;
    },
    sitesSeoLocalGridRunsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.local.gridRuns.list", input, options) as Promise<SitesContractMap["sites.seo.local.gridRuns.list"]['output']>;
    },
    sitesSeoLocalGridRunsReconcile(input, options) {
      return invoker.invokeOperation("sites.seo.local.gridRuns.reconcile", input, options) as Promise<SitesContractMap["sites.seo.local.gridRuns.reconcile"]['output']>;
    },
    sitesSeoLocalKeywordsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.local.keywords.create", input, options) as Promise<SitesContractMap["sites.seo.local.keywords.create"]['output']>;
    },
    sitesSeoLocalKeywordsDelete(input, options) {
      return invoker.invokeOperation("sites.seo.local.keywords.delete", input, options) as Promise<SitesContractMap["sites.seo.local.keywords.delete"]['output']>;
    },
    sitesSeoLocalLocationsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.local.locations.create", input, options) as Promise<SitesContractMap["sites.seo.local.locations.create"]['output']>;
    },
    sitesSeoLocalLocationsDelete(input, options) {
      return invoker.invokeOperation("sites.seo.local.locations.delete", input, options) as Promise<SitesContractMap["sites.seo.local.locations.delete"]['output']>;
    },
    sitesSeoLocalLocationsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.local.locations.list", input, options) as Promise<SitesContractMap["sites.seo.local.locations.list"]['output']>;
    },
    sitesSeoLocalLocationsUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.local.locations.update", input, options) as Promise<SitesContractMap["sites.seo.local.locations.update"]['output']>;
    },
    sitesSeoMarketUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.market.update", input, options) as Promise<SitesContractMap["sites.seo.market.update"]['output']>;
    },
    sitesSeoOpportunitiesAssign(input, options) {
      return invoker.invokeOperation("sites.seo.opportunities.assign", input, options) as Promise<SitesContractMap["sites.seo.opportunities.assign"]['output']>;
    },
    sitesSeoOpportunitiesCreate(input, options) {
      return invoker.invokeOperation("sites.seo.opportunities.create", input, options) as Promise<SitesContractMap["sites.seo.opportunities.create"]['output']>;
    },
    sitesSeoOpportunitiesDelete(input, options) {
      return invoker.invokeOperation("sites.seo.opportunities.delete", input, options) as Promise<SitesContractMap["sites.seo.opportunities.delete"]['output']>;
    },
    sitesSeoOpportunitiesGenerate(input, options) {
      return invoker.invokeOperation("sites.seo.opportunities.generate", input, options) as Promise<SitesContractMap["sites.seo.opportunities.generate"]['output']>;
    },
    sitesSeoOpportunitiesGeneratePages(input = {}, options) {
      return invoker.invokeOperation("sites.seo.opportunities.generatePages", input, options) as Promise<SitesContractMap["sites.seo.opportunities.generatePages"]['output']>;
    },
    sitesSeoOpportunitiesGet(input, options) {
      return invoker.invokeOperation("sites.seo.opportunities.get", input, options) as Promise<SitesContractMap["sites.seo.opportunities.get"]['output']>;
    },
    sitesSeoOpportunitiesKeywordAssign(input, options) {
      return invoker.invokeOperation("sites.seo.opportunities.keyword.assign", input, options) as Promise<SitesContractMap["sites.seo.opportunities.keyword.assign"]['output']>;
    },
    sitesSeoOpportunitiesList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.opportunities.list", input, options) as Promise<SitesContractMap["sites.seo.opportunities.list"]['output']>;
    },
    sitesSeoOpportunitiesUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.opportunities.update", input, options) as Promise<SitesContractMap["sites.seo.opportunities.update"]['output']>;
    },
    sitesSeoOpportunityPlansUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.opportunityPlans.update", input, options) as Promise<SitesContractMap["sites.seo.opportunityPlans.update"]['output']>;
    },
    sitesSeoOutcomeEventsImport(input, options) {
      return invoker.invokeOperation("sites.seo.outcomeEvents.import", input, options) as Promise<SitesContractMap["sites.seo.outcomeEvents.import"]['output']>;
    },
    sitesSeoOutcomesCreate(input, options) {
      return invoker.invokeOperation("sites.seo.outcomes.create", input, options) as Promise<SitesContractMap["sites.seo.outcomes.create"]['output']>;
    },
    sitesSeoOutcomesList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.outcomes.list", input, options) as Promise<SitesContractMap["sites.seo.outcomes.list"]['output']>;
    },
    sitesSeoOverviewGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.overview.get", input, options) as Promise<SitesContractMap["sites.seo.overview.get"]['output']>;
    },
    sitesSeoPagesGet(input, options) {
      return invoker.invokeOperation("sites.seo.pages.get", input, options) as Promise<SitesContractMap["sites.seo.pages.get"]['output']>;
    },
    sitesSeoPagesList(input, options) {
      return invoker.invokeOperation("sites.seo.pages.list", input, options) as Promise<SitesContractMap["sites.seo.pages.list"]['output']>;
    },
    sitesSeoPagesReconcileDiagnosis(input, options) {
      return invoker.invokeOperation("sites.seo.pages.reconcileDiagnosis", input, options) as Promise<SitesContractMap["sites.seo.pages.reconcileDiagnosis"]['output']>;
    },
    sitesSeoPagesSummaryGet(input, options) {
      return invoker.invokeOperation("sites.seo.pages.summary.get", input, options) as Promise<SitesContractMap["sites.seo.pages.summary.get"]['output']>;
    },
    sitesSeoPagesUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.pages.update", input, options) as Promise<SitesContractMap["sites.seo.pages.update"]['output']>;
    },
    sitesSeoPageSpeedChecksCreate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.pageSpeed.checks.create", input, options) as Promise<SitesContractMap["sites.seo.pageSpeed.checks.create"]['output']>;
    },
    sitesSeoPageSpeedChecksEstimate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.pageSpeed.checks.estimate", input, options) as Promise<SitesContractMap["sites.seo.pageSpeed.checks.estimate"]['output']>;
    },
    sitesSeoPageSpeedChecksList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.pageSpeed.checks.list", input, options) as Promise<SitesContractMap["sites.seo.pageSpeed.checks.list"]['output']>;
    },
    sitesSeoPageSpeedChecksUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.pageSpeed.checks.update", input, options) as Promise<SitesContractMap["sites.seo.pageSpeed.checks.update"]['output']>;
    },
    sitesSeoPageSpeedResultsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.pageSpeed.results.list", input, options) as Promise<SitesContractMap["sites.seo.pageSpeed.results.list"]['output']>;
    },
    sitesSeoPerformanceComparisonsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.performance.comparisons.create", input, options) as Promise<SitesContractMap["sites.seo.performance.comparisons.create"]['output']>;
    },
    sitesSeoPerformanceObservationsImport(input, options) {
      return invoker.invokeOperation("sites.seo.performance.observations.import", input, options) as Promise<SitesContractMap["sites.seo.performance.observations.import"]['output']>;
    },
    sitesSeoPerformanceObservationsList(input, options) {
      return invoker.invokeOperation("sites.seo.performance.observations.list", input, options) as Promise<SitesContractMap["sites.seo.performance.observations.list"]['output']>;
    },
    sitesSeoPlansGet(input, options) {
      return invoker.invokeOperation("sites.seo.plans.get", input, options) as Promise<SitesContractMap["sites.seo.plans.get"]['output']>;
    },
    sitesSeoPlansList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.plans.list", input, options) as Promise<SitesContractMap["sites.seo.plans.list"]['output']>;
    },
    sitesSeoPlansPropose(input, options) {
      return invoker.invokeOperation("sites.seo.plans.propose", input, options) as Promise<SitesContractMap["sites.seo.plans.propose"]['output']>;
    },
    sitesSeoPlansRun(input, options) {
      return invoker.invokeOperation("sites.seo.plans.run", input, options) as Promise<SitesContractMap["sites.seo.plans.run"]['output']>;
    },
    sitesSeoPublicationsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.publications.create", input, options) as Promise<SitesContractMap["sites.seo.publications.create"]['output']>;
    },
    sitesSeoPublicationsGet(input, options) {
      return invoker.invokeOperation("sites.seo.publications.get", input, options) as Promise<SitesContractMap["sites.seo.publications.get"]['output']>;
    },
    sitesSeoPublicationsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.publications.list", input, options) as Promise<SitesContractMap["sites.seo.publications.list"]['output']>;
    },
    sitesSeoPublicationsReconcile(input, options) {
      return invoker.invokeOperation("sites.seo.publications.reconcile", input, options) as Promise<SitesContractMap["sites.seo.publications.reconcile"]['output']>;
    },
    sitesSeoPublicationsVerify(input, options) {
      return invoker.invokeOperation("sites.seo.publications.verify", input, options) as Promise<SitesContractMap["sites.seo.publications.verify"]['output']>;
    },
    sitesSeoRankTrackingEstimate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.estimate", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.estimate"]['output']>;
    },
    sitesSeoRankTrackingKeywordsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.keywords.create", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.keywords.create"]['output']>;
    },
    sitesSeoRankTrackingKeywordsDelete(input, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.keywords.delete", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.keywords.delete"]['output']>;
    },
    sitesSeoRankTrackingKeywordsGet(input, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.keywords.get", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.keywords.get"]['output']>;
    },
    sitesSeoRankTrackingKeywordsImport(input, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.keywords.import", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.keywords.import"]['output']>;
    },
    sitesSeoRankTrackingKeywordsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.keywords.list", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.keywords.list"]['output']>;
    },
    sitesSeoRankTrackingOverviewGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.overview.get", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.overview.get"]['output']>;
    },
    sitesSeoRankTrackingRun(input = {}, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.run", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.run"]['output']>;
    },
    sitesSeoRankTrackingRunsGet(input, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.runs.get", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.runs.get"]['output']>;
    },
    sitesSeoRankTrackingScheduleGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.schedule.get", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.schedule.get"]['output']>;
    },
    sitesSeoRankTrackingScheduleUpdate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.schedule.update", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.schedule.update"]['output']>;
    },
    sitesSeoRankTrackingSnapshotsList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.snapshots.list", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.snapshots.list"]['output']>;
    },
    sitesSeoRankTrackingTrendGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.rankTracking.trend.get", input, options) as Promise<SitesContractMap["sites.seo.rankTracking.trend.get"]['output']>;
    },
    sitesSeoResearchFunnelGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.research.funnel.get", input, options) as Promise<SitesContractMap["sites.seo.research.funnel.get"]['output']>;
    },
    sitesSeoResearchHistoryGet(input, options) {
      return invoker.invokeOperation("sites.seo.research.history.get", input, options) as Promise<SitesContractMap["sites.seo.research.history.get"]['output']>;
    },
    sitesSeoResearchHistoryList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.research.history.list", input, options) as Promise<SitesContractMap["sites.seo.research.history.list"]['output']>;
    },
    sitesSeoResearchOpportunitiesGet(input, options) {
      return invoker.invokeOperation("sites.seo.research.opportunities.get", input, options) as Promise<SitesContractMap["sites.seo.research.opportunities.get"]['output']>;
    },
    sitesSeoSerpCompetitorsList(input, options) {
      return invoker.invokeOperation("sites.seo.serp.competitors.list", input, options) as Promise<SitesContractMap["sites.seo.serp.competitors.list"]['output']>;
    },
    sitesSeoSerpGet(input, options) {
      return invoker.invokeOperation("sites.seo.serp.get", input, options) as Promise<SitesContractMap["sites.seo.serp.get"]['output']>;
    },
    sitesSeoShareOfVoiceGet(input, options) {
      return invoker.invokeOperation("sites.seo.shareOfVoice.get", input, options) as Promise<SitesContractMap["sites.seo.shareOfVoice.get"]['output']>;
    },
    sitesSeoSiteContextCreate(input, options) {
      return invoker.invokeOperation("sites.seo.siteContext.create", input, options) as Promise<SitesContractMap["sites.seo.siteContext.create"]['output']>;
    },
    sitesSeoSiteContextGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.siteContext.get", input, options) as Promise<SitesContractMap["sites.seo.siteContext.get"]['output']>;
    },
    sitesSeoSiteContextList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.siteContext.list", input, options) as Promise<SitesContractMap["sites.seo.siteContext.list"]['output']>;
    },
    sitesSeoSiteContextReadinessGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.siteContext.readiness.get", input, options) as Promise<SitesContractMap["sites.seo.siteContext.readiness.get"]['output']>;
    },
    sitesSeoSiteContextUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.siteContext.update", input, options) as Promise<SitesContractMap["sites.seo.siteContext.update"]['output']>;
    },
    sitesSeoTargetsCreate(input, options) {
      return invoker.invokeOperation("sites.seo.targets.create", input, options) as Promise<SitesContractMap["sites.seo.targets.create"]['output']>;
    },
    sitesSeoTargetsGet(input, options) {
      return invoker.invokeOperation("sites.seo.targets.get", input, options) as Promise<SitesContractMap["sites.seo.targets.get"]['output']>;
    },
    sitesSeoTargetsReconcile(input, options) {
      return invoker.invokeOperation("sites.seo.targets.reconcile", input, options) as Promise<SitesContractMap["sites.seo.targets.reconcile"]['output']>;
    },
    sitesSeoWebsiteAnalysisCreate(input = {}, options) {
      return invoker.invokeOperation("sites.seo.websiteAnalysis.create", input, options) as Promise<SitesContractMap["sites.seo.websiteAnalysis.create"]['output']>;
    },
    sitesSeoWebsiteAnalysisGet(input = {}, options) {
      return invoker.invokeOperation("sites.seo.websiteAnalysis.get", input, options) as Promise<SitesContractMap["sites.seo.websiteAnalysis.get"]['output']>;
    },
    sitesSeoWebsiteChangesCreate(input, options) {
      return invoker.invokeOperation("sites.seo.websiteChanges.create", input, options) as Promise<SitesContractMap["sites.seo.websiteChanges.create"]['output']>;
    },
    sitesSeoWorkActivityList(input, options) {
      return invoker.invokeOperation("sites.seo.work.activity.list", input, options) as Promise<SitesContractMap["sites.seo.work.activity.list"]['output']>;
    },
    sitesSeoWorkCreate(input, options) {
      return invoker.invokeOperation("sites.seo.work.create", input, options) as Promise<SitesContractMap["sites.seo.work.create"]['output']>;
    },
    sitesSeoWorkEvidenceCreate(input, options) {
      return invoker.invokeOperation("sites.seo.work.evidence.create", input, options) as Promise<SitesContractMap["sites.seo.work.evidence.create"]['output']>;
    },
    sitesSeoWorkEvidenceList(input, options) {
      return invoker.invokeOperation("sites.seo.work.evidence.list", input, options) as Promise<SitesContractMap["sites.seo.work.evidence.list"]['output']>;
    },
    sitesSeoWorkGet(input, options) {
      return invoker.invokeOperation("sites.seo.work.get", input, options) as Promise<SitesContractMap["sites.seo.work.get"]['output']>;
    },
    sitesSeoWorkList(input = {}, options) {
      return invoker.invokeOperation("sites.seo.work.list", input, options) as Promise<SitesContractMap["sites.seo.work.list"]['output']>;
    },
    sitesSeoWorkUpdate(input, options) {
      return invoker.invokeOperation("sites.seo.work.update", input, options) as Promise<SitesContractMap["sites.seo.work.update"]['output']>;
    },
    sitesSlotsList(input, options) {
      return invoker.invokeOperation("sites.slots.list", input, options) as Promise<SitesContractMap["sites.slots.list"]['output']>;
    },
    sitesUpdate(input, options) {
      return invoker.invokeOperation("sites.update", input, options) as Promise<SitesContractMap["sites.update"]['output']>;
    },
    sitesVariablesDelete(input, options) {
      return invoker.invokeOperation("sites.variables.delete", input, options) as Promise<SitesContractMap["sites.variables.delete"]['output']>;
    },
    sitesVariablesGrantsCreate(input, options) {
      return invoker.invokeOperation("sites.variables.grants.create", input, options) as Promise<SitesContractMap["sites.variables.grants.create"]['output']>;
    },
    sitesVariablesList(input, options) {
      return invoker.invokeOperation("sites.variables.list", input, options) as Promise<SitesContractMap["sites.variables.list"]['output']>;
    },
  };
}
