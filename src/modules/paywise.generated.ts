/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, PaywiseClaimImportsCreateOutput, PaywiseContractClaimHandoversCreateInputAdditionalDocuments, PaywiseOnboardingGetOutputStatus } from '../shared-types.generated.js';

export type PaywiseContractMap = {
  "paywise.account.create": {
    input: { company: { name: string; phone: string; address: { street: string; postalCode: string; city: string; country: string; }; vatNumber?: string | undefined; legalForm: string; legalRepresentatives: Array<{ name: string; type: ("managing_director") | ("director") | ("board_member") | ("chairperson") | ("general_partner") | ("shareholder") | ("owner") | ("partner") | ("supervisory_board") | ("other"); }>; taxTreatment?: ("input_tax_deductible") | ("not_input_tax_deductible") | ("reverse_charge") | ("third_country_non_taxable") | undefined; defaultClaimType: string; iban: string; }; adminUser: { email: string; firstName: string; lastName: string; }; warningDays?: number | undefined; skipEmailVerification?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; status: string; companyId: (string) | (null); providerCompanyReady: (boolean) | (null); dataSubmissionCompleted: boolean; accessMode: (string) | (null); skipEmailVerification: (boolean) | (null); warningDays: (number) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PAYWISE_CASE_ACCESS_UNAVAILABLE") | ("PAYWISE_CASE_SUBMISSION_NOT_READY") | ("PAYWISE_CLAIM_NOT_EDITABLE") | ("PAYWISE_CLAIM_TYPE_REQUIRED") | ("PAYWISE_DUPLICATE_PAYMENT_REPORT") | ("PAYWISE_ENVIRONMENT_MISMATCH") | ("PAYWISE_OPERATION_FAILED") | ("PAYWISE_ORDER_EXPIRED") | ("PAYWISE_PAYMENT_OVERPAYMENT") | ("PAYWISE_PROVIDER_ERROR") | ("PAYWISE_PROVIDER_RATE_LIMITED") | ("PAYWISE_PROVIDER_VALIDATION_FAILED") | ("PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED") | ("PAYWISE_V2_DISPUTE_REASON_REQUIRED") | ("PROVIDER_NOT_CONFIGURED") | ("PAYWISE_ONBOARDING_VALIDATION_ERROR") | ("PAYWISE_TENANT_CONTEXT_MISMATCH") | ("PAYWISE_TENANT_CONTEXT_REQUIRED")>;
  };
  "paywise.claimImports.create": {
    input: Record<string, never> & { confirm?: true | undefined; };
    output: PaywiseClaimImportsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PAYWISE_CASE_ACCESS_UNAVAILABLE") | ("PAYWISE_CASE_SUBMISSION_NOT_READY") | ("PAYWISE_CLAIM_NOT_EDITABLE") | ("PAYWISE_CLAIM_TYPE_REQUIRED") | ("PAYWISE_DUPLICATE_PAYMENT_REPORT") | ("PAYWISE_ENVIRONMENT_MISMATCH") | ("PAYWISE_OPERATION_FAILED") | ("PAYWISE_ORDER_EXPIRED") | ("PAYWISE_PAYMENT_OVERPAYMENT") | ("PAYWISE_PROVIDER_ERROR") | ("PAYWISE_PROVIDER_RATE_LIMITED") | ("PAYWISE_PROVIDER_VALIDATION_FAILED") | ("PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED") | ("PAYWISE_V2_DISPUTE_REASON_REQUIRED") | ("PROVIDER_NOT_CONFIGURED") | ("PAYWISE_ONBOARDING_VALIDATION_ERROR") | ("PAYWISE_TENANT_CONTEXT_MISMATCH") | ("PAYWISE_TENANT_CONTEXT_REQUIRED")>;
  };
  "paywise.claimImports.retry": {
    input: Record<string, never> & { confirm?: true | undefined; };
    output: PaywiseClaimImportsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PAYWISE_CASE_ACCESS_UNAVAILABLE") | ("PAYWISE_CASE_SUBMISSION_NOT_READY") | ("PAYWISE_CLAIM_NOT_EDITABLE") | ("PAYWISE_CLAIM_TYPE_REQUIRED") | ("PAYWISE_DUPLICATE_PAYMENT_REPORT") | ("PAYWISE_ENVIRONMENT_MISMATCH") | ("PAYWISE_OPERATION_FAILED") | ("PAYWISE_ORDER_EXPIRED") | ("PAYWISE_PAYMENT_OVERPAYMENT") | ("PAYWISE_PROVIDER_ERROR") | ("PAYWISE_PROVIDER_RATE_LIMITED") | ("PAYWISE_PROVIDER_VALIDATION_FAILED") | ("PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED") | ("PAYWISE_V2_DISPUTE_REASON_REQUIRED") | ("PROVIDER_NOT_CONFIGURED") | ("PAYWISE_ONBOARDING_VALIDATION_ERROR") | ("PAYWISE_TENANT_CONTEXT_MISMATCH") | ("PAYWISE_TENANT_CONTEXT_REQUIRED") | ("PAYWISE_IMPORT_NOT_RETRYABLE")>;
  };
  "paywise.contractClaimHandovers.create": {
    input: { contractId: string; obligationFulfilled: boolean; claimDisputed?: boolean | undefined; disputeReason?: string | undefined; startingApproach?: ("extrajudicial") | ("judicial") | undefined; claim?: { comment?: string | undefined; } | undefined; evidence?: { requireInvoicePdf?: boolean | undefined; includeInvoicePdf?: boolean | undefined; includeContractAuditPdf?: boolean | undefined; additionalDocuments?: Array<PaywiseContractClaimHandoversCreateInputAdditionalDocuments> | undefined; } | undefined; sendOrderConfirmation?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; currency: "EUR"; contractId: string; clientId: ApiClientId; claimId: string; debtorId: string; uploadedDocuments: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; released: true; paidGrossCents: (number) | (null); remainingGrossCents: (number) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PAYWISE_CASE_ACCESS_UNAVAILABLE") | ("PAYWISE_CASE_SUBMISSION_NOT_READY") | ("PAYWISE_CLAIM_NOT_EDITABLE") | ("PAYWISE_CLAIM_TYPE_REQUIRED") | ("PAYWISE_DUPLICATE_PAYMENT_REPORT") | ("PAYWISE_ENVIRONMENT_MISMATCH") | ("PAYWISE_OPERATION_FAILED") | ("PAYWISE_ORDER_EXPIRED") | ("PAYWISE_PAYMENT_OVERPAYMENT") | ("PAYWISE_PROVIDER_ERROR") | ("PAYWISE_PROVIDER_RATE_LIMITED") | ("PAYWISE_PROVIDER_VALIDATION_FAILED") | ("PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED") | ("PAYWISE_V2_DISPUTE_REASON_REQUIRED") | ("PROVIDER_NOT_CONFIGURED") | ("PAYWISE_ONBOARDING_VALIDATION_ERROR") | ("PAYWISE_TENANT_CONTEXT_MISMATCH") | ("PAYWISE_TENANT_CONTEXT_REQUIRED") | ("PAYWISE_HANDOVER_IN_PROGRESS") | ("PAYWISE_NO_OPEN_AMOUNT") | ("PAYWISE_CLAIM_REJECTED") | ("PAYWISE_CURRENCY_MISMATCH") | ("PAYWISE_CURRENCY_UNSUPPORTED") | ("PAYWISE_DEBTOR_DATA_INCOMPLETE") | ("PAYWISE_DUE_DATE_REQUIRED") | ("PAYWISE_DUPLICATE_CLAIM_REFERENCE") | ("PAYWISE_HANDOVER_RESUME_REQUIRED") | ("PAYWISE_OBLIGATION_NOT_FULFILLED") | ("PAYWISE_OPEN_AMOUNT_REQUIRED")>;
  };
  "paywise.debtCollection.enabled.update": {
    input: { enabled: boolean; } & { confirm?: true | undefined; };
    output: { id: string; enabled: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "paywise.debtCollection.settings.update": {
    input: { dueDateDays: number; warningDays?: number | undefined; defaultActingAs?: ("consumer") | ("business") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; dueDateDays: number; warningDays: (number) | (null); defaultActingAs: (("consumer") | ("business")) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "paywise.debtorPayments.create": {
    input: { providerClaimId: string; currency?: "EUR" | undefined; amountCents: number; valueDate: string; yourReference?: string | undefined; comment?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; paymentId: string; paywisePaymentId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PAYWISE_CASE_ACCESS_UNAVAILABLE") | ("PAYWISE_CASE_SUBMISSION_NOT_READY") | ("PAYWISE_CLAIM_NOT_EDITABLE") | ("PAYWISE_CLAIM_TYPE_REQUIRED") | ("PAYWISE_DUPLICATE_PAYMENT_REPORT") | ("PAYWISE_ENVIRONMENT_MISMATCH") | ("PAYWISE_OPERATION_FAILED") | ("PAYWISE_ORDER_EXPIRED") | ("PAYWISE_PAYMENT_OVERPAYMENT") | ("PAYWISE_PROVIDER_ERROR") | ("PAYWISE_PROVIDER_RATE_LIMITED") | ("PAYWISE_PROVIDER_VALIDATION_FAILED") | ("PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED") | ("PAYWISE_V2_DISPUTE_REASON_REQUIRED") | ("PROVIDER_NOT_CONFIGURED") | ("PAYWISE_ONBOARDING_VALIDATION_ERROR") | ("PAYWISE_TENANT_CONTEXT_MISMATCH") | ("PAYWISE_TENANT_CONTEXT_REQUIRED")>;
  };
  "paywise.importedClaims.update": {
    input: { providerClaimId: string; contractId?: string | undefined; invoiceId?: string | undefined; clientId?: ApiClientId | undefined; createClient?: boolean | undefined; reason?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; claimId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PAYWISE_CASE_ACCESS_UNAVAILABLE") | ("PAYWISE_CASE_SUBMISSION_NOT_READY") | ("PAYWISE_CLAIM_NOT_EDITABLE") | ("PAYWISE_CLAIM_TYPE_REQUIRED") | ("PAYWISE_DUPLICATE_PAYMENT_REPORT") | ("PAYWISE_ENVIRONMENT_MISMATCH") | ("PAYWISE_OPERATION_FAILED") | ("PAYWISE_ORDER_EXPIRED") | ("PAYWISE_PAYMENT_OVERPAYMENT") | ("PAYWISE_PROVIDER_ERROR") | ("PAYWISE_PROVIDER_RATE_LIMITED") | ("PAYWISE_PROVIDER_VALIDATION_FAILED") | ("PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED") | ("PAYWISE_V2_DISPUTE_REASON_REQUIRED") | ("PROVIDER_NOT_CONFIGURED") | ("PAYWISE_ONBOARDING_VALIDATION_ERROR") | ("PAYWISE_TENANT_CONTEXT_MISMATCH") | ("PAYWISE_TENANT_CONTEXT_REQUIRED") | ("STALE_MATCH")>;
  };
  "paywise.onboarding.get": {
    input: Record<string, never>;
    output: { id: string; readiness: ("missing") | ("stale") | ("fresh"); observedAt: (string) | (null); status: (PaywiseOnboardingGetOutputStatus) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PAYWISE_ONBOARDING_COMPANY_MISSING") | ("PAYWISE_ONBOARDING_NOT_STARTED") | ("PAYWISE_TENANT_CONTEXT_REQUIRED")>;
  };
  "paywise.onboarding.update": {
    input: Record<string, never> & { confirm?: true | undefined; };
    output: PaywiseOnboardingGetOutputStatus;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PAYWISE_CASE_ACCESS_UNAVAILABLE") | ("PAYWISE_CASE_SUBMISSION_NOT_READY") | ("PAYWISE_CLAIM_NOT_EDITABLE") | ("PAYWISE_CLAIM_TYPE_REQUIRED") | ("PAYWISE_DUPLICATE_PAYMENT_REPORT") | ("PAYWISE_ENVIRONMENT_MISMATCH") | ("PAYWISE_OPERATION_FAILED") | ("PAYWISE_ORDER_EXPIRED") | ("PAYWISE_PAYMENT_OVERPAYMENT") | ("PAYWISE_PROVIDER_ERROR") | ("PAYWISE_PROVIDER_RATE_LIMITED") | ("PAYWISE_PROVIDER_VALIDATION_FAILED") | ("PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED") | ("PAYWISE_V2_DISPUTE_REASON_REQUIRED") | ("PROVIDER_NOT_CONFIGURED") | ("PAYWISE_ONBOARDING_VALIDATION_ERROR") | ("PAYWISE_TENANT_CONTEXT_MISMATCH") | ("PAYWISE_TENANT_CONTEXT_REQUIRED") | ("PAYWISE_ONBOARDING_COMPANY_MISSING") | ("PAYWISE_ONBOARDING_NOT_STARTED")>;
  };
  "paywise.requestToClientAnswers.create": {
    input: { requestId: string; answerType?: ("fileupload") | ("freetext") | ("yes-no") | ("yes-no-dontknow") | ("yes-no-freetext-on-no") | ("yes-with-date-no-freetext-on-no") | undefined; value?: ("yes") | ("no") | ("dontknow") | undefined; text?: string | undefined; date?: string | undefined; additionalComment?: string | undefined; files?: Array<PaywiseContractClaimHandoversCreateInputAdditionalDocuments> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; requestId: (string) | (null); answeredAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PAYWISE_CASE_ACCESS_UNAVAILABLE") | ("PAYWISE_CASE_SUBMISSION_NOT_READY") | ("PAYWISE_CLAIM_NOT_EDITABLE") | ("PAYWISE_CLAIM_TYPE_REQUIRED") | ("PAYWISE_DUPLICATE_PAYMENT_REPORT") | ("PAYWISE_ENVIRONMENT_MISMATCH") | ("PAYWISE_OPERATION_FAILED") | ("PAYWISE_ORDER_EXPIRED") | ("PAYWISE_PAYMENT_OVERPAYMENT") | ("PAYWISE_PROVIDER_ERROR") | ("PAYWISE_PROVIDER_RATE_LIMITED") | ("PAYWISE_PROVIDER_VALIDATION_FAILED") | ("PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED") | ("PAYWISE_V2_DISPUTE_REASON_REQUIRED") | ("PROVIDER_NOT_CONFIGURED") | ("PAYWISE_ONBOARDING_VALIDATION_ERROR") | ("PAYWISE_TENANT_CONTEXT_MISMATCH") | ("PAYWISE_TENANT_CONTEXT_REQUIRED") | ("DUPLICATE_REQUEST")>;
  };
};

export type PaywiseOperationId = keyof PaywiseContractMap;

export const paywiseOperationIds = [
  "paywise.account.create",
  "paywise.claimImports.create",
  "paywise.claimImports.retry",
  "paywise.contractClaimHandovers.create",
  "paywise.debtCollection.enabled.update",
  "paywise.debtCollection.settings.update",
  "paywise.debtorPayments.create",
  "paywise.importedClaims.update",
  "paywise.onboarding.get",
  "paywise.onboarding.update",
  "paywise.requestToClientAnswers.create",
] as const satisfies readonly PaywiseOperationId[];

export const paywiseOperationMetadata: Readonly<Record<PaywiseOperationId, PublicApiOperationMetadata>> = {
  "paywise.account.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseAccountCreate",
    contractUri: "moreflow://operations/paywise.account.create/contract",
    outputSchemaUri: "moreflow://operations/paywise.account.create/output-schema",
    errors: declaredErrors("paywise.account.create", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295])
  },
  "paywise.claimImports.create": {
    kind: "job",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseClaimImportsCreate",
    contractUri: "moreflow://operations/paywise.claimImports.create/contract",
    outputSchemaUri: "moreflow://operations/paywise.claimImports.create/output-schema",
    errors: declaredErrors("paywise.claimImports.create", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295])
  },
  "paywise.claimImports.retry": {
    kind: "job",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseClaimImportsRetry",
    contractUri: "moreflow://operations/paywise.claimImports.retry/contract",
    outputSchemaUri: "moreflow://operations/paywise.claimImports.retry/output-schema",
    errors: declaredErrors("paywise.claimImports.retry", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296])
  },
  "paywise.contractClaimHandovers.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseContractClaimHandoversCreate",
    contractUri: "moreflow://operations/paywise.contractClaimHandovers.create/contract",
    outputSchemaUri: "moreflow://operations/paywise.contractClaimHandovers.create/output-schema",
    errors: declaredErrors("paywise.contractClaimHandovers.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307])
  },
  "paywise.debtCollection.enabled.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseDebtCollectionEnabledUpdate",
    contractUri: "moreflow://operations/paywise.debtCollection.enabled.update/contract",
    outputSchemaUri: "moreflow://operations/paywise.debtCollection.enabled.update/output-schema",
    errors: declaredErrors("paywise.debtCollection.enabled.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11])
  },
  "paywise.debtCollection.settings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseDebtCollectionSettingsUpdate",
    contractUri: "moreflow://operations/paywise.debtCollection.settings.update/contract",
    outputSchemaUri: "moreflow://operations/paywise.debtCollection.settings.update/output-schema",
    errors: declaredErrors("paywise.debtCollection.settings.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11])
  },
  "paywise.debtorPayments.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseDebtorPaymentsCreate",
    contractUri: "moreflow://operations/paywise.debtorPayments.create/contract",
    outputSchemaUri: "moreflow://operations/paywise.debtorPayments.create/output-schema",
    errors: declaredErrors("paywise.debtorPayments.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295])
  },
  "paywise.importedClaims.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseImportedClaimsUpdate",
    contractUri: "moreflow://operations/paywise.importedClaims.update/contract",
    outputSchemaUri: "moreflow://operations/paywise.importedClaims.update/output-schema",
    errors: declaredErrors("paywise.importedClaims.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1308])
  },
  "paywise.onboarding.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "paywiseOnboardingGet",
    contractUri: "moreflow://operations/paywise.onboarding.get/contract",
    outputSchemaUri: "moreflow://operations/paywise.onboarding.get/output-schema",
    errors: declaredErrors("paywise.onboarding.get", [0,1,2,3,4,5,6,7,8,9,10,11,1309,1310,1311])
  },
  "paywise.onboarding.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseOnboardingUpdate",
    contractUri: "moreflow://operations/paywise.onboarding.update/contract",
    outputSchemaUri: "moreflow://operations/paywise.onboarding.update/output-schema",
    errors: declaredErrors("paywise.onboarding.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1277,1312,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1309,1310])
  },
  "paywise.requestToClientAnswers.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "paywiseRequestToClientAnswersCreate",
    contractUri: "moreflow://operations/paywise.requestToClientAnswers.create/contract",
    outputSchemaUri: "moreflow://operations/paywise.requestToClientAnswers.create/output-schema",
    errors: declaredErrors("paywise.requestToClientAnswers.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1313])
  },
};

export interface PaywiseModuleClient {
  /**
   * Paywise Account Create.
   *
   * Create or refresh API-only Paywise partner onboarding state.
   *
   * Operation `paywise.account.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Paywise rejected the request because the target resource is in a conflicting state.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_CASE_ACCESS_UNAVAILABLE`: Paywise case API access is not yet available for this
   *   workspace. Recovery: `paywise.onboarding.update`.
   * - `PAYWISE_CASE_SUBMISSION_NOT_READY`: Paywise onboarding is not yet ready for case submission.
   *   Recovery: `paywise.onboarding.get`.
   * - `PAYWISE_CLAIM_NOT_EDITABLE`: The Paywise claim is no longer editable. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_TYPE_REQUIRED`: Paywise requires a default claim type on the workspace company
   *   profile. Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_PAYMENT_REPORT`: This debtor payment has already been reported to Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ENVIRONMENT_MISMATCH`: The stored Paywise account belongs to a different provider
   *   environment. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPERATION_FAILED`: The Paywise provider operation failed unexpectedly. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_ORDER_EXPIRED`: The Paywise order has expired and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PAYMENT_OVERPAYMENT`: The reported payment amount exceeds the remaining open claim
   *   balance. Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_ERROR`: The Paywise API returned an upstream provider error. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_RATE_LIMITED`: The Paywise API rate limit was exceeded; retry after backoff.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_VALIDATION_FAILED`: Paywise rejected one or more field values in the request.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED`: Paywise requires a confirmation email address for this
   *   action. Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_DISPUTE_REASON_REQUIRED`: Paywise requires a dispute reason when submitting a
   *   disputed claim. Recovery: `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: Paywise provider credentials are not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_VALIDATION_ERROR`: One or more onboarding fields are missing or invalid.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_MISMATCH`: The Paywise company does not match the authenticated tenant.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required before refreshing
   *   onboarding. Recovery: `operations.discovery.get`.
   *
   * @example create paywise partner account
   * ```ts
   * await moreflow.paywiseAccountCreate({
   *   company: {
   *     name: "Beispiel Coaching GmbH",
   *     phone: "+49301234567",
   *     address: {
   *       street: "Musterstraße 1",
   *       postalCode: "10115",
   *       city: "Berlin",
   *       country: "DE"
   *     },
   *     legalForm: "gmbh",
   *     legalRepresentatives: [
   *       {
   *         name: "Max Mustermann",
   *         type: "managing_director"
   *       }
   *     ],
   *     defaultClaimType: "service_fee",
   *     iban: "DE89370400440532013000"
   *   },
   *   adminUser: {
   *     email: "admin@example.de",
   *     firstName: "Max",
   *     lastName: "Mustermann"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseAccountCreate(
    input: PaywiseContractMap["paywise.account.create"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.account.create"]['output']>;

  /**
   * Paywise Claim Imports Create.
   *
   * Enqueue a detached import and reconciliation of Paywise provider state.
   *
   * Operation `paywise.claimImports.create` (job, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Paywise rejected the request because the target resource is in a conflicting state.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_CASE_ACCESS_UNAVAILABLE`: Paywise case API access is not yet available for this
   *   workspace. Recovery: `paywise.onboarding.update`.
   * - `PAYWISE_CASE_SUBMISSION_NOT_READY`: Paywise onboarding is not yet ready for case submission.
   *   Recovery: `paywise.onboarding.get`.
   * - `PAYWISE_CLAIM_NOT_EDITABLE`: The Paywise claim is no longer editable. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_TYPE_REQUIRED`: Paywise requires a default claim type on the workspace company
   *   profile. Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_PAYMENT_REPORT`: This debtor payment has already been reported to Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ENVIRONMENT_MISMATCH`: The stored Paywise account belongs to a different provider
   *   environment. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPERATION_FAILED`: The Paywise provider operation failed unexpectedly. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_ORDER_EXPIRED`: The Paywise order has expired and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PAYMENT_OVERPAYMENT`: The reported payment amount exceeds the remaining open claim
   *   balance. Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_ERROR`: The Paywise API returned an upstream provider error. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_RATE_LIMITED`: The Paywise API rate limit was exceeded; retry after backoff.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_VALIDATION_FAILED`: Paywise rejected one or more field values in the request.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED`: Paywise requires a confirmation email address for this
   *   action. Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_DISPUTE_REASON_REQUIRED`: Paywise requires a dispute reason when submitting a
   *   disputed claim. Recovery: `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: Paywise provider credentials are not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_VALIDATION_ERROR`: One or more onboarding fields are missing or invalid.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_MISMATCH`: The Paywise company does not match the authenticated tenant.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required before refreshing
   *   onboarding. Recovery: `operations.discovery.get`.
   *
   * @example enqueue claim import
   * ```ts
   * await moreflow.paywiseClaimImportsCreate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseClaimImportsCreate(
    input?: PaywiseContractMap["paywise.claimImports.create"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.claimImports.create"]['output']>;

  /**
   * Paywise Claim Imports Retry.
   *
   * Retry the latest failed or worker-stalled Paywise import from its checkpoint.
   *
   * Operation `paywise.claimImports.retry` (job, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Paywise rejected the request because the target resource is in a conflicting state.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_CASE_ACCESS_UNAVAILABLE`: Paywise case API access is not yet available for this
   *   workspace. Recovery: `paywise.onboarding.update`.
   * - `PAYWISE_CASE_SUBMISSION_NOT_READY`: Paywise onboarding is not yet ready for case submission.
   *   Recovery: `paywise.onboarding.get`.
   * - `PAYWISE_CLAIM_NOT_EDITABLE`: The Paywise claim is no longer editable. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_TYPE_REQUIRED`: Paywise requires a default claim type on the workspace company
   *   profile. Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_PAYMENT_REPORT`: This debtor payment has already been reported to Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ENVIRONMENT_MISMATCH`: The stored Paywise account belongs to a different provider
   *   environment. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPERATION_FAILED`: The Paywise provider operation failed unexpectedly. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_ORDER_EXPIRED`: The Paywise order has expired and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PAYMENT_OVERPAYMENT`: The reported payment amount exceeds the remaining open claim
   *   balance. Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_ERROR`: The Paywise API returned an upstream provider error. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_RATE_LIMITED`: The Paywise API rate limit was exceeded; retry after backoff.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_VALIDATION_FAILED`: Paywise rejected one or more field values in the request.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED`: Paywise requires a confirmation email address for this
   *   action. Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_DISPUTE_REASON_REQUIRED`: Paywise requires a dispute reason when submitting a
   *   disputed claim. Recovery: `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: Paywise provider credentials are not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_VALIDATION_ERROR`: One or more onboarding fields are missing or invalid.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_MISMATCH`: The Paywise company does not match the authenticated tenant.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required before refreshing
   *   onboarding. Recovery: `operations.discovery.get`.
   * - `PAYWISE_IMPORT_NOT_RETRYABLE`: The latest import run is not in a retryable state. Recovery:
   *   `operations.discovery.get`.
   *
   * @example retry failed claim import
   * ```ts
   * await moreflow.paywiseClaimImportsRetry({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseClaimImportsRetry(
    input?: PaywiseContractMap["paywise.claimImports.retry"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.claimImports.retry"]['output']>;

  /**
   * Paywise Contract Claim Handovers Create.
   *
   * Irreversibly hands contractId to Paywise: creates the debtor and claim for the invoice total,
   * reports received payments so only the open amount is collected, uploads the evidence PDFs and
   * releases the claim. Needs an active member session, debt collection enabled and
   * obligationFulfilled true (else PAYWISE_OBLIGATION_NOT_FULFILLED); a disputed claim needs
   * disputeReason; nothing open fails with PAYWISE_NO_OPEN_AMOUNT. Repeating a finished handover
   * returns the same result.
   *
   * Operation `paywise.contractClaimHandovers.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: Paywise rejected the request because the target resource is in a conflicting state.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_CASE_ACCESS_UNAVAILABLE`: Paywise case API access is not yet available for this
   *   workspace. Recovery: `paywise.onboarding.update`.
   * - `PAYWISE_CASE_SUBMISSION_NOT_READY`: Paywise onboarding is not yet ready for case submission.
   *   Recovery: `paywise.onboarding.get`.
   * - `PAYWISE_CLAIM_NOT_EDITABLE`: The Paywise claim is no longer editable. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_TYPE_REQUIRED`: Paywise requires a default claim type on the workspace company
   *   profile. Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_PAYMENT_REPORT`: This debtor payment has already been reported to Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ENVIRONMENT_MISMATCH`: The stored Paywise account belongs to a different provider
   *   environment. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPERATION_FAILED`: The Paywise provider operation failed unexpectedly. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_ORDER_EXPIRED`: The Paywise order has expired and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PAYMENT_OVERPAYMENT`: The reported payment amount exceeds the remaining open claim
   *   balance. Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_ERROR`: The Paywise API returned an upstream provider error. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_RATE_LIMITED`: The Paywise API rate limit was exceeded; retry after backoff.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_VALIDATION_FAILED`: Paywise rejected one or more field values in the request.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED`: Paywise requires a confirmation email address for this
   *   action. Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_DISPUTE_REASON_REQUIRED`: Paywise requires a dispute reason when submitting a
   *   disputed claim. Recovery: `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: Paywise provider credentials are not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_VALIDATION_ERROR`: One or more onboarding fields are missing or invalid.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_MISMATCH`: The Paywise company does not match the authenticated tenant.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required before refreshing
   *   onboarding. Recovery: `operations.discovery.get`.
   * - `PAYWISE_HANDOVER_IN_PROGRESS`: A handover for this contract is already in progress. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_NO_OPEN_AMOUNT`: The contract has no remaining open amount to hand over. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_REJECTED`: Paywise rejected the submitted claim. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CURRENCY_MISMATCH`: Invoice and contract currencies do not match. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CURRENCY_UNSUPPORTED`: Only EUR claims are supported by Paywise. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_DEBTOR_DATA_INCOMPLETE`: Required debtor address or identity fields are missing.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUE_DATE_REQUIRED`: The contract or invoice has no due date. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_CLAIM_REFERENCE`: A claim with the same reference already exists at Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_HANDOVER_RESUME_REQUIRED`: A previous failed handover must be resumed with the same
   *   contract. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OBLIGATION_NOT_FULFILLED`: The creditor obligation must be confirmed as fulfilled
   *   before handover. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPEN_AMOUNT_REQUIRED`: An open positive amount is required to hand over a claim.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Hand over an undisputed claim
   * ```ts
   * await moreflow.paywiseContractClaimHandoversCreate({
   *   contractId: "6a1d8f3c-4e27-4b95-8c0e-2f7b9d5a3c16",
   *   obligationFulfilled: true,
   *   claimDisputed: false,
   *   evidence: {
   *     includeInvoicePdf: true,
   *     includeContractAuditPdf: true
   *   }
   * });
   * ```
   *
   * @example Hand over a disputed claim
   * ```ts
   * await moreflow.paywiseContractClaimHandoversCreate({
   *   contractId: "6a1d8f3c-4e27-4b95-8c0e-2f7b9d5a3c16",
   *   obligationFulfilled: true,
   *   claimDisputed: true,
   *   disputeReason: "Kunde bestreitet die Teilnahme an den letzten drei Coaching-Sitzungen."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseContractClaimHandoversCreate(
    input: PaywiseContractMap["paywise.contractClaimHandovers.create"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.contractClaimHandovers.create"]['output']>;

  /**
   * Debt Collection Enabled Update.
   *
   * Enable or disable debt collection for a workspace.
   *
   * Operation `paywise.debtCollection.enabled.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example enable debt collection
   * ```ts
   * await moreflow.paywiseDebtCollectionEnabledUpdate({
   *   enabled: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseDebtCollectionEnabledUpdate(
    input: PaywiseContractMap["paywise.debtCollection.enabled.update"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.debtCollection.enabled.update"]['output']>;

  /**
   * Debt Collection Settings Update.
   *
   * Save Paywise workspace warning and due-date settings.
   *
   * Operation `paywise.debtCollection.settings.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example update workspace settings
   * ```ts
   * await moreflow.paywiseDebtCollectionSettingsUpdate({
   *   dueDateDays: 14,
   *   warningDays: 7,
   *   defaultActingAs: "consumer"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseDebtCollectionSettingsUpdate(
    input: PaywiseContractMap["paywise.debtCollection.settings.update"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.debtCollection.settings.update"]['output']>;

  /**
   * Paywise Debtor Payments Create.
   *
   * Report a debtor payment to Paywise and persist provider state.
   *
   * Operation `paywise.debtorPayments.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: Paywise rejected the request because the target resource is in a conflicting state.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_CASE_ACCESS_UNAVAILABLE`: Paywise case API access is not yet available for this
   *   workspace. Recovery: `paywise.onboarding.update`.
   * - `PAYWISE_CASE_SUBMISSION_NOT_READY`: Paywise onboarding is not yet ready for case submission.
   *   Recovery: `paywise.onboarding.get`.
   * - `PAYWISE_CLAIM_NOT_EDITABLE`: The Paywise claim is no longer editable. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_TYPE_REQUIRED`: Paywise requires a default claim type on the workspace company
   *   profile. Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_PAYMENT_REPORT`: This debtor payment has already been reported to Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ENVIRONMENT_MISMATCH`: The stored Paywise account belongs to a different provider
   *   environment. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPERATION_FAILED`: The Paywise provider operation failed unexpectedly. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_ORDER_EXPIRED`: The Paywise order has expired and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PAYMENT_OVERPAYMENT`: The reported payment amount exceeds the remaining open claim
   *   balance. Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_ERROR`: The Paywise API returned an upstream provider error. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_RATE_LIMITED`: The Paywise API rate limit was exceeded; retry after backoff.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_VALIDATION_FAILED`: Paywise rejected one or more field values in the request.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED`: Paywise requires a confirmation email address for this
   *   action. Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_DISPUTE_REASON_REQUIRED`: Paywise requires a dispute reason when submitting a
   *   disputed claim. Recovery: `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: Paywise provider credentials are not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_VALIDATION_ERROR`: One or more onboarding fields are missing or invalid.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_MISMATCH`: The Paywise company does not match the authenticated tenant.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required before refreshing
   *   onboarding. Recovery: `operations.discovery.get`.
   *
   * @example report debtor payment
   * ```ts
   * await moreflow.paywiseDebtorPaymentsCreate({
   *   providerClaimId: "clm_1",
   *   currency: "EUR",
   *   amountCents: 50000,
   *   valueDate: "2026-12-01"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseDebtorPaymentsCreate(
    input: PaywiseContractMap["paywise.debtorPayments.create"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.debtorPayments.create"]['output']>;

  /**
   * Paywise Imported Claims Update.
   *
   * Resolve a Paywise imported-claim match to Moreflow records.
   *
   * Operation `paywise.importedClaims.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Paywise rejected the request because the target resource is in a conflicting state.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_CASE_ACCESS_UNAVAILABLE`: Paywise case API access is not yet available for this
   *   workspace. Recovery: `paywise.onboarding.update`.
   * - `PAYWISE_CASE_SUBMISSION_NOT_READY`: Paywise onboarding is not yet ready for case submission.
   *   Recovery: `paywise.onboarding.get`.
   * - `PAYWISE_CLAIM_NOT_EDITABLE`: The Paywise claim is no longer editable. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_TYPE_REQUIRED`: Paywise requires a default claim type on the workspace company
   *   profile. Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_PAYMENT_REPORT`: This debtor payment has already been reported to Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ENVIRONMENT_MISMATCH`: The stored Paywise account belongs to a different provider
   *   environment. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPERATION_FAILED`: The Paywise provider operation failed unexpectedly. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_ORDER_EXPIRED`: The Paywise order has expired and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PAYMENT_OVERPAYMENT`: The reported payment amount exceeds the remaining open claim
   *   balance. Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_ERROR`: The Paywise API returned an upstream provider error. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_RATE_LIMITED`: The Paywise API rate limit was exceeded; retry after backoff.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_VALIDATION_FAILED`: Paywise rejected one or more field values in the request.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED`: Paywise requires a confirmation email address for this
   *   action. Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_DISPUTE_REASON_REQUIRED`: Paywise requires a dispute reason when submitting a
   *   disputed claim. Recovery: `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: Paywise provider credentials are not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_VALIDATION_ERROR`: One or more onboarding fields are missing or invalid.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_MISMATCH`: The Paywise company does not match the authenticated tenant.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required before refreshing
   *   onboarding. Recovery: `operations.discovery.get`.
   * - `STALE_MATCH`: The imported claim match is already ignored and no longer actionable. Recovery:
   *   `operations.discovery.get`.
   *
   * @example resolve imported claim match
   * ```ts
   * await moreflow.paywiseImportedClaimsUpdate({
   *   providerClaimId: "clm_7f8e9d0c",
   *   contractId: "7f8e9d0c-1b2a-4c3d-9e4f-5a6b7c8d9e0f",
   *   clientId: "3a4b5c6d-7e8f-4a1b-8c2d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseImportedClaimsUpdate(
    input: PaywiseContractMap["paywise.importedClaims.update"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.importedClaims.update"]['output']>;

  /**
   * Paywise Onboarding Get.
   *
   * Return the stored Paywise onboarding readiness without contacting Paywise. Call
   * paywise.onboarding.update when readiness is missing or stale.
   *
   * Operation `paywise.onboarding.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PAYWISE_ONBOARDING_COMPANY_MISSING`: The Paywise onboarding record has no linked company.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_NOT_STARTED`: Paywise onboarding has not been started for this account.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required. Recovery:
   *   `operations.discovery.get`.
   *
   * @example read onboarding readiness
   * ```ts
   * await moreflow.paywiseOnboardingGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseOnboardingGet(
    input?: PaywiseContractMap["paywise.onboarding.get"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.onboarding.get"]['output']>;

  /**
   * Paywise Onboarding Update.
   *
   * Sync Paywise onboarding readiness from the provider, store it, and return the authoritative
   * state.
   *
   * Operation `paywise.onboarding.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Paywise rejected the request because the target resource is in a conflicting state.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_CASE_ACCESS_UNAVAILABLE`: Paywise case API access is not yet available for this
   *   workspace. Recovery: `paywise.onboarding.update`.
   * - `PAYWISE_CASE_SUBMISSION_NOT_READY`: Paywise onboarding is not yet ready for case submission.
   *   Recovery: `paywise.onboarding.get`.
   * - `PAYWISE_CLAIM_NOT_EDITABLE`: The Paywise claim is no longer editable. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_TYPE_REQUIRED`: Paywise requires a default claim type on the workspace company
   *   profile. Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_PAYMENT_REPORT`: This debtor payment has already been reported to Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ENVIRONMENT_MISMATCH`: The stored Paywise account belongs to a different provider
   *   environment. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPERATION_FAILED`: The Paywise provider operation failed unexpectedly. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_ORDER_EXPIRED`: The Paywise order has expired and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PAYMENT_OVERPAYMENT`: The reported payment amount exceeds the remaining open claim
   *   balance. Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_ERROR`: The Paywise API returned an upstream provider error. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_RATE_LIMITED`: The Paywise API rate limit was exceeded; retry after backoff.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_VALIDATION_FAILED`: Paywise rejected one or more field values in the request.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED`: Paywise requires a confirmation email address for this
   *   action. Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_DISPUTE_REASON_REQUIRED`: Paywise requires a dispute reason when submitting a
   *   disputed claim. Recovery: `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: Paywise provider credentials are not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_VALIDATION_ERROR`: One or more onboarding fields are missing or invalid.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_MISMATCH`: The Paywise company does not match the authenticated tenant.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required before refreshing
   *   onboarding. Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_COMPANY_MISSING`: The Paywise onboarding record has no linked company.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_NOT_STARTED`: Paywise onboarding has not been started for this account.
   *   Recovery: `operations.discovery.get`.
   *
   * @example sync onboarding status
   * ```ts
   * await moreflow.paywiseOnboardingUpdate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseOnboardingUpdate(
    input?: PaywiseContractMap["paywise.onboarding.update"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.onboarding.update"]['output']>;

  /**
   * Paywise Request To Client Answers Create.
   *
   * Answer an unresolved Paywise request to client.
   *
   * Operation `paywise.requestToClientAnswers.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: Paywise rejected the request because the target resource is in a conflicting state.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_CASE_ACCESS_UNAVAILABLE`: Paywise case API access is not yet available for this
   *   workspace. Recovery: `paywise.onboarding.update`.
   * - `PAYWISE_CASE_SUBMISSION_NOT_READY`: Paywise onboarding is not yet ready for case submission.
   *   Recovery: `paywise.onboarding.get`.
   * - `PAYWISE_CLAIM_NOT_EDITABLE`: The Paywise claim is no longer editable. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_CLAIM_TYPE_REQUIRED`: Paywise requires a default claim type on the workspace company
   *   profile. Recovery: `operations.discovery.get`.
   * - `PAYWISE_DUPLICATE_PAYMENT_REPORT`: This debtor payment has already been reported to Paywise.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ENVIRONMENT_MISMATCH`: The stored Paywise account belongs to a different provider
   *   environment. Recovery: `operations.discovery.get`.
   * - `PAYWISE_OPERATION_FAILED`: The Paywise provider operation failed unexpectedly. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_ORDER_EXPIRED`: The Paywise order has expired and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PAYMENT_OVERPAYMENT`: The reported payment amount exceeds the remaining open claim
   *   balance. Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_ERROR`: The Paywise API returned an upstream provider error. Recovery:
   *   `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_RATE_LIMITED`: The Paywise API rate limit was exceeded; retry after backoff.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_PROVIDER_VALIDATION_FAILED`: Paywise rejected one or more field values in the request.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_CONFIRMATION_EMAIL_REQUIRED`: Paywise requires a confirmation email address for this
   *   action. Recovery: `operations.discovery.get`.
   * - `PAYWISE_V2_DISPUTE_REASON_REQUIRED`: Paywise requires a dispute reason when submitting a
   *   disputed claim. Recovery: `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: Paywise provider credentials are not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_ONBOARDING_VALIDATION_ERROR`: One or more onboarding fields are missing or invalid.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_MISMATCH`: The Paywise company does not match the authenticated tenant.
   *   Recovery: `operations.discovery.get`.
   * - `PAYWISE_TENANT_CONTEXT_REQUIRED`: A Paywise tenant context is required before refreshing
   *   onboarding. Recovery: `operations.discovery.get`.
   * - `DUPLICATE_REQUEST`: The Paywise request has already been answered. Recovery:
   *   `operations.discovery.get`.
   *
   * @example answer request to client
   * ```ts
   * await moreflow.paywiseRequestToClientAnswersCreate({
   *   requestId: "7f8e9d0c-1b2a-4c3d-9e4f-5a6b7c8d9e0f",
   *   value: "yes",
   *   text: "Confirmed."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paywiseRequestToClientAnswersCreate(
    input: PaywiseContractMap["paywise.requestToClientAnswers.create"]['input'],
    options?: RequestOptions
  ): Promise<PaywiseContractMap["paywise.requestToClientAnswers.create"]['output']>;
}

export const paywiseMethodEntries: ReadonlyArray<readonly [method: string, operationId: PaywiseOperationId]> = [
  ["paywiseAccountCreate", "paywise.account.create"],
  ["paywiseClaimImportsCreate", "paywise.claimImports.create"],
  ["paywiseClaimImportsRetry", "paywise.claimImports.retry"],
  ["paywiseContractClaimHandoversCreate", "paywise.contractClaimHandovers.create"],
  ["paywiseDebtCollectionEnabledUpdate", "paywise.debtCollection.enabled.update"],
  ["paywiseDebtCollectionSettingsUpdate", "paywise.debtCollection.settings.update"],
  ["paywiseDebtorPaymentsCreate", "paywise.debtorPayments.create"],
  ["paywiseImportedClaimsUpdate", "paywise.importedClaims.update"],
  ["paywiseOnboardingGet", "paywise.onboarding.get"],
  ["paywiseOnboardingUpdate", "paywise.onboarding.update"],
  ["paywiseRequestToClientAnswersCreate", "paywise.requestToClientAnswers.create"],
];

export function createPaywiseModuleClient(invoker: OperationInvoker): PaywiseModuleClient {
  return {
    paywiseAccountCreate(input, options) {
      return invoker.invokeOperation("paywise.account.create", input, options) as Promise<PaywiseContractMap["paywise.account.create"]['output']>;
    },
    paywiseClaimImportsCreate(input = {}, options) {
      return invoker.invokeOperation("paywise.claimImports.create", input, options) as Promise<PaywiseContractMap["paywise.claimImports.create"]['output']>;
    },
    paywiseClaimImportsRetry(input = {}, options) {
      return invoker.invokeOperation("paywise.claimImports.retry", input, options) as Promise<PaywiseContractMap["paywise.claimImports.retry"]['output']>;
    },
    paywiseContractClaimHandoversCreate(input, options) {
      return invoker.invokeOperation("paywise.contractClaimHandovers.create", input, options) as Promise<PaywiseContractMap["paywise.contractClaimHandovers.create"]['output']>;
    },
    paywiseDebtCollectionEnabledUpdate(input, options) {
      return invoker.invokeOperation("paywise.debtCollection.enabled.update", input, options) as Promise<PaywiseContractMap["paywise.debtCollection.enabled.update"]['output']>;
    },
    paywiseDebtCollectionSettingsUpdate(input, options) {
      return invoker.invokeOperation("paywise.debtCollection.settings.update", input, options) as Promise<PaywiseContractMap["paywise.debtCollection.settings.update"]['output']>;
    },
    paywiseDebtorPaymentsCreate(input, options) {
      return invoker.invokeOperation("paywise.debtorPayments.create", input, options) as Promise<PaywiseContractMap["paywise.debtorPayments.create"]['output']>;
    },
    paywiseImportedClaimsUpdate(input, options) {
      return invoker.invokeOperation("paywise.importedClaims.update", input, options) as Promise<PaywiseContractMap["paywise.importedClaims.update"]['output']>;
    },
    paywiseOnboardingGet(input = {}, options) {
      return invoker.invokeOperation("paywise.onboarding.get", input, options) as Promise<PaywiseContractMap["paywise.onboarding.get"]['output']>;
    },
    paywiseOnboardingUpdate(input = {}, options) {
      return invoker.invokeOperation("paywise.onboarding.update", input, options) as Promise<PaywiseContractMap["paywise.onboarding.update"]['output']>;
    },
    paywiseRequestToClientAnswersCreate(input, options) {
      return invoker.invokeOperation("paywise.requestToClientAnswers.create", input, options) as Promise<PaywiseContractMap["paywise.requestToClientAnswers.create"]['output']>;
    },
  };
}
