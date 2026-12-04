import { describe, expect, it } from 'vitest';
import { MoreflowApiClient as DistributionClient, MoreflowApiError as DistributionError } from '../dist/index.js';
import {
  MoreflowApiErrorBase as DistributionErrorBase,
  MoreflowOperationTransport as DistributionTransport
} from '../dist/transport.js';
import { MoreflowApiErrorBase, MoreflowOperationTransport, type OperationCallPolicy } from './transport';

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
    const transport = new MoreflowOperationTransport({ baseUrl: 'http://transport.test/', token: 'fixture-token', fetchImpl });

    await expect(transport.callOperation('brandNew.things.create', { name: 'x' }, read)).resolves.toEqual({ ok: true });

    expect(requests[0]?.url).toBe('http://transport.test/operations/brandNew.things.create');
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

  it('shares one transport and error class between the package entry points', async () => {
    expect(Object.getPrototypeOf(Object.getPrototypeOf(DistributionClient.prototype))).toBe(DistributionTransport.prototype);
    expect(Object.getPrototypeOf(DistributionError.prototype)).toBe(DistributionErrorBase.prototype);
  });
});
