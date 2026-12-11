import { type ApiFieldViolation, fieldViolationsOf } from './field-violations.js';
import { isMoreflowError, MoreflowSdkError, operationErrorInit } from './internal/errors.js';
import { retryAfterSecondsFrom } from './internal/retry.js';
import { createRandomId, isRecord } from './internal/values.js';
import { type ApiNextAction, isNextAction } from './next-action.js';
import { type CursorPaginationFailure, followCursorPages, type OperationCursorPage } from './pagination.js';
import { type OperationCallResponse, parseResponseMetadata } from './response-metadata.js';

export type { ApiNextAction } from './next-action.js';
export type { OperationCursorPage } from './pagination.js';

export {
  type ApiRateLimitMetadata,
  type ApiResponseMetadata,
  type OperationCallResponse,
  parseResponseMetadata
} from './response-metadata.js';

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

/** One error a public operation declares at design time, with its recovery or next action. */
export type PublicApiDeclaredError = {
  category: ApiErrorCategory;
  code: string;
  when: string;
  recovery?: ApiRecovery;
  nextAction?: ApiNextAction;
};

/** The header that names the client account a partner credential acts in. */
export const targetAccountHeader = 'x-moreflow-account-id';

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
export const agentApprovalHeader = 'x-moreflow-agent-approval';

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
export type ApiClientErrorCode =
  | 'NETWORK_ERROR'
  | 'REQUEST_TIMEOUT'
  | 'ABORTED'
  | 'REQUEST_FAILED'
  | 'INVALID_RESPONSE'
  /** `iterate` was asked to page an operation that does not return `{ items, nextCursor }`. */
  | 'NOT_PAGINATED'
  | 'UNSAFE_BASE_URL';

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
  /**
   * The errors the operation declares, for `declaredRecovery`. Read only when
   * a call fails, so a getter may parse them lazily.
   */
  readonly declaredErrors: readonly PublicApiDeclaredError[];
};

/** A v4 UUID idempotency key from Web Crypto; throws when Web Crypto is unavailable. */
export function createIdempotencyKey(): string {
  return createRandomId();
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
      : code === 'INVALID_RESPONSE'
        ? 'INTERNAL'
        : code === 'UNSAFE_BASE_URL' || code === 'NOT_PAGINATED'
        ? 'INVALID_ARGUMENT'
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

/** A response body: its JSON value when it parsed, else its raw text (`undefined` when empty). */
type ReadBody = { parsed: true; value: unknown } | { parsed: false; text: string | undefined };

async function readJson(response: Response): Promise<ReadBody> {
  const text = await response.text();
  if (text.trim().length === 0) return { parsed: false, text: undefined };
  try {
    return { parsed: true, value: JSON.parse(text) as unknown };
  } catch {
    return { parsed: false, text };
  }
}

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

  /**
   * The next step for an error no operation recovers (`recovery` is then
   * absent): the runtime error's own `nextAction`, otherwise the one the
   * operation contract declares for this error code.
   */
  get nextAction(): ApiNextAction | undefined {
    const runtime: unknown = this.error.nextAction;
    if (isNextAction(runtime)) return runtime;
    return this.declaredErrorsForOperation.find((declared) => declared.code === this.code)?.nextAction;
  }

  /**
   * The fields the request got wrong, from `details.fieldViolations`; empty
   * when the error names none (every non-validation error).
   */
  get fieldViolations(): readonly ApiFieldViolation[] {
    return fieldViolationsOf(this.details);
  }

  get recoverability(): string | undefined {
    const recoverability = Reflect.get(this.error, 'recoverability');
    return typeof recoverability === 'string' ? recoverability : undefined;
  }

  /** The approval to ask for and retry with, on a `CONFIRMATION_REQUIRED` error that carries an approval token. */
  get agentApproval(): AgentApprovalDetails | undefined {
    if (this.code !== 'CONFIRMATION_REQUIRED') return undefined;
    const text = (key: string) => {
      const value = this.details[key];
      return typeof value === 'string' && value.length > 0 ? value : undefined;
    };
    const approvalToken = text('approvalToken');
    if (!approvalToken) return undefined;
    return {
      approvalToken,
      approvalId: text('approvalId'),
      idempotencyKey: text('idempotencyKey'),
      state: text('state'),
      expiresAt: text('expiresAt'),
      reviewUrl: text('reviewUrl'),
      reviewPath: text('reviewPath')
    };
  }

  /** Seconds to wait before retrying, from `Retry-After` or the error details. */
  get retryAfterSeconds(): number | undefined {
    return retryAfterSecondsFrom(this.response?.headers.get('retry-after'), this.details);
  }

}

