import { type ApiFieldViolation } from './field-violations.js';
import { MoreflowSdkError } from './internal/errors.js';
import { type ApiNextAction } from './next-action.js';
import { type OperationCursorPage } from './pagination.js';
import { type OperationCallResponse } from './response-metadata.js';
export type { ApiNextAction } from './next-action.js';
export type { OperationCursorPage } from './pagination.js';
export { type ApiRateLimitMetadata, type ApiResponseMetadata, type OperationCallResponse, parseResponseMetadata } from './response-metadata.js';
export type ApiJsonPrimitive = string | number | boolean | null;
export type ApiJsonValue = ApiJsonPrimitive | ApiJsonValue[] | {
    [key: string]: ApiJsonValue;
};
export type ApiJsonObject = {
    [key: string]: ApiJsonValue;
};
export declare const apiErrorCategories: readonly ['INVALID_ARGUMENT', 'UNAUTHENTICATED', 'PERMISSION_DENIED', 'NOT_FOUND', 'ALREADY_EXISTS', 'FAILED_PRECONDITION', 'ABORTED', 'RESOURCE_EXHAUSTED', 'UNAVAILABLE', 'INTERNAL'];
export type ApiErrorCategory = (typeof apiErrorCategories)[number];
export type ApiRecovery = {
    operation: string;
    args?: ApiJsonObject | undefined;
    requiredFields?: string[] | undefined;
};
/** One error a public operation declares at design time, with its recovery or next action. */
export type PublicApiDeclaredError = {
    category: ApiErrorCategory;
    code: string;
    when: string;
    recovery?: ApiRecovery;
    nextAction?: ApiNextAction;
};
/** The header that names the client account a partner credential acts in. */
export declare const targetAccountHeader = "x-moreflow-account-id";
export interface FetchLike {
    (input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}
export interface RequestOptions {
    headers?: HeadersInit;
    /** Cancels the request, including a pending retry delay. */
    signal?: AbortSignal;
    /**
     * Sent as the `Idempotency-Key` header, the only idempotency input; the
     * key never travels in the JSON body. When
     * an operation's contract requires a key and none is given, the client
     * generates one and reuses it for its own retries; pass your own key to make
     * a retry from your side replay the stored result instead of repeating it.
     */
    idempotencyKey?: string | undefined;
    /**
     * The token of an approved agent action, sent in the `x-moreflow-agent-approval`
     * header. Pass `error.agentApproval.approvalToken` from a `CONFIRMATION_REQUIRED`
     * error once the person approved, together with the same input and
     * `idempotencyKey`. Blank values are ignored.
     */
    approvalToken?: string | undefined;
    /**
     * The client account a partner credential (an OAuth `partner_clients` grant)
     * acts in, sent as the `x-moreflow-account-id` header; overrides the
     * client's `targetAccountId`. Omit it to act in the credential's own account.
     */
    targetAccountId?: string | undefined;
    /** Retries for this call; overrides the client's `maxRetries`. */
    maxRetries?: number | undefined;
    /** Timeout per attempt in milliseconds; overrides the client's `timeoutMs`. */
    timeoutMs?: number | undefined;
}
/** The header an OAuth agent sends the token of an approved action in. */
export declare const agentApprovalHeader = "x-moreflow-agent-approval";
/**
 * What a `CONFIRMATION_REQUIRED` error of an approval-gated agent write carries:
 * ask the person to approve at `reviewUrl` (or the app-relative `reviewPath`),
 * then retry the same input with `idempotencyKey` and `approvalToken`.
 */
export interface AgentApprovalDetails {
    approvalToken: string;
    approvalId: string | undefined;
    idempotencyKey: string | undefined;
    /** `pending` until the person approves, `approved` while it waits for its retry. */
    state: string | undefined;
    /** ISO timestamp after which the approval can no longer be used. */
    expiresAt: string | undefined;
    /** Absolute review link; absent when the server has no public app origin. */
    reviewUrl: string | undefined;
    /** App-relative review path, the fallback for `reviewUrl`. */
    reviewPath: string | undefined;
}
/**
 * Returns the bearer token for the next attempt, so a long-running caller can
 * refresh an expiring OAuth access token between pages and retries.
 */
export type ApiTokenProvider = () => string | undefined | Promise<string | undefined>;
export interface MoreflowApiClientOptions {
    /** Defaults to https://api.moreflow.io; Development is https://dev-api.moreflow.io. */
    baseUrl?: string;
    /**
     * A Moreflow bearer token, including an OAuth access token, or a function
     * resolved before every attempt that returns the current token.
     */
    token?: string | ApiTokenProvider | undefined;
    headers?: HeadersInit;
    /**
     * The client account a partner credential (an OAuth `partner_clients` grant)
     * acts in on every call, sent as the `x-moreflow-account-id` header.
     */
    targetAccountId?: string | undefined;
    fetchImpl?: FetchLike;
    /**
     * Retries after a 429, a 5xx, `IDEMPOTENCY_IN_PROGRESS`, a timeout or a
     * network failure, with exponential backoff that honours `Retry-After`.
     * Writes without a required idempotency key retry only after a 429, which
     * the API answers before running the operation. Defaults to 2; 0 disables.
     */
    maxRetries?: number | undefined;
    /** Timeout per attempt in milliseconds. Defaults to no timeout. */
    timeoutMs?: number | undefined;
}
/** Codes the client itself reports when the API returned no structured error. */
export type ApiClientErrorCode = 'NETWORK_ERROR' | 'REQUEST_TIMEOUT' | 'ABORTED' | 'REQUEST_FAILED' | 'INVALID_RESPONSE'
/** `iterate` was asked to page an operation that does not return `{ items, nextCursor }`. */
 | 'NOT_PAGINATED' | 'UNSAFE_BASE_URL';
/** The error a request failure carries when no API error body was received. */
export type ApiClientError = {
    category: ApiErrorCategory;
    code: ApiClientErrorCode;
    message: string;
    recovery: null;
    details: {
        statusCode?: number;
    };
    requestId?: string | undefined;
};
/**
 * What the transport must know about one call, since it holds no operation
 * catalog: the generated client derives it from the bundled contract, and a
 * caller without a catalog states it.
 */
export type OperationCallPolicy = {
    /** Generate an `Idempotency-Key` when the caller supplied none. */
    idempotencyRequired: boolean;
    /**
     * Whether a transient failure may be sent again: true for a read, and for a
     * write the server deduplicates by its idempotency key.
     */
    replaySafe: boolean;
    /**
     * The errors the operation declares, for `declaredRecovery`. Read only when
     * a call fails, so a getter may parse them lazily.
     */
    readonly declaredErrors: readonly PublicApiDeclaredError[];
};
/** A v4 UUID idempotency key from Web Crypto; throws when Web Crypto is unavailable. */
export declare function createIdempotencyKey(): string;
export type MoreflowApiErrorShape = {
    category?: unknown;
    code: string;
    message: string;
    recovery?: ApiRecovery | null | undefined;
    nextAction?: ApiNextAction | undefined;
    details?: Record<string, unknown>;
    requestId?: string | undefined;
};
/** What a failed call knows when it builds its error. */
export type MoreflowApiErrorInput<Id extends string = string, ErrorBody extends MoreflowApiErrorShape = MoreflowApiErrorShape> = {
    operationId: Id;
    status?: number | undefined;
    error: ErrorBody;
    response?: Response;
    responseBody?: unknown;
    cause?: unknown;
    declaredErrors?: readonly PublicApiDeclaredError[];
};
export declare class MoreflowApiErrorBase<Id extends string = string, ErrorBody extends MoreflowApiErrorShape = MoreflowApiErrorShape, ErrorCode extends string = ErrorBody['code']> extends MoreflowSdkError<ErrorCode> {
    readonly code: ErrorCode;
    readonly recovery: ApiRecovery | undefined;
    readonly operationId: Id;
    readonly error: ErrorBody;
    readonly response: Response | undefined;
    private readonly declaredErrorsForOperation;
    constructor(input: MoreflowApiErrorInput<Id, ErrorBody>);
    get category(): ApiErrorCategory;
    /**
     * The recovery to follow: the runtime error's own recovery when the server
     * sent one, otherwise the recovery the operation contract declares for this
     * error code, so a caller always has a navigational next step.
     */
    get declaredRecovery(): ApiRecovery | undefined;
    /**
     * The next step for an error no operation recovers (`recovery` is then
     * absent): the runtime error's own `nextAction`, otherwise the one the
     * operation contract declares for this error code.
     */
    get nextAction(): ApiNextAction | undefined;
    /**
     * The fields the request got wrong, from `details.fieldViolations`; empty
     * when the error names none (every non-validation error).
     */
    get fieldViolations(): readonly ApiFieldViolation[];
    get recoverability(): string | undefined;
    /** The approval to ask for and retry with, on a `CONFIRMATION_REQUIRED` error that carries an approval token. */
    get agentApproval(): AgentApprovalDetails | undefined;
    /** Seconds to wait before retrying, from `Retry-After` or the error details. */
    get retryAfterSeconds(): number | undefined;
}
/**
 * Narrows a caught value to the error of one operation. It recognizes errors by
 * the shared Moreflow brand, so it holds for the root client, every
 * `@moreflow/api/<module>` client and duplicate copies of the package.
 */
export declare function isOperationError<Id extends string>(error: unknown, operationId: Id): error is MoreflowApiErrorBase<Id>;
/** The production API; the only host a live (`mfo_live_…`) token is sent to. */
export declare const productionApiBaseUrl = "https://api.moreflow.io";
/** A base URL without surrounding whitespace or trailing slashes. */
export declare function normalizeBaseUrl(baseUrl: string): string;
/**
 * Why a credential may not be sent to this base URL, or undefined when it may:
 * it must use https, or plain http to a loopback host.
 */
export declare function unsafeBaseUrlReason(baseUrl: string): string | undefined;
/**
 * Why this token may not be sent to this base URL, or undefined when it may.
 * A Moreflow API token names its environment (`mfo_live_…` or `mfo_test_…`):
 * a live token goes only to the production API and a test token never does.
 */
export declare function tokenEnvironmentMismatchReason(token: string, baseUrl: string): string | undefined;
/**
 * Sends `POST /operations/<id>` for any operation id: bearer auth, the
 * idempotency key, retries with backoff and structured errors. It knows no
 * operation catalog, so it also reaches operations newer than the caller.
 */
export declare class MoreflowOperationTransport {
    readonly baseUrl: string;
    private readonly token;
    private readonly defaultHeaders;
    private readonly targetAccountId;
    private readonly fetchImpl;
    private readonly maxRetries;
    private readonly timeoutMs;
    /** `baseUrl: ''` with a custom fetchImpl: the fetchImpl resolves the relative URL to a trusted origin. */
    private readonly relativeWithCustomFetch;
    constructor(options?: MoreflowApiClientOptions);
    /** Builds the error a failed call throws; the generated client narrows it to its typed error. */
    protected createError(input: MoreflowApiErrorInput): MoreflowApiErrorBase;
    /** Calls an operation and returns its parsed body; `callOperationWithMetadata` also returns the response metadata. */
    callOperation(operationId: string, input: unknown, policy: OperationCallPolicy, options?: RequestOptions): Promise<unknown>;
    /**
     * Calls an operation and returns its parsed body with the metadata of the
     * response that answered: request and trace ids, contract version,
     * idempotent replay, deprecation, sunset and rate limit.
     */
    callOperationWithMetadata(operationId: string, input: unknown, policy: OperationCallPolicy, options?: RequestOptions): Promise<OperationCallResponse<unknown>>;
    /**
     * Yields every page of a cursor-paginated operation with its response
     * metadata, following `nextCursor` from `input.cursor` (or the first page).
     * A page that is not `{ items, nextCursor }` fails with `NOT_PAGINATED`, and
     * a repeated cursor with `INVALID_RESPONSE` instead of looping forever.
     */
    iterateOperationPagesWithMetadata(operationId: string, input: Record<string, unknown>, policy: OperationCallPolicy, options?: RequestOptions): AsyncGenerator<OperationCallResponse<OperationCursorPage>, void, undefined>;
    /** Yields every page of a cursor-paginated operation; see `iterateOperationPagesWithMetadata`. */
    iterateOperationPages(operationId: string, input: Record<string, unknown>, policy: OperationCallPolicy, options?: RequestOptions): AsyncGenerator<OperationCursorPage, void, undefined>;
    /** Yields every item of a cursor-paginated operation across all pages. */
    iterateOperation(operationId: string, input: Record<string, unknown>, policy: OperationCallPolicy, options?: RequestOptions): AsyncGenerator<unknown, void, undefined>;
    /**
     * Why the credential of this request may not go to the base URL. Checked
     * before every call, so no request leaves with a credential for the wrong
     * host. A relative base URL with a custom fetchImpl skips only the URL check.
     */
    private credentialRefusal;
    private send;
}
