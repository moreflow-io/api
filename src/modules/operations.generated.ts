/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, OperationsDescribeOutputRelatedOperations } from '../shared-types.generated.js';

export type OperationsContractMap = {
  "operations.caller.get": {
    input: Record<string, never>;
    output: { id: string; kind: ("api_token") | ("oauth_grant"); environment: ("live") | ("test"); account: { id: string; name: (string) | (null); mode: ("live") | ("sandbox"); }; grantedScopes: Array<string>; apiToken: ({ label: string; tokenPrefix: string; readOnly: boolean; expiresAt: (string) | (null); }) | (null); oauthGrant: ({ client: { id: string; name: (string) | (null); }; reach: ("account") | ("partner_clients"); connectionId: (string) | (null); }) | (null); user: ({ id: string; name: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "operations.discovery.get": {
    input: { id: string; level?: (1) | (2) | undefined; };
    output: { id: string; stability: (("stable") | ("beta")) | (null); name: string; summary: string; kind: ("query") | ("mutation") | ("job"); effect: (("read") | ("local_reversible_write") | ("bulk_write") | ("external_communication") | ("financial_commitment") | ("provider_administration") | ("irreversible_write")) | (null); bundle: ({ id: string; module: string; access: ("read") | ("write"); }) | (null); audience: ("public") | ("integration") | ("internal"); contractVersion: (number) | (null); deprecated: ({ since: string; sunsetAt: string; successorOperationId: string; }) | (null); description: string; module: string; auth: { mode: ("anonymous") | ("session") | ("integration_token") | ("service") | ("tenant_scoped"); scopes: Array<string>; publicScopes: Array<string>; requestAccountSource: ("actor") | (null); }; requires: Array<string>; sideEffects: Array<string>; agent: ({ effect: ("read") | ("local_reversible_write") | ("bulk_write") | ("external_communication") | ("financial_commitment") | ("provider_administration") | ("irreversible_write"); confirmation: ("never") | ("policy") | ("always"); reversibility: ("not_applicable") | ("reversible") | ("partially_reversible") | ("irreversible"); category: string; discoveryKeywords: Array<string>; presentation: ({ label: { de: string; en: string; }; activity: { de: string; en: string; }; }) | (null); untrustedOutputPaths: Array<string>; readiness: { requirements: Array<string>; recoveryOperationId: (string) | (null); }; producedArtifacts: Array<{ type: string; canonicalDomain: string; resourceIdPath: string; labelPath: (string) | (null); label: string; }>; consumedArtifactTypes: Array<string>; recoveryOperationIds: Array<string>; compensationOperationId: (string) | (null); }) | (null); discovery: { summary: string; level: (0) | (1) | (2); examples: Array<{ name: string; input: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); output: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); }>; }; invocation: { kind: "operation"; transport: "hono"; method: "POST"; path: string; operationId: string; inputMode: "json_body"; }; constraints: { requires: Array<string>; sideEffects: Array<string>; readiness: Array<string>; }; relatedOperations: Array<OperationsDescribeOutputRelatedOperations>; nextOperations: Array<OperationsDescribeOutputRelatedOperations>; errorSchema: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); errors: Array<{ category: ("INVALID_ARGUMENT") | ("UNAUTHENTICATED") | ("PERMISSION_DENIED") | ("NOT_FOUND") | ("ALREADY_EXISTS") | ("ABORTED") | ("FAILED_PRECONDITION") | ("RESOURCE_EXHAUSTED") | ("UNAVAILABLE") | ("INTERNAL"); code: string; when: string; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); }>; sharedSchemas: (Record<string, (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)>) | (null); idempotency: { required: boolean; scope: ("none") | ("tenant") | ("token") | ("operation") | ("resource"); replay: ("same_result") | ("same_job") | ("reject"); }; inputSchema: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); outputSchema: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); callerPolicy: ({ verdict: ("allow") | ("ask") | ("deny"); rule: string; reasons: Array<string>; mayRequireApproval: boolean; recovery: ({ message: string; }) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "operations.discovery.list": {
    input: { module?: string | undefined; query?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; stability: (("stable") | ("beta")) | (null); name: string; summary: string; kind: ("query") | ("mutation") | ("job"); effect: (("read") | ("local_reversible_write") | ("bulk_write") | ("external_communication") | ("financial_commitment") | ("provider_administration") | ("irreversible_write")) | (null); bundle: ({ id: string; module: string; access: ("read") | ("write"); }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "operations.discovery.supportedIds.get": {
    input: Record<string, never>;
    output: { id: string; ids: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "operations.events.list": {
    input: { operationIds?: Array<string> | undefined; afterEventCursor?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; cursor: string; requestId: (string) | (null); operationId: string; type: string; invalidates: Array<string>; occurredAt: string; changes: Array<{ entity: string; id: string; clientId: (ApiClientId) | (null); kind: ("insert") | ("update") | ("delete"); version: (number) | (null); }>; truncated: (boolean) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("INVALID_CURSOR")>;
  };
  "operations.invocations.list": {
    input: { operationId?: string | undefined; transport?: ("http") | ("mcp") | undefined; outcome?: ("succeeded") | ("rejected") | ("failed") | undefined; requestId?: string | undefined; occurredStartAt?: string | undefined; occurredEndAt?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; operationId: string; actorType: ("integration") | ("service"); actorId: string; transport: ("http") | ("mcp"); oauthClientId: (string) | (null); oauthGrantingUserId: (string) | (null); mcpToolName: (string) | (null); confirmationDecision: ("not_required") | ("accepted") | ("rejected"); confirmationMethod: (("explicit_confirm") | ("elicitation")) | (null); outcome: ("succeeded") | ("rejected") | ("failed"); status: number; errorCode: (string) | (null); durationMs: number; requestId: string; occurredAt: string; expiresAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("INVALID_CURSOR")>;
  };
  "operations.modules.list": {
    input: { module?: string | undefined; query?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
};

export type OperationsOperationId = keyof OperationsContractMap;

export const operationsOperationIds = [
  "operations.caller.get",
  "operations.discovery.get",
  "operations.discovery.list",
  "operations.discovery.supportedIds.get",
  "operations.events.list",
  "operations.invocations.list",
  "operations.modules.list",
] as const satisfies readonly OperationsOperationId[];

export const operationsOperationMetadata: Readonly<Record<OperationsOperationId, PublicApiOperationMetadata>> = {
  "operations.caller.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "operationsCallerGet",
    contractUri: "moreflow://operations/operations.caller.get/contract",
    outputSchemaUri: "moreflow://operations/operations.caller.get/output-schema",
    errors: declaredErrors("operations.caller.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "operations.discovery.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "operationsDescribe",
    contractUri: "moreflow://operations/operations.discovery.get/contract",
    outputSchemaUri: "moreflow://operations/operations.discovery.get/output-schema",
    errors: declaredErrors("operations.discovery.get", [1232,1233,1234,1235,1236,1237,7,8,1238,10,11,1239])
  },
  "operations.discovery.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "operationsList",
    contractUri: "moreflow://operations/operations.discovery.list/contract",
    outputSchemaUri: "moreflow://operations/operations.discovery.list/output-schema",
    errors: declaredErrors("operations.discovery.list", [0,1,2,1240,4,5,6,7,8,9,10,11,1241])
  },
  "operations.discovery.supportedIds.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "operationsDiscoverySupportedIdsGet",
    contractUri: "moreflow://operations/operations.discovery.supportedIds.get/contract",
    outputSchemaUri: "moreflow://operations/operations.discovery.supportedIds.get/output-schema",
    errors: declaredErrors("operations.discovery.supportedIds.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "operations.events.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "operationsEventsList",
    contractUri: "moreflow://operations/operations.events.list/contract",
    outputSchemaUri: "moreflow://operations/operations.events.list/output-schema",
    errors: declaredErrors("operations.events.list", [0,2,3,4,5,6,7,8,9,10,11,1242,1243])
  },
  "operations.invocations.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "operationsInvocationsList",
    contractUri: "moreflow://operations/operations.invocations.list/contract",
    outputSchemaUri: "moreflow://operations/operations.invocations.list/output-schema",
    errors: declaredErrors("operations.invocations.list", [0,2,3,4,5,6,7,8,9,10,11,1244,26])
  },
  "operations.modules.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "operationsModulesList",
    contractUri: "moreflow://operations/operations.modules.list/contract",
    outputSchemaUri: "moreflow://operations/operations.modules.list/output-schema",
    errors: declaredErrors("operations.modules.list", [0,1,2,3,4,5,6,7,8,9,10,11,1245])
  },
};

export interface OperationsModuleClient {
  /**
   * Read Calling Credential.
   *
   * Returns the static API token or OAuth grant that made this call: its kind, the account it acts
   * in (with the live or sandbox mode), the deployment environment, its granted scopes and, for an
   * OAuth grant, the client, the reach and the user it acts as. It never returns the secret. Every
   * valid API token and OAuth grant may call it, whatever its scopes; a signed-in session is refused
   * and reads users.current.get instead. Call it before writing to confirm which account a
   * credential acts in.
   *
   * Operation `operations.caller.get` (query, beta, contract v1).
   *
   * @example A static API token asks who it is
   * ```ts
   * await moreflow.operationsCallerGet({});
   * ```
   *
   * @example An OAuth grant of a connected agent asks who it is
   * ```ts
   * await moreflow.operationsCallerGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  operationsCallerGet(
    input?: OperationsContractMap["operations.caller.get"]['input'],
    options?: RequestOptions
  ): Promise<OperationsContractMap["operations.caller.get"]['output']>;

  /**
   * Inspect Operation.
   *
   * Returns the full contract of one public operation: description, auth and required context, side
   * effects, examples, idempotency, declared errors, and JSON schemas for input and output. level 2
   * adds related and next operations. An unknown id fails with NOT_FOUND; find valid ids with
   * operations.discovery.list.
   *
   * Operation `operations.discovery.get` (query, stable, contract v1).
   *
   * @example Load serialized Zod input, output, and error metadata for one backend operation.
   * ```ts
   * await moreflow.operationsDescribe({
   *   id: "id",
   *   level: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  operationsDescribe(
    input: OperationsContractMap["operations.discovery.get"]['input'],
    options?: RequestOptions
  ): Promise<OperationsContractMap["operations.discovery.get"]['output']>;

  /**
   * List Operations.
   *
   * Returns one page of operation summaries visible on the public surface, sorted by id or by
   * relevance when query is set; filter by module from operations.modules.list. Pass nextCursor back
   * as cursor for the next page. Call operations.discovery.get with an id for its input, output and
   * error schemas.
   *
   * Operation `operations.discovery.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("operations.discovery.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The discovery cursor is malformed or expired. Recovery:
   *   `operations.discovery.list`.
   *
   * @example List discoverable backend operation summaries.
   * ```ts
   * await moreflow.operationsList({
   *   module: "module",
   *   query: "query",
   *   cursor: "cursor",
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  operationsList(
    input?: OperationsContractMap["operations.discovery.list"]['input'],
    options?: RequestOptions
  ): Promise<OperationsContractMap["operations.discovery.list"]['output']>;

  /**
   * List Operation IDs.
   *
   * List all currently discoverable backend operation identifiers.
   *
   * Operation `operations.discovery.supportedIds.get` (query, beta, contract v1).
   *
   * @example List discoverable operation ids
   * ```ts
   * await moreflow.operationsDiscoverySupportedIdsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  operationsDiscoverySupportedIdsGet(
    input?: OperationsContractMap["operations.discovery.supportedIds.get"]['input'],
    options?: RequestOptions
  ): Promise<OperationsContractMap["operations.discovery.supportedIds.get"]['output']>;

  /**
   * Returns the operation invalidation events of the last seven days for the authenticated account,
   * optionally filtered by operationIds; integration tokens only see events of operations their
   * scopes grant. accountId must be the authenticated tenant. To resume a sync, pass the last seen
   * event cursor as afterEventCursor; page on with nextCursor as cursor.
   *
   * Operation `operations.events.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("operations.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor or afterEventCursor is malformed, or it is older than the seven-day
   *   replay retention. Recovery: `operations.events.list`.
   *
   * @example Read retained operation events for one authenticated account.
   * ```ts
   * await moreflow.operationsEventsList({
   *   operationIds: [
   *     "operation_id"
   *   ],
   *   afterEventCursor: "after_event_cursor",
   *   cursor: "cursor",
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  operationsEventsList(
    input?: OperationsContractMap["operations.events.list"]['input'],
    options?: RequestOptions
  ): Promise<OperationsContractMap["operations.events.list"]['output']>;

  /**
   * Returns one page of the audited operation calls made by the calling integration token or service
   * principal in its own account, filtered by operationId, transport, outcome, requestId or an
   * occurredAt range. accountId must be the authenticated tenant. Pass nextCursor back as cursor for
   * the next page.
   *
   * Operation `operations.invocations.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("operations.invocations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `operations.invocations.list`.
   *
   * @example Read retained operation invocations for the authenticated machine principal.
   * ```ts
   * await moreflow.operationsInvocationsList({
   *   operationId: "operation_id",
   *   transport: "http",
   *   outcome: "succeeded",
   *   requestId: "request_id",
   *   occurredStartAt: "2026-11-18T09:30:00.000Z",
   *   occurredEndAt: "2026-11-18T09:30:00.000Z",
   *   cursor: "cursor",
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  operationsInvocationsList(
    input?: OperationsContractMap["operations.invocations.list"]['input'],
    options?: RequestOptions
  ): Promise<OperationsContractMap["operations.invocations.list"]['output']>;

  /**
   * List Operation Modules.
   *
   * Returns one page of module ids, sorted alphabetically, that contain at least one public
   * operation; query matches module ids case-insensitively. Pass a module id to
   * operations.discovery.list to list its operations.
   *
   * Operation `operations.modules.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("operations.modules.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The module cursor is malformed or expired. Recovery:
   *   `operations.modules.list`.
   *
   * @example List modules that contain discoverable backend operations.
   * ```ts
   * await moreflow.operationsModulesList({
   *   module: "module",
   *   query: "query",
   *   cursor: "cursor",
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  operationsModulesList(
    input?: OperationsContractMap["operations.modules.list"]['input'],
    options?: RequestOptions
  ): Promise<OperationsContractMap["operations.modules.list"]['output']>;
}

export const operationsMethodEntries: ReadonlyArray<readonly [method: string, operationId: OperationsOperationId]> = [
  ["operationsCallerGet", "operations.caller.get"],
  ["operationsDescribe", "operations.discovery.get"],
  ["operationsList", "operations.discovery.list"],
  ["operationsDiscoverySupportedIdsGet", "operations.discovery.supportedIds.get"],
  ["operationsEventsList", "operations.events.list"],
  ["operationsInvocationsList", "operations.invocations.list"],
  ["operationsModulesList", "operations.modules.list"],
];

export function createOperationsModuleClient(invoker: OperationInvoker): OperationsModuleClient {
  return {
    operationsCallerGet(input = {}, options) {
      return invoker.invokeOperation("operations.caller.get", input, options) as Promise<OperationsContractMap["operations.caller.get"]['output']>;
    },
    operationsDescribe(input, options) {
      return invoker.invokeOperation("operations.discovery.get", input, options) as Promise<OperationsContractMap["operations.discovery.get"]['output']>;
    },
    operationsList(input = {}, options) {
      return invoker.invokeOperation("operations.discovery.list", input, options) as Promise<OperationsContractMap["operations.discovery.list"]['output']>;
    },
    operationsDiscoverySupportedIdsGet(input = {}, options) {
      return invoker.invokeOperation("operations.discovery.supportedIds.get", input, options) as Promise<OperationsContractMap["operations.discovery.supportedIds.get"]['output']>;
    },
    operationsEventsList(input = {}, options) {
      return invoker.invokeOperation("operations.events.list", input, options) as Promise<OperationsContractMap["operations.events.list"]['output']>;
    },
    operationsInvocationsList(input = {}, options) {
      return invoker.invokeOperation("operations.invocations.list", input, options) as Promise<OperationsContractMap["operations.invocations.list"]['output']>;
    },
    operationsModulesList(input = {}, options) {
      return invoker.invokeOperation("operations.modules.list", input, options) as Promise<OperationsContractMap["operations.modules.list"]['output']>;
    },
  };
}
