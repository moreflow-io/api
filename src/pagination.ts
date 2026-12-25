import { isRecord } from '@moreflow/sdk-internal/values';
import type { OperationCallResponse } from './response-metadata.js';

/** One page of a cursor-paginated operation, as the wire returns it. */
export type OperationCursorPage<Item = unknown> = { items: Item[]; nextCursor: string | null };

/** Why cursor pagination stopped instead of yielding another page. */
export type CursorPaginationFailure = {
  code: 'NOT_PAGINATED' | 'INVALID_RESPONSE';
  message: string;
  status: number;
  body: unknown;
};

function isCursorPage(body: unknown): body is OperationCursorPage {
  return (
    isRecord(body) && Array.isArray(body.items) && (body.nextCursor === null || typeof body.nextCursor === 'string')
  );
}

/**
 * Follows `nextCursor` from `input.cursor` (or the first page) until it is
 * null. Each page must be `{ items, nextCursor }`, and a cursor seen before,
 * the starting one included, fails instead of looping forever.
 */
export async function* followCursorPages(
  operationId: string,
  input: Record<string, unknown>,
  callPage: (pageInput: Record<string, unknown>) => Promise<OperationCallResponse<unknown>>,
  fail: (failure: CursorPaginationFailure) => Error
): AsyncGenerator<OperationCallResponse<OperationCursorPage>, void, undefined> {
  const seenCursors = new Set<string>();
  let cursor = typeof input.cursor === 'string' && input.cursor !== '' ? input.cursor : undefined;
  if (cursor !== undefined) seenCursors.add(cursor);
  for (;;) {
    const response = await callPage(cursor === undefined ? input : { ...input, cursor });
    const { body, metadata } = response;
    if (!isCursorPage(body)) {
      throw fail({
        code: 'NOT_PAGINATED',
        message: `${operationId} does not return pages ({ items, nextCursor }), so it cannot be iterated.`,
        status: metadata.status,
        body,
      });
    }
    yield { body, metadata };
    if (body.nextCursor === null || body.nextCursor === '') return;
    if (seenCursors.has(body.nextCursor)) {
      throw fail({
        code: 'INVALID_RESPONSE',
        message: `The ${operationId} cursor repeated; refusing to loop forever.`,
        status: metadata.status,
        body,
      });
    }
    seenCursors.add(body.nextCursor);
    cursor = body.nextCursor;
  }
}
