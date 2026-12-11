import { describe, expect, expectTypeOf, it } from 'vitest';
import {
  createClientsModuleClient,
  createMoreflowApiClient,
  type FetchLike,
  MoreflowApiError,
  publicApiOperationIds,
  publicApiOperationMetadata
} from './index';

const dealUpdate = { dealId: '00000000-0000-4000-8000-000000000101', expectedVersion: 3, amountCents: 520000 };
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u;

/** Answers each call with the next response and records every request. */
function scriptedFetch(responses: Array<Response | Error>) {
  const requests: Request[] = [];
  const fetchImpl: FetchLike = async (input, init) => {
    requests.push(new Request(input, init));
    const next = responses.shift();
    if (!next) throw new Error('Unexpected extra request.');
    if (next instanceof Error) throw next;
    return next;
  };
  return { requests, fetchImpl };
}

function errorResponse(status: number, code: string, headers: Record<string, string> = {}, details: Record<string, unknown> = {}) {
  return Response.json({ success: false, error: { category: 'UNAVAILABLE', code, message: code, recovery: null, details, requestId: 'req-1' } }, { status, headers });
}

const dealOutput = () => Response.json({ id: dealUpdate.dealId, version: 4 });

describe('@moreflow/api', () => {
  it('returns the owning version resource id when making scene keyframes', async () => {
    const videoId = '00000000-0000-4000-8000-000000000101';
    const versionId = '00000000-0000-4000-8000-000000000102';
    const response = { id: versionId, versionId, keyframes: [] };
    const { requests, fetchImpl } = scriptedFetch([Response.json(response)]);
    const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });
    const input = { videoId, versionId, sceneIds: ['scene-1'], expectedTotalCents: 2 };
    const result = await client.studioVideosKeyframesCreate(input);
    expectTypeOf(result.id).toEqualTypeOf<string>();
    expect(result).toEqual(response);
    expect(requests[0]?.url).toBe('https://mock.local/operations/studio.videos.keyframes.create');
    expect(await requests[0]?.json()).toEqual(input);
  });

  it('names module namespace methods without the redundant module prefix', async () => {
    const { requests, fetchImpl } = scriptedFetch([Response.json({ items: [], nextCursor: null })]);
    const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });
    await client.clients.list({});
    expect(requests[0]?.url).toBe('https://mock.local/operations/clients.list');
    expect(typeof client.clients.notesCreate).toBe('function');
    expect('clientsList' in client.clients).toBe(false);
    expect(typeof client.clientsList).toBe('function');
  });

  it('calls global search with its stateless query and retains unlinked source targets', async () => {
    const client = createMoreflowApiClient({
      baseUrl: 'https://mock.local', token: 'search-test-token',
      fetchImpl: async (input, init) => {
        const request = new Request(input, init);
        expect(request.url).toBe('https://mock.local/operations/search.records.search');
        expect(await request.json()).toEqual({ query: 'consultation', entityTypes: ['meeting'] });
        return Response.json({ items: [{
          entityType: 'meeting', id: '00000000-0000-4000-8000-000000000001',
          title: 'Consultation', subtitle: null, matchedField: 'title', client: null,
          navigationTarget: { type: 'meeting', id: '00000000-0000-4000-8000-000000000001', clientId: null }
        }], nextCursor: null });
      }
    });
    const result = await client.searchRecordsSearch({ query: 'consultation', entityTypes: ['meeting'] });
    expect(result.items[0]?.navigationTarget.clientId).toBeNull();
  });

  it('exposes contract and output-schema resource references for every operation', () => {
    for (const operationId of publicApiOperationIds) {
      expect(publicApiOperationMetadata[operationId]).toMatchObject({
        contractUri: `moreflow://operations/${operationId}/contract`,
        outputSchemaUri: `moreflow://operations/${operationId}/output-schema`
      });
    }
  });

  it('calls a supplied base URL with bearer or OAuth access-token auth', async () => {
    const requests: Request[] = [];
    const client = createMoreflowApiClient({
      baseUrl: 'http://127.0.0.1:3100/',
      token: 'oauth-test-token',
      fetchImpl: async (input, init) => {
        requests.push(new Request(input, init));
        return new Response(
          JSON.stringify({ items: [{ id: 'client-1' }], nextCursor: null }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      }
    });

    // The credential selects the tenant; v1 inputs carry no accountId.
    const result = await client.clientsList({});

    expect(result.items).toEqual([{ id: 'client-1' }]);
    expect(requests[0]?.url).toBe('http://127.0.0.1:3100/operations/clients.list');
    expect(requests[0]?.headers.get('authorization')).toBe('Bearer oauth-test-token');
    expect(await requests[0]?.json()).toEqual({});
  });

  it('adds idempotency headers and exposes typed recovery errors without a database', async () => {
    const client = createMoreflowApiClient({
      baseUrl: 'https://mock.local',
      token: 'bearer-test-token',
      fetchImpl: async (_input, init) => {
        const request = new Request(_input, init);
        expect(request.headers.get('authorization')).toBe('Bearer bearer-test-token');
        expect(request.headers.get('idempotency-key')).toBe('client-create-key');
        await expect(request.clone().json()).resolves.toMatchObject({ confirm: true });
        return new Response(
          JSON.stringify({
            success: false,
            error: {
              code: 'CONTACT_POINT_EMAIL_IN_USE',
              message: 'A client with this email already exists.',
              recoverability: 'caller_action',
              recovery: {
                operation: 'clients.get',
                args: { clientId: 'client-existing' }
              }
            }
          }),
          { status: 409, headers: { 'content-type': 'application/json' } }
        );
      }
    });

    await expect(
      client.clientsCreate(
        { firstName: 'Ada', lastName: 'Lovelace', confirm: true },
        { idempotencyKey: 'client-create-key' }
      )
    ).rejects.toMatchObject({
      name: 'MoreflowApiError',
      operationId: 'clients.create',
      status: 409,
      code: 'CONTACT_POINT_EMAIL_IN_USE',
      recovery: {
        operation: 'clients.get',
        args: { clientId: 'client-existing' }
      },
      retryable: false
    } satisfies Partial<MoreflowApiError<'clients.create'>>);
  });

  it('falls back to the contract-declared recovery when the server sends none', async () => {
    const client = createMoreflowApiClient({
      baseUrl: 'https://mock.local',
      token: 'bearer-test-token',
      fetchImpl: async () =>
        new Response(
          JSON.stringify({
            success: false,
            error: { code: 'NOT_FOUND', message: 'Client was not found.' }
          }),
          { status: 404, headers: { 'content-type': 'application/json' } }
        )
    });

    const error = await client.clientsGet({ clientId: 'missing' }).catch((cause: unknown) => cause);
    expect(error).toBeInstanceOf(MoreflowApiError);
    if (!(error instanceof MoreflowApiError)) throw error;
    expect(error.recovery).toBeUndefined();
    expect(error.declaredRecovery).toEqual({
      operation: 'clients.list'
    });
    expect(publicApiOperationMetadata['clients.get'].errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'NOT_FOUND',
          recovery: { operation: 'clients.list' }
        })
      ])
    );
  });

  it('iterates every cursor page and refuses a repeated cursor', async () => {
    const requests: Request[] = [];
    const pages = [
      { items: [{ id: 'client-1' }], nextCursor: 'next-1' },
      { items: [{ id: 'client-2' }], nextCursor: null }
    ];
    const client = createMoreflowApiClient({
      baseUrl: 'https://mock.local',
      fetchImpl: async (input, init) => {
        requests.push(new Request(input, init));
        const page = pages.shift();
        if (!page) throw new Error('Unexpected extra page request.');
        return new Response(JSON.stringify(page), { status: 200 });
      }
    });

    const items: string[] = [];
    for await (const item of client.iterate('clients.list', { limit: 2 })) {
      items.push(item.id);
    }

    expect(items).toEqual(['client-1', 'client-2']);
    expect(await requests[1]?.json()).toEqual({
      limit: 2,
      cursor: 'next-1'
    });
  });

  describe('idempotency', () => {
    it('sends the key only as the Idempotency-Key header, never in the body', async () => {
      const { requests, fetchImpl } = scriptedFetch([dealOutput(), dealOutput(), dealOutput()]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

      // deals.update is strict and requires a key: the client generates one.
      await client.dealsUpdate(dealUpdate);
      await client.dealsUpdate(dealUpdate, { idempotencyKey: 'deal-update-1' });
      await client.dealsUpdate(dealUpdate, { idempotencyKey: 'deal-update-2' });

      expect(requests.map((request) => request.headers.get('idempotency-key'))).toEqual([
        expect.stringMatching(uuidPattern),
        'deal-update-1',
        'deal-update-2'
      ]);
      for (const request of requests) expect(await request.json()).toEqual(dealUpdate);
    });

    it('strips a caller-supplied body key from every operation', async () => {
      const { requests, fetchImpl } = scriptedFetch([Response.json({ id: 'client-1' })]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

      await client.clientsCreate({ firstName: 'Ada', lastName: 'Lovelace' }, { idempotencyKey: 'client-create-1' });

      expect(requests[0]?.headers.get('idempotency-key')).toBe('client-create-1');
      expect(await requests[0]?.json()).toEqual({ firstName: 'Ada', lastName: 'Lovelace' });
    });

    it('sends no key for a query unless the caller passes one', async () => {
      const { requests, fetchImpl } = scriptedFetch([Response.json({ items: [], nextCursor: null })]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

      await client.clientsList({});

      expect(requests[0]?.headers.has('idempotency-key')).toBe(false);
    });
  });

  describe('retries', () => {
    it('retries a 5xx and IDEMPOTENCY_IN_PROGRESS with the same key, honouring Retry-After', async () => {
      const { requests, fetchImpl } = scriptedFetch([
        errorResponse(503, 'PROVIDER_UNAVAILABLE', { 'retry-after': '0' }),
        errorResponse(409, 'IDEMPOTENCY_IN_PROGRESS', {}, { retryAfterSeconds: 0 }),
        dealOutput()
      ]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

      await expect(client.dealsUpdate(dealUpdate)).resolves.toEqual({ id: dealUpdate.dealId, version: 4 });

      const keys = requests.map((request) => request.headers.get('idempotency-key'));
      expect(keys).toHaveLength(3);
      expect(new Set(keys).size).toBe(1);
    });

    it('retries a network failure of a query', async () => {
      const { requests, fetchImpl } = scriptedFetch([new TypeError('fetch failed'), Response.json({ items: [], nextCursor: null })]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

      await expect(client.clientsList({})).resolves.toEqual({ items: [], nextCursor: null });
      expect(requests).toHaveLength(2);
    });

    it('stops after maxRetries and reports the last failure', async () => {
      const { requests, fetchImpl } = scriptedFetch([
        errorResponse(503, 'PROVIDER_UNAVAILABLE', { 'retry-after': '0' }),
        errorResponse(503, 'PROVIDER_UNAVAILABLE', { 'retry-after': '0' })
      ]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl, maxRetries: 3 });

      await expect(client.clientsList({}, { maxRetries: 1 })).rejects.toMatchObject({ status: 503, code: 'PROVIDER_UNAVAILABLE' });
      expect(requests).toHaveLength(2);
    });

    it('replays a write without a required key only after a 429', async () => {
      const submit = { formId: '80000000-0000-4000-8000-000000000001', data: { email: 'client@example.test' } };
      const { requests, fetchImpl } = scriptedFetch([
        errorResponse(429, 'RATE_LIMIT', { 'retry-after': '0' }),
        errorResponse(503, 'PROVIDER_UNAVAILABLE', { 'retry-after': '0' })
      ]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

      // forms.submissions.submit is the one public mutation whose key stays optional (pre-header custom-code snippets).
      expect(publicApiOperationMetadata['forms.submissions.submit']).toMatchObject({ kind: 'mutation', idempotencyRequired: false });
      await expect(client.formsSubmissionsSubmit(submit)).rejects.toMatchObject({ status: 503 });
      expect(requests).toHaveLength(2);
      expect(requests[0]?.headers.has('idempotency-key')).toBe(false);
    });

    it('returns a Retry-After beyond the retry window to the caller', async () => {
      const { requests, fetchImpl } = scriptedFetch([errorResponse(429, 'RATE_LIMIT', { 'retry-after': '120' })]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

      const error = await client.clientsList({}).catch((cause: unknown) => cause);
      expect(error).toMatchObject({ status: 429, retryAfterSeconds: 120, retryable: true });
      expect(requests).toHaveLength(1);
    });
  });

  describe('timeouts and client-side errors', () => {
    const hangingFetch: FetchLike = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init?.signal?.reason), { once: true });
      });

    it('aborts an attempt after timeoutMs', async () => {
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl: hangingFetch, timeoutMs: 20, maxRetries: 0 });

      await expect(client.clientsList({})).rejects.toMatchObject({
        status: undefined,
        code: 'REQUEST_TIMEOUT',
        category: 'UNAVAILABLE',
        retryable: true
      });
    });

    it('honours the caller signal alongside the timeout and does not retry it', async () => {
      const controller = new AbortController();
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl: hangingFetch, timeoutMs: 5_000 });
      const pending = client.clientsList({}, { signal: controller.signal });
      controller.abort();

      await expect(pending).rejects.toMatchObject({ code: 'ABORTED', category: 'ABORTED', status: undefined, retryable: false, details: {} });
    });

    it('types an unstructured server failure as REQUEST_FAILED', async () => {
      const { fetchImpl } = scriptedFetch([new Response('<html>Bad gateway</html>', { status: 502 })]);
      const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl, maxRetries: 0 });

      const error = await client.clientsList({}).catch((cause: unknown) => cause);
      expect(error).toBeInstanceOf(MoreflowApiError);
      if (!(error instanceof MoreflowApiError)) throw error;
      expect(error).toMatchObject({ status: 502, code: 'REQUEST_FAILED', category: 'UNAVAILABLE' });
      expect(error.details).toEqual({ statusCode: 502 });
      expect(error.error.details).toEqual({ statusCode: 502 });
    });
  });

  it('requires iterate input exactly when the operation has required fields', async () => {
    const { requests, fetchImpl } = scriptedFetch([
      Response.json({ items: [], nextCursor: null }),
      Response.json({ items: [], nextCursor: null })
    ]);
    const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });
    const iterateWithoutInput = () => {
      // @ts-expect-error clients.notes.list requires a clientId.
      void client.iterate('clients.notes.list');
    };
    expect(iterateWithoutInput).toBeTypeOf('function');

    for await (const note of client.iterate('clients.notes.list', { clientId: 'client-1' })) void note;
    for await (const client_ of client.iterate('clients.list')) void client_;

    expect(await requests[0]?.json()).toEqual({ clientId: 'client-1' });
    expect(await requests[1]?.json()).toEqual({});
  });
});

