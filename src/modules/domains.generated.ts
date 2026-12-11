// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, DomainsDnsDelegationVerifyOutputZone, DomainsDnsRecordsCreateOutput, DomainsDnsZonesImportOutputEntries } from '../shared-types.generated.js';

export type DomainsContractMap = {
  "domains.dns.delegation.get": {
    input: { zoneId: string; };
    output: { id: string; zoneId: string; domain: string; status: ("pending_delegation") | ("active") | ("moved"); assignedNameservers: Array<string>; originalNameservers: Array<string>; reviewComplete: boolean; blockingWarnings: number; dnssec: ("on") | ("off") | ("unknown"); currentProvider: (string) | (null); instructions: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_REJECTED") | ("DNS_ZONE_EXISTS_AT_PROVIDER")>;
  };
  "domains.dns.delegation.verify": {
    input: { zoneId: string; } & { confirm?: true | undefined; };
    output: { zone: DomainsDnsDelegationVerifyOutputZone; delegated: boolean; lookup: ("ok") | ("failed"); observedNameservers: Array<string>; switchStarted: boolean; missing: Array<string>; extra: Array<string>; providerStatus: ("initializing") | ("pending") | ("active") | ("moved") | ("deactivated") | ("unknown"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_REJECTED") | ("DNS_ZONE_EXISTS_AT_PROVIDER")>;
  };
  "domains.dns.records.create": {
    input: { zoneId: string; record: { type: ("A") | ("AAAA") | ("CNAME") | ("MX") | ("TXT") | ("CAA") | ("SRV") | ("NS"); name: string; content: string; ttlSeconds?: number | undefined; priority?: number | undefined; proxied?: boolean | undefined; comment?: string | undefined; }; confirmMailImpact?: boolean | undefined; } & { confirm?: true | undefined; };
    output: DomainsDnsRecordsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_PROVIDER_REJECTED") | ("DNS_ZONE_EXISTS_AT_PROVIDER") | ("DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION") | ("DNS_RECORD_INVALID") | ("DNS_RECORD_NOT_FOUND")>;
  };
  "domains.dns.records.delete": {
    input: { zoneId: string; recordId: string; confirmMailImpact?: boolean | undefined; } & { confirm?: true | undefined; };
    output: DomainsDnsRecordsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_PROVIDER_REJECTED") | ("DNS_ZONE_EXISTS_AT_PROVIDER") | ("DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION") | ("DNS_RECORD_NOT_FOUND") | ("DNS_RECORD_INVALID")>;
  };
  "domains.dns.records.list": {
    input: { zoneId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; type: ("A") | ("AAAA") | ("CNAME") | ("MX") | ("TXT") | ("CAA") | ("SRV") | ("NS"); name: string; content: string; ttlSeconds: number; priority: (number) | (null); proxied: (boolean) | (null); comment: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_PROVIDER_REJECTED") | ("DNS_ZONE_EXISTS_AT_PROVIDER") | ("INVALID_CURSOR")>;
  };
  "domains.dns.records.update": {
    input: { type?: ("A") | ("AAAA") | ("CNAME") | ("MX") | ("TXT") | ("CAA") | ("SRV") | ("NS") | undefined; name?: string | undefined; content?: string | undefined; ttlSeconds?: number | undefined; priority?: (number) | (null) | undefined; proxied?: (boolean) | (null) | undefined; comment?: (string) | (null) | undefined; zoneId: string; recordId: string; confirmMailImpact?: boolean | undefined; } & { confirm?: true | undefined; };
    output: DomainsDnsRecordsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_PROVIDER_REJECTED") | ("DNS_ZONE_EXISTS_AT_PROVIDER") | ("DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION") | ("DNS_RECORD_NOT_FOUND") | ("DNS_RECORD_INVALID")>;
  };
  "domains.dns.zones.delete": {
    input: { zoneId: string; confirmDomainStopsResolving?: boolean | undefined; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_ZONE_IN_USE") | ("DNS_ZONE_ACTIVE_NEEDS_CONFIRMATION") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_REJECTED") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_ZONE_EXISTS_AT_PROVIDER")>;
  };
  "domains.dns.zones.export": {
    input: { zoneId: string; };
    output: { zoneId: string; domain: string; format: "bind"; zoneFile: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_REJECTED") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_ZONE_EXISTS_AT_PROVIDER")>;
  };
  "domains.dns.zones.get": {
    input: { zoneId: string; };
    output: DomainsDnsDelegationVerifyOutputZone;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND")>;
  };
  "domains.dns.zones.import": {
    input: { domain: string; extraNames?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { zone: DomainsDnsDelegationVerifyOutputZone; review: { domain: string; capturedAt: (string) | (null); complete: boolean; entries: Array<DomainsDnsZonesImportOutputEntries>; warnings: Array<{ code: ("MAIL_RECORD_NOT_CARRIED_OVER") | ("SPF_DEPENDS_ON_APEX_ADDRESS") | ("SPF_DEPENDS_ON_MX") | ("MAIL_HOST_PROXIED") | ("PROXIED_RECORD_CHANGES_ANSWER") | ("LOOKUP_FAILED"); severity: ("blocking") | ("warning") | ("info"); name: string; message: string; }>; counts: { match: number; missingInZone: number; different: number; onlyInZone: number; unverified: number; }; }; carriedOver: number; notCarriedOver: Array<{ name: string; type: ("A") | ("AAAA") | ("CNAME") | ("MX") | ("TXT") | ("CAA") | ("SRV") | ("NS"); content: string; reason: string; }>; recaptured: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_DOMAIN_INVALID") | ("DNS_DOMAIN_MANAGED_ELSEWHERE") | ("DNS_ZONE_EXISTS_AT_PROVIDER") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_PROVIDER_REJECTED") | ("DNS_ZONE_NOT_FOUND")>;
  };
  "domains.dns.zones.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<DomainsDnsDelegationVerifyOutputZone>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "domains.dns.zones.review.get": {
    input: { zoneId: string; };
    output: { domain: string; capturedAt: (string) | (null); complete: boolean; entries: Array<DomainsDnsZonesImportOutputEntries>; warnings: Array<{ code: ("MAIL_RECORD_NOT_CARRIED_OVER") | ("SPF_DEPENDS_ON_APEX_ADDRESS") | ("SPF_DEPENDS_ON_MX") | ("MAIL_HOST_PROXIED") | ("PROXIED_RECORD_CHANGES_ANSWER") | ("LOOKUP_FAILED"); severity: ("blocking") | ("warning") | ("info"); name: string; message: string; }>; counts: { match: number; missingInZone: number; different: number; onlyInZone: number; unverified: number; }; id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DNS_ZONE_NOT_FOUND") | ("DNS_PROVIDER_UNAVAILABLE") | ("DNS_HOSTING_NOT_CONFIGURED") | ("DNS_PROVIDER_REJECTED") | ("DNS_ZONE_EXISTS_AT_PROVIDER")>;
  };
};

export type DomainsOperationId = keyof DomainsContractMap;

export const domainsOperationIds = [
  "domains.dns.delegation.get",
  "domains.dns.delegation.verify",
  "domains.dns.records.create",
  "domains.dns.records.delete",
  "domains.dns.records.list",
  "domains.dns.records.update",
  "domains.dns.zones.delete",
  "domains.dns.zones.export",
  "domains.dns.zones.get",
  "domains.dns.zones.import",
  "domains.dns.zones.list",
  "domains.dns.zones.review.get",
] as const satisfies readonly DomainsOperationId[];

export const domainsOperationMetadata: Readonly<Record<DomainsOperationId, PublicApiOperationMetadata>> = {
  "domains.dns.delegation.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "domainsDnsDelegationGet",
    contractUri: "moreflow://operations/domains.dns.delegation.get/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.delegation.get/output-schema",
    get errors() {
      return declaredErrors("domains.dns.delegation.get", [22,25,16,0,2,3,4,7,8,9,10,11,554,555,556,557,558]);
    }
  },
  "domains.dns.delegation.verify": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "domainsDnsDelegationVerify",
    contractUri: "moreflow://operations/domains.dns.delegation.verify/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.delegation.verify/output-schema",
    get errors() {
      return declaredErrors("domains.dns.delegation.verify", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,554,555,556,557,558]);
    }
  },
  "domains.dns.records.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "domainsDnsRecordsCreate",
    contractUri: "moreflow://operations/domains.dns.records.create/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.records.create/output-schema",
    get errors() {
      return declaredErrors("domains.dns.records.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,554,559,555,557,558,560,561,562]);
    }
  },
  "domains.dns.records.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "domainsDnsRecordsDelete",
    contractUri: "moreflow://operations/domains.dns.records.delete/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.records.delete/output-schema",
    get errors() {
      return declaredErrors("domains.dns.records.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,554,559,555,557,558,560,562,561]);
    }
  },
  "domains.dns.records.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "domainsDnsRecordsList",
    contractUri: "moreflow://operations/domains.dns.records.list/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.records.list/output-schema",
    get errors() {
      return declaredErrors("domains.dns.records.list", [22,25,16,0,2,3,4,7,8,9,10,11,554,559,555,557,558,563]);
    }
  },
  "domains.dns.records.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "domainsDnsRecordsUpdate",
    contractUri: "moreflow://operations/domains.dns.records.update/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.records.update/output-schema",
    get errors() {
      return declaredErrors("domains.dns.records.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,554,559,555,557,558,560,562,564]);
    }
  },
  "domains.dns.zones.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "domainsDnsZonesDelete",
    contractUri: "moreflow://operations/domains.dns.zones.delete/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.zones.delete/output-schema",
    get errors() {
      return declaredErrors("domains.dns.zones.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,554,565,566,556,557,567,558]);
    }
  },
  "domains.dns.zones.export": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "domainsDnsZonesExport",
    contractUri: "moreflow://operations/domains.dns.zones.export/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.zones.export/output-schema",
    get errors() {
      return declaredErrors("domains.dns.zones.export", [22,25,16,0,2,3,4,7,8,9,10,11,554,559,557,567,558]);
    }
  },
  "domains.dns.zones.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "domainsDnsZonesGet",
    contractUri: "moreflow://operations/domains.dns.zones.get/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.zones.get/output-schema",
    get errors() {
      return declaredErrors("domains.dns.zones.get", [22,25,16,0,2,3,4,7,8,9,10,11,554]);
    }
  },
  "domains.dns.zones.import": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "domainsDnsZonesImport",
    contractUri: "moreflow://operations/domains.dns.zones.import/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.zones.import/output-schema",
    get errors() {
      return declaredErrors("domains.dns.zones.import", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,568,569,570,559,571,557,572]);
    }
  },
  "domains.dns.zones.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "domainsDnsZonesList",
    contractUri: "moreflow://operations/domains.dns.zones.list/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.zones.list/output-schema",
    get errors() {
      return declaredErrors("domains.dns.zones.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "domains.dns.zones.review.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "domainsDnsZonesReviewGet",
    contractUri: "moreflow://operations/domains.dns.zones.review.get/contract",
    outputSchemaUri: "moreflow://operations/domains.dns.zones.review.get/output-schema",
    get errors() {
      return declaredErrors("domains.dns.zones.review.get", [22,25,16,0,2,3,4,7,8,9,10,11,554,573,556,557,558]);
    }
  },
};

