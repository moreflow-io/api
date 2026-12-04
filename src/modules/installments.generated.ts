/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, InstallmentsGetOutputAcceptedTerms, InstallmentsGetOutputAttempts, InstallmentsGetOutputConsentSnapshot, InstallmentsGetOutputRevisions, InstallmentsGetOutputSchedule } from '../shared-types.generated.js';

export type InstallmentsContractMap = {
  "installments.cancel": {
    input: { planId: string; reason: string; } & { confirm?: true | undefined; };
    output: { id: string; planId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "installments.charges.create": {
    input: { planId?: string | undefined; installmentPaymentId: string; } & { confirm?: true | undefined; };
    output: { id: string; attemptId: string; provider: ("stripe") | ("paypal") | ("manual") | ("bank_transfer"); providerPaymentId: (string) | (null); providerOrderId: (string) | (null); providerCaptureId: (string) | (null); clientSecret: (string) | (null); requestId: (string) | (null); approvalUrl: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("PROVIDER_CAPABILITY_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "installments.get": {
    input: { planId: string; clientId?: ApiClientId | undefined; };
    output: { id: string; plan: { id: string; clientId: ApiClientId; sourceType: ("product") | ("contract"); sourceId: string; clientName: (string) | (null); sourceLabel: (string) | (null); status: ("draft") | ("pending_acceptance") | ("active") | ("past_due") | ("paused") | ("cancelled") | ("completed") | ("failed"); version: number; acceptedTerms: InstallmentsGetOutputAcceptedTerms; consentSnapshot: InstallmentsGetOutputConsentSnapshot; providerStrategy: ("stripe_automatic") | ("paypal_automatic") | ("paypal_link") | ("manual"); provider: ("stripe") | ("paypal") | ("manual") | ("bank_transfer"); createdAt: string; updatedAt: string; }; schedule: Array<InstallmentsGetOutputSchedule>; revisions: Array<InstallmentsGetOutputRevisions>; attempts: Array<InstallmentsGetOutputAttempts>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN")>;
  };
  "installments.list": {
    input: { clientId?: ApiClientId | undefined; status?: ("draft") | ("pending_acceptance") | ("active") | ("past_due") | ("paused") | ("cancelled") | ("completed") | ("failed") | undefined; limit?: number | undefined; includeDetail?: boolean | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; clientId: ApiClientId; sourceType: ("product") | ("contract"); sourceId: string; clientName: (string) | (null); sourceLabel: (string) | (null); status: ("draft") | ("pending_acceptance") | ("active") | ("past_due") | ("paused") | ("cancelled") | ("completed") | ("failed"); version: number; acceptedTerms: InstallmentsGetOutputAcceptedTerms; consentSnapshot: InstallmentsGetOutputConsentSnapshot; providerStrategy: ("stripe_automatic") | ("paypal_automatic") | ("paypal_link") | ("manual"); provider: ("stripe") | ("paypal") | ("manual") | ("bank_transfer"); createdAt: string; updatedAt: string; detail: ({ schedule: Array<InstallmentsGetOutputSchedule>; revisions: Array<InstallmentsGetOutputRevisions>; attempts: Array<InstallmentsGetOutputAttempts>; }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "installments.manualPayments.create": {
    input: { planId: string; currency?: ("EUR") | ("USD") | undefined; amountCents: number; paidVia: ("stripe") | ("paypal") | ("manual") | ("bank_transfer") | ("credit"); targetInstallmentPaymentId?: string | undefined; note?: string | undefined; supportTicketId?: string | undefined; paidAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; paymentId: string; attemptId: string; currency: ("EUR") | ("USD"); allocations: Array<{ installmentPaymentId: string; currency: ("EUR") | ("USD"); amountCents: number; }>; overpaymentCents: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("IDEMPOTENCY_CONFLICT") | ("INVALID_STATE")>;
  };
  "installments.pause": {
    input: { planId: string; reason?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; planId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "installments.paymentLinks.create": {
    input: { planId?: string | undefined; installmentPaymentId: string; } & { confirm?: true | undefined; };
    output: { id: string; attemptId: string; paypalOrderId: string; approvalUrl: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("PROVIDER_CAPABILITY_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "installments.paymentMethod.update": {
    input: { planId: string; providerStrategy: ("stripe_automatic") | ("paypal_automatic") | ("paypal_link") | ("manual"); setupIntentId?: string | undefined; vaultSetupToken?: string | undefined; consentSnapshot: { acceptedAt: string; ipAddress?: string | undefined; userAgent?: string | undefined; locale: ("en") | ("de"); disclosureVersion: string; disclosureText: Record<string, string>; termsAccepted?: boolean | undefined; automaticCollectionConsent: boolean; savedPaymentMethodConsent: boolean; identityVerification?: { method: ("portal_session") | ("contract_signing_otp"); verifiedAt: string; sessionId: string; contractSigningOtpId?: string | undefined; } | undefined; }; } & { confirm?: true | undefined; };
    output: { id: string; planId: string; providerStrategy: ("stripe_automatic") | ("paypal_automatic") | ("paypal_link") | ("manual"); provider: ("stripe") | ("paypal") | ("manual") | ("bank_transfer"); updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("INSTALLMENT_CONSENT_REQUIRED") | ("INSTALLMENT_PAYMENT_METHOD_UNAVAILABLE") | ("PROVIDER_CAPABILITY_UNAVAILABLE")>;
  };
  "installments.reconciliation.findings.list": {
    input: { status?: ("open") | ("resolved") | ("ignored") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; planId: (string) | (null); scheduleRowId: (string) | (null); attemptId: (string) | (null); provider: (("stripe") | ("paypal") | ("manual") | ("bank_transfer")) | (null); code: string; severity: ("info") | ("warning") | ("critical"); status: ("open") | ("resolved") | ("ignored"); fingerprint: string; evidence: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; firstDetectedAt: string; lastDetectedAt: string; resolvedAt: (string) | (null); resolution: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); operatorResolvable: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "installments.resume": {
    input: { planId: string; } & { confirm?: true | undefined; };
    output: { id: string; planId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "installments.revisions.create": {
    input: { planId: string; months: number; currency?: ("EUR") | ("USD") | undefined; upfrontVoluntaryCents?: number | undefined; reason: string; } & { confirm?: true | undefined; };
    output: { id: string; planId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INSTALLMENT_PAYMENT_IN_PROGRESS") | ("INSTALLMENT_PLAN_VERSION_CONFLICT") | ("INVALID_STATE")>;
  };
};

export type InstallmentsOperationId = keyof InstallmentsContractMap;

export const installmentsOperationIds = [
  "installments.cancel",
  "installments.charges.create",
  "installments.get",
  "installments.list",
  "installments.manualPayments.create",
  "installments.pause",
  "installments.paymentLinks.create",
  "installments.paymentMethod.update",
  "installments.reconciliation.findings.list",
  "installments.resume",
  "installments.revisions.create",
] as const satisfies readonly InstallmentsOperationId[];

export const installmentsOperationMetadata: Readonly<Record<InstallmentsOperationId, PublicApiOperationMetadata>> = {
  "installments.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "installmentsCancel",
    contractUri: "moreflow://operations/installments.cancel/contract",
    outputSchemaUri: "moreflow://operations/installments.cancel/output-schema",
    errors: declaredErrors("installments.cancel", [0,1,2,12,4,5,6,14,7,8,9,10,11,640,641])
  },
  "installments.charges.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "installmentsChargesCreate",
    contractUri: "moreflow://operations/installments.charges.create/contract",
    outputSchemaUri: "moreflow://operations/installments.charges.create/output-schema",
    errors: declaredErrors("installments.charges.create", [0,1,2,12,4,5,6,14,7,8,9,10,11,642,643,644,645])
  },
  "installments.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "installmentsGet",
    contractUri: "moreflow://operations/installments.get/contract",
    outputSchemaUri: "moreflow://operations/installments.get/output-schema",
    errors: declaredErrors("installments.get", [0,2,4,5,6,7,8,9,10,11,640,646])
  },
  "installments.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "installmentsList",
    contractUri: "moreflow://operations/installments.list/contract",
    outputSchemaUri: "moreflow://operations/installments.list/output-schema",
    errors: declaredErrors("installments.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "installments.manualPayments.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "installmentsManualPaymentsCreate",
    contractUri: "moreflow://operations/installments.manualPayments.create/contract",
    outputSchemaUri: "moreflow://operations/installments.manualPayments.create/output-schema",
    errors: declaredErrors("installments.manualPayments.create", [0,1,2,12,4,6,14,7,8,9,10,11,640,647,648])
  },
  "installments.pause": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "installmentsPause",
    contractUri: "moreflow://operations/installments.pause/contract",
    outputSchemaUri: "moreflow://operations/installments.pause/output-schema",
    errors: declaredErrors("installments.pause", [0,1,2,12,4,5,6,14,7,8,9,10,11,640,649])
  },
  "installments.paymentLinks.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "installmentsPaymentLinksCreate",
    contractUri: "moreflow://operations/installments.paymentLinks.create/contract",
    outputSchemaUri: "moreflow://operations/installments.paymentLinks.create/output-schema",
    errors: declaredErrors("installments.paymentLinks.create", [0,1,2,12,4,5,6,14,7,8,9,10,11,642,650,651,652])
  },
  "installments.paymentMethod.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "installmentsPaymentMethodUpdate",
    contractUri: "moreflow://operations/installments.paymentMethod.update/contract",
    outputSchemaUri: "moreflow://operations/installments.paymentMethod.update/output-schema",
    errors: declaredErrors("installments.paymentMethod.update", [0,1,2,12,4,5,6,14,7,8,9,10,11,640,653,654,655,656])
  },
  "installments.reconciliation.findings.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "installmentsReconciliationFindingsList",
    contractUri: "moreflow://operations/installments.reconciliation.findings.list/contract",
    outputSchemaUri: "moreflow://operations/installments.reconciliation.findings.list/output-schema",
    errors: declaredErrors("installments.reconciliation.findings.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "installments.resume": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "installmentsResume",
    contractUri: "moreflow://operations/installments.resume/contract",
    outputSchemaUri: "moreflow://operations/installments.resume/output-schema",
    errors: declaredErrors("installments.resume", [0,1,2,12,4,5,6,14,7,8,9,10,11,640,657])
  },
  "installments.revisions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "installmentsRevisionsCreate",
    contractUri: "moreflow://operations/installments.revisions.create/contract",
    outputSchemaUri: "moreflow://operations/installments.revisions.create/output-schema",
    errors: declaredErrors("installments.revisions.create", [0,1,2,12,4,5,6,14,7,8,9,10,11,640,658,659,660])
  },
};

export interface InstallmentsModuleClient {
  /**
   * Installments Cancel.
   *
   * Sets the plan to cancelled with the mandatory reason; remaining installments are no longer
   * collected and the plan cannot be reactivated. Already paid installments stay recorded.
   * Irreversible and requires explicit confirmation.
   *
   * Operation `installments.cancel` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Cancel the plan after the contract was terminated
   * ```ts
   * await moreflow.installmentsCancel({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   reason: "Contract terminated by mutual agreement on 2026-09-10."
   * });
   * ```
   *
   * @example Cancel an installment plan permanently.
   * ```ts
   * await moreflow.installmentsCancel({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   reason: "Contract terminated by mutual agreement."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsCancel(
    input: InstallmentsContractMap["installments.cancel"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.cancel"]['output']>;

  /**
   * Installments Charges Create.
   *
   * Creates a charge attempt for the installment identified by installmentPaymentId (planId
   * optionally asserts the plan) using the plan’s provider (Stripe payment intent or PayPal order)
   * and returns the attempt with provider references, a client secret, or an approval URL as
   * applicable. Requires an idempotencyKey. Money movement is irreversible and needs confirmation.
   *
   * Operation `installments.charges.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: The payment provider is not connected or enabled. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The payment provider rejected the charge attempt. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Retry the failed September installment
   * ```ts
   * await moreflow.installmentsChargesCreate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   installmentPaymentId: "e5f6a7b8-c9d0-4e1f-a2b3-c4d5e6f7a8b9"
   * });
   * ```
   *
   * @example Charge one due installment via the stored payment method.
   * ```ts
   * await moreflow.installmentsChargesCreate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   installmentPaymentId: "e5f6a7b8-c9d0-4e1f-a2b3-c4d5e6f7a8b9"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsChargesCreate(
    input: InstallmentsContractMap["installments.charges.create"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.charges.create"]['output']>;

  /**
   * Installments Get.
   *
   * Returns the installment plan identified by planId with its schedule of installments (due dates,
   * amounts, paid or outstanding status), fees, payment method, provider strategy, lifecycle status,
   * and the client_name and source_label display references. clientId optionally asserts which
   * client the plan must belong to. Read-only.
   *
   * Operation `installments.get` (query, beta, contract v1).
   *
   * @example Check which installments of a plan are still open
   * ```ts
   * await moreflow.installmentsGet({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d"
   * });
   * ```
   *
   * @example Read one installment plan with its schedule, revisions, and attempts.
   * ```ts
   * await moreflow.installmentsGet({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsGet(
    input: InstallmentsContractMap["installments.get"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.get"]['output']>;

  /**
   * Installments List.
   *
   * Returns installment plans with status, totals, next due installment, and payment method. Filter
   * by client_id or status (draft, pending_acceptance, active, past_due, paused, cancelled,
   * completed, failed); limit caps one page (default 50, max 200); page.nextCursor is set when more
   * plans exist; pass it back as cursor for the next page. Every plan carries client_name and
   * source_label (product name or contract title) for display. Set include_detail to true to receive
   * each plan's schedule, revisions, and payment attempts in the same response instead of calling
   * installments.get per plan. Read-only.
   *
   * Operation `installments.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("installments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `installments.list`.
   *
   * @example Find plans that fell behind on payments
   * ```ts
   * await moreflow.installmentsList({
   *   status: "past_due",
   *   limit: 50
   * });
   * ```
   *
   * @example Load an overview with every plan schedule in one call
   * ```ts
   * await moreflow.installmentsList({
   *   limit: 50,
   *   includeDetail: true
   * });
   * ```
   *
   * @example List installment plans for the tenant.
   * ```ts
   * await moreflow.installmentsList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsList(
    input?: InstallmentsContractMap["installments.list"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.list"]['output']>;

  /**
   * Installments Manual Payments Create.
   *
   * Books a payment of amount (in cents) received via paidVia (stripe, paypal, manual,
   * bank_transfer, or credit) onto the plan, allocating it to the oldest open installment or to
   * targetInstallmentPaymentId when given, and returns the created payment, the attempt, the
   * allocations, and any overpayment. Requires an idempotencyKey; the booking is irreversible and
   * needs confirmation.
   *
   * Operation `installments.manualPayments.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Book a bank transfer for the September installment
   * ```ts
   * await moreflow.installmentsManualPaymentsCreate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   amountCents: 25000,
   *   paidVia: "bank_transfer",
   *   targetInstallmentPaymentId: "e5f6a7b8-c9d0-4e1f-a2b3-c4d5e6f7a8b9",
   *   note: "Transfer received on 2026-09-12, reference RE-2026-0471."
   * });
   * ```
   *
   * @example Record a manual installment payment.
   * ```ts
   * await moreflow.installmentsManualPaymentsCreate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   currency: "EUR",
   *   amountCents: 25000,
   *   paidVia: "bank_transfer"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsManualPaymentsCreate(
    input: InstallmentsContractMap["installments.manualPayments.create"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.manualPayments.create"]['output']>;

  /**
   * Installments Pause.
   *
   * Moves the plan to paused so no further installments are charged or marked due, recording the
   * optional reason. Reversible via installments.resume, which Flow uses as the compensation.
   * Requires confirmation.
   *
   * Operation `installments.pause` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Pause collection during a dispute
   * ```ts
   * await moreflow.installmentsPause({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   reason: "Client disputes the delivered scope; pause until the review call on 2026-09-20."
   * });
   * ```
   *
   * @example Pause an active installment plan.
   * ```ts
   * await moreflow.installmentsPause({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   reason: "Paused during scope review."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsPause(
    input: InstallmentsContractMap["installments.pause"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.pause"]['output']>;

  /**
   * Installments Payment Links Create.
   *
   * Creates a PayPal order for the installment identified by installmentPaymentId (planId optionally
   * asserts the plan) and returns the attempt id, PayPal order id, and the approval URL the client
   * opens to pay. Requires an idempotencyKey. The link can be left unused, but a completed payment
   * through it is final.
   *
   * Operation `installments.paymentLinks.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: PayPal is not connected or enabled for this account.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: PayPal rejected the payment link request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Send the client a link to pay the overdue installment
   * ```ts
   * await moreflow.installmentsPaymentLinksCreate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   installmentPaymentId: "e5f6a7b8-c9d0-4e1f-a2b3-c4d5e6f7a8b9"
   * });
   * ```
   *
   * @example Create a PayPal payment link for an open installment.
   * ```ts
   * await moreflow.installmentsPaymentLinksCreate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   installmentPaymentId: "e5f6a7b8-c9d0-4e1f-a2b3-c4d5e6f7a8b9"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsPaymentLinksCreate(
    input: InstallmentsContractMap["installments.paymentLinks.create"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.paymentLinks.create"]['output']>;

  /**
   * Installments Payment Method Update.
   *
   * Replaces the payment method strategy (Stripe automatic with a verified SetupIntent, PayPal
   * automatic with a vault setup token, PayPal link, or manual) and records the client consent
   * snapshot for future installments. Returns the plan id, new provider strategy, and update time.
   * Partially reversible by setting another method; requires confirmation.
   *
   * Operation `installments.paymentMethod.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `INSTALLMENT_CONSENT_REQUIRED`: Automatic collection consent is required for the chosen
   *   strategy. Recovery: `operations.discovery.get`.
   * - `INSTALLMENT_PAYMENT_METHOD_UNAVAILABLE`: The SetupIntent or vault setup token could not be
   *   verified. Recovery: `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: The selected payment provider is not enabled for this
   *   account. Recovery: `operations.discovery.get`.
   *
   * @example Switch a plan to manual bank-transfer collection
   * ```ts
   * await moreflow.installmentsPaymentMethodUpdate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   providerStrategy: "manual",
   *   consentSnapshot: {
   *     acceptedAt: "2026-09-14T09:30:00.000Z",
   *     locale: "de",
   *     disclosureVersion: "2026-03",
   *     disclosureText: {
   *       de: "Die Raten werden per Überweisung gezahlt; es erfolgt kein automatischer Einzug."
   *     },
   *     termsAccepted: true,
   *     automaticCollectionConsent: false,
   *     savedPaymentMethodConsent: false
   *   }
   * });
   * ```
   *
   * @example Update the payment method strategy for future installments.
   * ```ts
   * await moreflow.installmentsPaymentMethodUpdate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   providerStrategy: "manual",
   *   consentSnapshot: {
   *     acceptedAt: "2026-11-18T09:30:00.000Z",
   *     locale: "de",
   *     disclosureVersion: "2026-03",
   *     disclosureText: {
   *       de: "Ratenzahlungsbedingungen akzeptiert."
   *     },
   *     termsAccepted: true,
   *     automaticCollectionConsent: false,
   *     savedPaymentMethodConsent: false
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsPaymentMethodUpdate(
    input: InstallmentsContractMap["installments.paymentMethod.update"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.paymentMethod.update"]['output']>;

  /**
   * Reconciliation Findings List.
   *
   * Installment billing operation.
   *
   * Operation `installments.reconciliation.findings.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("installments.reconciliation.findings.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `installments.reconciliation.findings.list`.
   *
   * @example List installment reconciliation findings.
   * ```ts
   * await moreflow.installmentsReconciliationFindingsList({
   *   status: "open",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsReconciliationFindingsList(
    input?: InstallmentsContractMap["installments.reconciliation.findings.list"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.reconciliation.findings.list"]['output']>;

  /**
   * Installments Resume.
   *
   * Returns a paused plan to active so scheduled installments become due and are collected again.
   * Reversible via installments.pause. Requires confirmation.
   *
   * Operation `installments.resume` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Continue collection after the dispute was settled
   * ```ts
   * await moreflow.installmentsResume({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d"
   * });
   * ```
   *
   * @example Resume a paused installment plan.
   * ```ts
   * await moreflow.installmentsResume({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsResume(
    input: InstallmentsContractMap["installments.resume"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.resume"]['output']>;

  /**
   * Installments Revisions Create.
   *
   * Recomputes the outstanding balance of the plan into a new schedule over months (1-120) with an
   * optional voluntary upfront amount in cents, recording reason on the plan history. The previous
   * schedule is superseded and cannot be restored automatically, so this needs explicit
   * confirmation. Returns the planId of the revised plan.
   *
   * Operation `installments.revisions.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `INSTALLMENT_PAYMENT_IN_PROGRESS`: An installment payment for this plan is still in progress.
   *   Recovery: `operations.discovery.get`.
   * - `INSTALLMENT_PLAN_VERSION_CONFLICT`: The installment plan changed concurrently. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Stretch the remaining balance over twelve months
   * ```ts
   * await moreflow.installmentsRevisionsCreate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   months: 12,
   *   reason: "Client requested lower monthly installments after a cash-flow dip."
   * });
   * ```
   *
   * @example Revise the remaining schedule of an installment plan.
   * ```ts
   * await moreflow.installmentsRevisionsCreate({
   *   planId: "9a4b7c2d-3e6f-4a1b-8c5d-2e7f9a0b1c3d",
   *   months: 12,
   *   reason: "Lower monthly rate requested."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  installmentsRevisionsCreate(
    input: InstallmentsContractMap["installments.revisions.create"]['input'],
    options?: RequestOptions
  ): Promise<InstallmentsContractMap["installments.revisions.create"]['output']>;
}

export const installmentsMethodEntries: ReadonlyArray<readonly [method: string, operationId: InstallmentsOperationId]> = [
  ["installmentsCancel", "installments.cancel"],
  ["installmentsChargesCreate", "installments.charges.create"],
  ["installmentsGet", "installments.get"],
  ["installmentsList", "installments.list"],
  ["installmentsManualPaymentsCreate", "installments.manualPayments.create"],
  ["installmentsPause", "installments.pause"],
  ["installmentsPaymentLinksCreate", "installments.paymentLinks.create"],
  ["installmentsPaymentMethodUpdate", "installments.paymentMethod.update"],
  ["installmentsReconciliationFindingsList", "installments.reconciliation.findings.list"],
  ["installmentsResume", "installments.resume"],
  ["installmentsRevisionsCreate", "installments.revisions.create"],
];

export function createInstallmentsModuleClient(invoker: OperationInvoker): InstallmentsModuleClient {
  return {
    installmentsCancel(input, options) {
      return invoker.invokeOperation("installments.cancel", input, options) as Promise<InstallmentsContractMap["installments.cancel"]['output']>;
    },
    installmentsChargesCreate(input, options) {
      return invoker.invokeOperation("installments.charges.create", input, options) as Promise<InstallmentsContractMap["installments.charges.create"]['output']>;
    },
    installmentsGet(input, options) {
      return invoker.invokeOperation("installments.get", input, options) as Promise<InstallmentsContractMap["installments.get"]['output']>;
    },
    installmentsList(input = {}, options) {
      return invoker.invokeOperation("installments.list", input, options) as Promise<InstallmentsContractMap["installments.list"]['output']>;
    },
    installmentsManualPaymentsCreate(input, options) {
      return invoker.invokeOperation("installments.manualPayments.create", input, options) as Promise<InstallmentsContractMap["installments.manualPayments.create"]['output']>;
    },
    installmentsPause(input, options) {
      return invoker.invokeOperation("installments.pause", input, options) as Promise<InstallmentsContractMap["installments.pause"]['output']>;
    },
    installmentsPaymentLinksCreate(input, options) {
      return invoker.invokeOperation("installments.paymentLinks.create", input, options) as Promise<InstallmentsContractMap["installments.paymentLinks.create"]['output']>;
    },
    installmentsPaymentMethodUpdate(input, options) {
      return invoker.invokeOperation("installments.paymentMethod.update", input, options) as Promise<InstallmentsContractMap["installments.paymentMethod.update"]['output']>;
    },
    installmentsReconciliationFindingsList(input = {}, options) {
      return invoker.invokeOperation("installments.reconciliation.findings.list", input, options) as Promise<InstallmentsContractMap["installments.reconciliation.findings.list"]['output']>;
    },
    installmentsResume(input, options) {
      return invoker.invokeOperation("installments.resume", input, options) as Promise<InstallmentsContractMap["installments.resume"]['output']>;
    },
    installmentsRevisionsCreate(input, options) {
      return invoker.invokeOperation("installments.revisions.create", input, options) as Promise<InstallmentsContractMap["installments.revisions.create"]['output']>;
    },
  };
}