/**
 * Narrows a caught value to the error of one operation. It recognizes errors by
 * the shared Moreflow brand, so it holds for the root client, every
 * `@moreflow/api/<module>` client and duplicate copies of the package.
 */
export function isOperationError<Id extends string>(
  error: unknown,
  operationId: Id
): error is MoreflowApiErrorBase<Id> {
  return isMoreflowError(error) && 'operationId' in error && error.operationId === operationId;
}

/** The production API; the only host a live (`mfo_live_…`) token is sent to. */
export const productionApiBaseUrl = 'https://api.moreflow.io';
const defaultBaseUrl = productionApiBaseUrl;

/** A base URL without surrounding whitespace or trailing slashes. */
export function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/+$/u, '');
}

function isLoopbackHost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]' || hostname.endsWith('.localhost');
}

/**
 * Why a credential may not be sent to this base URL, or undefined when it may:
 * it must use https, or plain http to a loopback host.
 */
export function unsafeBaseUrlReason(baseUrl: string): string | undefined {
  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    return `The API base URL is not a URL: ${baseUrl}`;
  }
  if (url.protocol === 'https:' || (url.protocol === 'http:' && isLoopbackHost(url.hostname))) return undefined;
  return `The API base URL must use https (plain http is accepted for localhost only): ${baseUrl}`;
}

/**
 * Why this token may not be sent to this base URL, or undefined when it may.
 * A Moreflow API token names its environment (`mfo_live_…` or `mfo_test_…`):
 * a live token goes only to the production API and a test token never does.
 */
export function tokenEnvironmentMismatchReason(token: string, baseUrl: string): string | undefined {
  const environment = /^mfo_(live|test)_/u.exec(token.trim())?.[1];
  if (environment === undefined) return undefined;
  let url: URL | undefined;
  try {
    url = new URL(baseUrl);
  } catch {
    url = undefined;
  }
  const productionOrigin = url !== undefined && url.origin === productionApiBaseUrl;
  const exactProduction =
    url !== undefined &&
    url.origin === productionApiBaseUrl &&
    (url.pathname === '/' || url.pathname === '') &&
    url.search === '' &&
    url.hash === '';
  if (environment === 'live' && !exactProduction) {
    return `A live API token (mfo_live_…) is sent only to ${productionApiBaseUrl}, not to ${baseUrl}. Use a test token (mfo_test_…) for another environment, or set the base URL to ${productionApiBaseUrl}.`;
  }
  if (environment === 'test' && productionOrigin) {
    return `A test API token (mfo_test_…) does not work on ${productionApiBaseUrl}. Set the base URL to its environment, such as https://dev-api.moreflow.io, or use a live token (mfo_live_…).`;
  }
  return undefined;
}

/** The bearer credential an Authorization header carries, if any. */
function bearerCredential(headers: Headers): string | undefined {
  const authorization = headers.get('authorization');
  if (authorization === null) return undefined;
  return /^bearer\s+(.+)$/iu.exec(authorization.trim())?.[1] ?? authorization;
}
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

/** The base headers with one attempt's bearer token; a previous attempt's token never carries over. */
function withBearer(base: Headers, token: string | undefined): Headers {
  const headers = new Headers(base);
  const trimmed = token?.trim();
  if (trimmed) headers.set('authorization', `Bearer ${trimmed}`);
  return headers;
}

type PreparedRequest = { url: string; headers: Headers; body: string };

/**
 * Sends `POST /operations/<id>` for any operation id: bearer auth, the
 * idempotency key, retries with backoff and structured errors. It knows no
 * operation catalog, so it also reaches operations newer than the caller.
 */
