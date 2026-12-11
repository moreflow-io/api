import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  createMoreflowApiClient,
  MoreflowApiClient as DistributionClient,
  publicApiOperationIds as distributionIds,
  publicApiOperationMetadata as distributionMetadata
} from '../dist/index.js';
import { MoreflowApiClient, publicApiOperationIds, publicApiOperationMetadata } from './index';

describe('@moreflow/api package distributions', () => {
  it('ships every source operation, metadata entry and named client method', () => {
    expect(distributionIds).toEqual(publicApiOperationIds);
    expect(distributionMetadata).toEqual(publicApiOperationMetadata);
    expect(Object.getOwnPropertyNames(DistributionClient.prototype)).toEqual(
      Object.getOwnPropertyNames(MoreflowApiClient.prototype)
    );
  });

  it('excludes renamed former operation ids from the generated client and keeps their canonical ids', () => {
    const formerIds = ['clients.detail', 'deals.deals.detail', 'clients.followUps.remove'];
    const canonicalIds = ['clients.get', 'deals.get', 'clients.followUps.delete'];
    for (const formerId of formerIds) {
      expect(distributionIds).not.toContain(formerId);
      expect(distributionMetadata).not.toHaveProperty([formerId]);
      expect(readFileSync(new URL('./index.ts', import.meta.url), 'utf8')).not.toContain(`"${formerId}"`);
      expect(readFileSync(new URL('../dist/index.js', import.meta.url), 'utf8')).not.toContain(`"${formerId}"`);
    }
    for (const canonicalId of canonicalIds) {
      expect(distributionIds).toContain(canonicalId);
      expect(distributionMetadata).toHaveProperty([canonicalId]);
    }
  });

  it('declares exactly the operations supported by the generated source', () => {
    const modulesDir = new URL('../dist/modules/', import.meta.url);
    const declaredIds = (readdirSync(modulesDir) as string[])
      .filter((file: string) => file.endsWith('.d.ts'))
      .sort()
      .flatMap((file: string) => {
        const declaration = readFileSync(new URL(file, modulesDir), 'utf8');
        const contract = declaration.split('export type ')[1] ?? '';
        return [...contract.matchAll(/^    "([^"]+)": \{/gm)].map((match) => match[1]!);
      })
      .sort((left: string, right: string) => left.localeCompare(right));
    expect(declaredIds).toEqual(publicApiOperationIds);
  });

  it('calls the delivered deals summary method through the package runtime entry', async () => {
    const requests: Request[] = [];
    const summary = {
      pipelineId: null,
      stages: [],
      totals: { count: 0, byCurrency: [] },
      winRate: { won: 0, lost: 0, rate: null },
      staleCount: 0,
      overdueCount: 0
    };
    const client = createMoreflowApiClient({
      baseUrl: 'https://sdk-distribution.test',
      token: 'fixture-token',
      fetchImpl: async (input, init) => {
        requests.push(new Request(input, init));
        return new Response(JSON.stringify(summary), { status: 200 });
      }
    });

    await expect(client.dealsSummaryGet()).resolves.toEqual(summary);
    expect(requests).toHaveLength(1);
    expect(requests[0]?.url).toBe(
      'https://sdk-distribution.test/operations/deals.summary.get'
    );
    expect(requests[0]?.headers.get('authorization')).toBe('Bearer fixture-token');
    await expect(requests[0]?.json()).resolves.toEqual({});
  });
});

it('removes former API-only error codes instead of shipping compatibility aliases', () => {
  for (const file of ['./index.ts', '../dist/index.js', '../dist/index.d.ts']) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8');
    for (const oldCode of ['REQUEST_ABORTED', 'API_REQUEST_ERROR', 'API_SERVER_ERROR']) {
      expect(source).not.toContain(oldCode);
    }
  }
});

it('references only real generated client methods in README.md', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  expect(readme).not.toContain('apiTokensAgentCreate');
  expect(readme).toContain('accountApiTokensCreate()');
  const prototypeMethods = new Set(Object.getOwnPropertyNames(MoreflowApiClient.prototype));
  for (const method of [
    'accountApiTokensCreate',
    'clientsList',
    'clientsCreate',
    'dealsUpdate',
    'operationsList',
    'operationsDescribe'
  ]) {
    expect(prototypeMethods.has(method)).toBe(true);
  }
});
