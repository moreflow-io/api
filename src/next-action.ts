import { isRecord } from '@moreflow/sdk-internal/values';

/**
 * The one next step for an error no operation can fix (an expired credential,
 * a missing scope, a rate limit, an idempotency conflict, an approval): it
 * travels in `error.nextAction` beside a `recovery` that is then `null`.
 */
export type ApiNextAction = {
  kind: 'authenticate' | 'reauthorize' | 'retry' | 'approve' | 'discover';
  /** The one next step, in English. */
  instruction: string;
  /** OAuth protected-resource metadata path on the API origin. */
  resourceMetadataPath?: string | undefined;
  /** Path in the Moreflow web app where a person issues, reconnects or approves. */
  settingsPath?: string | undefined;
  /** Public API document path on the API origin that needs no credential. */
  documentationPath?: string | undefined;
  /** Scope bundles a reissued credential must include (any one admits the operation). */
  requiredScopes?: string[] | undefined;
  retryAfterSeconds?: number | undefined;
  /** For the retry: keep the same Idempotency-Key, choose a new one, or add the missing header. */
  idempotency?: 'same_key' | 'new_key' | 'add_header' | undefined;
};

const nextActionKinds: readonly string[] = ['authenticate', 'reauthorize', 'retry', 'approve', 'discover'];

/** Whether a runtime error body's `nextAction` has the documented shape. */
export function isNextAction(value: unknown): value is ApiNextAction {
  return (
    isRecord(value) &&
    typeof value.kind === 'string' &&
    nextActionKinds.includes(value.kind) &&
    typeof value.instruction === 'string'
  );
}
