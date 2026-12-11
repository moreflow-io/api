import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError } from '../shared-types.generated.js';
export type SearchContractMap = {
    "search.records.search": {
        input: {
            query: string;
            entityTypes?: Array<("client") | ("deal") | ("offer") | ("invoice") | ("contract") | ("meeting") | ("note") | ("message")> | undefined;
            limitPerGroup?: number | undefined;
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<({
                title: string;
                subtitle: (string) | (null);
                matchedField: string;
                client: ({
                    id: string;
                    name: string;
                }) | (null);
                entityType: "client";
                id: string;
                navigationTarget: {
                    type: "client";
                    id: string;
                    clientId: (ApiClientId) | (null);
                };
            }) | ({
                title: string;
                subtitle: (string) | (null);
                matchedField: string;
                client: ({
                    id: string;
                    name: string;
                }) | (null);
                entityType: "deal";
                id: string;
                navigationTarget: {
                    type: "deal";
                    id: string;
                    clientId: (ApiClientId) | (null);
                };
            }) | ({
                title: string;
                subtitle: (string) | (null);
                matchedField: string;
                client: ({
                    id: string;
                    name: string;
                }) | (null);
                entityType: "offer";
                id: string;
                navigationTarget: {
                    type: "offer";
                    id: string;
                    clientId: (ApiClientId) | (null);
                };
            }) | ({
                title: string;
                subtitle: (string) | (null);
                matchedField: string;
                client: ({
                    id: string;
                    name: string;
                }) | (null);
                entityType: "invoice";
                id: string;
                navigationTarget: {
                    type: "invoice";
                    id: string;
                    clientId: (ApiClientId) | (null);
                };
            }) | ({
                title: string;
                subtitle: (string) | (null);
                matchedField: string;
                client: ({
                    id: string;
                    name: string;
                }) | (null);
                entityType: "contract";
                id: string;
                navigationTarget: {
                    type: "contract";
                    id: string;
                    clientId: (ApiClientId) | (null);
                };
            }) | ({
                title: string;
                subtitle: (string) | (null);
                matchedField: string;
                client: ({
                    id: string;
                    name: string;
                }) | (null);
                entityType: "meeting";
                id: string;
                navigationTarget: {
                    type: "meeting";
                    id: string;
                    clientId: (ApiClientId) | (null);
                };
            }) | ({
                title: string;
                subtitle: (string) | (null);
                matchedField: string;
                client: ({
                    id: string;
                    name: string;
                }) | (null);
                entityType: "note";
                id: string;
                navigationTarget: {
                    type: "note";
                    id: string;
                    clientId: (ApiClientId) | (null);
                };
            }) | ({
                title: string;
                subtitle: (string) | (null);
                matchedField: string;
                client: ({
                    id: string;
                    name: string;
                }) | (null);
                entityType: "message";
                id: string;
                navigationTarget: {
                    type: "message";
                    id: string;
                    clientId: (ApiClientId) | (null);
                };
            })>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
};
export type SearchOperationId = keyof SearchContractMap;
export declare const searchOperationIds: readonly ["search.records.search"];
export declare const searchOperationMetadata: Readonly<Record<SearchOperationId, PublicApiOperationMetadata>>;
/** `client.search` and `createSearchClient()`: methods named without the `search` prefix. */
export interface SearchModuleClient {
    /**
     * Search search records.
     *
     * Search clients, deals, offers, invoice numbers, contracts, meetings, sales notes and stored
     * messages in the authenticated account; returns one flat list of typed hits (each carrying
     * entityType, the matching field and a native navigation target) in relevance order within each
     * entity type, at most limitPerGroup hits per type. Read-only. Public credentials also need each
     * searched domain read scope; ungranted entity types are omitted. At most limitPerGroup hits per
     * type are found; page through them with limit and cursor, and narrow with entityTypes or a more
     * specific query to reach further matches.
     *
     * Operation `search.records.search` (query, stable, contract v1).
     * Cursor-paginated: `iterate("search.records.search", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `search.records.search`.
     *
     * @example Find a client and related records
     * ```ts
     * await moreflow.search.recordsSearch({
     *   query: "Müller",
     *   limitPerGroup: 5
     * });
     * ```
     *
     * @example Find invoices by number
     * ```ts
     * await moreflow.search.recordsSearch({
     *   query: "2026",
     *   entityTypes: [
     *     "invoice"
     *   ],
     *   limitPerGroup: 10
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    recordsSearch(input: SearchContractMap["search.records.search"]['input'], options?: RequestOptions): Promise<SearchContractMap["search.records.search"]['output']>;
}
/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface SearchFlatMethods {
    /**
     * Search search records.
     *
     * Search clients, deals, offers, invoice numbers, contracts, meetings, sales notes and stored
     * messages in the authenticated account; returns one flat list of typed hits (each carrying
     * entityType, the matching field and a native navigation target) in relevance order within each
     * entity type, at most limitPerGroup hits per type. Read-only. Public credentials also need each
     * searched domain read scope; ungranted entity types are omitted. At most limitPerGroup hits per
     * type are found; page through them with limit and cursor, and narrow with entityTypes or a more
     * specific query to reach further matches.
     *
     * Operation `search.records.search` (query, stable, contract v1).
     * Cursor-paginated: `iterate("search.records.search", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `search.records.search`.
     *
     * @example Find a client and related records
     * ```ts
     * await moreflow.searchRecordsSearch({
     *   query: "Müller",
     *   limitPerGroup: 5
     * });
     * ```
     *
     * @example Find invoices by number
     * ```ts
     * await moreflow.searchRecordsSearch({
     *   query: "2026",
     *   entityTypes: [
     *     "invoice"
     *   ],
     *   limitPerGroup: 10
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    searchRecordsSearch(input: SearchContractMap["search.records.search"]['input'], options?: RequestOptions): Promise<SearchContractMap["search.records.search"]['output']>;
}
export declare const searchMethodEntries: ReadonlyArray<readonly [method: string, operationId: SearchOperationId]>;
export declare function createSearchModuleClient(invoker: OperationInvoker): SearchModuleClient;
