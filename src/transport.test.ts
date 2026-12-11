import { afterEach, describe, expect, it, vi } from 'vitest';
import { MoreflowApiClient as DistributionClient, MoreflowApiError as DistributionError } from '../dist/index.js';
import {
  MoreflowApiErrorBase as DistributionErrorBase,
  MoreflowOperationTransport as DistributionTransport
} from '../dist/transport.js';
import {
  agentApprovalHeader,
  createIdempotencyKey,
  MoreflowApiErrorBase,
  MoreflowOperationTransport,
  type OperationCallPolicy,
  targetAccountHeader
} from './transport';

const read: OperationCallPolicy = { idempotencyRequired: false, replaySafe: true, declaredErrors: [] };

function recordingFetch(respond: () => Response) {
  const requests: Request[] = [];
  return {
    requests,
    fetchImpl: async (input: RequestInfo | URL, init?: RequestInit) => {
      requests.push(new Request(input, init));
      return respond();
    }
  };
}

describe('@moreflow/api/transport', () => {
  it('calls an operation id no bundled catalog knows', async () => {
    const { requests, fetchImpl } = recordingFetch(() => new Response(JSON.stringify({ ok: true })));
    const transport = new MoreflowOperationTransport({ baseUrl: 'https://transport.test/', token: 'fixture-token', fetchImpl });

    await expect(transport.callOperation('brandNew.things.create', { name: 'x' }, read)).resolves.toEqual({ ok: true });

    expect(requests[0]?.url).toBe('https://transport.test/operations/brandNew.things.create');
    expect(requests[0]?.headers.get('authorization')).toBe('Bearer fixture-token');
    expect(requests[0]?.headers.has('idempotency-key')).toBe(false);
    await expect(requests[0]?.json()).resolves.toEqual({ name: 'x' });
  });

  it('generates an idempotency key only when the call policy requires one', async () => {
    const { requests, fetchImpl } = recordingFetch(() => new Response('{}'));
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl });

    await transport.callOperation('x.create', {}, { ...read, idempotencyRequired: true });
    await transport.callOperation('x.create', {}, read, { idempotencyKey: 'caller-key' });

    expect(requests[0]?.headers.get('idempotency-key')).toMatch(/^[0-9a-f-]{36}$/u);
    expect(requests[1]?.headers.get('idempotency-key')).toBe('caller-key');
  });

  it('sends the client account of a partner credential, per request over the client default', async () => {
    const { requests, fetchImpl } = recordingFetch(() => new Response('{}'));
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl, targetAccountId: 'client-a' });

    await transport.callOperation('clients.list', {}, read);
    await transport.callOperation('clients.list', {}, read, { targetAccountId: 'client-b' });
    await new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl }).callOperation('clients.list', {}, read);

    expect(targetAccountHeader).toBe('x-moreflow-account-id');
    expect(requests.map((request) => request.headers.get(targetAccountHeader))).toEqual(['client-a', 'client-b', null]);
  });

  it('exposes the runtime nextAction, else the declared one, on an error without recovery', async () => {
    const nextAction = { kind: 'reauthorize' as const, instruction: 'Reissue the token.', requiredScopes: ['clients:write'] };
    const runtime = new MoreflowApiErrorBase({
      operationId: 'clients.create',
      status: 403,
      error: { category: 'PERMISSION_DENIED', code: 'FORBIDDEN', message: 'Missing scope.', recovery: null, nextAction }
    });
    expect(runtime.nextAction).toEqual(nextAction);
    expect(runtime.recovery).toBeUndefined();

    const declared = new MoreflowApiErrorBase({
      operationId: 'clients.create',
      status: 429,
      error: { category: 'RESOURCE_EXHAUSTED', code: 'RATE_LIMIT', message: 'Slow down.', recovery: null },
      declaredErrors: [{ category: 'RESOURCE_EXHAUSTED', code: 'RATE_LIMIT', when: 'Too many requests.', nextAction: { kind: 'retry', instruction: 'Retry later.' } }]
    });
    expect(declared.nextAction).toEqual({ kind: 'retry', instruction: 'Retry later.' });
  });

  it('sends a non-blank approval token in the agent approval header', async () => {
    const { requests, fetchImpl } = recordingFetch(() => new Response('{}'));
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl });

    await transport.callOperation('x.create', {}, read, { approvalToken: ' approval-token ' });
    await transport.callOperation('x.create', {}, read, { approvalToken: '   ' });
    await transport.callOperation('x.create', {}, read);

    expect(agentApprovalHeader).toBe('x-moreflow-agent-approval');
    expect(requests[0]?.headers.get('x-moreflow-agent-approval')).toBe('approval-token');
    expect(requests[1]?.headers.has('x-moreflow-agent-approval')).toBe(false);
    expect(requests[2]?.headers.has('x-moreflow-agent-approval')).toBe(false);
  });

  it('exposes the agent approval of a CONFIRMATION_REQUIRED error that carries a token', () => {
    const failure = (code: string, details: Record<string, unknown>) =>
      new MoreflowApiErrorBase({ operationId: 'x.create', status: 400, error: { code, message: 'Approve first.', details } });
    const details = {
      approvalId: 'approval-1',
      approvalToken: 'token-1',
      idempotencyKey: 'key-1',
      state: 'pending',
      expiresAt: '2026-12-04T12:00:00.000Z',
      reviewPath: '/agent-approvals/approval-1',
      reviewUrl: 'https://app.test/agent-approvals/approval-1'
    };

    expect(failure('CONFIRMATION_REQUIRED', details).agentApproval).toEqual(details);
    expect(failure('CONFIRMATION_REQUIRED', { approvalToken: 'token-2' }).agentApproval).toEqual({
      approvalToken: 'token-2',
      approvalId: undefined,
      idempotencyKey: undefined,
      state: undefined,
      expiresAt: undefined,
      reviewPath: undefined,
      reviewUrl: undefined
    });
    expect(failure('CONFIRMATION_REQUIRED', { reviewPath: '/x' }).agentApproval).toBeUndefined();
    expect(failure('FORBIDDEN', details).agentApproval).toBeUndefined();
  });

  it('replays a transient failure only when the policy says the call is replay-safe', async () => {
    const failing = () => new Response(JSON.stringify({ error: { code: 'INTERNAL_ERROR', message: 'Try again.' } }), { status: 503 });
    const safe = recordingFetch(failing);
    const unsafe = recordingFetch(failing);

    await expect(
      new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl: safe.fetchImpl, maxRetries: 1 })
        .callOperation('x.get', {}, read)
    ).rejects.toBeInstanceOf(MoreflowApiErrorBase);
    await expect(
      new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl: unsafe.fetchImpl, maxRetries: 1 })
        .callOperation('x.create', {}, { ...read, replaySafe: false })
    ).rejects.toBeInstanceOf(MoreflowApiErrorBase);

    expect(safe.requests).toHaveLength(2);
    expect(unsafe.requests).toHaveLength(1);
  });

  it('falls back to the declared recovery of the call policy', async () => {
    const { fetchImpl } = recordingFetch(
      () => new Response(JSON.stringify({ error: { code: 'CLIENT_NO_EMAIL', message: 'No email.' } }), { status: 422 })
    );
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl });
    const declaredErrors = [
      { category: 'FAILED_PRECONDITION' as const, code: 'CLIENT_NO_EMAIL', when: 'No email.', recovery: { operation: 'clients.update' } }
    ];

    const error = await transport.callOperation('invoices.send', {}, { ...read, declaredErrors }).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(MoreflowApiErrorBase);
    expect((error as MoreflowApiErrorBase).declaredRecovery).toEqual({ operation: 'clients.update' });
  });

  it('rejects a 2xx HTML body as INVALID_RESPONSE and never retries it', async () => {
    const { requests, fetchImpl } = recordingFetch(
      () => new Response('<html>login</html>', { status: 200, headers: { 'content-type': 'text/html', 'x-request-id': 'req-html' } })
    );
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl, maxRetries: 2 });

    const error = await transport.callOperation('x.get', {}, read).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(MoreflowApiErrorBase);
    const apiError = error as MoreflowApiErrorBase;
    expect(apiError.code).toBe('INVALID_RESPONSE');
    expect(apiError.category).toBe('INTERNAL');
    expect(apiError.retryable).toBe(false);
    expect(apiError.status).toBe(200);
    expect(apiError.requestId).toBe('req-html');
    expect(apiError.responseBody).toBe('<html>login</html>');
    expect(apiError.response?.status).toBe(200);
    expect(apiError.message).toContain('base URL');
    expect(requests).toHaveLength(1);
  });

  it('rejects an empty 2xx body as INVALID_RESPONSE', async () => {
    const { fetchImpl } = recordingFetch(() => new Response('', { status: 200 }));
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl });

    const error = await transport.callOperation('x.get', {}, read).catch((caught: unknown) => caught);

    expect(error).toMatchObject({ code: 'INVALID_RESPONSE', retryable: false, status: 200, responseBody: undefined });
    expect((error as MoreflowApiErrorBase).message).toContain('empty body');
  });

  it('keeps REQUEST_FAILED for a non-2xx body that is not JSON', async () => {
    const { fetchImpl } = recordingFetch(() => new Response('<html>bad gateway</html>', { status: 502 }));
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl });

    await expect(transport.callOperation('x.get', {}, read)).rejects.toMatchObject({ code: 'REQUEST_FAILED', status: 502 });
  });

  it('shares one transport and error class between the package entry points', async () => {
    expect(Object.getPrototypeOf(Object.getPrototypeOf(DistributionClient.prototype))).toBe(DistributionTransport.prototype);
    expect(Object.getPrototypeOf(DistributionError.prototype)).toBe(DistributionErrorBase.prototype);
  });
});

