import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { isOperationError, MoreflowApiClient, MoreflowApiError, publicApiOperationMetadata } from './index';

type ExportTarget = { types: string; import: string };

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  exports: Record<string, ExportTarget>;
};

function validationFailure() {
  return new Response(
    JSON.stringify({
      success: false,
      error: {
        category: 'INVALID_ARGUMENT',
        code: 'VALIDATION_ERROR',
        message: 'Invalid input.',
        recovery: null,
        details: {
          fieldViolations: [
            { field: 'email', code: 'invalid_string', description: 'Enter a valid email address.' },
            { field: 'broken' }
          ]
        },
        requestId: 'req_1'
      }
    }),
    { status: 400, headers: { 'content-type': 'application/json' } }
  );
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
});

describe('@moreflow/api package entries', () => {
  it('imports the full client without parsing any declared error template', async () => {
    const parse = vi.spyOn(JSON, 'parse');
    const distribution = await import('../dist/index.js');
    // Declared error templates are the only JSON parsed with a reviver; the test runner parses its own JSON without one.
    expect(parse.mock.calls.filter(([, reviver]) => typeof reviver === 'function')).toEqual([]);
    parse.mockRestore();

    // Read lazily, the declared errors equal the source metadata and are cached per operation.
    const errors = distribution.publicApiOperationMetadata['clients.get'].errors;
    expect(errors).toEqual(publicApiOperationMetadata['clients.get'].errors);
    expect(distribution.publicApiOperationMetadata['clients.get'].errors).toBe(errors);
    expect(errors.find((declared) => declared.code === 'FORBIDDEN')?.recovery).toEqual({
      operation: 'operations.discovery.get',
      args: { id: 'clients.get' }
    });
  });

  it('exports one importable, self-contained subpath per operation module', async () => {
    const moduleSubpaths = Object.keys(manifest.exports).filter((key) => key !== '.' && key !== './transport');
    expect(moduleSubpaths).toContain('./clients');
    expect(moduleSubpaths).toContain('./invoices');
    for (const subpath of moduleSubpaths) {
      const target = manifest.exports[subpath]!;
      const slug = subpath.slice(2);
      expect(target).toEqual({ types: `./dist/entries/${slug}.d.ts`, import: `./dist/entries/${slug}.js` });
      const entry = readFileSync(new URL(`.${target.import.slice(1)}`, new URL('../', import.meta.url)), 'utf8');
      // Tree-shakeable: an entry imports shared chunks, never the full client entry.
      expect(entry).not.toMatch(/index\.js/u);
    }

    const requests: Request[] = [];
    const clients = await import('../dist/entries/clients.js');
    const client = clients.createClientsClient({
      baseUrl: 'https://entries.test',
      token: 'fixture-token',
      fetchImpl: async (input: RequestInfo | URL, init?: RequestInit) => {
        requests.push(new Request(input, init));
        return new Response(JSON.stringify({ id: 'client_1' }));
      }
    });
    await expect(client.get({ clientId: 'client_1' })).resolves.toEqual({ id: 'client_1' });
    expect(requests[0]?.url).toBe('https://entries.test/operations/clients.get');
    expect(clients.clientsOperationIds).toContain('clients.get');
    expect(clients.clientsOperationIds).not.toContain('invoices.send');
  });

  it('keeps the declared recovery on a module entry error', async () => {
    const clients = await import('../dist/entries/clients.js');
    const client = clients.createClientsClient({
      baseUrl: 'https://entries.test',
      token: 'fixture-token',
      fetchImpl: async () =>
        new Response(
          JSON.stringify({ error: { category: 'PERMISSION_DENIED', code: 'FORBIDDEN', message: 'No.' } }),
          { status: 403 }
        )
    });
    const error = await client.get({ clientId: 'client_1' }).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(clients.MoreflowApiErrorBase);
    expect(clients.isOperationError(error, 'clients.get')).toBe(true);
    expect(clients.isOperationError(error, 'clients.create')).toBe(false);
    // The root narrowing recognizes a module entry's error, though it is no MoreflowApiError instance.
    expect(error).not.toBeInstanceOf(MoreflowApiError);
    expect(isOperationError(error, 'clients.get')).toBe(true);
    expect((error as InstanceType<typeof clients.MoreflowApiErrorBase>).declaredRecovery).toEqual({
      operation: 'operations.discovery.get',
      args: { id: 'clients.get' }
    });
  });
});

describe('MoreflowApiError helpers', () => {
  const client = new MoreflowApiClient({
    baseUrl: 'https://errors.test',
    token: 'fixture-token',
    fetchImpl: async () => validationFailure()
  });

  it('exposes the well-formed field violations and narrows to one operation', async () => {
    const error: unknown = await client.clientsGet({ clientId: 'client_1' }).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(MoreflowApiError);
    expect(isOperationError(error, 'clients.get')).toBe(true);
    expect(isOperationError(error, 'clients.create')).toBe(false);
    if (!isOperationError(error, 'clients.get')) throw new Error('expected a clients.get error');
    const code: 'VALIDATION_ERROR' | (typeof error)['code'] = error.code;
    expect(code).toBe('VALIDATION_ERROR');
    expect(error.fieldViolations).toEqual([
      { field: 'email', code: 'invalid_string', description: 'Enter a valid email address.' }
    ]);
  });

  it('returns no field violations when the error names none', () => {
    const error = new MoreflowApiError({
      operationId: 'clients.get',
      status: 404,
      error: { category: 'NOT_FOUND', code: 'NOT_FOUND', message: 'Missing.', recovery: null, details: {}, requestId: 'r' }
    });
    expect(error.fieldViolations).toEqual([]);
    expect(isOperationError(new Error('plain'), 'clients.get')).toBe(false);
  });

  it('rejects values that are no operation error', () => {
    for (const value of [undefined, null, 'clients.get', 42, {}, { operationId: 'clients.get' }, new Error('plain')]) {
      expect(isOperationError(value, 'clients.get')).toBe(false);
    }
  });
});
