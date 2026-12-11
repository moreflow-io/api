import type { OperationCallResponse } from './response-metadata.js';
/** One page of a cursor-paginated operation, as the wire returns it. */
export type OperationCursorPage<Item = unknown> = {
    items: Item[];
    nextCursor: string | null;
};
/** Why cursor pagination stopped instead of yielding another page. */
export type CursorPaginationFailure = {
    code: 'NOT_PAGINATED' | 'INVALID_RESPONSE';
    message: string;
    status: number;
    body: unknown;
};
/**
 * Follows `nextCursor` from `input.cursor` (or the first page) until it is
 * null. Each page must be `{ items, nextCursor }`, and a cursor seen before,
 * the starting one included, fails instead of looping forever.
 */
export declare function followCursorPages(operationId: string, input: Record<string, unknown>, callPage: (pageInput: Record<string, unknown>) => Promise<OperationCallResponse<unknown>>, fail: (failure: CursorPaginationFailure) => Error): AsyncGenerator<OperationCallResponse<OperationCursorPage>, void, undefined>;
