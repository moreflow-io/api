import {
  MoreflowOperationTransport,
  type MoreflowApiClientOptions,
  type PublicApiDeclaredError,
  type RequestOptions
} from './transport.js';

export { isMoreflowError } from './internal/errors.js';
export {
  type ApiClientError,
  type ApiClientErrorCode,
  type ApiErrorCategory,
  type ApiJsonObject,
  type ApiJsonPrimitive,
  type ApiJsonValue,
  type ApiRecovery,
  apiErrorCategories,
  createIdempotencyKey,
  type FetchLike,
  MoreflowApiErrorBase,
  type MoreflowApiClientOptions,
  type MoreflowApiErrorShape,
  type PublicApiDeclaredError,
  type RequestOptions
} from './transport.js';
export { verifyWebhook, type VerifyWebhookInput, type WebhookHeaders, WEBHOOK_TOLERANCE_SECONDS } from './webhooks.js';

/** Wire ids stay assignable to ordinary strings at the public package boundary. */
export type ApiAccountId = string;
export type ApiClientId = string;
export type ApiUserId = string;

export type PublicApiOperationMetadata = {
  kind: 'query' | 'mutation' | 'job';
  stability: 'stable' | 'beta';
  contractVersion: number;
  idempotencyRequired: boolean;
  cursor: boolean;
  method: string;
  contractUri: string;
  outputSchemaUri: string;
  errors: readonly PublicApiDeclaredError[];
};

export interface OperationInvoker {
  invokeOperation(operationId: string, input: unknown, options?: RequestOptions): Promise<unknown>;
}

/**
 * The catalog-aware client: it calls only operations its bundled contract
 * metadata knows and derives each call's transport policy from that contract.
 */
export abstract class MoreflowApiClientBase extends MoreflowOperationTransport implements OperationInvoker {
  private readonly operationMetadata: Readonly<Record<string, PublicApiOperationMetadata>>;

  constructor(
    options: MoreflowApiClientOptions,
    operationMetadata: Readonly<Record<string, PublicApiOperationMetadata>>
  ) {
    super(options);
    this.operationMetadata = operationMetadata;
  }

  async invokeOperation(
    operationId: string,
    input: unknown,
    options: RequestOptions = {}
  ): Promise<unknown> {
    if (!Object.hasOwn(this.operationMetadata, operationId)) {
      throw new Error(`Unknown public API operation: ${String(operationId)}`);
    }
    const metadata = this.operationMetadata[operationId]!;
    return this.callOperation(
      operationId,
      input,
      {
        idempotencyRequired: metadata.idempotencyRequired,
        replaySafe: metadata.kind === 'query' || metadata.idempotencyRequired,
        declaredErrors: metadata.errors
      },
      options
    );
  }
}