describe('createIdempotencyKey', () => {
  const uuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('uses crypto.randomUUID when available', () => {
    vi.stubGlobal('crypto', { randomUUID: () => '11111111-2222-4333-8444-555555555555' });
    expect(createIdempotencyKey()).toBe('11111111-2222-4333-8444-555555555555');
  });

  it('falls back to getRandomValues when randomUUID is missing', () => {
    vi.stubGlobal('crypto', { getRandomValues: (bytes: Uint8Array) => bytes.fill(0xff) });
    expect(createIdempotencyKey()).toBe('ffffffff-ffff-4fff-bfff-ffffffffffff');
  });

  it('falls back to getRandomValues when randomUUID is restricted', () => {
    vi.stubGlobal('crypto', {
      randomUUID: () => {
        throw new Error('restricted');
      },
      getRandomValues: (bytes: Uint8Array) => bytes.fill(0)
    });
    expect(createIdempotencyKey()).toMatch(uuidV4);
  });

  it('fails closed without Web Crypto', () => {
    vi.stubGlobal('crypto', undefined);
    expect(() => createIdempotencyKey()).toThrow(/Web Crypto is unavailable/);
  });

  it('is exported from the package root and the built distribution', async () => {
    const root = await import('./index');
    const dist = await import('../dist/transport.js');
    expect(root.createIdempotencyKey).toBe(createIdempotencyKey);
    expect(dist.createIdempotencyKey()).toMatch(uuidV4);
  });
});