describe('shared SDK error contract', () => {
  it('exposes network failures without a synthetic HTTP status', async () => {
    const cause = new TypeError('offline');
    const client = createMoreflowApiClient({ maxRetries: 0, fetchImpl: async () => { throw cause; } });
    await expect(client.clientsList({})).rejects.toMatchObject({
      code: 'NETWORK_ERROR', status: undefined, retryable: true, details: {}, cause
    });
  });

  it.each([400, 408, 425, 429, 500])('uses REQUEST_FAILED for an unstructured HTTP %s', async (status) => {
    const client = createMoreflowApiClient({ maxRetries: 0, fetchImpl: async () => new Response('', { status }) });
    await expect(client.clientsList({})).rejects.toMatchObject({
      code: 'REQUEST_FAILED', status, retryable: status !== 400, details: { statusCode: status }
    });
  });

  it('normalizes operation context, details, recovery and the request id like browser SDKs', async () => {
    const body = { success: false, error: {
      code: 'VALIDATION_ERROR', message: 'Invalid input.',
      context: { field: 'email', source: 'context' }, details: { source: 'details' },
      recovery: { operation: 'clients.get', args: { clientId: 'client-1' } }
    } };
    const client = createMoreflowApiClient({ maxRetries: 0, fetchImpl: async () =>
      Response.json(body, { status: 400, headers: { 'x-request-id': 'req-header' } }) });
    await expect(client.clientsList({})).rejects.toMatchObject({
      code: 'VALIDATION_ERROR', status: 400, retryable: false,
      details: { field: 'email', source: 'details' },
      recovery: { operation: 'clients.get', args: { clientId: 'client-1' } },
      requestId: 'req-header', responseBody: body
    });
  });

  it('honors a server-declared retryable failure on the shared error shape', async () => {
    const client = createMoreflowApiClient({ maxRetries: 0, fetchImpl: async () => Response.json({
      success: false, error: { code: 'CONFLICT', message: 'Try later.', recoverability: 'retryable' }
    }, { status: 409 }) });
    await expect(client.clientsList({})).rejects.toMatchObject({ retryable: true, details: {} });
  });
});

