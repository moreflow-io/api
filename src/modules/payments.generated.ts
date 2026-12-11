// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ContractsGetOutputPayments } from '../shared-types.generated.js';

export type PaymentsContractMap = {
  "payments.create": {
    input: { clientId?: ApiClientId | undefined; contractId?: string | undefined; invoiceId?: string | undefined; meetingId?: string | undefined; type?: ("product") | ("contract") | ("meeting") | undefined; totalNetCents: number; totalGrossCents: number; amountCents?: number | undefined; currency: string; provider: string; paymentMethod?: ("card") | ("klarna") | ("paypal") | ("visa") | ("mastercard") | ("amex") | ("stripe") | ("stripe_card") | ("bank_transfer") | ("transfer") | ("external_payment") | ("manual") | undefined; items?: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>> | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; clientId: (ApiClientId) | (null); contractId: (string) | (null); invoiceId: (string) | (null); meetingId: (string) | (null); status: ("pending") | ("requires_action") | ("succeeded") | ("failed") | ("refunded") | ("cancelled") | ("voided"); type: ("product") | ("contract") | ("meeting"); amountCents: number; currency: string; provider: string; paymentMethod: ("card") | ("klarna") | ("paypal") | ("visa") | ("mastercard") | ("amex") | ("stripe") | ("stripe_card") | ("bank_transfer") | ("transfer") | ("external_payment") | ("manual"); createdAt: string; updatedAt: string; lineItems: Array<{ productId: (string) | (null); name: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; currency: string; vatPercentage: number; vatExemptionReason: (string) | (null); priceBasis: (("net") | ("gross")) | (null); }>; replayed: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("IDEMPOTENCY_CONFLICT") | ("CONFLICT")>;
  };
  "payments.get": {
    input: { paymentId?: string | undefined; };
    output: ContractsGetOutputPayments;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "payments.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; clientId?: ApiClientId | undefined; contractId?: string | undefined; invoiceId?: string | undefined; meetingId?: string | undefined; status?: ("pending") | ("requires_action") | ("succeeded") | ("failed") | ("refunded") | ("cancelled") | ("voided") | undefined; type?: ("product") | ("contract") | ("meeting") | undefined; provider?: string | undefined; createdStartAt?: string | undefined; createdEndAt?: string | undefined; orderBy?: ("createdAt desc") | ("createdAt asc") | ("amountCents desc") | ("amountCents asc") | undefined; };
    output: { items: Array<ContractsGetOutputPayments>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("INVALID_STATE")>;
  };
  "payments.public.contractPayments.list": {
    input: { contractId: string; shortLink: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; contractId: (string) | (null); invoiceId: (string) | (null); status: string; type: string; paymentMethod: string; provider: string; amountCents: number; currency: string; receivedAt: (string) | (null); createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "payments.refunds.create": {
    input: { paymentId: string; amountCents?: number | undefined; currency?: string | undefined; reason?: string | undefined; refundId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; paymentId: string; paymentStatus: ("pending") | ("requires_action") | ("succeeded") | ("failed") | ("refunded") | ("cancelled") | ("voided"); provider: ("stripe") | ("paypal"); amountCents: number; currency: string; status: ("completed") | ("pending"); replayed: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UNSUPPORTED_PROVIDER")>;
  };
  "payments.succeeded.count.get": {
    input: { receivedStartAt: string; receivedEndAt: string; };
    output: { id: "succeeded_payments_count"; count: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PAYMENT_COUNT_UNAVAILABLE")>;
  };
  "payments.summary.get": {
    input: Record<string, never>;
    output: { id: "payment_stats"; totalsByCurrency: Array<{ currency: string; invoicedGrossCents: number; collectedGrossCents: number; pendingGrossCents: number; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type PaymentsOperationId = keyof PaymentsContractMap;

export const paymentsOperationIds = [
  "payments.create",
  "payments.get",
  "payments.list",
  "payments.public.contractPayments.list",
  "payments.refunds.create",
  "payments.succeeded.count.get",
  "payments.summary.get",
] as const satisfies readonly PaymentsOperationId[];

export const paymentsOperationMetadata: Readonly<Record<PaymentsOperationId, PublicApiOperationMetadata>> = {
  "payments.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paymentsCreate",
    contractUri: "moreflow://operations/payments.create/contract",
    outputSchemaUri: "moreflow://operations/payments.create/output-schema",
    get errors() {
      return declaredErrors("payments.create", [22,25,16,0,1,2,4,5,6,7,8,9,10,11,422,1302]);
    }
  },
  "payments.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "paymentsGet",
    contractUri: "moreflow://operations/payments.get/contract",
    outputSchemaUri: "moreflow://operations/payments.get/output-schema",
    get errors() {
      return declaredErrors("payments.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "payments.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "paymentsList",
    contractUri: "moreflow://operations/payments.list/contract",
    outputSchemaUri: "moreflow://operations/payments.list/output-schema",
    get errors() {
      return declaredErrors("payments.list", [22,25,16,0,2,3,4,7,8,9,10,11,470,1303]);
    }
  },
  "payments.public.contractPayments.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "paymentsPublicContractPaymentsList",
    contractUri: "moreflow://operations/payments.public.contractPayments.list/contract",
    outputSchemaUri: "moreflow://operations/payments.public.contractPayments.list/output-schema",
    get errors() {
      return declaredErrors("payments.public.contractPayments.list", [22,25,16,2,3,4,7,8,9,10,11,1304,1305]);
    }
  },
  "payments.refunds.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "paymentsRefundsCreate",
    contractUri: "moreflow://operations/payments.refunds.create/contract",
    outputSchemaUri: "moreflow://operations/payments.refunds.create/output-schema",
    get errors() {
      return declaredErrors("payments.refunds.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1306]);
    }
  },
  "payments.succeeded.count.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "paymentsSucceededCountGet",
    contractUri: "moreflow://operations/payments.succeeded.count.get/contract",
    outputSchemaUri: "moreflow://operations/payments.succeeded.count.get/output-schema",
    get errors() {
      return declaredErrors("payments.succeeded.count.get", [22,25,16,0,2,3,4,7,8,9,10,11,1307]);
    }
  },
  "payments.summary.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "paymentsSummaryGet",
    contractUri: "moreflow://operations/payments.summary.get/contract",
    outputSchemaUri: "moreflow://operations/payments.summary.get/output-schema",
    get errors() {
      return declaredErrors("payments.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.payments` and `createPaymentsClient()`: methods named without the `payments` prefix. */
export interface PaymentsModuleClient {
  /**
   * Create payment.
   *
   * Inserts a payment record with net and gross totals in integer cents, ISO currency, the provider
   * (for example stripe, paypal, manual), and optionally the payment method, line items, and links
   * to clientId, contractId, invoiceId, or meetingId. Provider and accounting identifiers are
   * assigned by Moreflow. Requires an Idempotency-Key header; a repeated key returns the original
   * payment with replayed true. Always confirmed and treated as irreversible; provider payment
   * refunds are issued in the moreflow web app.
   *
   * Operation `payments.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The resource changed concurrently, or linked client and contract records are
   *   inconsistent. Recovery: `payments.list`.
   *
   * @example Record a bank transfer for a contract
   * ```ts
   * await moreflow.payments.create({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   type: "contract",
   *   totalNetCents: 250000,
   *   totalGrossCents: 297500,
   *   currency: "EUR",
   *   provider: "manual",
   *   paymentMethod: "bank_transfer"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: PaymentsContractMap["payments.create"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.create"]['output']>;

  /**
   * Get payment.
   *
   * Returns the public payment record for id with its business amounts, currency, provider, payment
   * method, status, timestamps, and references to the client, contract, invoice, or meeting it
   * settles. Provider, tenant, and internal settlement identifiers are omitted. Returns NOT_FOUND
   * when no such payment exists; membership in the owning account is enforced. Read-only.
   *
   * Operation `payments.get` (query, stable, contract v1).
   *
   * @example Look up a payment referenced in a support ticket
   * ```ts
   * await moreflow.payments.get({
   *   paymentId: "8e4b1d7f-2c6a-4f9e-a3d5-0b7c9e2f1a64"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input?: PaymentsContractMap["payments.get"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.get"]['output']>;

  /**
   * List payments.
   *
   * Returns a cursor page of public payment records (default createdAt desc) with integer
   * amountCents, currency, provider, paymentMethod, status, timestamps, and linked clientId,
   * contractId, invoiceId, or meetingId. Provider, tenant, and internal settlement identifiers are
   * omitted. Use payments.get to read one payment by id.
   *
   * Operation `payments.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("payments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `payments.list`.
   *
   * @example List recent succeeded payments
   * ```ts
   * await moreflow.payments.list({
   *   status: "succeeded",
   *   limit: 25,
   *   orderBy: "createdAt desc"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: PaymentsContractMap["payments.list"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.list"]['output']>;

  /**
   * List payments public contract payments.
   *
   * Anonymous. The contract signer’s view of the payments recorded for the contract the short link
   * opens. NOT_FOUND when the link does not belong to the contract, was revoked, or has expired.
   *
   * Operation `payments.public.contractPayments.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("payments.public.contractPayments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `payments.public.contractPayments.list`.
   *
   * @example Payments of a signed contract
   * ```ts
   * await moreflow.payments.publicContractPaymentsList({
   *   contractId: "69000000-0000-4000-8000-000000000001",
   *   shortLink: "k3J9xQ",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicContractPaymentsList(
    input: PaymentsContractMap["payments.public.contractPayments.list"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.public.contractPayments.list"]['output']>;

  /**
   * Create payments refund.
   *
   * Requests a refund of paymentId from the payment provider and records it. Without amountCents the
   * remaining refundable amount is refunded; with amountCents a partial refund of 1 to the remaining
   * amount is issued. The payment stays succeeded until the refunds reach its gross total, and only
   * then becomes refunded with its invoice. Pass refundId (not amountCents) to finish the follow-up
   * work of a refund already recorded, without moving money. Only succeeded Stripe or PayPal
   * payments can be refunded; manual and external payments are rejected. Always confirmed and
   * irreversible: money is returned to the payer once the provider accepts the refund. Returns the
   * updated payment.
   *
   * Operation `payments.refunds.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `UNSUPPORTED_PROVIDER`: The payment belongs to a provider that does not support refunds.
   *   Recovery: `payments.get`.
   *
   * @example Refund a duplicate card payment
   * ```ts
   * await moreflow.payments.refundsCreate({
   *   paymentId: "8e4b1d7f-2c6a-4f9e-a3d5-0b7c9e2f1a64"
   * });
   * ```
   *
   * @example Partially refund 25.00 EUR with a reason
   * ```ts
   * await moreflow.payments.refundsCreate({
   *   paymentId: "8e4b1d7f-2c6a-4f9e-a3d5-0b7c9e2f1a64",
   *   amountCents: 2500,
   *   reason: "Service partially not delivered"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  refundsCreate(
    input: PaymentsContractMap["payments.refunds.create"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.refunds.create"]['output']>;

  /**
   * Get payments succeeded count.
   *
   * Returns { count } of payments with status succeeded whose received time (creation time when none
   * is recorded) lies between receivedStartAt and receivedEndAt, both inclusive RFC 3339 datetimes.
   * Payments in any other status are not counted; use payments.summary.get for amounts.
   *
   * Operation `payments.succeeded.count.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PAYMENT_COUNT_UNAVAILABLE`: Succeeded-payment counting is not configured for this runtime.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Successful payments in October 2026
   * ```ts
   * await moreflow.payments.succeededCountGet({
   *   receivedStartAt: "2026-10-01T00:00:00.000Z",
   *   receivedEndAt: "2026-10-31T23:59:59.999Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  succeededCountGet(
    input: PaymentsContractMap["payments.succeeded.count.get"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.succeeded.count.get"]['output']>;

  /**
   * Get payments summary.
   *
   * Returns all-time invoice and recognized settled-payment totals per ISO currency in integer
   * cents. Refunded amounts are deducted from collected money. Currencies are never summed together.
   * Requires membership in the authenticated account. Read-only.
   *
   * Operation `payments.summary.get` (query, stable, contract v1).
   *
   * @example Load the revenue tiles for the dashboard
   * ```ts
   * await moreflow.payments.summaryGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  summaryGet(
    input?: PaymentsContractMap["payments.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.summary.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface PaymentsFlatMethods {
  /**
   * Create payment.
   *
   * Inserts a payment record with net and gross totals in integer cents, ISO currency, the provider
   * (for example stripe, paypal, manual), and optionally the payment method, line items, and links
   * to clientId, contractId, invoiceId, or meetingId. Provider and accounting identifiers are
   * assigned by Moreflow. Requires an Idempotency-Key header; a repeated key returns the original
   * payment with replayed true. Always confirmed and treated as irreversible; provider payment
   * refunds are issued in the moreflow web app.
   *
   * Operation `payments.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The resource changed concurrently, or linked client and contract records are
   *   inconsistent. Recovery: `payments.list`.
   *
   * @example Record a bank transfer for a contract
   * ```ts
   * await moreflow.paymentsCreate({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   type: "contract",
   *   totalNetCents: 250000,
   *   totalGrossCents: 297500,
   *   currency: "EUR",
   *   provider: "manual",
   *   paymentMethod: "bank_transfer"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentsCreate(
    input: PaymentsContractMap["payments.create"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.create"]['output']>;

  /**
   * Get payment.
   *
   * Returns the public payment record for id with its business amounts, currency, provider, payment
   * method, status, timestamps, and references to the client, contract, invoice, or meeting it
   * settles. Provider, tenant, and internal settlement identifiers are omitted. Returns NOT_FOUND
   * when no such payment exists; membership in the owning account is enforced. Read-only.
   *
   * Operation `payments.get` (query, stable, contract v1).
   *
   * @example Look up a payment referenced in a support ticket
   * ```ts
   * await moreflow.paymentsGet({
   *   paymentId: "8e4b1d7f-2c6a-4f9e-a3d5-0b7c9e2f1a64"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentsGet(
    input?: PaymentsContractMap["payments.get"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.get"]['output']>;

  /**
   * List payments.
   *
   * Returns a cursor page of public payment records (default createdAt desc) with integer
   * amountCents, currency, provider, paymentMethod, status, timestamps, and linked clientId,
   * contractId, invoiceId, or meetingId. Provider, tenant, and internal settlement identifiers are
   * omitted. Use payments.get to read one payment by id.
   *
   * Operation `payments.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("payments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `payments.list`.
   *
   * @example List recent succeeded payments
   * ```ts
   * await moreflow.paymentsList({
   *   status: "succeeded",
   *   limit: 25,
   *   orderBy: "createdAt desc"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentsList(
    input?: PaymentsContractMap["payments.list"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.list"]['output']>;

  /**
   * List payments public contract payments.
   *
   * Anonymous. The contract signer’s view of the payments recorded for the contract the short link
   * opens. NOT_FOUND when the link does not belong to the contract, was revoked, or has expired.
   *
   * Operation `payments.public.contractPayments.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("payments.public.contractPayments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `payments.public.contractPayments.list`.
   *
   * @example Payments of a signed contract
   * ```ts
   * await moreflow.paymentsPublicContractPaymentsList({
   *   contractId: "69000000-0000-4000-8000-000000000001",
   *   shortLink: "k3J9xQ",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentsPublicContractPaymentsList(
    input: PaymentsContractMap["payments.public.contractPayments.list"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.public.contractPayments.list"]['output']>;

  /**
   * Create payments refund.
   *
   * Requests a refund of paymentId from the payment provider and records it. Without amountCents the
   * remaining refundable amount is refunded; with amountCents a partial refund of 1 to the remaining
   * amount is issued. The payment stays succeeded until the refunds reach its gross total, and only
   * then becomes refunded with its invoice. Pass refundId (not amountCents) to finish the follow-up
   * work of a refund already recorded, without moving money. Only succeeded Stripe or PayPal
   * payments can be refunded; manual and external payments are rejected. Always confirmed and
   * irreversible: money is returned to the payer once the provider accepts the refund. Returns the
   * updated payment.
   *
   * Operation `payments.refunds.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `UNSUPPORTED_PROVIDER`: The payment belongs to a provider that does not support refunds.
   *   Recovery: `payments.get`.
   *
   * @example Refund a duplicate card payment
   * ```ts
   * await moreflow.paymentsRefundsCreate({
   *   paymentId: "8e4b1d7f-2c6a-4f9e-a3d5-0b7c9e2f1a64"
   * });
   * ```
   *
   * @example Partially refund 25.00 EUR with a reason
   * ```ts
   * await moreflow.paymentsRefundsCreate({
   *   paymentId: "8e4b1d7f-2c6a-4f9e-a3d5-0b7c9e2f1a64",
   *   amountCents: 2500,
   *   reason: "Service partially not delivered"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentsRefundsCreate(
    input: PaymentsContractMap["payments.refunds.create"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.refunds.create"]['output']>;

  /**
   * Get payments succeeded count.
   *
   * Returns { count } of payments with status succeeded whose received time (creation time when none
   * is recorded) lies between receivedStartAt and receivedEndAt, both inclusive RFC 3339 datetimes.
   * Payments in any other status are not counted; use payments.summary.get for amounts.
   *
   * Operation `payments.succeeded.count.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PAYMENT_COUNT_UNAVAILABLE`: Succeeded-payment counting is not configured for this runtime.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Successful payments in October 2026
   * ```ts
   * await moreflow.paymentsSucceededCountGet({
   *   receivedStartAt: "2026-10-01T00:00:00.000Z",
   *   receivedEndAt: "2026-10-31T23:59:59.999Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentsSucceededCountGet(
    input: PaymentsContractMap["payments.succeeded.count.get"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.succeeded.count.get"]['output']>;

  /**
   * Get payments summary.
   *
   * Returns all-time invoice and recognized settled-payment totals per ISO currency in integer
   * cents. Refunded amounts are deducted from collected money. Currencies are never summed together.
   * Requires membership in the authenticated account. Read-only.
   *
   * Operation `payments.summary.get` (query, stable, contract v1).
   *
   * @example Load the revenue tiles for the dashboard
   * ```ts
   * await moreflow.paymentsSummaryGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentsSummaryGet(
    input?: PaymentsContractMap["payments.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<PaymentsContractMap["payments.summary.get"]['output']>;
}

export const paymentsMethodEntries: ReadonlyArray<readonly [method: string, operationId: PaymentsOperationId]> = [
  ["paymentsCreate", "payments.create"],
  ["paymentsGet", "payments.get"],
  ["paymentsList", "payments.list"],
  ["paymentsPublicContractPaymentsList", "payments.public.contractPayments.list"],
  ["paymentsRefundsCreate", "payments.refunds.create"],
  ["paymentsSucceededCountGet", "payments.succeeded.count.get"],
  ["paymentsSummaryGet", "payments.summary.get"],
];

export function createPaymentsModuleClient(invoker: OperationInvoker): PaymentsModuleClient {
  return {
    create(input, options) {
      return invoker.invokeOperation("payments.create", input, options) as Promise<PaymentsContractMap["payments.create"]['output']>;
    },
    get(input = {}, options) {
      return invoker.invokeOperation("payments.get", input, options) as Promise<PaymentsContractMap["payments.get"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("payments.list", input, options) as Promise<PaymentsContractMap["payments.list"]['output']>;
    },
    publicContractPaymentsList(input, options) {
      return invoker.invokeOperation("payments.public.contractPayments.list", input, options) as Promise<PaymentsContractMap["payments.public.contractPayments.list"]['output']>;
    },
    refundsCreate(input, options) {
      return invoker.invokeOperation("payments.refunds.create", input, options) as Promise<PaymentsContractMap["payments.refunds.create"]['output']>;
    },
    succeededCountGet(input, options) {
      return invoker.invokeOperation("payments.succeeded.count.get", input, options) as Promise<PaymentsContractMap["payments.succeeded.count.get"]['output']>;
    },
    summaryGet(input = {}, options) {
      return invoker.invokeOperation("payments.summary.get", input, options) as Promise<PaymentsContractMap["payments.summary.get"]['output']>;
    },
  };
}