describe('credential target guard', () => {
  it.each([
    ['plain http on a public host', { baseUrl: 'http://api.example.com', token: 'fixture-token' }, 'must use https'],
    ['a base URL that is not a URL', { baseUrl: 'api.moreflow.io', token: 'fixture-token' }, 'is not a URL'],
    ['a live token to another host', { baseUrl: 'https://dev-api.moreflow.io', token: 'mfo_live_abcdefghij' }, 'sent only to https://api.moreflow.io'],
    ['a test token to production', { baseUrl: 'https://api.moreflow.io/', token: 'mfo_test_abcdefghij' }, 'does not work on https://api.moreflow.io'],
    ['a test token to production with uppercase host', { baseUrl: 'HTTPS://API.MOREFLOW.IO:443', token: 'mfo_test_abcdefghij' }, 'does not work on https://api.moreflow.io'],
    ['a live token in a relative base URL', { baseUrl: '', token: 'mfo_live_abcdefghij' }, 'sent only to https://api.moreflow.io'],
    ['an Authorization header over plain http', { baseUrl: 'http://api.example.com', headers: { authorization: 'Bearer secret' } }, 'must use https']
  ])('refuses %s before any request', async (_name, options, message) => {
    const { requests, fetchImpl } = recordingFetch(() => Response.json({}));
    const transport = new MoreflowOperationTransport({ ...options, fetchImpl });
    const failure = await transport.callOperation('clients.list', {}, read).catch((error: unknown) => error);
    expect(failure).toBeInstanceOf(MoreflowApiErrorBase);
    expect(failure).toMatchObject({ code: 'UNSAFE_BASE_URL', category: 'INVALID_ARGUMENT', retryable: false });
    expect((failure as Error).message).toContain(message);
    expect(requests).toEqual([]);
  });

  it.each([
    ['https with any token', { baseUrl: 'https://transport.test', token: 'fixture-token' }],
    ['loopback http', { baseUrl: 'http://127.0.0.1:3100', token: 'mfo_test_abcdefghij' }],
    ['a *.localhost host', { baseUrl: 'http://api.moreflow.localhost', token: 'fixture-token' }],
    ['a live token to production', { baseUrl: 'https://api.moreflow.io', token: 'mfo_live_abcdefghij' }],
    ['plain http without a credential', { baseUrl: 'http://transport.test' }]
  ])('sends %s', async (_name, options) => {
    const { requests, fetchImpl } = recordingFetch(() => Response.json({}));
    await new MoreflowOperationTransport({ ...options, fetchImpl }).callOperation('clients.list', {}, read);
    expect(requests).toHaveLength(1);
  });

  it('allows relative baseUrl "" with a custom fetchImpl', async () => {
    const urls: string[] = [];
    const transport = new MoreflowOperationTransport({
      baseUrl: '',
      token: 'fixture-token',
      fetchImpl: async (input) => {
        urls.push(String(input));
        return Response.json({ ok: true });
      }
    });
    await expect(transport.callOperation('clients.list', {}, read)).resolves.toEqual({ ok: true });
    expect(urls).toEqual(['/operations/clients.list']);
  });

  it('returns the body with the response metadata, and callOperation only the body', async () => {
    const headers = {
      'X-Request-Id': 'req-1',
      'X-Trace-Id': 'trace-1',
      'X-Moreflow-Contract-Version': '3',
      'Idempotency-Replayed': 'true',
      Deprecation: '@1767225600',
      Sunset: 'Thu, 01 Jan 2027 00:00:00 GMT',
      RateLimit: '"caller";r=0;t=41',
      'RateLimit-Policy': '"caller";q=120;w=60'
    };
    const { fetchImpl } = recordingFetch(() => Response.json({ ok: true }, { status: 201, headers }));
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl });

    await expect(transport.callOperationWithMetadata('x.create', {}, read)).resolves.toEqual({
      body: { ok: true },
      metadata: {
        status: 201,
        requestId: 'req-1',
        traceId: 'trace-1',
        contractVersion: 3,
        idempotencyReplayed: true,
        deprecation: '@1767225600',
        sunset: 'Thu, 01 Jan 2027 00:00:00 GMT',
        rateLimit: { policy: 'caller', remaining: 0, resetSeconds: 41, quota: 120, windowSeconds: 60 }
      }
    });
    await expect(transport.callOperation('x.create', {}, read)).resolves.toEqual({ ok: true });
  });

  it('reports the metadata of the attempt that answered after a retry', async () => {
    const responses = [
      Response.json({ error: { code: 'RATE_LIMITED', message: 'slow down' } }, { status: 429, headers: { 'Retry-After': '0' } }),
      Response.json({ ok: true }, { headers: { 'X-Request-Id': 'req-second' } })
    ];
    const { fetchImpl } = recordingFetch(() => responses.shift()!);
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test', fetchImpl });

    const { metadata } = await transport.callOperationWithMetadata('x.get', {}, read);

    expect(metadata).toMatchObject({ status: 200, requestId: 'req-second', idempotencyReplayed: false, rateLimit: undefined });
  });

  describe('cursor pagination', () => {
    function pagedFetch(pages: Record<string, unknown>) {
      const bodies: unknown[] = [];
      return {
        bodies,
        fetchImpl: async (input: RequestInfo | URL, init?: RequestInit) => {
          const body = (await new Request(input, init).json()) as { cursor?: string };
          bodies.push(body);
          return new Response(JSON.stringify(pages[body.cursor ?? 'first']), {
            headers: body.cursor ? {} : { Deprecation: '@1767225600' }
          });
        }
      };
    }

    const twoPages = {
      first: { items: [{ n: 1 }, { n: 2 }], nextCursor: 'p2' },
      p2: { items: [{ n: 3 }], nextCursor: null }
    };

    it('yields pages with metadata, pages, and items across every page', async () => {
      const { bodies, fetchImpl } = pagedFetch(twoPages);
      const transport = new MoreflowOperationTransport({ baseUrl: 'https://transport.test', fetchImpl });

      const withMetadata = [];
      for await (const page of transport.iterateOperationPagesWithMetadata('x.list', { limit: 2 }, read)) {
        withMetadata.push(page);
      }
      expect(withMetadata.map(({ body }) => body)).toEqual([twoPages.first, twoPages.p2]);
      expect(withMetadata[0]?.metadata.deprecation).toBeDefined();
      expect(withMetadata[1]?.metadata.deprecation).toBeUndefined();
      expect(bodies).toEqual([{ limit: 2 }, { limit: 2, cursor: 'p2' }]);

      const pages = [];
      for await (const page of transport.iterateOperationPages('x.list', {}, read)) pages.push(page);
      expect(pages).toEqual([twoPages.first, twoPages.p2]);

      const items = [];
      for await (const item of transport.iterateOperation('x.list', {}, read)) items.push(item);
      expect(items).toEqual([{ n: 1 }, { n: 2 }, { n: 3 }]);
    });

    it('starts from the cursor in the input', async () => {
      const { bodies, fetchImpl } = pagedFetch(twoPages);
      const transport = new MoreflowOperationTransport({ baseUrl: 'https://transport.test', fetchImpl });

      const items = [];
      for await (const item of transport.iterateOperation('x.list', { cursor: 'p2' }, read)) items.push(item);

      expect(items).toEqual([{ n: 3 }]);
      expect(bodies).toEqual([{ cursor: 'p2' }]);
    });

    it('refuses a response that is not a cursor page', async () => {
      const transport = new MoreflowOperationTransport({
        baseUrl: 'https://transport.test',
        fetchImpl: async () => new Response(JSON.stringify({ id: 'c1' }))
      });

      const error = await (async () => {
        for await (const page of transport.iterateOperationPages('x.get', {}, read)) void page;
      })().catch((caught: unknown) => caught);

      expect(error).toBeInstanceOf(MoreflowApiErrorBase);
      expect(error).toMatchObject({ code: 'NOT_PAGINATED', retryable: false, status: 200 });
    });

    it.each([
      ['a cursor that repeats', { first: { items: [1], nextCursor: 'a' }, a: { items: [2], nextCursor: 'a' } }, {}, 2],
      ['the starting cursor echoed back', { s: { items: [1], nextCursor: 's' } }, { cursor: 's' }, 1]
    ])('fails on %s instead of looping forever', async (_name, pages, input, requestCount) => {
      const { bodies, fetchImpl } = pagedFetch(pages);
      const transport = new MoreflowOperationTransport({ baseUrl: 'https://transport.test', fetchImpl });

      const error = await (async () => {
        for await (const item of transport.iterateOperation('x.list', input, read)) void item;
      })().catch((caught: unknown) => caught);

      expect(error).toBeInstanceOf(MoreflowApiErrorBase);
      expect(error).toMatchObject({
        code: 'INVALID_RESPONSE',
        retryable: false,
        message: 'The x.list cursor repeated; refusing to loop forever.'
      });
      expect(bodies).toHaveLength(requestCount);
    });
  });

});