export class MoreflowOperationTransport {
  readonly baseUrl: string;
  private readonly token: string | ApiTokenProvider | undefined;
  private readonly defaultHeaders: Headers;
  private readonly targetAccountId: string | undefined;
  private readonly fetchImpl: FetchLike;
  private readonly maxRetries: number;
  private readonly timeoutMs: number | undefined;
  /** `baseUrl: ''` with a custom fetchImpl: the fetchImpl resolves the relative URL to a trusted origin. */
  private readonly relativeWithCustomFetch: boolean;

  constructor(options: MoreflowApiClientOptions = {}) {
    const baseUrl = options.baseUrl ?? defaultBaseUrl;
    this.baseUrl = normalizeBaseUrl(baseUrl);
    this.relativeWithCustomFetch = this.baseUrl === '' && options.fetchImpl !== undefined;
    this.token = options.token;
    this.defaultHeaders = new Headers(options.headers);
    this.targetAccountId = options.targetAccountId?.trim() || undefined;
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

  /** Calls an operation and returns its parsed body; `callOperationWithMetadata` also returns the response metadata. */
  async callOperation(
    operationId: string,
    input: unknown,
    policy: OperationCallPolicy,
    options: RequestOptions = {}
  ): Promise<unknown> {
    return (await this.callOperationWithMetadata(operationId, input, policy, options)).body;
  }

  /**
   * Calls an operation and returns its parsed body with the metadata of the
   * response that answered: request and trace ids, contract version,
   * idempotent replay, deprecation, sunset and rate limit.
   */
  async callOperationWithMetadata(
    operationId: string,
    input: unknown,
    policy: OperationCallPolicy,
    options: RequestOptions = {}
  ): Promise<OperationCallResponse<unknown>> {
    const headers = new Headers(this.defaultHeaders);
    for (const [key, value] of new Headers(options.headers)) headers.set(key, value);
    headers.set('accept', 'application/json');
    headers.set('content-type', 'application/json');
    const { body, idempotencyKey } = idempotentBody(
      policy.idempotencyRequired,
      input,
      options.idempotencyKey,
      headers.get('idempotency-key')
    );
    if (idempotencyKey !== undefined) headers.set('idempotency-key', idempotencyKey);
    const approvalToken = options.approvalToken?.trim();
    if (approvalToken) headers.set(agentApprovalHeader, approvalToken);
    const targetAccountId = options.targetAccountId?.trim() || this.targetAccountId;
    if (targetAccountId) headers.set(targetAccountHeader, targetAccountId);
    const url = `${this.baseUrl}/operations/${encodeURIComponent(operationId)}`;
    const serializedBody = JSON.stringify(body);
    const maxRetries = options.maxRetries === undefined ? this.maxRetries : retryCount(options.maxRetries);
    const timeoutMs = options.timeoutMs ?? this.timeoutMs;

    for (let attempt = 0; ; attempt += 1) {
      // Resolved per attempt, outside the retry catch: a provider's own error propagates as thrown.
      // A static token stays synchronous, so the request starts before control returns to the caller.
      const token = typeof this.token === 'function' ? await this.token() : this.token;
      const attemptHeaders = withBearer(headers, token);
      const refusal = this.credentialRefusal(attemptHeaders);
      if (refusal !== undefined) {
        throw this.createError({
          operationId,
          error: clientError('UNSAFE_BASE_URL', refusal),
          declaredErrors: policy.declaredErrors
        });
      }
      if (options.signal?.aborted) {
        throw this.createError({
          operationId,
          error: clientError('ABORTED', 'The request was aborted by the caller.'),
          declaredErrors: policy.declaredErrors
        });
      }
      const request: PreparedRequest = { url, headers: attemptHeaders, body: serializedBody };
      try {
        return await this.send(operationId, policy, request, options.signal, timeoutMs);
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

  /**
   * Yields every page of a cursor-paginated operation with its response
   * metadata, following `nextCursor` from `input.cursor` (or the first page).
   * A page that is not `{ items, nextCursor }` fails with `NOT_PAGINATED`, and
   * a repeated cursor with `INVALID_RESPONSE` instead of looping forever.
   */
  async *iterateOperationPagesWithMetadata(
    operationId: string,
    input: Record<string, unknown>,
    policy: OperationCallPolicy,
    options: RequestOptions = {}
  ): AsyncGenerator<OperationCallResponse<OperationCursorPage>, void, undefined> {
    yield* followCursorPages(
      operationId,
      input,
      (pageInput) => this.callOperationWithMetadata(operationId, pageInput, policy, options),
      (failure: CursorPaginationFailure) =>
        this.createError({
          operationId,
          status: failure.status,
          error: clientError(failure.code, failure.message, failure.status),
          responseBody: failure.body,
          declaredErrors: policy.declaredErrors
        })
    );
  }

  /** Yields every page of a cursor-paginated operation; see `iterateOperationPagesWithMetadata`. */
  async *iterateOperationPages(
    operationId: string,
    input: Record<string, unknown>,
    policy: OperationCallPolicy,
    options: RequestOptions = {}
  ): AsyncGenerator<OperationCursorPage, void, undefined> {
    for await (const page of this.iterateOperationPagesWithMetadata(operationId, input, policy, options)) {
      yield page.body;
    }
  }

  /** Yields every item of a cursor-paginated operation across all pages. */
  async *iterateOperation(
    operationId: string,
    input: Record<string, unknown>,
    policy: OperationCallPolicy,
    options: RequestOptions = {}
  ): AsyncGenerator<unknown, void, undefined> {
    for await (const page of this.iterateOperationPages(operationId, input, policy, options)) {
      yield* page.items;
    }
  }

  /**
   * Why the credential of this request may not go to the base URL. Checked
   * before every call, so no request leaves with a credential for the wrong
   * host. A relative base URL with a custom fetchImpl skips only the URL check.
   */
  private credentialRefusal(headers: Headers): string | undefined {
    const credential = bearerCredential(headers);
    if (credential === undefined) return undefined;
    if (!this.relativeWithCustomFetch) {
      const reason = unsafeBaseUrlReason(this.baseUrl);
      if (reason !== undefined) return reason;
    }
    return tokenEnvironmentMismatchReason(credential, this.baseUrl);
  }

  private async send(
    operationId: string,
    policy: OperationCallPolicy,
    request: PreparedRequest,
    callerSignal: AbortSignal | undefined,
    timeoutMs: number | undefined
  ): Promise<OperationCallResponse<unknown>> {
    const timeoutSignal = timeoutMs === undefined ? undefined : AbortSignal.timeout(timeoutMs);
    const signal = combineSignals([callerSignal, timeoutSignal]);
    let response: Response;
    let read: ReadBody;
    try {
      response = await this.fetchImpl(request.url, {
        method: 'POST',
        headers: request.headers,
        body: request.body,
        ...(signal ? { signal } : {})
      });
      read = await readJson(response);
    } catch (cause) {
      const error = callerSignal?.aborted
        ? clientError('ABORTED', 'The request was aborted by the caller.')
        : timeoutSignal?.aborted
          ? clientError('REQUEST_TIMEOUT', `The Moreflow API did not respond within ${String(timeoutMs)} ms.`)
          : clientError(
              'NETWORK_ERROR',
              cause instanceof Error ? cause.message : 'The Moreflow API request failed before a response was received.'
            );
      throw this.createError({ operationId, error, cause, declaredErrors: policy.declaredErrors });
    }

    if (response.ok && !read.parsed) {
      throw this.createError({
        operationId,
        status: response.status,
        error: clientError(
          'INVALID_RESPONSE',
          `The server answered HTTP ${String(response.status)} with ${read.text === undefined ? 'an empty body' : 'a body that is not JSON'}, so it is not the Moreflow API. Check the base URL, and whether a proxy or captive portal intercepts the request.`,
          response.status
        ),
        response,
        responseBody: read.text,
        declaredErrors: policy.declaredErrors
      });
    }
    const body = read.parsed ? read.value : undefined;
    if (!response.ok || isStructuredError(body)) {
      throw this.createError({
        operationId,
        status: response.status,
        error: errorFromBody(body, response.status) as MoreflowApiErrorShape,
        response,
        responseBody: body,
        declaredErrors: policy.declaredErrors
      });
    }
    return { body, metadata: parseResponseMetadata(response.status, response.headers) };
  }
}
