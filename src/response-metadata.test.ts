import { describe, expect, it } from 'vitest';
import { parseResponseMetadata } from './response-metadata';

const parse = (headers: Record<string, string>, status = 200) => parseResponseMetadata(status, new Headers(headers));

describe('parseResponseMetadata', () => {
  it('reports absent headers as undefined and no replay', () => {
    expect(parse({}, 204)).toEqual({
      status: 204,
      requestId: undefined,
      traceId: undefined,
      contractVersion: undefined,
      idempotencyReplayed: false,
      deprecation: undefined,
      sunset: undefined,
      rateLimit: undefined
    });
  });

  it('reads correlation, contract and lifecycle headers case-insensitively', () => {
    expect(
      parse({
        'x-request-id': ' req-1 ',
        'X-TRACE-ID': 'trace-1',
        'X-Moreflow-Contract-Version': '4',
        'Idempotency-Replayed': 'true',
        Deprecation: '@1767225600',
        Sunset: 'Thu, 01 Jan 2027 00:00:00 GMT'
      })
    ).toMatchObject({
      requestId: 'req-1',
      traceId: 'trace-1',
      contractVersion: 4,
      idempotencyReplayed: true,
      deprecation: '@1767225600',
      sunset: 'Thu, 01 Jan 2027 00:00:00 GMT'
    });
  });

  it('ignores malformed or blank values', () => {
    expect(
      parse({
        'X-Request-Id': '   ',
        'X-Moreflow-Contract-Version': '2.5',
        'Idempotency-Replayed': 'yes',
        Deprecation: ''
      })
    ).toMatchObject({ requestId: undefined, contractVersion: undefined, idempotencyReplayed: false, deprecation: undefined });
    expect(parse({ 'X-Moreflow-Contract-Version': 'v1' }).contractVersion).toBeUndefined();
    expect(parse({ 'Idempotency-Replayed': 'false' }).idempotencyReplayed).toBe(false);
  });

  it('parses the RateLimit and RateLimit-Policy fields the API emits', () => {
    expect(parse({ RateLimit: '"caller";r=0;t=41', 'RateLimit-Policy': '"caller";q=120;w=60' }).rateLimit).toEqual({
      policy: 'caller',
      remaining: 0,
      resetSeconds: 41,
      quota: 120,
      windowSeconds: 60
    });
  });

  it('parses either rate limit field alone, escaped names and tokens', () => {
    expect(parse({ RateLimit: '"a \\"b\\"";r=5;t=9' }).rateLimit).toEqual({ policy: 'a "b"', remaining: 5, resetSeconds: 9 });
    expect(parse({ 'RateLimit-Policy': 'burst;q=10;w=1, "day";q=1000;w=86400' }).rateLimit).toEqual({
      policy: 'burst',
      quota: 10,
      windowSeconds: 1
    });
  });

  it('drops malformed rate limit parameters and yields undefined without data', () => {
    expect(parse({ RateLimit: '"caller";r=-1;t=abc' }).rateLimit).toEqual({ policy: 'caller' });
    expect(parse({ RateLimit: ';r=x' }).rateLimit).toBeUndefined();
    expect(parse({ RateLimit: '', 'RateLimit-Policy': '  ' }).rateLimit).toBeUndefined();
  });
});
