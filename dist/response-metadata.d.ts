export type ApiWireId<Name extends string> = string & {
    readonly __domainId?: Name | undefined;
};
/**
 * What a successful operation response says besides its body: correlation
 * ids, the contract revision, idempotent replay, lifecycle and rate limit.
 */
/**
 * The limiting bucket of the IETF `RateLimit` / `RateLimit-Policy` fields, e.g.
 * `RateLimit: "caller";r=0;t=41` and `RateLimit-Policy: "caller";q=120;w=60`.
 */
export type ApiRateLimitMetadata = {
    /** The bucket name, e.g. `caller`. */
    policy?: string | undefined;
    /** Requests left in the current window (`r`). */
    remaining?: number | undefined;
    /** Seconds until the window resets (`t`, relative, never a timestamp). */
    resetSeconds?: number | undefined;
    /** Requests allowed per window (`q`). */
    quota?: number | undefined;
    /** Window length in seconds (`w`). */
    windowSeconds?: number | undefined;
};
/** An exact status read in the same account as the original operation. */
export type JobFollowUp = {
    operationId: ApiWireId<'OperationName'>;
    input: Record<string, unknown>;
    targetAccountId?: ApiWireId<'AccountId'>;
    status: string;
    terminalStatuses: string[];
    pollAfterMs: number;
};
/** The metadata of one operation response, parsed from its headers. */
export type ApiResponseMetadata = {
    jobFollowUp?: JobFollowUp | undefined;
    /** The HTTP status of the response. */
    status: number;
    accountMode?: string;
    sandbox?: boolean;
    simulated?: boolean;
    simulatedEffectId?: ApiWireId<'SimulatedEffectId'>;
    webUrl?: string;
    /** `X-Request-Id`: include it when reporting a response to Moreflow support. */
    requestId: string | undefined;
    /** `X-Trace-Id`: the distributed trace of the request. */
    traceId: string | undefined;
    /** `X-Moreflow-Contract-Version`: the contract revision that answered. */
    contractVersion: number | undefined;
    /** `Idempotency-Replayed: true`: the stored result of an earlier call with the same key. */
    idempotencyReplayed: boolean;
    /** `Deprecation`: the date the operation was deprecated; absent while it is current. */
    deprecation: string | undefined;
    /** `Sunset`: the HTTP date after which a deprecated operation may be removed. */
    sunset: string | undefined;
    /** `RateLimit` and `RateLimit-Policy`; undefined when neither yields data. */
    rateLimit: ApiRateLimitMetadata | undefined;
};
/** An operation result together with its response metadata. */
export type OperationCallResponse<Output = unknown> = {
    body: Output;
    metadata: ApiResponseMetadata;
};
/** Reads the response metadata from a status and its headers. */
export declare function parseResponseMetadata(status: number, headers: Headers): ApiResponseMetadata;
