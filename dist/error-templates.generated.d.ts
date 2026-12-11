import type { PublicApiDeclaredError } from './client-core.js';
/**
 * One operation's declared errors, parsed on first read and cached: operation
 * metadata reads them through a getter, so importing the client parses none
 * and only a failed call (or a metadata reader) pays for its own operation.
 */
export declare function declaredErrors(operationId: string, indexes: readonly number[]): readonly PublicApiDeclaredError[];
