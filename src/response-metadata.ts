// Published clients keep wire identifiers distinct without depending on the private domain package.
export type ApiWireId<Name extends string> = string & { readonly __domainId?: Name | undefined };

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

function parseJobFollowUp(headers: Headers): JobFollowUp | undefined {
  const encoded = headers.get('x-moreflow-job-follow-up');
  if (!encoded) return undefined;
  try {
    const value: unknown = JSON.parse(decodeURIComponent(encoded));
    if (!value || typeof value !== 'object') return undefined;
    const { operationId, input, targetAccountId, status, terminalStatuses, pollAfterMs } = value as JobFollowUp;
    if (
      typeof operationId !== 'string' ||
      !/^[a-zA-Z][a-zA-Z0-9_.-]*$/u.test(operationId) ||
      !input ||
      typeof input !== 'object' ||
      Array.isArray(input) ||
      (targetAccountId !== undefined && typeof targetAccountId !== 'string') ||
      typeof status !== 'string' ||
      !Array.isArray(terminalStatuses) ||
      !terminalStatuses.length ||
      !terminalStatuses.every((item) => typeof item === 'string') ||
      !Number.isSafeInteger(pollAfterMs) ||
      pollAfterMs < 1000
    )
      return undefined;
    return {
      operationId,
      input,
      status,
      terminalStatuses,
      pollAfterMs,
      ...(targetAccountId ? { targetAccountId } : {}),
    };
  } catch {
    return undefined;
  }
}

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

function text(headers: Headers, name: string): string | undefined {
  const value = headers.get(name)?.trim();
  return value ? value : undefined;
}

type StructuredItem = { name: string | undefined; parameters: Map<string, string> };

/** The first member of a structured-field list: its name (string or token) and parameters. */
function firstStructuredItem(value: string | undefined): StructuredItem | undefined {
  if (value === undefined) return undefined;
  const match = /^\s*("(?:[^"\\]|\\.)*"|[^;,\s]*)\s*((?:;[^;,]*)*)/u.exec(value);
  if (!match) return undefined;
  const rawName = match[1] ?? '';
  const name = rawName.startsWith('"') ? rawName.slice(1, -1).replace(/\\(.)/gu, '$1') : rawName;
  const parameters = new Map<string, string>();
  for (const part of (match[2] ?? '').split(';')) {
    const [key, raw] = part.split('=', 2).map((piece) => piece.trim());
    if (key && raw !== undefined) parameters.set(key.toLowerCase(), raw);
  }
  return { name: name.length > 0 ? name : undefined, parameters };
}

function nonNegativeInteger(value: string | undefined): number | undefined {
  return value !== undefined && /^\d+$/u.test(value) ? Number(value) : undefined;
}

function parseRateLimit(headers: Headers): ApiRateLimitMetadata | undefined {
  const limit = firstStructuredItem(text(headers, 'ratelimit'));
  const policy = firstStructuredItem(text(headers, 'ratelimit-policy'));
  const result: ApiRateLimitMetadata = {};
  const name = policy?.name ?? limit?.name;
  if (name !== undefined) result.policy = name;
  const fields = [
    ['remaining', limit, 'r'],
    ['resetSeconds', limit, 't'],
    ['quota', policy, 'q'],
    ['windowSeconds', policy, 'w'],
  ] as const;
  for (const [key, item, parameter] of fields) {
    const number = nonNegativeInteger(item?.parameters.get(parameter));
    if (number !== undefined) result[key] = number;
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

/** Reads the response metadata from a status and its headers. */
export function parseResponseMetadata(status: number, headers: Headers): ApiResponseMetadata {
  const contractVersion = text(headers, 'x-moreflow-contract-version');
  const accountMode = text(headers, 'x-moreflow-account-mode');
  const simulatedEffectId = text(headers, 'x-moreflow-simulated-effect-id');
  const webUrl = text(headers, 'x-moreflow-web-url');
  return {
    status,
    jobFollowUp: parseJobFollowUp(headers),
    ...(accountMode && { accountMode, sandbox: accountMode === 'sandbox' }),
    ...(text(headers, 'x-moreflow-simulated') === 'true' && { simulated: true }),
    ...(simulatedEffectId && { simulatedEffectId }),
    ...(webUrl && { webUrl }),
    requestId: text(headers, 'x-request-id'),
    traceId: text(headers, 'x-trace-id'),
    contractVersion:
      contractVersion !== undefined && /^\d+$/u.test(contractVersion) ? Number(contractVersion) : undefined,
    idempotencyReplayed: text(headers, 'idempotency-replayed') === 'true',
    deprecation: text(headers, 'deprecation'),
    sunset: text(headers, 'sunset'),
    rateLimit: parseRateLimit(headers),
  };
}
