import { describe, expect, it } from 'vitest';
import { MoreflowApiErrorBase } from './transport';

function errorWithRetryAfter(header: string | undefined, details: Record<string, unknown> = {}) {
  return new MoreflowApiErrorBase({
    operationId: 'clients.get',
    status: 429,
    error: { category: 'RESOURCE_EXHAUSTED', code: 'RATE_LIMITED', message: 'Slow down.', recovery: null, details },
    response: new Response(null, { status: 429, headers: header === undefined ? {} : { 'retry-after': header } })
  });
}

describe('MoreflowApiErrorBase.retryAfterSeconds', () => {
  it('reads delta seconds', () => {
    expect(errorWithRetryAfter('120').retryAfterSeconds).toBe(120);
  });

  it('reads an HTTP date', () => {
    const inTenSeconds = new Date(Date.now() + 10_000).toUTCString();
    const seconds = errorWithRetryAfter(inTenSeconds).retryAfterSeconds;
    expect(seconds).toBeGreaterThanOrEqual(9);
    expect(seconds).toBeLessThanOrEqual(11);
  });

  it('ignores malformed numbers instead of reading them as dates', () => {
    expect(errorWithRetryAfter('1.5').retryAfterSeconds).toBeUndefined();
    expect(errorWithRetryAfter('-1').retryAfterSeconds).toBeUndefined();
  });

  it('falls back to the error details when the header is malformed', () => {
    expect(errorWithRetryAfter('1.5', { retryAfterSeconds: 3 }).retryAfterSeconds).toBe(3);
  });
});