describe('token provider', () => {
  const tokens = (...values: string[]) => {
    let call = 0;
    return vi.fn(() => values[Math.min(call++, values.length - 1)]);
  };

  it('resolves the token again for every page', async () => {
    let page = 0;
    const { requests, fetchImpl } = recordingFetch(() =>
      Response.json(page++ === 0 ? { items: [1], nextCursor: 'p2' } : { items: [2], nextCursor: null })
    );
    const token = tokens('token-1', 'token-2');
    const transport = new MoreflowOperationTransport({ baseUrl: 'https://transport.test', token, fetchImpl });

    for await (const _page of transport.iterateOperationPages('x.list', {}, read)) void _page;

    expect(requests.map((request) => request.headers.get('authorization'))).toEqual(['Bearer token-1', 'Bearer token-2']);
  });

  it('resolves the token again for every retry attempt', async () => {
    let attempt = 0;
    const { requests, fetchImpl } = recordingFetch(() =>
      attempt++ === 0
        ? new Response(JSON.stringify({ error: { code: 'INTERNAL_ERROR', message: 'Try again.' } }), { status: 503, headers: { 'retry-after': '0' } })
        : Response.json({ ok: true })
    );
    const transport = new MoreflowOperationTransport({ baseUrl: 'https://transport.test', token: tokens('token-1', 'token-2'), fetchImpl, maxRetries: 1 });

    await expect(transport.callOperation('x.get', {}, read)).resolves.toEqual({ ok: true });
    expect(requests.map((request) => request.headers.get('authorization'))).toEqual(['Bearer token-1', 'Bearer token-2']);
  });

  it('refuses a provided live token for another host before any request', async () => {
    const { requests, fetchImpl } = recordingFetch(() => Response.json({}));
    const transport = new MoreflowOperationTransport({ baseUrl: 'https://dev-api.moreflow.io', token: async () => 'mfo_live_abcdefghij', fetchImpl });

    await expect(transport.callOperation('x.get', {}, read)).rejects.toMatchObject({ code: 'UNSAFE_BASE_URL' });
    expect(requests).toEqual([]);
  });

  it('propagates an error of the provider without retrying', async () => {
    const { requests, fetchImpl } = recordingFetch(() => Response.json({}));
    const failure = new Error('login required');
    const token = vi.fn(async () => {
      throw failure;
    });
    const transport = new MoreflowOperationTransport({ baseUrl: 'https://transport.test', token, fetchImpl, maxRetries: 2 });

    await expect(transport.callOperation('x.get', {}, read)).rejects.toBe(failure);
    expect(token).toHaveBeenCalledTimes(1);
    expect(requests).toEqual([]);
  });

  it('sends no Authorization header when the provider returns nothing', async () => {
    const { requests, fetchImpl } = recordingFetch(() => Response.json({}));
    const transport = new MoreflowOperationTransport({ baseUrl: 'https://transport.test', token: () => undefined, fetchImpl });

    await transport.callOperation('x.get', {}, read);
    expect(requests[0]?.headers.has('authorization')).toBe(false);
  });
});
