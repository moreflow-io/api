/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ResearchLeadsCrawlsCreateOutput } from '../shared-types.generated.js';

export type ResearchContractMap = {
  "research.leads.candidateImports.create": {
    input: { jobId: string; candidateIds?: Array<string> | undefined; minimumScore?: number | undefined; } & { confirm?: true | undefined; };
    output: { id: string; jobId: string; created: number; duplicates: number; suppressed: number; ineligible: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND")>;
  };
  "research.leads.candidates.list": {
    input: { jobId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; companyName: string; website: (string) | (null); industry: (string) | (null); country: (string) | (null); employeeCount: (number) | (null); contact: ({ firstName: string; lastName: string; workEmail: (string) | (null); jobTitle: (string) | (null); workPhone: (string) | (null); }) | (null); provenance: { sourceUrls: Array<string>; evidence: string; collectedAt: string; legalBasis: "legitimate_interest_b2b"; }; enrichment: ({ provider: "bright_data"; providerRecordId: (string) | (null); enrichedAt: string; }) | (null); icpScore: (number) | (null); importResult: ({ status: ("created") | ("duplicate") | ("suppressed") | ("ineligible"); clientId: (ApiClientId) | (null); matchedOn: (("email") | ("phone")) | (null); recordedAt: string; }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "research.leads.crawls.create": {
    input: { rootUrl: string; allowedDomains?: Array<string> | undefined; maxDepth?: number | undefined; maxPages?: number | undefined; } & { confirm?: true | undefined; };
    output: ResearchLeadsCrawlsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_URL_INVALID") | ("LEAD_CRAWL_DOMAIN_INVALID") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_CRAWL_FAILED")>;
  };
  "research.leads.enrichments.create": {
    input: { jobId: string; candidateIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: ResearchLeadsCrawlsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CANDIDATES_NOT_FOUND") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_ENRICHMENT_PROVIDER_NOT_CONFIGURED") | ("LEAD_ENRICHMENT_FAILED")>;
  };
  "research.leads.extractions.create": {
    input: { jobId: string; } & { confirm?: true | undefined; };
    output: ResearchLeadsCrawlsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CRAWL_NOT_READY") | ("LEAD_CRAWL_EMPTY") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_EXTRACTION_FAILED")>;
  };
  "research.leads.scores.create": {
    input: { jobId: string; criteria: { industries?: Array<string> | undefined; countries?: Array<string> | undefined; minimumEmployeeCount?: number | undefined; maximumEmployeeCount?: number | undefined; requireWorkEmail?: boolean | undefined; }; } & { confirm?: true | undefined; };
    output: ResearchLeadsCrawlsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CRAWL_CONFLICT")>;
  };
  "research.leads.status.get": {
    input: { jobId: string; };
    output: ResearchLeadsCrawlsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND")>;
  };
  "research.leads.suppressions.delete": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "research.leads.suppressions.list": {
    input: { type?: ("email") | ("domain") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; type: ("email") | ("domain"); value: string; reason: (string) | (null); createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "research.leads.suppressions.update": {
    input: { email?: string | undefined; domain?: string | undefined; reason: string; } & { confirm?: true | undefined; };
    output: { id: string; type: ("email") | ("domain"); value: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_SUPPRESSION_INVALID")>;
  };
  "research.web.pages.get": {
    input: { url: string; maximumCharacters?: number | undefined; };
    output: { id: string; url: string; finalUrl: string; title: (string) | (null); text: string; contentType: string; truncated: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEB_FETCH_URL_REJECTED") | ("WEB_FETCH_UNSUPPORTED_CONTENT_TYPE") | ("WEB_FETCH_FAILED")>;
  };
  "research.web.searchResults.list": {
    input: { query: string; maxResults?: number | undefined; limit?: number | undefined; cursor?: string | undefined; searchDepth?: ("basic") | ("advanced") | undefined; country?: string | undefined; includeAnswer?: boolean | undefined; };
    output: { items: Array<{ title: string; url: string; snippet: string; publishedAt: (string) | (null); score: (number) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEB_SEARCH_PROVIDER_NOT_CONFIGURED") | ("WEB_SEARCH_PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
};

export type ResearchOperationId = keyof ResearchContractMap;

export const researchOperationIds = [
  "research.leads.candidateImports.create",
  "research.leads.candidates.list",
  "research.leads.crawls.create",
  "research.leads.enrichments.create",
  "research.leads.extractions.create",
  "research.leads.scores.create",
  "research.leads.status.get",
  "research.leads.suppressions.delete",
  "research.leads.suppressions.list",
  "research.leads.suppressions.update",
  "research.web.pages.get",
  "research.web.searchResults.list",
] as const satisfies readonly ResearchOperationId[];

export const researchOperationMetadata: Readonly<Record<ResearchOperationId, PublicApiOperationMetadata>> = {
  "research.leads.candidateImports.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "researchLeadsCandidateImportsCreate",
    contractUri: "moreflow://operations/research.leads.candidateImports.create/contract",
    outputSchemaUri: "moreflow://operations/research.leads.candidateImports.create/output-schema",
    errors: declaredErrors("research.leads.candidateImports.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1402])
  },
  "research.leads.candidates.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "researchLeadsCandidatesList",
    contractUri: "moreflow://operations/research.leads.candidates.list/contract",
    outputSchemaUri: "moreflow://operations/research.leads.candidates.list/output-schema",
    errors: declaredErrors("research.leads.candidates.list", [0,1,2,3,4,5,6,7,8,9,10,11,1402,1403])
  },
  "research.leads.crawls.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "researchLeadsCrawlsCreate",
    contractUri: "moreflow://operations/research.leads.crawls.create/contract",
    outputSchemaUri: "moreflow://operations/research.leads.crawls.create/output-schema",
    errors: declaredErrors("research.leads.crawls.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1404,1405,1406,1407])
  },
  "research.leads.enrichments.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "researchLeadsEnrichmentsCreate",
    contractUri: "moreflow://operations/research.leads.enrichments.create/contract",
    outputSchemaUri: "moreflow://operations/research.leads.enrichments.create/output-schema",
    errors: declaredErrors("research.leads.enrichments.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1402,1408,1409,1410,1411])
  },
  "research.leads.extractions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "researchLeadsExtractionsCreate",
    contractUri: "moreflow://operations/research.leads.extractions.create/contract",
    outputSchemaUri: "moreflow://operations/research.leads.extractions.create/output-schema",
    errors: declaredErrors("research.leads.extractions.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1402,1412,1413,1414,1415])
  },
  "research.leads.scores.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "researchLeadsScoresCreate",
    contractUri: "moreflow://operations/research.leads.scores.create/contract",
    outputSchemaUri: "moreflow://operations/research.leads.scores.create/output-schema",
    errors: declaredErrors("research.leads.scores.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1402,1416])
  },
  "research.leads.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "researchLeadsStatusGet",
    contractUri: "moreflow://operations/research.leads.status.get/contract",
    outputSchemaUri: "moreflow://operations/research.leads.status.get/output-schema",
    errors: declaredErrors("research.leads.status.get", [0,1,2,3,4,5,6,7,8,9,10,11,1402])
  },
  "research.leads.suppressions.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "researchLeadsSuppressionsDelete",
    contractUri: "moreflow://operations/research.leads.suppressions.delete/contract",
    outputSchemaUri: "moreflow://operations/research.leads.suppressions.delete/output-schema",
    errors: declaredErrors("research.leads.suppressions.delete", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,1417])
  },
  "research.leads.suppressions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "researchLeadsSuppressionsList",
    contractUri: "moreflow://operations/research.leads.suppressions.list/contract",
    outputSchemaUri: "moreflow://operations/research.leads.suppressions.list/output-schema",
    errors: declaredErrors("research.leads.suppressions.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "research.leads.suppressions.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "researchLeadsSuppressionsUpdate",
    contractUri: "moreflow://operations/research.leads.suppressions.update/contract",
    outputSchemaUri: "moreflow://operations/research.leads.suppressions.update/output-schema",
    errors: declaredErrors("research.leads.suppressions.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1418])
  },
  "research.web.pages.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "researchWebPagesGet",
    contractUri: "moreflow://operations/research.web.pages.get/contract",
    outputSchemaUri: "moreflow://operations/research.web.pages.get/output-schema",
    errors: declaredErrors("research.web.pages.get", [0,1,2,3,4,5,6,7,8,9,10,11,1419,1420,1421])
  },
  "research.web.searchResults.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "researchWebSearchResultsList",
    contractUri: "moreflow://operations/research.web.searchResults.list/contract",
    outputSchemaUri: "moreflow://operations/research.web.searchResults.list/output-schema",
    errors: declaredErrors("research.web.searchResults.list", [0,1,2,3,4,5,6,7,8,9,10,11,1422,1423,598])
  },
};

export interface ResearchModuleClient {
  /**
   * Leads Candidate Imports Create.
   *
   * Creates a CRM client (source website, with the lead-sourcing provenance) for each selected
   * candidate (all, or candidateIds) that has a contact with a work email or phone and an ICP score
   * of at least minimumScore. Skips suppressed emails and domains, and candidates matching an
   * existing client by email or phone. Returns counts of created, duplicates, suppressed and
   * ineligible; requires account membership. Score first with research.leads.scores.create.
   *
   * Operation `research.leads.candidateImports.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
   *   `operations.discovery.get`.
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  researchLeadsCandidateImportsCreate(
    input: ResearchContractMap["research.leads.candidateImports.create"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.candidateImports.create"]['output']>;

  /**
   * Leads Candidates List.
   *
   * Returns extracted B2B lead candidates for a lead-sourcing job with cursor pagination. Fails with
   * LEAD_CRAWL_NOT_FOUND for a job outside the account.
   *
   * Operation `research.leads.candidates.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("research.leads.candidates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  researchLeadsCandidatesList(
    input: ResearchContractMap["research.leads.candidates.list"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.candidates.list"]['output']>;

  /**
   * Leads Crawls Create.
   *
   * Fetches public HTTPS pages breadth-first from rootUrl, staying on its host plus up to 9
   * allowedDomains, honoring robots.txt, and capped at maxDepth (0 to 2, default 1) and maxPages (1
   * to 25, default 10). Returns the jobId with status (completed or failed) and page, candidate and
   * skipped-URL counts; requires account membership. Next call research.leads.extractions.create;
   * LEAD_CRAWL_URL_INVALID or LEAD_CRAWL_DOMAIN_INVALID mean a non-HTTPS root or one outside the
   * allowlist.
   *
   * Operation `research.leads.crawls.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
  researchLeadsCrawlsCreate(
    input: ResearchContractMap["research.leads.crawls.create"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.crawls.create"]['output']>;

  /**
   * Leads Enrichments Create.
   *
   * Looks up the job's candidates (all, or only candidateIds) at the enrichment provider and fills
   * website, industry, country, employee count, work email and job title on the job; it creates no
   * CRM records. Counts one API request in the account usage (no limit); requires account
   * membership. Fails with LEAD_CANDIDATES_NOT_FOUND when nothing matches (run
   * research.leads.extractions.create first), LEAD_ENRICHMENT_PROVIDER_NOT_CONFIGURED, or
   * LEAD_ENRICHMENT_FAILED.
   *
   * Operation `research.leads.enrichments.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
  researchLeadsEnrichmentsCreate(
    input: ResearchContractMap["research.leads.enrichments.create"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.enrichments.create"]['output']>;

  /**
   * Leads Extractions Create.
   *
   * Uses AI to extract up to 100 company and professional-contact candidates from the crawled page
   * text, with source URLs and evidence, and stores them on the job with stable ids (a repeat keeps
   * the ids of unchanged candidates). Counts one AI request in the account usage (no limit);
   * requires account membership. Fails with LEAD_CRAWL_NOT_READY until the crawl completed,
   * LEAD_CRAWL_EMPTY when it fetched no pages, or LEAD_CRAWL_NOT_FOUND. Next:
   * research.leads.enrichments.create or research.leads.scores.create.
   *
   * Operation `research.leads.extractions.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
  researchLeadsExtractionsCreate(
    input: ResearchContractMap["research.leads.extractions.create"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.extractions.create"]['output']>;

  /**
   * Leads Scores Create.
   *
   * Gives every candidate of the job an ICP score from 0 to 100: the share of the given criteria it
   * meets (industry and country match exactly, ignoring case; employee count within the range; a
   * work email when required). Stores the scores on the job; nothing else is inferred. Requires
   * account membership; fails with LEAD_CRAWL_NOT_FOUND. Use the score as minimumScore in
   * research.leads.candidateImports.create.
   *
   * Operation `research.leads.scores.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  researchLeadsScoresCreate(
    input: ResearchContractMap["research.leads.scores.create"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.scores.create"]['output']>;

  /**
   * Leads Status Get.
   *
   * Read-only; requires account membership. Returns the job status (queued, running, succeeded,
   * failed or cancelled), its root URL, and how many pages were crawled, candidates extracted and
   * URLs skipped. Fails with LEAD_CRAWL_NOT_FOUND for a job outside the account; start one with
   * research.leads.crawls.create.
   *
   * Operation `research.leads.status.get` (query, beta, contract v1).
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
  researchLeadsStatusGet(
    input: ResearchContractMap["research.leads.status.get"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.status.get"]['output']>;

  /**
   * Leads Suppressions Delete.
   *
   * Deletes an active lead suppression entry by id so future lead candidate imports no longer skip
   * that email or domain. Fails with LEAD_SUPPRESSION_NOT_FOUND when no active suppression exists
   * for that id.
   *
   * Operation `research.leads.suppressions.delete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
  researchLeadsSuppressionsDelete(
    input: ResearchContractMap["research.leads.suppressions.delete"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.suppressions.delete"]['output']>;

  /**
   * Leads Suppressions List.
   *
   * Returns active email and business domain suppressions that are skipped during
   * research.leads.candidateImports.create. Supports optional filtering by type and cursor
   * pagination.
   *
   * Operation `research.leads.suppressions.list` (query, beta, contract v1).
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
  researchLeadsSuppressionsList(
    input?: ResearchContractMap["research.leads.suppressions.list"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.suppressions.list"]['output']>;

  /**
   * Leads Suppressions Update.
   *
   * Records exactly one of email or domain (normalized) with a reason, so
   * research.leads.candidateImports.create skips any candidate with that work email or website
   * domain. Suppressing the same value again updates the reason. Requires account membership; fails
   * with LEAD_SUPPRESSION_INVALID for a value that does not normalize.
   *
   * Operation `research.leads.suppressions.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
  researchLeadsSuppressionsUpdate(
    input: ResearchContractMap["research.leads.suppressions.update"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.leads.suppressions.update"]['output']>;

  /**
   * Web Pages Get.
   *
   * Fetches one public HTTPS URL and returns its final URL after redirects, title, readable text up
   * to maximumCharacters (default 20000, max 40000), content type, and whether the text was
   * truncated. Requires account membership. Fails with WEB_FETCH_URL_REJECTED for non-public or
   * non-HTTPS URLs, WEB_FETCH_UNSUPPORTED_CONTENT_TYPE, or WEB_FETCH_FAILED; find URLs first with
   * research.web.searchResults.list.
   *
   * Operation `research.web.pages.get` (query, beta, contract v1).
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
  researchWebPagesGet(
    input: ResearchContractMap["research.web.pages.get"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.web.pages.get"]['output']>;

  /**
   * Web Search Results List.
   *
   * Returns up to maxResults (1 to 10, default 5) results with title, URL, snippet, and publish date
   * and score when known, in one page; includeAnswer adds a synthesized answer and searchDepth
   * advanced searches deeper at a higher cost. Requires account membership; wallet accounts are
   * charged per search (a wallet refusal comes back as its own error). Read a result in full with
   * research.web.pages.get. Fails with WEB_SEARCH_PROVIDER_NOT_CONFIGURED or
   * WEB_SEARCH_PROVIDER_ERROR.
   *
   * Operation `research.web.searchResults.list` (query, beta, contract v1).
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
  researchWebSearchResultsList(
    input: ResearchContractMap["research.web.searchResults.list"]['input'],
    options?: RequestOptions
  ): Promise<ResearchContractMap["research.web.searchResults.list"]['output']>;
}

export const researchMethodEntries: ReadonlyArray<readonly [method: string, operationId: ResearchOperationId]> = [
  ["researchLeadsCandidateImportsCreate", "research.leads.candidateImports.create"],
  ["researchLeadsCandidatesList", "research.leads.candidates.list"],
  ["researchLeadsCrawlsCreate", "research.leads.crawls.create"],
  ["researchLeadsEnrichmentsCreate", "research.leads.enrichments.create"],
  ["researchLeadsExtractionsCreate", "research.leads.extractions.create"],
  ["researchLeadsScoresCreate", "research.leads.scores.create"],
  ["researchLeadsStatusGet", "research.leads.status.get"],
  ["researchLeadsSuppressionsDelete", "research.leads.suppressions.delete"],
  ["researchLeadsSuppressionsList", "research.leads.suppressions.list"],
  ["researchLeadsSuppressionsUpdate", "research.leads.suppressions.update"],
  ["researchWebPagesGet", "research.web.pages.get"],
  ["researchWebSearchResultsList", "research.web.searchResults.list"],
];

export function createResearchModuleClient(invoker: OperationInvoker): ResearchModuleClient {
  return {
    researchLeadsCandidateImportsCreate(input, options) {
      return invoker.invokeOperation("research.leads.candidateImports.create", input, options) as Promise<ResearchContractMap["research.leads.candidateImports.create"]['output']>;
    },
    researchLeadsCandidatesList(input, options) {
      return invoker.invokeOperation("research.leads.candidates.list", input, options) as Promise<ResearchContractMap["research.leads.candidates.list"]['output']>;
    },
    researchLeadsCrawlsCreate(input, options) {
      return invoker.invokeOperation("research.leads.crawls.create", input, options) as Promise<ResearchContractMap["research.leads.crawls.create"]['output']>;
    },
    researchLeadsEnrichmentsCreate(input, options) {
      return invoker.invokeOperation("research.leads.enrichments.create", input, options) as Promise<ResearchContractMap["research.leads.enrichments.create"]['output']>;
    },
    researchLeadsExtractionsCreate(input, options) {
      return invoker.invokeOperation("research.leads.extractions.create", input, options) as Promise<ResearchContractMap["research.leads.extractions.create"]['output']>;
    },
    researchLeadsScoresCreate(input, options) {
      return invoker.invokeOperation("research.leads.scores.create", input, options) as Promise<ResearchContractMap["research.leads.scores.create"]['output']>;
    },
    researchLeadsStatusGet(input, options) {
      return invoker.invokeOperation("research.leads.status.get", input, options) as Promise<ResearchContractMap["research.leads.status.get"]['output']>;
    },
    researchLeadsSuppressionsDelete(input, options) {
      return invoker.invokeOperation("research.leads.suppressions.delete", input, options) as Promise<ResearchContractMap["research.leads.suppressions.delete"]['output']>;
    },
    researchLeadsSuppressionsList(input = {}, options) {
      return invoker.invokeOperation("research.leads.suppressions.list", input, options) as Promise<ResearchContractMap["research.leads.suppressions.list"]['output']>;
    },
    researchLeadsSuppressionsUpdate(input, options) {
      return invoker.invokeOperation("research.leads.suppressions.update", input, options) as Promise<ResearchContractMap["research.leads.suppressions.update"]['output']>;
    },
    researchWebPagesGet(input, options) {
      return invoker.invokeOperation("research.web.pages.get", input, options) as Promise<ResearchContractMap["research.web.pages.get"]['output']>;
    },
    researchWebSearchResultsList(input, options) {
      return invoker.invokeOperation("research.web.searchResults.list", input, options) as Promise<ResearchContractMap["research.web.searchResults.list"]['output']>;
    },
  };
}
