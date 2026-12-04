import { MoreflowSdkError } from './internal/errors.js';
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
/** One error a public operation declares at design time, with its recovery. */
export type PublicApiDeclaredError = {
    category: ApiErrorCategory;
    code: string;
    when: string;
    recovery?: ApiRecovery;
};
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
    /** Retries for this call; overrides the client's `maxRetries`. */
    maxRetries?: number | undefined;
    /** Timeout per attempt in milliseconds; overrides the client's `timeoutMs`. */
    timeoutMs?: number | undefined;
}
export interface MoreflowApiClientOptions {
    /** Defaults to https://api.moreflow.io; Development is https://dev-api.moreflow.io. */
    baseUrl?: string;
    /** A Moreflow bearer token, including an OAuth access token. */
    token?: string;
    headers?: HeadersInit;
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
export type ApiClientErrorCode = 'NETWORK_ERROR' | 'REQUEST_TIMEOUT' | 'ABORTED' | 'REQUEST_FAILED';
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
    /** The errors the operation declares, for `declaredRecovery`. */
    declaredErrors: readonly PublicApiDeclaredError[];
};
export declare function createIdempotencyKey(): string;
export type MoreflowApiErrorShape = {
    category?: unknown;
    code: string;
    message: string;
    recovery?: ApiRecovery | null | undefined;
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
    get recoverability(): string | undefined;
    /** Seconds to wait before retrying, from `Retry-After` or the error details. */
    get retryAfterSeconds(): number | undefined;
}
/**
 * Sends `POST /operations/<id>` for any operation id: bearer auth, the
 * idempotency key, retries with backoff and structured errors. It knows no
 * operation catalog, so it also reaches operations newer than the caller.
 */
export declare class MoreflowOperationTransport {
    readonly baseUrl: string;
    private readonly token;
    private readonly defaultHeaders;
    private readonly fetchImpl;
    private readonly maxRetries;
    private readonly timeoutMs;
    constructor(options?: MoreflowApiClientOptions);
    /** Builds the error a failed call throws; the generated client narrows it to its typed error. */
    protected createError(input: MoreflowApiErrorInput): MoreflowApiErrorBase;
    callOperation(operationId: string, input: unknown, policy: OperationCallPolicy, options?: RequestOptions): Promise<unknown>;
    private send;
}
