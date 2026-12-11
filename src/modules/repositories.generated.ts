// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, RepositoriesChangesCancelOutput, RepositoriesChangesProposeInputSeoEdit, RepositoriesConnectOutput, RepositoriesConnectOutputPolicy, RepositoriesDisconnectOutput } from '../shared-types.generated.js';

export type RepositoriesContractMap = {
  "repositories.capabilities.get": {
    input: Record<string, never>;
    output: { id: "capabilities"; canManage: boolean; connectionLimit: number; installationLimit: number; githubApp: { installConfigured: boolean; apiConfigured: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "repositories.changes.cancel": {
    input: { changeId: string; } & { confirm?: true | undefined; };
    output: RepositoriesChangesCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CHANGE_NOT_FOUND") | ("REPOSITORY_CHANGE_NOT_CANCELLABLE")>;
  };
  "repositories.changes.get": {
    input: { changeId: string; };
    output: RepositoriesChangesCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CHANGE_NOT_FOUND")>;
  };
  "repositories.changes.list": {
    input: { connectionId?: string | undefined; activeOnly?: boolean | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<RepositoriesChangesCancelOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "repositories.changes.propose": {
    input: { connectionId: string; lane: ("seo_website") | ("support_remediation"); goal: string; mode?: ("agent") | ("file_writes") | undefined; targetPaths?: Array<string> | undefined; fileWrites?: Array<{ path: string; content: string; createOnly: boolean; seoEdit?: (RepositoriesChangesProposeInputSeoEdit) | (null) | undefined; delete?: (true) | (null) | undefined; }> | undefined; executionRoute?: { executionMode: ("direct_edit") | ("agent") | ("manual"); billingMode: "paid_api"; provider?: ("google") | ("anthropic") | ("openai") | ("openrouter") | undefined; model?: string | undefined; effort?: ("low") | ("medium") | ("high") | ("xhigh") | undefined; limits: { contextTokens: number; outputTokens: number; toolCalls: number; attempts: number; }; reason: string; recovery?: ("resolve_target") | ("connect_website") | ("configure_paid_provider") | ("review_scope") | ("configure_model") | ("configure_pricing") | undefined; fallback: { providerFailover: Array<{ provider: ("google") | ("anthropic") | ("openai") | ("openrouter"); model: string; effort?: ("low") | ("medium") | ("high") | ("xhigh") | undefined; }>; qualityEscalation: ({ provider: ("google") | ("anthropic") | ("openai") | ("openrouter"); model: string; effort?: ("low") | ("medium") | ("high") | ("xhigh") | undefined; }) | (null); maxQualityEscalations: (0) | (1); }; } | undefined; evidence?: { source: ("search_console") | ("site_audit") | ("support_report") | ("ai_visibility") | ("manual"); summary: string; items: Array<{ ref: string; detail: string; }>; } | undefined; requestPullRequest?: boolean | undefined; } & { confirm?: true | undefined; };
    output: RepositoriesChangesCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CONNECTION_NOT_FOUND") | ("REPOSITORY_LANE_PURPOSE_MISMATCH") | ("REPOSITORY_CONNECTION_UNVERIFIED") | ("REPOSITORY_READ_ONLY") | ("REPOSITORY_SUPPORT_POLICY_INVALID") | ("REPOSITORY_CHANGE_ACTIVE") | ("REPOSITORY_CHANGE_NOT_FOUND") | ("REPOSITORY_CHANGE_QUOTA_EXCEEDED") | ("TEMPORAL_START_FAILED") | ("SEO_PUBLICATION_AUTHORITY_REQUIRED") | ("SEO_FULL_AUTONOMY_MARKER_FORBIDDEN") | ("SEO_FULL_AUTONOMY_AUTHORITY_REQUIRED") | ("SEO_ARTIFACT_BINDING_INVALID") | ("WEBSITE_TASK_ROUTE_UNAVAILABLE") | ("REPOSITORY_PATH_FORBIDDEN_PATH") | ("REPOSITORY_PATH_SCOPE_EXPANSION") | ("REPOSITORY_PATH_SKILLS_TOUCHED") | ("REPOSITORY_PATH_MIGRATION_OR_SCHEMA_CHANGE") | ("REPOSITORY_PATH_SENSITIVE_TOPIC_DETECTED") | ("REPOSITORY_PATH_CHANGED_TEST_MISSING") | ("REPOSITORY_PATH_PATH_NOT_ALLOWLISTED")>;
  };
  "repositories.connect": {
    input: { name: string; provider: ("github") | ("git"); repository: string; cloneUrl?: string | undefined; purposes: Array<("website") | ("app_code") | ("docs")>; preset?: ("nextjs_website") | ("moreflow_app_code") | ("custom") | undefined; policy?: { defaultBaseBranch: string; productionBranch: string; pushStrategy: ({ kind: "fixed_branch"; branch: string; }) | ({ kind: "branch_per_change"; pattern: string; }) | ({ kind: "none"; }); pullRequestPolicy: ("never") | ("always") | ("per_change"); pathPolicy: { preset: ("nextjs_website") | ("moreflow_app_code") | ("custom"); allowlist: Array<string>; forbiddenPaths: Array<string>; }; gateCommands: Array<{ id: string; command: ("bun") | ("bunx") | ("npm") | ("npx") | ("pnpm") | ("yarn") | ("node") | ("git") | ("make"); args: Array<string>; }>; maxPaths: number; maxAttempts: number; requireRegressionTest: boolean; preview: ({ provider: ("none") | ("moreflow"); }) | ({ provider: "vercel"; projectId: string; teamId?: (string) | (null) | undefined; }); autoMerge?: { enabled: boolean; allowlist: Array<string>; requireChecksPassing: boolean; seoEdits?: ({ revision: string; paths: Array<string>; kinds: Array<("headline") | ("title") | ("content") | ("internal_link") | ("meta_description") | ("faq") | ("json_ld")>; maxChangedCharacters: number; expiresAt: string; }) | (null) | undefined; } | undefined; } | undefined; credential: ({ kind: "github_app_installation"; installationId: string; }) | ({ kind: "deploy_key"; secretRef: string; }) | ({ kind: "none"; }); } & { confirm?: true | undefined; };
    output: RepositoriesConnectOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_IDENTIFIER_INVALID") | ("REPOSITORY_CLONE_URL_INVALID") | ("GITHUB_INSTALLATION_UNKNOWN") | ("REPOSITORY_CONNECTION_LIMIT_REACHED") | ("REPOSITORY_ALREADY_CONNECTED")>;
  };
  "repositories.disconnect": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: RepositoriesDisconnectOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CONNECTION_NOT_FOUND") | ("REPOSITORY_CHANGE_ACTIVE")>;
  };
  "repositories.get": {
    input: { connectionId: string; };
    output: { id: string; name: string; provider: ("github") | ("git"); repository: string; cloneUrl: string; purposes: Array<("website") | ("app_code") | ("docs")>; policy: RepositoriesConnectOutputPolicy; credential: ({ kind: "github_app_installation"; installationId: string; }) | ({ kind: "deploy_key"; secretRef: string; }) | ({ kind: "none"; }); verification: { status: ("unverified") | ("verifying") | ("verified") | ("failed"); checkedAt: (string) | (null); cloneReachable: (boolean) | (null); credentialValid: (boolean) | (null); gatesRunnable: (boolean) | (null); error: (string) | (null); }; status: ("active") | ("disconnected"); holder: ("customer") | ("moreflow_staging"); createdAt: string; updatedAt: string; disconnectedAt: (string) | (null); activeChange: ({ id: string; state: ("requested") | ("planning") | ("editing") | ("validating") | ("ready_to_publish") | ("committed") | ("pushed") | ("preview_ready") | ("pull_request_opened") | ("merged") | ("human_required") | ("cancelled"); lane: ("seo_website") | ("support_remediation") | ("support_verification") | ("support_chat"); goal: string; createdAt: string; }) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CONNECTION_NOT_FOUND")>;
  };
  "repositories.github.access.get": {
    input: { connectionId: string; };
    output: { id: string; connectionId: string; repository: string; installationId: (string) | (null); status: ("ok") | ("installation_missing") | ("repository_not_reachable") | ("installation_unregistered") | ("not_github_app"); candidates: Array<{ installationId: string; accountLogin: string; accountType: ("organization") | ("user"); }>; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CONNECTION_NOT_FOUND") | ("GITHUB_APP_NOT_CONFIGURED") | ("GITHUB_APP_UNREACHABLE")>;
  };
  "repositories.github.create": {
    input: { installationId: string; name: string; private?: boolean | undefined; site?: { siteName: string; language?: ("de") | ("en") | undefined; siteUrl?: string | undefined; contact?: { email?: string | undefined; phone?: string | undefined; address?: Array<string> | undefined; formId?: string | undefined; } | undefined; } | undefined; migrationId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; repository: string; owner: string; name: string; htmlUrl: string; defaultBranch: string; private: boolean; installationId: string; commitSha: string; migration: ({ migrationId: string; stagingCommitSha: string; }) | (null); next: { connect: "repositories.connect"; createSite: "sites.create"; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GITHUB_INSTALLATION_UNKNOWN") | ("GITHUB_INSTALLATION_NOT_FOUND") | ("GITHUB_APP_PERMISSION_MISSING") | ("GITHUB_REPOSITORY_NAME_TAKEN") | ("GITHUB_REPOSITORY_OWNER_MISMATCH") | ("GITHUB_REPOSITORY_STARTER_COMMIT_FAILED") | ("GITHUB_APP_NOT_CONFIGURED") | ("GITHUB_APP_UNREACHABLE")>;
  };
  "repositories.github.inspection.get": {
    input: { installationId: string; repository: string; };
    output: { id: string; repository: string; detection: { framework: ("nextjs") | ("tanstack_start") | ("astro") | ("remix") | ("sveltekit") | ("nuxt") | ("gatsby") | ("docusaurus") | ("vitepress") | ("vite") | ("hugo") | ("jekyll") | ("node") | ("unknown"); packageManager: (("bun") | ("pnpm") | ("yarn") | ("npm")) | (null); defaultBranch: string; branchProtected: (boolean) | (null); publicRoot: (string) | (null); gateScripts: Array<("build") | ("lint") | ("typecheck") | ("check")>; vercel: boolean; monorepo: boolean; markdownContent: boolean; }; proposal: { name: string; purposes: Array<("website") | ("app_code") | ("docs")>; preset: ("nextjs_website") | ("moreflow_app_code") | ("custom"); policy: { defaultBaseBranch: string; productionBranch: string; pushStrategy: ({ kind: "fixed_branch"; branch: string; }) | ({ kind: "branch_per_change"; pattern: string; }) | ({ kind: "none"; }); pullRequestPolicy: ("never") | ("always") | ("per_change"); pathPolicy: { preset: ("nextjs_website") | ("moreflow_app_code") | ("custom"); allowlist: Array<string>; forbiddenPaths: Array<string>; }; gateCommands: Array<{ id: string; command: ("bun") | ("bunx") | ("npm") | ("npx") | ("pnpm") | ("yarn") | ("node") | ("git") | ("make"); args: Array<string>; }>; maxPaths: number; maxAttempts: number; requireRegressionTest: boolean; preview: ({ provider: ("none") | ("moreflow"); }) | ({ provider: "vercel"; projectId: string; teamId: (string) | (null); }); autoMerge: { enabled: boolean; allowlist: Array<string>; requireChecksPassing: boolean; seoEdits: ({ revision: string; paths: Array<string>; kinds: Array<("headline") | ("title") | ("content") | ("internal_link") | ("meta_description") | ("faq") | ("json_ld")>; maxChangedCharacters: number; expiresAt: string; }) | (null); }; }; }; website: { deployable: boolean; framework: ("nextjs") | ("tanstack_start") | ("astro") | ("remix") | ("sveltekit") | ("nuxt") | ("gatsby") | ("docusaurus") | ("vitepress") | ("vite") | ("hugo") | ("jekyll") | ("node") | ("unknown"); reason: ({ code: ("REPOSITORY_EMPTY") | ("PACKAGE_JSON_MISSING") | ("FRAMEWORK_UNSUPPORTED") | ("TANSTACK_START_VINXI"); message: string; }) | (null); buildSettings: ({ framework: "tanstack_start"; frameworkPackage: string; frameworkVersion: string; frameworkMajorVersion: (number) | (null); packageManager: ("bun") | ("pnpm") | ("yarn") | ("npm"); rootDirectory: string; cloudflareVitePlugin: boolean; installCommand: string; buildCommand: string; }) | (null); appRoots: Array<string>; variables: Array<{ name: string; kind: ("server") | ("public"); source: string; }>; }; credential: ({ kind: "github_app_installation"; installationId: string; }) | ({ kind: "deploy_key"; secretRef: string; }) | ({ kind: "none"; }); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GITHUB_INSTALLATION_UNKNOWN") | ("GITHUB_APP_NOT_CONFIGURED") | ("GITHUB_APP_UNREACHABLE") | ("GITHUB_INSTALLATION_NOT_AUTHORIZED") | ("GITHUB_INSTALLATION_NOT_FOUND") | ("GITHUB_REPOSITORY_NOT_ACCESSIBLE")>;
  };
  "repositories.github.installations.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; installationId: string; accountLogin: string; accountType: ("organization") | ("user"); repositorySelection: ("all") | ("selected"); registeredAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "repositories.github.installLinks.create": {
    input: { returnTo?: ("repository_settings") | ("websites") | undefined; migrationId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; url: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GITHUB_APP_NOT_CONFIGURED")>;
  };
  "repositories.github.list": {
    input: { installationId: string; limit?: number | undefined; cursor?: string | undefined; query?: string | undefined; };
    output: { items: Array<{ repository: string; name: string; owner: string; private: boolean; archived: boolean; defaultBranch: string; description: (string) | (null); htmlUrl: string; pushedAt: (string) | (null); connectionId: (string) | (null); id: string; connectionInstallationId: (string) | (null); }>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GITHUB_INSTALLATION_UNKNOWN") | ("GITHUB_APP_NOT_CONFIGURED") | ("GITHUB_APP_UNREACHABLE") | ("GITHUB_INSTALLATION_NOT_AUTHORIZED") | ("GITHUB_INSTALLATION_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "repositories.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; includeDisconnected?: boolean | undefined; };
    output: { items: Array<RepositoriesDisconnectOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "repositories.update": {
    input: { connectionId: string; name?: string | undefined; purposes?: Array<("website") | ("app_code") | ("docs")> | undefined; policy?: { defaultBaseBranch?: string | undefined; productionBranch?: string | undefined; pushStrategy?: { kind?: ("fixed_branch") | ("branch_per_change") | ("none") | undefined; branch?: (string) | (null) | undefined; pattern?: (string) | (null) | undefined; } | undefined; pullRequestPolicy?: ("never") | ("always") | ("per_change") | undefined; pathPolicy?: { preset?: ("nextjs_website") | ("moreflow_app_code") | ("custom") | undefined; allowlist?: Array<string> | undefined; forbiddenPaths?: Array<string> | undefined; } | undefined; gateCommands?: Array<{ id: string; command: ("bun") | ("bunx") | ("npm") | ("npx") | ("pnpm") | ("yarn") | ("node") | ("git") | ("make"); args: Array<string>; }> | undefined; maxPaths?: number | undefined; maxAttempts?: number | undefined; requireRegressionTest?: boolean | undefined; preview?: { provider?: ("none") | ("vercel") | ("moreflow") | undefined; projectId?: (string) | (null) | undefined; teamId?: (string) | (null) | undefined; } | undefined; autoMerge?: { enabled?: boolean | undefined; allowlist?: Array<string> | undefined; requireChecksPassing?: boolean | undefined; seoEdits?: ({ revision?: string | undefined; paths?: Array<string> | undefined; kinds?: Array<("headline") | ("title") | ("content") | ("internal_link") | ("meta_description") | ("faq") | ("json_ld")> | undefined; maxChangedCharacters?: number | undefined; expiresAt?: string | undefined; }) | (null) | undefined; } | undefined; } | undefined; credential?: { kind?: ("github_app_installation") | ("deploy_key") | ("none") | undefined; installationId?: (string) | (null) | undefined; secretRef?: (string) | (null) | undefined; } | undefined; cloneUrl?: string | undefined; } & { confirm?: true | undefined; };
    output: RepositoriesConnectOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CONNECTION_NOT_FOUND") | ("REPOSITORY_CHANGE_ACTIVE") | ("GITHUB_INSTALLATION_UNKNOWN") | ("VALIDATION_ERROR")>;
  };
  "repositories.verify": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: RepositoriesDisconnectOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("REPOSITORY_CONNECTION_NOT_FOUND") | ("TEMPORAL_START_FAILED")>;
  };
};

export type RepositoriesOperationId = keyof RepositoriesContractMap;

export const repositoriesOperationIds = [
  "repositories.capabilities.get",
  "repositories.changes.cancel",
  "repositories.changes.get",
  "repositories.changes.list",
  "repositories.changes.propose",
  "repositories.connect",
  "repositories.disconnect",
  "repositories.get",
  "repositories.github.access.get",
  "repositories.github.create",
  "repositories.github.inspection.get",
  "repositories.github.installations.list",
  "repositories.github.installLinks.create",
  "repositories.github.list",
  "repositories.list",
  "repositories.update",
  "repositories.verify",
] as const satisfies readonly RepositoriesOperationId[];

export const repositoriesOperationMetadata: Readonly<Record<RepositoriesOperationId, PublicApiOperationMetadata>> = {
  "repositories.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "repositoriesCapabilitiesGet",
    contractUri: "moreflow://operations/repositories.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/repositories.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("repositories.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "repositories.changes.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "repositoriesChangesCancel",
    contractUri: "moreflow://operations/repositories.changes.cancel/contract",
    outputSchemaUri: "moreflow://operations/repositories.changes.cancel/output-schema",
    get errors() {
      return declaredErrors("repositories.changes.cancel", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1392,1393]);
    }
  },
  "repositories.changes.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "repositoriesChangesGet",
    contractUri: "moreflow://operations/repositories.changes.get/contract",
    outputSchemaUri: "moreflow://operations/repositories.changes.get/output-schema",
    get errors() {
      return declaredErrors("repositories.changes.get", [22,25,16,0,2,3,4,7,8,9,10,11,1392]);
    }
  },
  "repositories.changes.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "repositoriesChangesList",
    contractUri: "moreflow://operations/repositories.changes.list/contract",
    outputSchemaUri: "moreflow://operations/repositories.changes.list/output-schema",
    get errors() {
      return declaredErrors("repositories.changes.list", [22,25,16,0,2,3,4,7,8,9,10,11,1394]);
    }
  },
  "repositories.changes.propose": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "repositoriesChangesPropose",
    contractUri: "moreflow://operations/repositories.changes.propose/contract",
    outputSchemaUri: "moreflow://operations/repositories.changes.propose/output-schema",
    get errors() {
      return declaredErrors("repositories.changes.propose", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1395,1396,1397,1398,1399,1400,1392,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414]);
    }
  },
  "repositories.connect": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "repositoriesConnect",
    contractUri: "moreflow://operations/repositories.connect/contract",
    outputSchemaUri: "moreflow://operations/repositories.connect/output-schema",
    get errors() {
      return declaredErrors("repositories.connect", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1415,1416,1417,1418,1419]);
    }
  },
  "repositories.disconnect": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "repositoriesDisconnect",
    contractUri: "moreflow://operations/repositories.disconnect/contract",
    outputSchemaUri: "moreflow://operations/repositories.disconnect/output-schema",
    get errors() {
      return declaredErrors("repositories.disconnect", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1420,1421]);
    }
  },
  "repositories.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "repositoriesGet",
    contractUri: "moreflow://operations/repositories.get/contract",
    outputSchemaUri: "moreflow://operations/repositories.get/output-schema",
    get errors() {
      return declaredErrors("repositories.get", [22,25,16,0,2,3,4,7,8,9,10,11,1420]);
    }
  },
  "repositories.github.access.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "repositoriesGithubAccessGet",
    contractUri: "moreflow://operations/repositories.github.access.get/contract",
    outputSchemaUri: "moreflow://operations/repositories.github.access.get/output-schema",
    get errors() {
      return declaredErrors("repositories.github.access.get", [22,25,16,0,2,3,4,7,8,9,10,11,1422,1423,1424]);
    }
  },
  "repositories.github.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "repositoriesGithubCreate",
    contractUri: "moreflow://operations/repositories.github.create/contract",
    outputSchemaUri: "moreflow://operations/repositories.github.create/output-schema",
    get errors() {
      return declaredErrors("repositories.github.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1425,1426,1427,1428,1429,1430,1423,1431]);
    }
  },
  "repositories.github.inspection.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "repositoriesGithubInspectionGet",
    contractUri: "moreflow://operations/repositories.github.inspection.get/contract",
    outputSchemaUri: "moreflow://operations/repositories.github.inspection.get/output-schema",
    get errors() {
      return declaredErrors("repositories.github.inspection.get", [22,25,16,0,2,3,4,7,8,9,10,11,1425,1423,1431,1432,1433,1434]);
    }
  },
  "repositories.github.installations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "repositoriesGithubInstallationsList",
    contractUri: "moreflow://operations/repositories.github.installations.list/contract",
    outputSchemaUri: "moreflow://operations/repositories.github.installations.list/output-schema",
    get errors() {
      return declaredErrors("repositories.github.installations.list", [22,25,16,0,2,3,4,7,8,9,10,11,1394]);
    }
  },
  "repositories.github.installLinks.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "repositoriesGithubInstallLinksCreate",
    contractUri: "moreflow://operations/repositories.github.installLinks.create/contract",
    outputSchemaUri: "moreflow://operations/repositories.github.installLinks.create/output-schema",
    get errors() {
      return declaredErrors("repositories.github.installLinks.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1423]);
    }
  },
  "repositories.github.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "repositoriesGithubList",
    contractUri: "moreflow://operations/repositories.github.list/contract",
    outputSchemaUri: "moreflow://operations/repositories.github.list/output-schema",
    get errors() {
      return declaredErrors("repositories.github.list", [22,25,16,0,2,3,4,7,8,9,10,11,1425,1423,1431,1432,1433,1435]);
    }
  },
  "repositories.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "repositoriesList",
    contractUri: "moreflow://operations/repositories.list/contract",
    outputSchemaUri: "moreflow://operations/repositories.list/output-schema",
    get errors() {
      return declaredErrors("repositories.list", [22,25,16,0,2,3,4,7,8,9,10,11,1394]);
    }
  },
  "repositories.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "repositoriesUpdate",
    contractUri: "moreflow://operations/repositories.update/contract",
    outputSchemaUri: "moreflow://operations/repositories.update/output-schema",
    get errors() {
      return declaredErrors("repositories.update", [22,25,0,1,2,3,4,5,6,7,8,9,10,11,1436,1437,1438,1439]);
    }
  },
  "repositories.verify": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "repositoriesVerify",
    contractUri: "moreflow://operations/repositories.verify/contract",
    outputSchemaUri: "moreflow://operations/repositories.verify/output-schema",
    get errors() {
      return declaredErrors("repositories.verify", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1436,1440]);
    }
  },
};