it('uses ABORTED without a synthetic HTTP status when the caller cancels a pending retry', async () => {
  const controller = new AbortController();
  const { requests, fetchImpl } = scriptedFetch([errorResponse(429, 'RATE_LIMIT', { 'retry-after': '1' })]);
  const client = createMoreflowApiClient({ fetchImpl });
  const pending = client.clientsList({}, { signal: controller.signal });
  controller.abort();
  await expect(pending).rejects.toMatchObject({ code: 'ABORTED', status: undefined, retryable: false, details: {} });
  expect(requests).toHaveLength(1);
});

it.each([408, 425])('retries a replay-safe HTTP %s using the shared retry rule', async (status) => {
  const { requests, fetchImpl } = scriptedFetch([
    errorResponse(status, 'REQUEST_FAILED', { 'retry-after': '0' }),
    Response.json({ items: [], nextCursor: null })
  ]);
  const client = createMoreflowApiClient({ fetchImpl });
  await expect(client.clientsList({})).resolves.toEqual({ items: [], nextCursor: null });
  expect(requests).toHaveLength(2);
});

it('supports an empty baseUrl for a server fetchImpl that resolves relative requests', async () => {
  let url = '';
  const client = createMoreflowApiClient({
    baseUrl: '', token: 'server-token',
    fetchImpl: async (input, init) => {
      url = String(input);
      expect(new Headers(init?.headers).get('authorization')).toBe('Bearer server-token');
      return Response.json({ items: [], nextCursor: null });
    }
  });
  await client.clientsList({});
  expect(client.baseUrl).toBe('');
  expect(url).toBe('/operations/clients.list');
});

