import { MoreflowSdkError, operationErrorInit } from './internal/errors.js';
import { isRecord } from './internal/values.js';

export type ApiJsonPrimitive = string | number | boolean | null;
export type ApiJsonValue = ApiJsonPrimitive | ApiJsonValue[] | { [key: string]: ApiJsonValue };
export type ApiJsonObject = { [key: string]: ApiJsonValue };

export const apiErrorCategories = [
  'INVALID_ARGUMENT',
  'UNAUTHENTICATED',
  'PERMISSION_DENIED',
  'NOT_FOUND',
  'ALREADY_EXISTS',
  'FAILED_PRECONDITION',
  'ABORTED',
  'RESOURCE_EXHAUSTED',
  'UNAVAILABLE',
  'INTERNAL'
] as const;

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
export type ApiClientErrorCode =
  | 'NETWORK_ERROR'
  | 'REQUEST_TIMEOUT'
  | 'ABORTED'
  | 'REQUEST_FAILED';

/** The error a request failure carries when no API error body was received. */
export type ApiClientError = {
  category: ApiErrorCategory;
  code: ApiClientErrorCode;
  message: string;
  recovery: null;
  details: { statusCode?: number };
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

export function createIdempotencyKey(): string {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi?.randomUUID) return cryptoApi.randomUUID();
  if (!cryptoApi?.getRandomValues) {
    throw new Error('The Moreflow API client requires Web Crypto to create an idempotency key.');
  }
  const bytes = cryptoApi.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] ?? 0) & 0x0f;
  bytes[6] = (bytes[6] ?? 0) | 0x40;
  bytes[8] = (bytes[8] ?? 0) & 0x3f;
  bytes[8] = (bytes[8] ?? 0) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0'));
  return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10).join('')}`;
}

function isStructuredError(value: unknown): boolean {
  return (
    isRecord(value) &&
    isRecord(value.error) &&
    typeof value.error.code === 'string' &&
    typeof value.error.message === 'string' &&
    (value.success === false || (Object.keys(value).length === 1 && Object.hasOwn(value, 'error')))
  );
}

function isApiErrorCategory(value: unknown): value is ApiErrorCategory {
  return typeof value === 'string' && (apiErrorCategories as readonly string[]).includes(value);
}

function statusCategory(status: number): ApiErrorCategory {
  if (status === 400 || status === 422) return 'INVALID_ARGUMENT';
  if (status === 401) return 'UNAUTHENTICATED';
  if (status === 403) return 'PERMISSION_DENIED';
  if (status === 404) return 'NOT_FOUND';
  if (status === 409) return 'ABORTED';
  if (status === 429) return 'RESOURCE_EXHAUSTED';
  if (status === 502 || status === 503 || status === 504) return 'UNAVAILABLE';
  return status >= 500 ? 'INTERNAL' : 'FAILED_PRECONDITION';
}

function clientError(code: ApiClientErrorCode, message: string, status?: number): ApiClientError {
  const category: ApiErrorCategory =
    code === 'ABORTED'
      ? 'ABORTED'
      : code === 'NETWORK_ERROR' || code === 'REQUEST_TIMEOUT'
        ? 'UNAVAILABLE'
        : statusCategory(status ?? 500);
  return { category, code, message, recovery: null, details: status === undefined ? {} : { statusCode: status } };
}

function errorFromBody(value: unknown, status: number): Record<string, unknown> | ApiClientError {
  if (isRecord(value) && isRecord(value.error)) return value.error;
  return clientError(
    'REQUEST_FAILED',
    'The Moreflow API returned an error without a structured error body.',
    status
  );
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (text.trim().length === 0) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

export type MoreflowApiErrorShape = {
  category?: unknown;
  code: string;
  message: string;
  recovery?: ApiRecovery | null | undefined;
  details?: Record<string, unknown>;
  requestId?: string | undefined;
};

/** What a failed call knows when it builds its error. */
export type MoreflowApiErrorInput<
  Id extends string = string,
  ErrorBody extends MoreflowApiErrorShape = MoreflowApiErrorShape
> = {
  operationId: Id;
  status?: number | undefined;
  error: ErrorBody;
  response?: Response;
  responseBody?: unknown;
  cause?: unknown;
  declaredErrors?: readonly PublicApiDeclaredError[];
};

export class MoreflowApiErrorBase<
  Id extends string = string,
  ErrorBody extends MoreflowApiErrorShape = MoreflowApiErrorShape,
  ErrorCode extends string = ErrorBody['code']
> extends MoreflowSdkError<ErrorCode> {
  override readonly code: ErrorCode;
  override readonly recovery: ApiRecovery | undefined;
  readonly operationId: Id;
  readonly error: ErrorBody;
  readonly response: Response | undefined;
  private readonly declaredErrorsForOperation: readonly PublicApiDeclaredError[];

  constructor(input: MoreflowApiErrorInput<Id, ErrorBody>) {
    const init = operationErrorInit({
      responseBody: { error: input.error },
      status: input.status,
      fallbackMessage: 'The Moreflow API request failed',
      cause: input.cause
    });
    super({
      ...init,
      responseBody: input.responseBody,
      retryable: input.error.code === 'REQUEST_TIMEOUT' || init.retryable,
      requestId: init.requestId ?? input.response?.headers.get('x-request-id') ?? undefined
    });
    this.code = input.error.code as ErrorCode;
    const recovery = input.error.recovery;
    this.recovery = recovery
      ? {
          operation: recovery.operation,
          ...(recovery.args !== undefined ? { args: recovery.args } : {}),
          ...(recovery.requiredFields !== undefined ? { requiredFields: recovery.requiredFields } : {})
        }
      : undefined;
    this.name = 'MoreflowApiError';
    this.operationId = input.operationId;
    this.error = input.error;
    this.response = input.response;
    this.declaredErrorsForOperation = input.declaredErrors ?? [];
  }

  get category(): ApiErrorCategory {
    const category: unknown = this.error.category;
    return isApiErrorCategory(category) ? category : 'INTERNAL';
  }

  /**
   * The recovery to follow: the runtime error's own recovery when the server
   * sent one, otherwise the recovery the operation contract declares for this
   * error code, so a caller always has a navigational next step.
   */
  get declaredRecovery(): ApiRecovery | undefined {
    if (this.recovery) return this.recovery;
    return this.declaredErrorsForOperation.find((declared) => declared.code === this.code)?.recovery;
  }

  get recoverability(): string | undefined {
    const recoverability = (this.error as unknown as Record<string, unknown>).recoverability;
    return typeof recoverability === 'string' ? recoverability : undefined;
  }

  /** Seconds to wait before retrying, from `Retry-After` or the error details. */
  get retryAfterSeconds(): number | undefined {
    const header = this.response?.headers.get('retry-after')?.trim();
    if (header) {
      if (/^\d+$/u.test(header)) return Number(header);
      const date = Date.parse(header);
      if (!Number.isNaN(date)) return Math.max(0, Math.ceil((date - Date.now()) / 1000));
    }
    const seconds = this.details.retryAfterSeconds;
    return typeof seconds === 'number' && Number.isFinite(seconds) && seconds >= 0 ? seconds : undefined;
  }
}

const defaultBaseUrl = 'https://api.moreflow.io';
const defaultMaxRetries = 2;
const baseRetryDelayMs = 500;
/** A longer server-requested wait is returned to the caller instead of slept through. */
const maxRetryDelayMs = 60_000;

function nonEmptyKey(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

function retryCount(value: number | undefined): number {
  if (value === undefined) return defaultMaxRetries;
  if (!Number.isInteger(value) || value < 0) throw new Error('maxRetries must be a non-negative integer.');
  return value;
}

/**
 * Resolves the one key a request and its retries share, and keeps it out of
 * the JSON body: the Idempotency-Key header is the only idempotency input.
 */
function idempotentBody(
  idempotencyRequired: boolean,
  input: unknown,
  explicitKey: string | undefined,
  headerKey: string | null
): { body: unknown; idempotencyKey: string | undefined } {
  const fields = isRecord(input) ? { ...input } : undefined;
  const idempotencyKey =
    nonEmptyKey(explicitKey) ??
    nonEmptyKey(fields?.idempotencyKey) ??
    nonEmptyKey(headerKey) ??
    (idempotencyRequired ? createIdempotencyKey() : undefined);
  if (!fields) return { body: input, idempotencyKey };
  delete fields.idempotencyKey;
  return { body: fields, idempotencyKey };
}

function combineSignals(signals: ReadonlyArray<AbortSignal | undefined>): AbortSignal | undefined {
  const active = signals.filter((signal): signal is AbortSignal => signal !== undefined);
  if (active.length <= 1) return active[0];
  if (typeof AbortSignal.any === 'function') return AbortSignal.any(active);
  const controller = new AbortController();
  for (const signal of active) {
    if (signal.aborted) {
      controller.abort(signal.reason);
      break;
    }
    signal.addEventListener('abort', () => controller.abort(signal.reason), { once: true });
  }
  return controller.signal;
}

/**
 * The delay before the next attempt, or undefined when the failure must reach
 * the caller. A write is replayed only when the server deduplicates it by its
 * idempotency key; a 429 is answered before the operation runs.
 */
function retryDelayMs(
  error: MoreflowApiErrorBase,
  attempt: number,
  replaySafe: boolean
): number | undefined {
  const transient = error.retryable;
  if (error.status !== 429 && !(transient && replaySafe)) return undefined;
  const retryAfterSeconds = error.retryAfterSeconds;
  if (retryAfterSeconds !== undefined) {
    const delay = retryAfterSeconds * 1000;
    return delay <= maxRetryDelayMs ? delay : undefined;
  }
  const backoff = Math.min(maxRetryDelayMs, baseRetryDelayMs * 2 ** attempt);
  return backoff / 2 + Math.random() * (backoff / 2);
}

/** Resolves false when the caller aborts during the delay. */
function waitForRetry(delayMs: number, signal: AbortSignal | undefined): Promise<boolean> {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve(false);
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      resolve(false);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve(true);
    }, delayMs);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

type PreparedRequest = { url: string; headers: Headers; body: string };

/**
 * Sends `POST /operations/<id>` for any operation id: bearer auth, the
 * idempotency key, retries with backoff and structured errors. It knows no
 * operation catalog, so it also reaches operations newer than the caller.
 */
export class MoreflowOperationTransport {
  readonly baseUrl: string;
  private readonly token: string | undefined;
  private readonly defaultHeaders: Headers;
  private readonly fetchImpl: FetchLike;
  private readonly maxRetries: number;
  private readonly timeoutMs: number | undefined;

  constructor(options: MoreflowApiClientOptions = {}) {
    const baseUrl = options.baseUrl ?? defaultBaseUrl;
    this.baseUrl = baseUrl.trim().replace(/\/+$/u, '');
    this.token = options.token;
    this.defaultHeaders = new Headers(options.headers);
    const fetchImpl = options.fetchImpl ?? globalThis.fetch;
    if (!fetchImpl) throw new Error('The Moreflow API client requires fetchImpl or a global fetch.');
    this.fetchImpl = fetchImpl.bind(globalThis);
    this.maxRetries = retryCount(options.maxRetries);
    this.timeoutMs = options.timeoutMs;
  }

  /** Builds the error a failed call throws; the generated client narrows it to its typed error. */
  protected createError(input: MoreflowApiErrorInput): MoreflowApiErrorBase {
    return new MoreflowApiErrorBase(input);
  }

  async callOperation(
    operationId: string,
    input: unknown,
    policy: OperationCallPolicy,
    options: RequestOptions = {}
  ): Promise<unknown> {
    const headers = new Headers(this.defaultHeaders);
    for (const [key, value] of new Headers(options.headers)) headers.set(key, value);
    headers.set('accept', 'application/json');
    headers.set('content-type', 'application/json');
    if (this.token) headers.set('authorization', `Bearer ${this.token}`);
    const { body, idempotencyKey } = idempotentBody(
      policy.idempotencyRequired,
      input,
      options.idempotencyKey,
      headers.get('idempotency-key')
    );
    if (idempotencyKey !== undefined) headers.set('idempotency-key', idempotencyKey);
    const request: PreparedRequest = {
      url: `${this.baseUrl}/operations/${encodeURIComponent(operationId)}`,
      headers,
      body: JSON.stringify(body)
    };
    const maxRetries = options.maxRetries === undefined ? this.maxRetries : retryCount(options.maxRetries);
    const timeoutMs = options.timeoutMs ?? this.timeoutMs;

    for (let attempt = 0; ; attempt += 1) {
      try {
        return await this.send(operationId, policy.declaredErrors, request, options.signal, timeoutMs);
      } catch (error) {
        if (!(error instanceof MoreflowApiErrorBase) || attempt >= maxRetries) throw error;
        const delay = retryDelayMs(error, attempt, policy.replaySafe);
        if (delay === undefined) throw error;
        if (!(await waitForRetry(delay, options.signal))) {
          throw this.createError({
            operationId,
            error: clientError('ABORTED', 'The request was aborted before its retry.'),
            cause: error,
            declaredErrors: policy.declaredErrors
          });
        }
      }
    }
  }

  private async send(
    operationId: string,
    declaredErrors: readonly PublicApiDeclaredError[],
    request: PreparedRequest,
    callerSignal: AbortSignal | undefined,
    timeoutMs: number | undefined
  ): Promise<unknown> {
    const timeoutSignal = timeoutMs === undefined ? undefined : AbortSignal.timeout(timeoutMs);
    const signal = combineSignals([callerSignal, timeoutSignal]);
    let response: Response;
    let body: unknown;
    try {
      response = await this.fetchImpl(request.url, {
        method: 'POST',
        headers: request.headers,
        body: request.body,
        ...(signal ? { signal } : {})
      });
      body = await readJson(response);
    } catch (cause) {
      const error = callerSignal?.aborted
        ? clientError('ABORTED', 'The request was aborted by the caller.')
        : timeoutSignal?.aborted
          ? clientError('REQUEST_TIMEOUT', `The Moreflow API did not respond within ${String(timeoutMs)} ms.`)
          : clientError(
              'NETWORK_ERROR',
              cause instanceof Error ? cause.message : 'The Moreflow API request failed before a response was received.'
            );
      throw this.createError({ operationId, error, cause, declaredErrors });
    }

    if (!response.ok || isStructuredError(body)) {
      throw this.createError({
        operationId,
        status: response.status,
        error: errorFromBody(body, response.status) as MoreflowApiErrorShape,
        response,
        responseBody: body,
        declaredErrors
      });
    }
    return body;
  }
}