/** `client.domains` and `createDomainsClient()`: methods named without the `domains` prefix. */
export interface DomainsModuleClient {
  /**
   * Get nameserver instructions.
   *
   * Returns the zone's assigned nameservers (they differ per zone), the previous ones, and whether
   * the review is complete. Switching takes effect within minutes to 48 hours, depending on the
   * registry; verify with domains.dns.delegation.verify.
   *
   * Operation `domains.dns.delegation.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment; an
   *   operator sets them, and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Instructions
   * ```ts
   * await moreflow.domains.dnsDelegationGet({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsDelegationGet(
    input: DomainsContractMap["domains.dns.delegation.get"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.delegation.get"]['output']>;

  /**
   * Verify the nameserver switch.
   *
   * Asks public DNS (DNS over HTTPS) for the domain's NS records and compares them as a set with the
   * assigned nameservers; when they match and the provider has not activated the zone yet, asks the
   * provider to re-check. The zone becomes active when the provider reports it active. Owners and
   * admins only.
   *
   * Operation `domains.dns.delegation.verify` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment; an
   *   operator sets them, and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Verify
   * ```ts
   * await moreflow.domains.dnsDelegationVerify({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsDelegationVerify(
    input: DomainsContractMap["domains.dns.delegation.verify"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.delegation.verify"]['output']>;

  /**
   * Create a DNS record.
   *
   * Validates the value against its type (IPv4 for A, IPv6 for AAAA, host names for CNAME/MX/NS, a
   * priority for MX and SRV), refuses a CNAME next to other records, and creates it unproxied unless
   * proxied is true. Active zones answer with it within seconds. Owners and admins only.
   *
   * Operation `domains.dns.records.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   * - `DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION`: The change touches MX, SPF, DKIM or DMARC, an
   *   address SPF authorizes via "a", or a mail server address; details.mailImpact explains the
   *   effect. Repeat with confirmMailImpact: true after the person confirmed. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_RECORD_INVALID`: The record does not fit its type or the zone (details.fieldViolations).
   *   Recovery: `operations.discovery.get`.
   * - `DNS_RECORD_NOT_FOUND`: The zone has no record with this id. Recovery:
   *   `domains.dns.records.list`.
   *
   * @example Point www at a host
   * ```ts
   * await moreflow.domains.dnsRecordsCreate({
   *   zoneId: "52000000-0000-4000-8000-000000000001",
   *   record: {
   *     type: "CNAME",
   *     name: "www",
   *     content: "sites.example.net",
   *     ttlSeconds: 1
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsRecordsCreate(
    input: DomainsContractMap["domains.dns.records.create"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.records.create"]['output']>;

  /**
   * Delete a DNS record.
   *
   * Returns the deleted record so it can be recreated with domains.dns.records.create. Owners and
   * admins only.
   *
   * Operation `domains.dns.records.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   * - `DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION`: The change touches MX, SPF, DKIM or DMARC, an
   *   address SPF authorizes via "a", or a mail server address; details.mailImpact explains the
   *   effect. Repeat with confirmMailImpact: true after the person confirmed. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_RECORD_NOT_FOUND`: The zone has no record with this id. Recovery:
   *   `domains.dns.records.list`.
   * - `DNS_RECORD_INVALID`: The record does not fit its type or the zone (details.fieldViolations).
   *   Recovery: `operations.discovery.get`.
   *
   * @example Delete a record
   * ```ts
   * await moreflow.domains.dnsRecordsDelete({
   *   zoneId: "52000000-0000-4000-8000-000000000001",
   *   recordId: "rec0001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsRecordsDelete(
    input: DomainsContractMap["domains.dns.records.delete"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.records.delete"]['output']>;

  /**
   * List DNS records.
   *
   * Returns every A, AAAA, CNAME, MX, TXT, CAA, SRV and NS record of the zone with its provider id,
   * TTL, priority and proxy flag. Read-only.
   *
   * Operation `domains.dns.records.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("domains.dns.records.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `domains.dns.records.list`.
   *
   * @example List records
   * ```ts
   * await moreflow.domains.dnsRecordsList({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsRecordsList(
    input: DomainsContractMap["domains.dns.records.list"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.records.list"]['output']>;

  /**
   * Update a DNS record.
   *
   * A merge patch: pass only the fields to change (type, name, content, ttlSeconds, priority,
   * proxied, comment); omitted fields keep their value and null clears priority, proxied or comment.
   * The resulting record gets the same validation as create. Owners and admins only.
   *
   * Operation `domains.dns.records.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   * - `DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION`: The change touches MX, SPF, DKIM or DMARC, an
   *   address SPF authorizes via "a", or a mail server address; details.mailImpact explains the
   *   effect. Repeat with confirmMailImpact: true after the person confirmed. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_RECORD_NOT_FOUND`: The zone has no record with this id. Recovery:
   *   `domains.dns.records.list`.
   * - `DNS_RECORD_INVALID`: The record does not fit its type or the zone. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Change the apex address
   * ```ts
   * await moreflow.domains.dnsRecordsUpdate({
   *   zoneId: "52000000-0000-4000-8000-000000000001",
   *   recordId: "rec0001",
   *   content: "192.0.2.10"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsRecordsUpdate(
    input: DomainsContractMap["domains.dns.records.update"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.records.update"]['output']>;

  /**
   * Delete a managed DNS zone.
   *
   * Deletes the zone at the provider and in moreflow. Before the nameserver switch this simply
   * cancels the import. After it, export the zone first (domains.dns.zones.export) and point the
   * nameservers at the new host. Owners and admins only.
   *
   * Operation `domains.dns.zones.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_ZONE_IN_USE`: A site still uses the domain (details.siteIds); detach the site's domain
   *   first. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_ACTIVE_NEEDS_CONFIRMATION`: The domain still points at moreflow's nameservers.
   *   Recovery: `domains.dns.zones.export`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment; an
   *   operator sets them, and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry in a minute. Recovery:
   *   `domains.dns.zones.delete`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Cancel an import
   * ```ts
   * await moreflow.domains.dnsZonesDelete({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsZonesDelete(
    input: DomainsContractMap["domains.dns.zones.delete"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.delete"]['output']>;

  /**
   * Export a managed DNS zone.
   *
   * Returns every record of the zone in BIND format, which other DNS hosts import. Leaving moreflow:
   * import this file at the new host, switch the nameservers there, then delete the zone with
   * domains.dns.zones.delete.
   *
   * Operation `domains.dns.zones.export` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry in a minute. Recovery:
   *   `domains.dns.zones.export`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Export
   * ```ts
   * await moreflow.domains.dnsZonesExport({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsZonesExport(
    input: DomainsContractMap["domains.dns.zones.export"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.export"]['output']>;

  /**
   * Get a managed DNS zone.
   *
   * Returns the stored zone without asking the provider; domains.dns.delegation.verify refreshes its
   * status.
   *
   * Operation `domains.dns.zones.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   *
   * @example Get a zone
   * ```ts
   * await moreflow.domains.dnsZonesGet({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsZonesGet(
    input: DomainsContractMap["domains.dns.zones.get"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.get"]['output']>;

  /**
   * Import a domain into managed DNS.
   *
   * Creates the domain's zone in moreflow's Cloudflare account, reads what public DNS answers for
   * the domain today (apex A/AAAA/MX/TXT/CAA, www, mail and autodiscover hosts, _dmarc, common DKIM
   * selectors and the ones the domain's current provider generates (Hetzner: default<YYMM>),
   * mail-client SRV records, every name already in the zone and extraNames) over DNS-over-HTTPS, and
   * copies what the zone lacks with proxying off, so answers stay identical. Returns the zone with
   * the nameservers to set at the registrar and the review: one entry per name and type (match,
   * missing_in_zone, different, only_in_zone, unverified) and warnings, for example when SPF
   * authorizes the apex address ("a") and that address changes. Switch nameservers only when
   * review.complete is true. Owners and admins only.
   *
   * Operation `domains.dns.zones.import` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_DOMAIN_INVALID`: domain is not a domain name. Recovery: `domains.dns.zones.import`.
   * - `DNS_DOMAIN_MANAGED_ELSEWHERE`: Another moreflow account manages the domain. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow;
   *   an operator checks it. Recovery: `operations.discovery.get`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `domains.dns.zones.import`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_NOT_FOUND`: The provider no longer has this zone or record. Recovery:
   *   `domains.dns.zones.list`.
   *
   * @example Import a domain
   * ```ts
   * await moreflow.domains.dnsZonesImport({
   *   domain: "example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsZonesImport(
    input: DomainsContractMap["domains.dns.zones.import"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.import"]['output']>;

  /**
   * List managed DNS zones.
   *
   * Each zone has its status (pending_delegation, active, moved), the nameservers assigned to it and
   * the ones it used before. Read-only.
   *
   * Operation `domains.dns.zones.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("domains.dns.zones.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `domains.dns.zones.list`.
   *
   * @example List zones
   * ```ts
   * await moreflow.domains.dnsZonesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsZonesList(
    input?: DomainsContractMap["domains.dns.zones.list"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.list"]['output']>;

  /**
   * Review a managed DNS zone.
   *
   * Reads the zone's records from the provider and compares them with the public DNS captured by
   * domains.dns.zones.import. complete is true when nothing captured is missing or different and no
   * blocking warning remains. To read public DNS again before the switch, call
   * domains.dns.zones.import again.
   *
   * Operation `domains.dns.zones.review.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `domains.dns.zones.review.get`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment; an
   *   operator sets them, and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Review
   * ```ts
   * await moreflow.domains.dnsZonesReviewGet({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dnsZonesReviewGet(
    input: DomainsContractMap["domains.dns.zones.review.get"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.review.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface DomainsFlatMethods {
  /**
   * Get nameserver instructions.
   *
   * Returns the zone's assigned nameservers (they differ per zone), the previous ones, and whether
   * the review is complete. Switching takes effect within minutes to 48 hours, depending on the
   * registry; verify with domains.dns.delegation.verify.
   *
   * Operation `domains.dns.delegation.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment; an
   *   operator sets them, and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Instructions
   * ```ts
   * await moreflow.domainsDnsDelegationGet({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsDelegationGet(
    input: DomainsContractMap["domains.dns.delegation.get"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.delegation.get"]['output']>;

  /**
   * Verify the nameserver switch.
   *
   * Asks public DNS (DNS over HTTPS) for the domain's NS records and compares them as a set with the
   * assigned nameservers; when they match and the provider has not activated the zone yet, asks the
   * provider to re-check. The zone becomes active when the provider reports it active. Owners and
   * admins only.
   *
   * Operation `domains.dns.delegation.verify` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment; an
   *   operator sets them, and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Verify
   * ```ts
   * await moreflow.domainsDnsDelegationVerify({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsDelegationVerify(
    input: DomainsContractMap["domains.dns.delegation.verify"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.delegation.verify"]['output']>;

  /**
   * Create a DNS record.
   *
   * Validates the value against its type (IPv4 for A, IPv6 for AAAA, host names for CNAME/MX/NS, a
   * priority for MX and SRV), refuses a CNAME next to other records, and creates it unproxied unless
   * proxied is true. Active zones answer with it within seconds. Owners and admins only.
   *
   * Operation `domains.dns.records.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   * - `DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION`: The change touches MX, SPF, DKIM or DMARC, an
   *   address SPF authorizes via "a", or a mail server address; details.mailImpact explains the
   *   effect. Repeat with confirmMailImpact: true after the person confirmed. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_RECORD_INVALID`: The record does not fit its type or the zone (details.fieldViolations).
   *   Recovery: `operations.discovery.get`.
   * - `DNS_RECORD_NOT_FOUND`: The zone has no record with this id. Recovery:
   *   `domains.dns.records.list`.
   *
   * @example Point www at a host
   * ```ts
   * await moreflow.domainsDnsRecordsCreate({
   *   zoneId: "52000000-0000-4000-8000-000000000001",
   *   record: {
   *     type: "CNAME",
   *     name: "www",
   *     content: "sites.example.net",
   *     ttlSeconds: 1
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsRecordsCreate(
    input: DomainsContractMap["domains.dns.records.create"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.records.create"]['output']>;

  /**
   * Delete a DNS record.
   *
   * Returns the deleted record so it can be recreated with domains.dns.records.create. Owners and
   * admins only.
   *
   * Operation `domains.dns.records.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   * - `DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION`: The change touches MX, SPF, DKIM or DMARC, an
   *   address SPF authorizes via "a", or a mail server address; details.mailImpact explains the
   *   effect. Repeat with confirmMailImpact: true after the person confirmed. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_RECORD_NOT_FOUND`: The zone has no record with this id. Recovery:
   *   `domains.dns.records.list`.
   * - `DNS_RECORD_INVALID`: The record does not fit its type or the zone (details.fieldViolations).
   *   Recovery: `operations.discovery.get`.
   *
   * @example Delete a record
   * ```ts
   * await moreflow.domainsDnsRecordsDelete({
   *   zoneId: "52000000-0000-4000-8000-000000000001",
   *   recordId: "rec0001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsRecordsDelete(
    input: DomainsContractMap["domains.dns.records.delete"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.records.delete"]['output']>;

  /**
   * List DNS records.
   *
   * Returns every A, AAAA, CNAME, MX, TXT, CAA, SRV and NS record of the zone with its provider id,
   * TTL, priority and proxy flag. Read-only.
   *
   * Operation `domains.dns.records.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("domains.dns.records.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `domains.dns.records.list`.
   *
   * @example List records
   * ```ts
   * await moreflow.domainsDnsRecordsList({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsRecordsList(
    input: DomainsContractMap["domains.dns.records.list"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.records.list"]['output']>;

  /**
   * Update a DNS record.
   *
   * A merge patch: pass only the fields to change (type, name, content, ttlSeconds, priority,
   * proxied, comment); omitted fields keep their value and null clears priority, proxied or comment.
   * The resulting record gets the same validation as create. Owners and admins only.
   *
   * Operation `domains.dns.records.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   * - `DNS_MAIL_RECORD_CHANGE_NEEDS_CONFIRMATION`: The change touches MX, SPF, DKIM or DMARC, an
   *   address SPF authorizes via "a", or a mail server address; details.mailImpact explains the
   *   effect. Repeat with confirmMailImpact: true after the person confirmed. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_RECORD_NOT_FOUND`: The zone has no record with this id. Recovery:
   *   `domains.dns.records.list`.
   * - `DNS_RECORD_INVALID`: The record does not fit its type or the zone. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Change the apex address
   * ```ts
   * await moreflow.domainsDnsRecordsUpdate({
   *   zoneId: "52000000-0000-4000-8000-000000000001",
   *   recordId: "rec0001",
   *   content: "192.0.2.10"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsRecordsUpdate(
    input: DomainsContractMap["domains.dns.records.update"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.records.update"]['output']>;

  /**
   * Delete a managed DNS zone.
   *
   * Deletes the zone at the provider and in moreflow. Before the nameserver switch this simply
   * cancels the import. After it, export the zone first (domains.dns.zones.export) and point the
   * nameservers at the new host. Owners and admins only.
   *
   * Operation `domains.dns.zones.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_ZONE_IN_USE`: A site still uses the domain (details.siteIds); detach the site's domain
   *   first. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_ACTIVE_NEEDS_CONFIRMATION`: The domain still points at moreflow's nameservers.
   *   Recovery: `domains.dns.zones.export`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment; an
   *   operator sets them, and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry in a minute. Recovery:
   *   `domains.dns.zones.delete`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Cancel an import
   * ```ts
   * await moreflow.domainsDnsZonesDelete({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsZonesDelete(
    input: DomainsContractMap["domains.dns.zones.delete"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.delete"]['output']>;

  /**
   * Export a managed DNS zone.
   *
   * Returns every record of the zone in BIND format, which other DNS hosts import. Leaving moreflow:
   * import this file at the new host, switch the nameservers there, then delete the zone with
   * domains.dns.zones.delete.
   *
   * Operation `domains.dns.zones.export` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry in a minute. Recovery:
   *   `domains.dns.zones.export`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Export
   * ```ts
   * await moreflow.domainsDnsZonesExport({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsZonesExport(
    input: DomainsContractMap["domains.dns.zones.export"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.export"]['output']>;

  /**
   * Get a managed DNS zone.
   *
   * Returns the stored zone without asking the provider; domains.dns.delegation.verify refreshes its
   * status.
   *
   * Operation `domains.dns.zones.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   *
   * @example Get a zone
   * ```ts
   * await moreflow.domainsDnsZonesGet({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsZonesGet(
    input: DomainsContractMap["domains.dns.zones.get"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.get"]['output']>;

  /**
   * Import a domain into managed DNS.
   *
   * Creates the domain's zone in moreflow's Cloudflare account, reads what public DNS answers for
   * the domain today (apex A/AAAA/MX/TXT/CAA, www, mail and autodiscover hosts, _dmarc, common DKIM
   * selectors and the ones the domain's current provider generates (Hetzner: default<YYMM>),
   * mail-client SRV records, every name already in the zone and extraNames) over DNS-over-HTTPS, and
   * copies what the zone lacks with proxying off, so answers stay identical. Returns the zone with
   * the nameservers to set at the registrar and the review: one entry per name and type (match,
   * missing_in_zone, different, only_in_zone, unverified) and warnings, for example when SPF
   * authorizes the apex address ("a") and that address changes. Switch nameservers only when
   * review.complete is true. Owners and admins only.
   *
   * Operation `domains.dns.zones.import` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DNS_DOMAIN_INVALID`: domain is not a domain name. Recovery: `domains.dns.zones.import`.
   * - `DNS_DOMAIN_MANAGED_ELSEWHERE`: Another moreflow account manages the domain. Recovery:
   *   `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow;
   *   an operator checks it. Recovery: `operations.discovery.get`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment.
   *   Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `domains.dns.zones.import`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_NOT_FOUND`: The provider no longer has this zone or record. Recovery:
   *   `domains.dns.zones.list`.
   *
   * @example Import a domain
   * ```ts
   * await moreflow.domainsDnsZonesImport({
   *   domain: "example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsZonesImport(
    input: DomainsContractMap["domains.dns.zones.import"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.import"]['output']>;

  /**
   * List managed DNS zones.
   *
   * Each zone has its status (pending_delegation, active, moved), the nameservers assigned to it and
   * the ones it used before. Read-only.
   *
   * Operation `domains.dns.zones.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("domains.dns.zones.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `domains.dns.zones.list`.
   *
   * @example List zones
   * ```ts
   * await moreflow.domainsDnsZonesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsZonesList(
    input?: DomainsContractMap["domains.dns.zones.list"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.list"]['output']>;

  /**
   * Review a managed DNS zone.
   *
   * Reads the zone's records from the provider and compares them with the public DNS captured by
   * domains.dns.zones.import. complete is true when nothing captured is missing or different and no
   * blocking warning remains. To read public DNS again before the switch, call
   * domains.dns.zones.import again.
   *
   * Operation `domains.dns.zones.review.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DNS_ZONE_NOT_FOUND`: The account manages no zone with this id. Recovery:
   *   `domains.dns.zones.list`.
   * - `DNS_PROVIDER_UNAVAILABLE`: Cloudflare did not answer; retry. Recovery:
   *   `domains.dns.zones.review.get`.
   * - `DNS_HOSTING_NOT_CONFIGURED`: The Cloudflare credentials are not set for this deployment; an
   *   operator sets them, and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_PROVIDER_REJECTED`: The DNS provider refused the request; the message carries its reason
   *   and nothing was changed. Recovery: `operations.discovery.get`.
   * - `DNS_ZONE_EXISTS_AT_PROVIDER`: The provider account already hosts the domain outside moreflow's
   *   records; an operator must check the provider account. Recovery: `domains.dns.zones.list`.
   *
   * @example Review
   * ```ts
   * await moreflow.domainsDnsZonesReviewGet({
   *   zoneId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainsDnsZonesReviewGet(
    input: DomainsContractMap["domains.dns.zones.review.get"]['input'],
    options?: RequestOptions
  ): Promise<DomainsContractMap["domains.dns.zones.review.get"]['output']>;
}

export const domainsMethodEntries: ReadonlyArray<readonly [method: string, operationId: DomainsOperationId]> = [
  ["domainsDnsDelegationGet", "domains.dns.delegation.get"],
  ["domainsDnsDelegationVerify", "domains.dns.delegation.verify"],
  ["domainsDnsRecordsCreate", "domains.dns.records.create"],
  ["domainsDnsRecordsDelete", "domains.dns.records.delete"],
  ["domainsDnsRecordsList", "domains.dns.records.list"],
  ["domainsDnsRecordsUpdate", "domains.dns.records.update"],
  ["domainsDnsZonesDelete", "domains.dns.zones.delete"],
  ["domainsDnsZonesExport", "domains.dns.zones.export"],
  ["domainsDnsZonesGet", "domains.dns.zones.get"],
  ["domainsDnsZonesImport", "domains.dns.zones.import"],
  ["domainsDnsZonesList", "domains.dns.zones.list"],
  ["domainsDnsZonesReviewGet", "domains.dns.zones.review.get"],
];

export function createDomainsModuleClient(invoker: OperationInvoker): DomainsModuleClient {
  return {
    dnsDelegationGet(input, options) {
      return invoker.invokeOperation("domains.dns.delegation.get", input, options) as Promise<DomainsContractMap["domains.dns.delegation.get"]['output']>;
    },
    dnsDelegationVerify(input, options) {
      return invoker.invokeOperation("domains.dns.delegation.verify", input, options) as Promise<DomainsContractMap["domains.dns.delegation.verify"]['output']>;
    },
    dnsRecordsCreate(input, options) {
      return invoker.invokeOperation("domains.dns.records.create", input, options) as Promise<DomainsContractMap["domains.dns.records.create"]['output']>;
    },
    dnsRecordsDelete(input, options) {
      return invoker.invokeOperation("domains.dns.records.delete", input, options) as Promise<DomainsContractMap["domains.dns.records.delete"]['output']>;
    },
    dnsRecordsList(input, options) {
      return invoker.invokeOperation("domains.dns.records.list", input, options) as Promise<DomainsContractMap["domains.dns.records.list"]['output']>;
    },
    dnsRecordsUpdate(input, options) {
      return invoker.invokeOperation("domains.dns.records.update", input, options) as Promise<DomainsContractMap["domains.dns.records.update"]['output']>;
    },
    dnsZonesDelete(input, options) {
      return invoker.invokeOperation("domains.dns.zones.delete", input, options) as Promise<DomainsContractMap["domains.dns.zones.delete"]['output']>;
    },
    dnsZonesExport(input, options) {
      return invoker.invokeOperation("domains.dns.zones.export", input, options) as Promise<DomainsContractMap["domains.dns.zones.export"]['output']>;
    },
    dnsZonesGet(input, options) {
      return invoker.invokeOperation("domains.dns.zones.get", input, options) as Promise<DomainsContractMap["domains.dns.zones.get"]['output']>;
    },
    dnsZonesImport(input, options) {
      return invoker.invokeOperation("domains.dns.zones.import", input, options) as Promise<DomainsContractMap["domains.dns.zones.import"]['output']>;
    },
    dnsZonesList(input = {}, options) {
      return invoker.invokeOperation("domains.dns.zones.list", input, options) as Promise<DomainsContractMap["domains.dns.zones.list"]['output']>;
    },
    dnsZonesReviewGet(input, options) {
      return invoker.invokeOperation("domains.dns.zones.review.get", input, options) as Promise<DomainsContractMap["domains.dns.zones.review.get"]['output']>;
    },
  };
}