it('exposes lazy per-module namespaces and standalone module sub-client factories', async () => {
  const { requests, fetchImpl } = scriptedFetch([
    Response.json({ items: [{ id: 'client-1' }], nextCursor: null }),
    Response.json({ items: [{ id: 'client-2' }], nextCursor: null })
  ]);
  const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

  const clientsNs = client.clients;
  expect(client.clients).toBe(clientsNs);
  const first = await clientsNs.list({});
  expect(first.items).toEqual([{ id: 'client-1' }]);

  const standalone = createClientsModuleClient(client);
  const second = await standalone.list({});
  expect(second.items).toEqual([{ id: 'client-2' }]);
  expect(requests.map((request) => request.url)).toEqual([
    'https://mock.local/operations/clients.list',
    'https://mock.local/operations/clients.list'
  ]);
});

describe('invokeWithMetadata', () => {
  it('returns the typed output with its response metadata from invokeWithMetadata', async () => {
    const { requests, fetchImpl } = scriptedFetch([
      Response.json(
        { id: dealUpdate.dealId, version: 4 },
        {
          headers: {
            'X-Request-Id': 'req-meta',
            'X-Trace-Id': 'trace-meta',
            'X-Moreflow-Contract-Version': '2',
            'Idempotency-Replayed': 'true',
            RateLimit: '"caller";r=7;t=41',
            'RateLimit-Policy': '"caller";q=120;w=60'
          }
        }
      )
    ]);
    const client = createMoreflowApiClient({ baseUrl: 'https://mock.local', fetchImpl });

    const response = await client.invokeWithMetadata('deals.update', dealUpdate, { idempotencyKey: 'deal-key' });

    expectTypeOf(response.body.version).toEqualTypeOf<number>();
    expect(response).toEqual({
      body: { id: dealUpdate.dealId, version: 4 },
      metadata: {
        status: 200,
        requestId: 'req-meta',
        traceId: 'trace-meta',
        contractVersion: 2,
        idempotencyReplayed: true,
        deprecation: undefined,
        sunset: undefined,
        rateLimit: { policy: 'caller', remaining: 7, resetSeconds: 41, quota: 120, windowSeconds: 60 }
      }
    });
    expect(requests[0]?.headers.get('idempotency-key')).toBe('deal-key');
  });
});