/** `client.repositories` and `createRepositoriesClient()`: methods named without the `repositories` prefix. */
export interface RepositoriesModuleClient {
  /**
   * Get repositories capabilities.
   *
   * Returns canManage, connectionLimit, installationLimit and whether the GitHub App install and API
   * settings are present in this deployment.
   *
   * Operation `repositories.capabilities.get` (query, beta, contract v1).
   *
   * @example Repository capabilities
   * ```ts
   * await moreflow.repositories.capabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  capabilitiesGet(
    input?: RepositoriesContractMap["repositories.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.capabilities.get"]['output']>;

  /**
   * Cancel repositories change.
   *
   * Cancels an unpublished change and returns its updated resource. An already cancelled change is
   * returned unchanged; publishing and terminal changes cannot be cancelled.
   *
   * Operation `repositories.changes.cancel` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_CHANGE_NOT_FOUND`: The change is not available in this account. Recovery:
   *   `repositories.changes.list`.
   * - `REPOSITORY_CHANGE_NOT_CANCELLABLE`: The change is publishing or already finished. Recovery:
   *   `repositories.changes.get`.
   *
   * @example Cancel an unpublished change
   * ```ts
   * await moreflow.repositories.changesCancel({
   *   changeId: "52000000-0000-4000-8000-000000000201"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  changesCancel(
    input: RepositoriesContractMap["repositories.changes.cancel"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.changes.cancel"]['output']>;

  /**
   * Get repositories change.
   *
   * Returns the repository change run changeId for the account: its status, the connected
   * repository, the working branch and latest commit, the preview deployment URL when one exists,
   * and the linked pull request with its review state. Use it to follow a change that an agent
   * started until it is merged, cancelled, or failed.
   *
   * Operation `repositories.changes.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `REPOSITORY_CHANGE_NOT_FOUND`: The change is not available in this account. Recovery:
   *   `repositories.changes.list`.
   *
   * @example Follow a change run
   * ```ts
   * await moreflow.repositories.changesGet({
   *   changeId: "e6b1d4c7-8a2f-4e3b-9c5d-0f1a2b3c4d5e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  changesGet(
    input: RepositoriesContractMap["repositories.changes.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.changes.get"]['output']>;

  /**
   * List repositories changes.
   *
   * Returns the most recent repository change runs of the account (default 25, up to 100), newest
   * first, optionally limited to one repository connection via connectionId or to runs that are
   * still in progress via activeOnly. Each entry carries status, branch, commit, preview, and pull
   * request information.
   *
   * Operation `repositories.changes.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("repositories.changes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or cannot be decoded. Recovery:
   *   `repositories.changes.list`.
   *
   * @example In-progress changes on one repository
   * ```ts
   * await moreflow.repositories.changesList({
   *   connectionId: "f2a9c3e1-6d4b-4f8a-b7c5-3e2d1f0a9b8c",
   *   activeOnly: true,
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  changesList(
    input?: RepositoriesContractMap["repositories.changes.list"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.changes.list"]['output']>;

  /**
   * Propose repositories change.
   *
   * Validates lane, verification, path and publication authority, persists a requested change and
   * starts its Temporal workflow. Returns the change resource directly; poll its get operation to
   * follow execution.
   *
   * Operation `repositories.changes.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   *   executor. Recovery: `sites.seo.overview.get`.
   * - `SEO_FULL_AUTONOMY_AUTHORITY_REQUIRED`: The trusted consent or its current publication authority
   *   is invalid. Recovery: `sites.seo.overview.get`.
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
   * @example Update page metadata
   * ```ts
   * await moreflow.repositories.changesPropose({
   *   connectionId: "52000000-0000-4000-8000-000000000101",
   *   lane: "seo_website",
   *   goal: "Improve the pricing page metadata.",
   *   targetPaths: [
   *     "app/pricing/page.tsx"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  changesPropose(
    input: RepositoriesContractMap["repositories.changes.propose"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.changes.propose"]['output']>;

  /**
   * Connect repository.
   *
   * Registers a credential reference and policy in this account; does not call the Git provider.
   * Verification is requested separately.
   *
   * Operation `repositories.connect` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_IDENTIFIER_INVALID`: The normalized GitHub identifier is not owner/name. Recovery:
   *   `repositories.connect`.
   * - `REPOSITORY_CLONE_URL_INVALID`: The derived clone URL is not a credential-free HTTPS or SSH URL.
   *   Recovery: `repositories.connect`.
   * - `GITHUB_INSTALLATION_UNKNOWN`: The credential names an installation not registered to this
   *   account. Recovery: `repositories.github.installLinks.create`.
   * - `REPOSITORY_CONNECTION_LIMIT_REACHED`: The account has reached its connected-repository limit.
   *   Recovery: `repositories.disconnect`.
   * - `REPOSITORY_ALREADY_CONNECTED`: An active connection already uses the normalized clone URL.
   *   Recovery: `repositories.list`.
   *
   * @example Repository connect
   * ```ts
   * await moreflow.repositories.connect({
   *   name: "Website",
   *   provider: "github",
   *   repository: "acme/site",
   *   purposes: [
   *     "website"
   *   ],
   *   credential: {
   *     kind: "none"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  connect(
    input: RepositoriesContractMap["repositories.connect"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.connect"]['output']>;

  /**
   * Disconnect repository.
   *
   * Soft-disconnects the account connection and returns its disconnected resource. Active changes
   * must finish or be cancelled first; the Git provider installation is preserved.
   *
   * Operation `repositories.disconnect` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The connection does not exist in this account. Recovery:
   *   `repositories.list`.
   * - `REPOSITORY_CHANGE_ACTIVE`: A change must finish or be cancelled before disconnecting. Recovery:
   *   `repositories.changes.cancel`.
   *
   * @example Repository disconnect
   * ```ts
   * await moreflow.repositories.disconnect({
   *   connectionId: "52000000-0000-4000-8000-000000000101"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  disconnect(
    input: RepositoriesContractMap["repositories.disconnect"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.disconnect"]['output']>;

  /**
   * Get repository.
   *
   * Returns the connection resource directly, including the active change summary and management
   * capability; does not access the Git provider.
   *
   * Operation `repositories.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The connection does not exist in this account. Recovery:
   *   `repositories.list`.
   *
   * @example Repository get
   * ```ts
   * await moreflow.repositories.get({
   *   connectionId: "52000000-0000-4000-8000-000000000101"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: RepositoriesContractMap["repositories.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.get"]['output']>;

  /**
   * Get repositories GitHub access.
   *
   * Asks GitHub whether the connection credential installation still exists and still includes the
   * repository, and returns ok or the failure status with the registered installations that reach
   * it. When not ok, recovery names the repair: repositories.update with a candidate installation,
   * or repositories.github.installLinks.create when none reaches the repository. Read-only; any
   * account member may call it.
   *
   * Operation `repositories.github.access.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The connection is absent or disconnected in this account.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request; retry the check.
   *   Recovery: `repositories.github.access.get`.
   *
   * @example Check a repository connection
   * ```ts
   * await moreflow.repositories.githubAccessGet({
   *   connectionId: "e6b1d4a8-3f2c-4a97-b5d0-8c1e7f2a9b36"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  githubAccessGet(
    input: RepositoriesContractMap["repositories.github.access.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.access.get"]['output']>;

  /**
   * Create repositories GitHub.
   *
   * Creates a repository under a registered GitHub App installation (an organization or user
   * account), then writes its first commit on the default branch: the website starter with the site
   * name, language and contact details written in (site), or the hand-over of a website migration
   * (migrationId): the tree of its newest ready staging preview, copied unchanged, after ownership
   * is verified. It does not connect the repository or create the site: run repositories.connect
   * with the returned repository (credential github_app_installation, purposes website), then
   * sites.create on that connection (with migrationId for a hand-over, which links the migration to
   * the site), which starts the first deployment. A hand-over ends with
   * sites.migrations.staging.delete.
   *
   * Operation `repositories.github.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GITHUB_INSTALLATION_UNKNOWN`: The installation is not registered to this account. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_INSTALLATION_NOT_FOUND`: GitHub no longer recognizes the installation. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_APP_PERMISSION_MISSING`: The moreflow GitHub App lacks the "Repository creation"
   *   permission on this installation; the installation owner must approve the updated permissions.
   *   Recovery: `repositories.github.installations.list`.
   * - `GITHUB_REPOSITORY_NAME_TAKEN`: The account already has a repository with this name on GitHub.
   *   Recovery: `repositories.github.create`.
   * - `GITHUB_REPOSITORY_OWNER_MISMATCH`: GitHub created the repository under a different account than
   *   the installation. Nothing was changed; check the repository on GitHub. Recovery:
   *   `repositories.github.list`.
   * - `GITHUB_REPOSITORY_STARTER_COMMIT_FAILED`: The repository was created but its first commit
   *   failed; the context names it. For the starter, the repository exists with only GitHub's initial
   *   README and retrying with the same name fails with GITHUB_REPOSITORY_NAME_TAKEN. For a migration,
   *   the repository is still empty and the same call again retries the push. Recovery:
   *   `repositories.github.list`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request. Recovery:
   *   `repositories.github.installations.list`.
   *
   * @example Create a website repository
   * ```ts
   * await moreflow.repositories.githubCreate({
   *   installationId: "4711",
   *   name: "acme-website",
   *   private: true,
   *   site: {
   *     siteName: "Acme GmbH",
   *     language: "de",
   *     contact: {
   *       email: "hallo@acme.example"
   *     }
   *   }
   * });
   * ```
   *
   * @example Hand over a website migration
   * ```ts
   * await moreflow.repositories.githubCreate({
   *   installationId: "4711",
   *   name: "acme-website",
   *   private: true,
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  githubCreate(
    input: RepositoriesContractMap["repositories.github.create"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.create"]['output']>;

  /**
   * Get repositories GitHub inspection.
   *
   * Reads one repository (owner/name) through a registered installation and detects its framework,
   * package manager, default branch, branch protection and gate scripts. Returns a connect proposal
   * to pass to repositories.connect as is or edited, whether the repository deploys as a TanStack
   * Start website, with its root directory, package manager, build commands and the environment
   * variable names found in its committed example env files and source code (a real .env is never
   * read), and the GitHub App installation credential reference the connect step uses. Read-only:
   * nothing is written to GitHub or to the account. Fails when the installation is not registered to
   * the account or GitHub cannot read the repository.
   *
   * Operation `repositories.github.inspection.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GITHUB_INSTALLATION_UNKNOWN`: The installation is not registered to this account. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_INSTALLATION_NOT_AUTHORIZED`: GitHub cannot authorize the returning user or installation
   *   token. Recovery: `repositories.github.installLinks.create`.
   * - `GITHUB_INSTALLATION_NOT_FOUND`: GitHub no longer recognizes the installation. Recovery:
   *   `repositories.github.installLinks.create`.
   * - `GITHUB_REPOSITORY_NOT_ACCESSIBLE`: The installation cannot access the requested repository.
   *   Recovery: `repositories.github.list`.
   *
   * @example Inspect a marketing site before connecting it
   * ```ts
   * await moreflow.repositories.githubInspectionGet({
   *   installationId: "4711",
   *   repository: "acme/marketing-site"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  githubInspectionGet(
    input: RepositoriesContractMap["repositories.github.inspection.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.inspection.get"]['output']>;

  /**
   * List repositories GitHub installations.
   *
   * Returns the GitHub organizations and users on which the Flow app is registered for the account,
   * paged with limit and cursor (nextCursor is null on the last page). Each item carries the
   * installationId that repositories.github.list and repositories.github.inspection.get take.
   * Whether the caller may manage installations, whether the GitHub App is configured and the
   * installation limit: repositories.capabilities.get. Read-only.
   *
   * Operation `repositories.github.installations.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("repositories.github.installations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or cannot be decoded. Recovery:
   *   `repositories.github.installations.list`.
   *
   * @example Installations of the account
   * ```ts
   * await moreflow.repositories.githubInstallationsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  githubInstallationsList(
    input?: RepositoriesContractMap["repositories.github.installations.list"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.installations.list"]['output']>;

  /**
   * Create repositories GitHub install link.
   *
   * Returns a GitHub URL with a signed state bound to this account and user; a person opens it to
   * install the app, and GitHub returns to the returnTo page in the browser where the installation
   * completes (check repositories.github.installations.list afterward). Requires permission to
   * manage integrations; fails with GITHUB_APP_NOT_CONFIGURED when the environment has no app
   * credentials. Pass migrationId with returnTo websites to resume a website migration.
   *
   * Operation `repositories.github.installLinks.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   *
   * @example Install from repository settings
   * ```ts
   * await moreflow.repositories.githubInstallLinksCreate({});
   * ```
   *
   * @example Install during a website migration
   * ```ts
   * await moreflow.repositories.githubInstallLinksCreate({
   *   returnTo: "websites",
   *   migrationId: "2f7c9e4b-6a1d-4d38-9b5e-3c0a8f6d1e72"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  githubInstallLinksCreate(
    input?: RepositoriesContractMap["repositories.github.installLinks.create"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.installLinks.create"]['output']>;

  /**
   * List repositories GitHub.
   *
   * Lists the repositories a registered installation can reach, newest push first, paged with limit
   * and cursor. query keeps only the repositories whose owner/name contains it (case-insensitive);
   * it filters all reachable repositories before paging, so keep the same query when following
   * nextCursor. Each item carries the repository identity, private flag, last push, default branch
   * and, for a repository already connected in this account, its connectionId. totalCount counts the
   * matches. Fails when the installation is not registered to the account.
   *
   * Operation `repositories.github.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("repositories.github.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GITHUB_INSTALLATION_UNKNOWN`: The installation is not registered to this account. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_INSTALLATION_NOT_AUTHORIZED`: GitHub cannot authorize the returning user or installation
   *   token. Recovery: `repositories.github.installLinks.create`.
   * - `GITHUB_INSTALLATION_NOT_FOUND`: GitHub no longer recognizes the installation. Recovery:
   *   `repositories.github.installLinks.create`.
   * - `INVALID_CURSOR`: The cursor is malformed or cannot be decoded. Recovery:
   *   `repositories.github.list`.
   *
   * @example Find the marketing site repository
   * ```ts
   * await moreflow.repositories.githubList({
   *   installationId: "4711",
   *   query: "marketing-site"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  githubList(
    input: RepositoriesContractMap["repositories.github.list"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.list"]['output']>;

  /**
   * List repositories.
   *
   * Returns one cursor page of account connections; disconnected records are excluded unless
   * requested. The management capability and connection limit: repositories.capabilities.get.
   *
   * Operation `repositories.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("repositories.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or cannot be decoded. Recovery: `repositories.list`.
   *
   * @example Repository list
   * ```ts
   * await moreflow.repositories.list({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: RepositoriesContractMap["repositories.list"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.list"]['output']>;

  /**
   * Update repository.
   *
   * Merges changed fields into the active connection. Nested policy and credential objects merge
   * recursively; arrays replace. Policy, credential and clone URL changes invalidate verification.
   *
   * Operation `repositories.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The target connection is absent or disconnected. Recovery:
   *   `repositories.list`.
   * - `REPOSITORY_CHANGE_ACTIVE`: A running change prevents replacing its push policy. Recovery:
   *   `repositories.changes.cancel`.
   * - `GITHUB_INSTALLATION_UNKNOWN`: The replacement credential names an unregistered installation.
   *   Recovery: `repositories.github.installLinks.create`.
   *
   * @example Repository update
   * ```ts
   * await moreflow.repositories.update({
   *   connectionId: "52000000-0000-4000-8000-000000000101",
   *   name: "Website",
   *   policy: {
   *     maxPaths: 5
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  update(
    input: RepositoriesContractMap["repositories.update"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.update"]['output']>;

  /**
   * Verify repository.
   *
   * Marks the connection verifying and starts its isolated Temporal verification workflow. Repeated
   * requests reuse an active verification; provider credentials never leave the worker.
   *
   * Operation `repositories.verify` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The target connection is absent or disconnected. Recovery:
   *   `repositories.list`.
   * - `TEMPORAL_START_FAILED`: Temporal could not start the verification workflow; retry verification.
   *   Recovery: `repositories.verify`.
   *
   * @example Verify the connection
   * ```ts
   * await moreflow.repositories.verify({
   *   connectionId: "52000000-0000-4000-8000-000000000101"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  verify(
    input: RepositoriesContractMap["repositories.verify"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.verify"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface RepositoriesFlatMethods {
  /**
   * Get repositories capabilities.
   *
   * Returns canManage, connectionLimit, installationLimit and whether the GitHub App install and API
   * settings are present in this deployment.
   *
   * Operation `repositories.capabilities.get` (query, beta, contract v1).
   *
   * @example Repository capabilities
   * ```ts
   * await moreflow.repositoriesCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesCapabilitiesGet(
    input?: RepositoriesContractMap["repositories.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.capabilities.get"]['output']>;

  /**
   * Cancel repositories change.
   *
   * Cancels an unpublished change and returns its updated resource. An already cancelled change is
   * returned unchanged; publishing and terminal changes cannot be cancelled.
   *
   * Operation `repositories.changes.cancel` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_CHANGE_NOT_FOUND`: The change is not available in this account. Recovery:
   *   `repositories.changes.list`.
   * - `REPOSITORY_CHANGE_NOT_CANCELLABLE`: The change is publishing or already finished. Recovery:
   *   `repositories.changes.get`.
   *
   * @example Cancel an unpublished change
   * ```ts
   * await moreflow.repositoriesChangesCancel({
   *   changeId: "52000000-0000-4000-8000-000000000201"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesChangesCancel(
    input: RepositoriesContractMap["repositories.changes.cancel"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.changes.cancel"]['output']>;

  /**
   * Get repositories change.
   *
   * Returns the repository change run changeId for the account: its status, the connected
   * repository, the working branch and latest commit, the preview deployment URL when one exists,
   * and the linked pull request with its review state. Use it to follow a change that an agent
   * started until it is merged, cancelled, or failed.
   *
   * Operation `repositories.changes.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `REPOSITORY_CHANGE_NOT_FOUND`: The change is not available in this account. Recovery:
   *   `repositories.changes.list`.
   *
   * @example Follow a change run
   * ```ts
   * await moreflow.repositoriesChangesGet({
   *   changeId: "e6b1d4c7-8a2f-4e3b-9c5d-0f1a2b3c4d5e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesChangesGet(
    input: RepositoriesContractMap["repositories.changes.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.changes.get"]['output']>;

  /**
   * List repositories changes.
   *
   * Returns the most recent repository change runs of the account (default 25, up to 100), newest
   * first, optionally limited to one repository connection via connectionId or to runs that are
   * still in progress via activeOnly. Each entry carries status, branch, commit, preview, and pull
   * request information.
   *
   * Operation `repositories.changes.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("repositories.changes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or cannot be decoded. Recovery:
   *   `repositories.changes.list`.
   *
   * @example In-progress changes on one repository
   * ```ts
   * await moreflow.repositoriesChangesList({
   *   connectionId: "f2a9c3e1-6d4b-4f8a-b7c5-3e2d1f0a9b8c",
   *   activeOnly: true,
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesChangesList(
    input?: RepositoriesContractMap["repositories.changes.list"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.changes.list"]['output']>;

  /**
   * Propose repositories change.
   *
   * Validates lane, verification, path and publication authority, persists a requested change and
   * starts its Temporal workflow. Returns the change resource directly; poll its get operation to
   * follow execution.
   *
   * Operation `repositories.changes.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   *   executor. Recovery: `sites.seo.overview.get`.
   * - `SEO_FULL_AUTONOMY_AUTHORITY_REQUIRED`: The trusted consent or its current publication authority
   *   is invalid. Recovery: `sites.seo.overview.get`.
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
   * @example Update page metadata
   * ```ts
   * await moreflow.repositoriesChangesPropose({
   *   connectionId: "52000000-0000-4000-8000-000000000101",
   *   lane: "seo_website",
   *   goal: "Improve the pricing page metadata.",
   *   targetPaths: [
   *     "app/pricing/page.tsx"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesChangesPropose(
    input: RepositoriesContractMap["repositories.changes.propose"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.changes.propose"]['output']>;

  /**
   * Connect repository.
   *
   * Registers a credential reference and policy in this account; does not call the Git provider.
   * Verification is requested separately.
   *
   * Operation `repositories.connect` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_IDENTIFIER_INVALID`: The normalized GitHub identifier is not owner/name. Recovery:
   *   `repositories.connect`.
   * - `REPOSITORY_CLONE_URL_INVALID`: The derived clone URL is not a credential-free HTTPS or SSH URL.
   *   Recovery: `repositories.connect`.
   * - `GITHUB_INSTALLATION_UNKNOWN`: The credential names an installation not registered to this
   *   account. Recovery: `repositories.github.installLinks.create`.
   * - `REPOSITORY_CONNECTION_LIMIT_REACHED`: The account has reached its connected-repository limit.
   *   Recovery: `repositories.disconnect`.
   * - `REPOSITORY_ALREADY_CONNECTED`: An active connection already uses the normalized clone URL.
   *   Recovery: `repositories.list`.
   *
   * @example Repository connect
   * ```ts
   * await moreflow.repositoriesConnect({
   *   name: "Website",
   *   provider: "github",
   *   repository: "acme/site",
   *   purposes: [
   *     "website"
   *   ],
   *   credential: {
   *     kind: "none"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesConnect(
    input: RepositoriesContractMap["repositories.connect"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.connect"]['output']>;

  /**
   * Disconnect repository.
   *
   * Soft-disconnects the account connection and returns its disconnected resource. Active changes
   * must finish or be cancelled first; the Git provider installation is preserved.
   *
   * Operation `repositories.disconnect` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The connection does not exist in this account. Recovery:
   *   `repositories.list`.
   * - `REPOSITORY_CHANGE_ACTIVE`: A change must finish or be cancelled before disconnecting. Recovery:
   *   `repositories.changes.cancel`.
   *
   * @example Repository disconnect
   * ```ts
   * await moreflow.repositoriesDisconnect({
   *   connectionId: "52000000-0000-4000-8000-000000000101"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesDisconnect(
    input: RepositoriesContractMap["repositories.disconnect"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.disconnect"]['output']>;

  /**
   * Get repository.
   *
   * Returns the connection resource directly, including the active change summary and management
   * capability; does not access the Git provider.
   *
   * Operation `repositories.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The connection does not exist in this account. Recovery:
   *   `repositories.list`.
   *
   * @example Repository get
   * ```ts
   * await moreflow.repositoriesGet({
   *   connectionId: "52000000-0000-4000-8000-000000000101"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesGet(
    input: RepositoriesContractMap["repositories.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.get"]['output']>;

  /**
   * Get repositories GitHub access.
   *
   * Asks GitHub whether the connection credential installation still exists and still includes the
   * repository, and returns ok or the failure status with the registered installations that reach
   * it. When not ok, recovery names the repair: repositories.update with a candidate installation,
   * or repositories.github.installLinks.create when none reaches the repository. Read-only; any
   * account member may call it.
   *
   * Operation `repositories.github.access.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The connection is absent or disconnected in this account.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request; retry the check.
   *   Recovery: `repositories.github.access.get`.
   *
   * @example Check a repository connection
   * ```ts
   * await moreflow.repositoriesGithubAccessGet({
   *   connectionId: "e6b1d4a8-3f2c-4a97-b5d0-8c1e7f2a9b36"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesGithubAccessGet(
    input: RepositoriesContractMap["repositories.github.access.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.access.get"]['output']>;

  /**
   * Create repositories GitHub.
   *
   * Creates a repository under a registered GitHub App installation (an organization or user
   * account), then writes its first commit on the default branch: the website starter with the site
   * name, language and contact details written in (site), or the hand-over of a website migration
   * (migrationId): the tree of its newest ready staging preview, copied unchanged, after ownership
   * is verified. It does not connect the repository or create the site: run repositories.connect
   * with the returned repository (credential github_app_installation, purposes website), then
   * sites.create on that connection (with migrationId for a hand-over, which links the migration to
   * the site), which starts the first deployment. A hand-over ends with
   * sites.migrations.staging.delete.
   *
   * Operation `repositories.github.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GITHUB_INSTALLATION_UNKNOWN`: The installation is not registered to this account. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_INSTALLATION_NOT_FOUND`: GitHub no longer recognizes the installation. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_APP_PERMISSION_MISSING`: The moreflow GitHub App lacks the "Repository creation"
   *   permission on this installation; the installation owner must approve the updated permissions.
   *   Recovery: `repositories.github.installations.list`.
   * - `GITHUB_REPOSITORY_NAME_TAKEN`: The account already has a repository with this name on GitHub.
   *   Recovery: `repositories.github.create`.
   * - `GITHUB_REPOSITORY_OWNER_MISMATCH`: GitHub created the repository under a different account than
   *   the installation. Nothing was changed; check the repository on GitHub. Recovery:
   *   `repositories.github.list`.
   * - `GITHUB_REPOSITORY_STARTER_COMMIT_FAILED`: The repository was created but its first commit
   *   failed; the context names it. For the starter, the repository exists with only GitHub's initial
   *   README and retrying with the same name fails with GITHUB_REPOSITORY_NAME_TAKEN. For a migration,
   *   the repository is still empty and the same call again retries the push. Recovery:
   *   `repositories.github.list`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request. Recovery:
   *   `repositories.github.installations.list`.
   *
   * @example Create a website repository
   * ```ts
   * await moreflow.repositoriesGithubCreate({
   *   installationId: "4711",
   *   name: "acme-website",
   *   private: true,
   *   site: {
   *     siteName: "Acme GmbH",
   *     language: "de",
   *     contact: {
   *       email: "hallo@acme.example"
   *     }
   *   }
   * });
   * ```
   *
   * @example Hand over a website migration
   * ```ts
   * await moreflow.repositoriesGithubCreate({
   *   installationId: "4711",
   *   name: "acme-website",
   *   private: true,
   *   migrationId: "52000000-0000-4000-8000-000000000501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesGithubCreate(
    input: RepositoriesContractMap["repositories.github.create"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.create"]['output']>;

  /**
   * Get repositories GitHub inspection.
   *
   * Reads one repository (owner/name) through a registered installation and detects its framework,
   * package manager, default branch, branch protection and gate scripts. Returns a connect proposal
   * to pass to repositories.connect as is or edited, whether the repository deploys as a TanStack
   * Start website, with its root directory, package manager, build commands and the environment
   * variable names found in its committed example env files and source code (a real .env is never
   * read), and the GitHub App installation credential reference the connect step uses. Read-only:
   * nothing is written to GitHub or to the account. Fails when the installation is not registered to
   * the account or GitHub cannot read the repository.
   *
   * Operation `repositories.github.inspection.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GITHUB_INSTALLATION_UNKNOWN`: The installation is not registered to this account. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_INSTALLATION_NOT_AUTHORIZED`: GitHub cannot authorize the returning user or installation
   *   token. Recovery: `repositories.github.installLinks.create`.
   * - `GITHUB_INSTALLATION_NOT_FOUND`: GitHub no longer recognizes the installation. Recovery:
   *   `repositories.github.installLinks.create`.
   * - `GITHUB_REPOSITORY_NOT_ACCESSIBLE`: The installation cannot access the requested repository.
   *   Recovery: `repositories.github.list`.
   *
   * @example Inspect a marketing site before connecting it
   * ```ts
   * await moreflow.repositoriesGithubInspectionGet({
   *   installationId: "4711",
   *   repository: "acme/marketing-site"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesGithubInspectionGet(
    input: RepositoriesContractMap["repositories.github.inspection.get"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.inspection.get"]['output']>;

  /**
   * List repositories GitHub installations.
   *
   * Returns the GitHub organizations and users on which the Flow app is registered for the account,
   * paged with limit and cursor (nextCursor is null on the last page). Each item carries the
   * installationId that repositories.github.list and repositories.github.inspection.get take.
   * Whether the caller may manage installations, whether the GitHub App is configured and the
   * installation limit: repositories.capabilities.get. Read-only.
   *
   * Operation `repositories.github.installations.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("repositories.github.installations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or cannot be decoded. Recovery:
   *   `repositories.github.installations.list`.
   *
   * @example Installations of the account
   * ```ts
   * await moreflow.repositoriesGithubInstallationsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesGithubInstallationsList(
    input?: RepositoriesContractMap["repositories.github.installations.list"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.installations.list"]['output']>;

  /**
   * Create repositories GitHub install link.
   *
   * Returns a GitHub URL with a signed state bound to this account and user; a person opens it to
   * install the app, and GitHub returns to the returnTo page in the browser where the installation
   * completes (check repositories.github.installations.list afterward). Requires permission to
   * manage integrations; fails with GITHUB_APP_NOT_CONFIGURED when the environment has no app
   * credentials. Pass migrationId with returnTo websites to resume a website migration.
   *
   * Operation `repositories.github.installLinks.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   *
   * @example Install from repository settings
   * ```ts
   * await moreflow.repositoriesGithubInstallLinksCreate({});
   * ```
   *
   * @example Install during a website migration
   * ```ts
   * await moreflow.repositoriesGithubInstallLinksCreate({
   *   returnTo: "websites",
   *   migrationId: "2f7c9e4b-6a1d-4d38-9b5e-3c0a8f6d1e72"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesGithubInstallLinksCreate(
    input?: RepositoriesContractMap["repositories.github.installLinks.create"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.installLinks.create"]['output']>;

  /**
   * List repositories GitHub.
   *
   * Lists the repositories a registered installation can reach, newest push first, paged with limit
   * and cursor. query keeps only the repositories whose owner/name contains it (case-insensitive);
   * it filters all reachable repositories before paging, so keep the same query when following
   * nextCursor. Each item carries the repository identity, private flag, last push, default branch
   * and, for a repository already connected in this account, its connectionId. totalCount counts the
   * matches. Fails when the installation is not registered to the account.
   *
   * Operation `repositories.github.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("repositories.github.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GITHUB_INSTALLATION_UNKNOWN`: The installation is not registered to this account. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_APP_NOT_CONFIGURED`: The GitHub App credentials are missing in this environment.
   *   Recovery: `repositories.list`.
   * - `GITHUB_APP_UNREACHABLE`: GitHub failed or refused the provider request. Recovery:
   *   `repositories.github.installations.list`.
   * - `GITHUB_INSTALLATION_NOT_AUTHORIZED`: GitHub cannot authorize the returning user or installation
   *   token. Recovery: `repositories.github.installLinks.create`.
   * - `GITHUB_INSTALLATION_NOT_FOUND`: GitHub no longer recognizes the installation. Recovery:
   *   `repositories.github.installLinks.create`.
   * - `INVALID_CURSOR`: The cursor is malformed or cannot be decoded. Recovery:
   *   `repositories.github.list`.
   *
   * @example Find the marketing site repository
   * ```ts
   * await moreflow.repositoriesGithubList({
   *   installationId: "4711",
   *   query: "marketing-site"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesGithubList(
    input: RepositoriesContractMap["repositories.github.list"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.github.list"]['output']>;

  /**
   * List repositories.
   *
   * Returns one cursor page of account connections; disconnected records are excluded unless
   * requested. The management capability and connection limit: repositories.capabilities.get.
   *
   * Operation `repositories.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("repositories.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or cannot be decoded. Recovery: `repositories.list`.
   *
   * @example Repository list
   * ```ts
   * await moreflow.repositoriesList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesList(
    input?: RepositoriesContractMap["repositories.list"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.list"]['output']>;

  /**
   * Update repository.
   *
   * Merges changed fields into the active connection. Nested policy and credential objects merge
   * recursively; arrays replace. Policy, credential and clone URL changes invalidate verification.
   *
   * Operation `repositories.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The target connection is absent or disconnected. Recovery:
   *   `repositories.list`.
   * - `REPOSITORY_CHANGE_ACTIVE`: A running change prevents replacing its push policy. Recovery:
   *   `repositories.changes.cancel`.
   * - `GITHUB_INSTALLATION_UNKNOWN`: The replacement credential names an unregistered installation.
   *   Recovery: `repositories.github.installLinks.create`.
   *
   * @example Repository update
   * ```ts
   * await moreflow.repositoriesUpdate({
   *   connectionId: "52000000-0000-4000-8000-000000000101",
   *   name: "Website",
   *   policy: {
   *     maxPaths: 5
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesUpdate(
    input: RepositoriesContractMap["repositories.update"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.update"]['output']>;

  /**
   * Verify repository.
   *
   * Marks the connection verifying and starts its isolated Temporal verification workflow. Repeated
   * requests reuse an active verification; provider credentials never leave the worker.
   *
   * Operation `repositories.verify` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `REPOSITORY_CONNECTION_NOT_FOUND`: The target connection is absent or disconnected. Recovery:
   *   `repositories.list`.
   * - `TEMPORAL_START_FAILED`: Temporal could not start the verification workflow; retry verification.
   *   Recovery: `repositories.verify`.
   *
   * @example Verify the connection
   * ```ts
   * await moreflow.repositoriesVerify({
   *   connectionId: "52000000-0000-4000-8000-000000000101"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  repositoriesVerify(
    input: RepositoriesContractMap["repositories.verify"]['input'],
    options?: RequestOptions
  ): Promise<RepositoriesContractMap["repositories.verify"]['output']>;
}

export const repositoriesMethodEntries: ReadonlyArray<readonly [method: string, operationId: RepositoriesOperationId]> = [
  ["repositoriesCapabilitiesGet", "repositories.capabilities.get"],
  ["repositoriesChangesCancel", "repositories.changes.cancel"],
  ["repositoriesChangesGet", "repositories.changes.get"],
  ["repositoriesChangesList", "repositories.changes.list"],
  ["repositoriesChangesPropose", "repositories.changes.propose"],
  ["repositoriesConnect", "repositories.connect"],
  ["repositoriesDisconnect", "repositories.disconnect"],
  ["repositoriesGet", "repositories.get"],
  ["repositoriesGithubAccessGet", "repositories.github.access.get"],
  ["repositoriesGithubCreate", "repositories.github.create"],
  ["repositoriesGithubInspectionGet", "repositories.github.inspection.get"],
  ["repositoriesGithubInstallationsList", "repositories.github.installations.list"],
  ["repositoriesGithubInstallLinksCreate", "repositories.github.installLinks.create"],
  ["repositoriesGithubList", "repositories.github.list"],
  ["repositoriesList", "repositories.list"],
  ["repositoriesUpdate", "repositories.update"],
  ["repositoriesVerify", "repositories.verify"],
];

export function createRepositoriesModuleClient(invoker: OperationInvoker): RepositoriesModuleClient {
  return {
    capabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("repositories.capabilities.get", input, options) as Promise<RepositoriesContractMap["repositories.capabilities.get"]['output']>;
    },
    changesCancel(input, options) {
      return invoker.invokeOperation("repositories.changes.cancel", input, options) as Promise<RepositoriesContractMap["repositories.changes.cancel"]['output']>;
    },
    changesGet(input, options) {
      return invoker.invokeOperation("repositories.changes.get", input, options) as Promise<RepositoriesContractMap["repositories.changes.get"]['output']>;
    },
    changesList(input = {}, options) {
      return invoker.invokeOperation("repositories.changes.list", input, options) as Promise<RepositoriesContractMap["repositories.changes.list"]['output']>;
    },
    changesPropose(input, options) {
      return invoker.invokeOperation("repositories.changes.propose", input, options) as Promise<RepositoriesContractMap["repositories.changes.propose"]['output']>;
    },
    connect(input, options) {
      return invoker.invokeOperation("repositories.connect", input, options) as Promise<RepositoriesContractMap["repositories.connect"]['output']>;
    },
    disconnect(input, options) {
      return invoker.invokeOperation("repositories.disconnect", input, options) as Promise<RepositoriesContractMap["repositories.disconnect"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("repositories.get", input, options) as Promise<RepositoriesContractMap["repositories.get"]['output']>;
    },
    githubAccessGet(input, options) {
      return invoker.invokeOperation("repositories.github.access.get", input, options) as Promise<RepositoriesContractMap["repositories.github.access.get"]['output']>;
    },
    githubCreate(input, options) {
      return invoker.invokeOperation("repositories.github.create", input, options) as Promise<RepositoriesContractMap["repositories.github.create"]['output']>;
    },
    githubInspectionGet(input, options) {
      return invoker.invokeOperation("repositories.github.inspection.get", input, options) as Promise<RepositoriesContractMap["repositories.github.inspection.get"]['output']>;
    },
    githubInstallationsList(input = {}, options) {
      return invoker.invokeOperation("repositories.github.installations.list", input, options) as Promise<RepositoriesContractMap["repositories.github.installations.list"]['output']>;
    },
    githubInstallLinksCreate(input = {}, options) {
      return invoker.invokeOperation("repositories.github.installLinks.create", input, options) as Promise<RepositoriesContractMap["repositories.github.installLinks.create"]['output']>;
    },
    githubList(input, options) {
      return invoker.invokeOperation("repositories.github.list", input, options) as Promise<RepositoriesContractMap["repositories.github.list"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("repositories.list", input, options) as Promise<RepositoriesContractMap["repositories.list"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("repositories.update", input, options) as Promise<RepositoriesContractMap["repositories.update"]['output']>;
    },
    verify(input, options) {
      return invoker.invokeOperation("repositories.verify", input, options) as Promise<RepositoriesContractMap["repositories.verify"]['output']>;
    },
  };
}
