// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ContractsCancelOutput, ContractsCancelOutputInstallments, ContractsCsvExportGetInputFilters, ContractsEnvelopesCompleteCompanyOutputEnvelope, ContractsEnvelopesCompleteCompanyOutputRecipients, ContractsFromDraftCreateInputInstallments, ContractsFromDraftCreateOutput, ContractsGetOutputCapabilities, ContractsGetOutputPayments, ContractsPaymentRemindersGetOutputHistory, ContractsTemplatesListOutputItems } from '../shared-types.generated.js';

export type ContractsContractMap = {
  "contracts.auditLogs.list": {
    input: { contractId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; contractId: string; eventType: string; actorUserId: (string) | (null); payload: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; signerName: (string) | (null); emailId: (string) | (null); ipAddress: (string) | (null); userAgent: (string) | (null); details: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requestId: (string) | (null); traceId: (string) | (null); createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("INVALID_STATE")>;
  };
  "contracts.cancel": {
    input: { contractId: string; reason: ("price") | ("timing") | ("scope") | ("duplicate") | ("client_request") | ("other"); reasonText?: string | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("CONFIGURATION_ERROR") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PDF_SEAL_FAILED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.create": {
    input: { clientId: ApiClientId; templateId?: string | undefined; productId?: string | undefined; title: string; body?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; items?: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>> | undefined; lineItems?: Array<{ productId: string; quantity?: number | undefined; label?: string | undefined; description?: string | undefined; unitNetCents?: number | undefined; unitGrossCents?: number | undefined; taxRateBps?: number | undefined; currency?: string | undefined; }> | undefined; totalNetCents?: number | undefined; totalGrossCents?: number | undefined; amountNetCents?: number | undefined; amountGrossCents?: number | undefined; currency: string; deliveryMethod?: ("email") | ("sms") | ("phone") | undefined; signatureMode?: ("consent") | ("typed") | ("drawn") | undefined; expiresAt?: string | undefined; dueDateDays?: number | undefined; dealId?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("DEAL_NOT_FOUND") | ("DEAL_ARCHIVED") | ("DEAL_CLIENT_MISMATCH")>;
  };
  "contracts.csvExport.get": {
    input: { clientId?: ApiClientId | undefined; dealId?: string | undefined; status?: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired") | undefined; query?: string | undefined; filters?: Array<ContractsCsvExportGetInputFilters> | undefined; orderBy?: ("clientName asc") | ("clientName desc") | ("productName asc") | ("productName desc") | ("title asc") | ("title desc") | ("totalGrossCents asc") | ("totalGrossCents desc") | ("totalNetCents asc") | ("totalNetCents desc") | ("sentAt asc") | ("sentAt desc") | ("signedAt asc") | ("signedAt desc") | ("paidAt asc") | ("paidAt desc") | ("expiresAt asc") | ("expiresAt desc") | ("createdAt asc") | ("createdAt desc") | ("status asc") | ("status desc") | undefined; attention?: ("awaiting_signature") | ("delivery_failed") | ("partially_paid") | ("overdue_unpaid") | ("expiring_soon") | ("warning_eligible") | ("debt_collection_eligible") | undefined; includeTotals?: boolean | undefined; contractIds?: Array<string> | undefined; };
    output: { id: "contracts_csv_export"; filename: string; contentType: "text/csv;charset=utf-8"; content: string; rowCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXPORT_TOO_LARGE")>;
  };
  "contracts.deal.update": {
    input: { contractId: string; dealId: (string) | (null); };
    output: { id: string; recordType: ("contract") | ("offer"); clientId: ApiClientId; dealId: (string) | (null); partner: ({ recordType: ("contract") | ("offer"); id: string; dealId: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("DEAL_NOT_FOUND") | ("FORBIDDEN") | ("DEAL_ARCHIVED") | ("DEAL_CLIENT_MISMATCH") | ("DEAL_LINK_CONFLICT") | ("DEAL_LINK_CHANGED")>;
  };
  "contracts.decline": {
    input: { contractId: string; expectedEmail?: string | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("CONFIGURATION_ERROR") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PDF_SEAL_FAILED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.delete": {
    input: { contractId: string; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "contracts.emailResends.create": {
    input: { contractId?: string | undefined; id?: string | undefined; recipient?: { contactPointId: string; } | undefined; expectedEmail?: string | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_AUTH_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.envelopes.completeCompany": {
    input: { envelopeId?: string | undefined; contractId?: string | undefined; expectedDocumentVersion: string; recipientId: string; } & { confirm?: true | undefined; };
    output: { envelope: ContractsEnvelopesCompleteCompanyOutputEnvelope; contract: ContractsCancelOutput; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_AUTH_ERROR")>;
  };
  "contracts.envelopes.create": {
    input: { contractId: string; customerDisplayName: string; companyUserId: string; companyDisplayName: string; } & { confirm?: true | undefined; };
    output: ContractsEnvelopesCompleteCompanyOutputEnvelope;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "contracts.envelopes.get": {
    input: { envelopeId?: string | undefined; contractId?: string | undefined; };
    output: { id: string; contractId: string; status: ("pending_customer") | ("pending_company") | ("completed") | ("cancelled"); documentVersion: string; documentFileId: (string) | (null); documentStorageId: (string) | (null); documentSha256: (string) | (null); completedAt: (string) | (null); createdAt: string; updatedAt: string; recipients: Array<ContractsEnvelopesCompleteCompanyOutputRecipients>; finalized: boolean; canCompleteCompany: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "contracts.expire": {
    input: { contractId: string; expectedEmail?: string | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("CONFIGURATION_ERROR") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PDF_SEAL_FAILED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.files.downloadUrl.get": {
    input: { contractId?: string | undefined; id?: string | undefined; };
    output: { id: string; url: string; filename: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("STORAGE_PRESIGN_ERROR")>;
  };
  "contracts.fromDraft.create": {
    input: { draft: { clientId: ApiClientId; productId?: string | undefined; lineItems?: Array<{ productId: string; quantity?: number | undefined; label?: string | undefined; description?: string | undefined; unitNetCents?: number | undefined; unitGrossCents?: number | undefined; taxRateBps?: number | undefined; currency?: string | undefined; }> | undefined; templateId: string; date: string; amountNetCents?: number | undefined; amountGrossCents?: number | undefined; currency?: string | undefined; meetingId?: string | undefined; deliveryMethod: ("email") | ("sms") | ("phone"); recipient?: { contactPointId: string; } | undefined; dueDateDays?: number | undefined; dueDate?: string | undefined; invoiceCreation: ("signature") | ("payment"); paymentConfig?: { allowedMethods?: { card?: boolean | undefined; klarna?: boolean | undefined; paypal?: boolean | undefined; wallet?: boolean | undefined; } | undefined; installments?: ContractsFromDraftCreateInputInstallments | undefined; } | undefined; signatureMode?: ("consent") | ("typed") | ("drawn") | undefined; }; expectedEmail?: string | undefined; dealId?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: ContractsFromDraftCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("DEAL_NOT_FOUND") | ("DEAL_ARCHIVED") | ("DEAL_CLIENT_MISMATCH") | ("CONTRACT_CLIENT_NOT_FOUND") | ("CONTRACT_CLIENT_BLOCKED") | ("CONTRACT_CLIENT_NAME_REQUIRED") | ("CONTRACT_CLIENT_ADDRESS_REQUIRED") | ("CONTRACT_CLIENT_CONTACT_REQUIRED") | ("CONTRACT_CLIENT_EMAIL_REQUIRED") | ("CONTRACT_CLIENT_PHONE_REQUIRED") | ("CONTRACT_PRODUCT_NOT_FOUND") | ("CONTRACT_PRODUCT_INACTIVE") | ("CONTRACT_TEMPLATE_NOT_FOUND") | ("CONTRACT_TEMPLATE_INACTIVE") | ("CONTRACT_DATE_INVALID") | ("CONTRACT_DUE_DATE_INVALID") | ("CONTRACT_AMOUNT_INVALID") | ("CONTRACT_AMOUNT_INCONSISTENT") | ("CONTRACT_CURRENCY_MISMATCH") | ("CONTRACT_ITEM_CURRENCY_MISMATCH") | ("INSTALLMENTS_DISABLED") | ("INSTALLMENT_FEE_TREATMENT_REQUIRED")>;
  };
  "contracts.get": {
    input: { contractId: string; };
    output: { id: string; clientId: ApiClientId; templateId: (string) | (null); productId: (string) | (null); status: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired"); title: string; deliveryMethod: ("email") | ("sms") | ("phone"); signatureMode: ((("consent") | ("typed") | ("drawn")) | (null)) | (null); body: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; lineItems: Array<{ id: string; productId: (string) | (null); label: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; taxRateBps: number; priceBasis: ("net") | ("gross"); currency: string; }>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; dueDateDays: number; signedAt: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); paidAt: (string) | (null); cancelledAt: (string) | (null); cancellationReason: (("price") | ("timing") | ("scope") | ("duplicate") | ("client_request") | ("other")) | (null); cancellationReasonText: (string) | (null); expiresAt: (string) | (null); auditFileId: (string) | (null); auditStorageId: (string) | (null); documentFileId: (string) | (null); documentStorageId: (string) | (null); documentSha256: (string) | (null); documentRenderedAt: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); sentToPhone: (string) | (null); paymentConfig: ({ allowedMethods: ({ card: (boolean) | (null); klarna: (boolean) | (null); paypal: (boolean) | (null); wallet: (boolean) | (null); }) | (null); installments: (ContractsCancelOutputInstallments) | (null); }) | (null); customSigningCheckboxes: Array<{ id: string; text: { en: string; de: string; }; required: boolean; checked: boolean; }>; failedPaymentAttempts: (number) | (null); externalDebtCollection: ({ agencyName: string; reference: (string) | (null); note: (string) | (null); handedOverAt: string; outcome: (("collected") | ("partially_recovered") | ("uncollectible")) | (null); completedAt: (string) | (null); }) | (null); deleted: boolean; createdAt: string; updatedAt: string; clientPhoneNumber: (string) | (null); productName: (string) | (null); product: ({ id: string; name: string; priceCents: number; currency: string; }) | (null); invoiceAvailable: boolean; invoiceDueAt: (string) | (null); canManagePaymentOptions: boolean; paymentState: ("unpaid") | ("partially_paid") | ("paid"); paymentBalance: { totalNetCents: number; totalGrossCents: number; paidNetCents: number; paidGrossCents: number; remainingNetCents: number; remainingGrossCents: number; settled: boolean; currency: string; }; refundablePayments: Array<{ id: string; provider: ("stripe") | ("paypal"); amountCents: number; currency: string; }>; voidablePayments: Array<{ id: string; provider: ("external") | ("bank_transfer"); amountCents: number; currency: string; receivedAt: string; }>; payments: Array<ContractsGetOutputPayments>; offerId: (string) | (null); installmentPlanId: (string) | (null); dealId: (string) | (null); capabilities: ContractsGetOutputCapabilities; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "contracts.items.create": {
    input: { contractId: string; item: { productId: string; quantity?: number | undefined; label?: string | undefined; description?: string | undefined; unitNetCents?: number | undefined; unitGrossCents?: number | undefined; taxRateBps?: number | undefined; currency?: string | undefined; }; position?: number | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("CONTRACT_NOT_DRAFT") | ("PRODUCT_NOT_FOUND")>;
  };
  "contracts.items.delete": {
    input: { contractId: string; itemId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("CONTRACT_NOT_DRAFT") | ("CONTRACT_ITEM_NOT_FOUND") | ("CONTRACT_ITEMS_EMPTY")>;
  };
  "contracts.items.update": {
    input: { contractId: string; itemId: string; quantity?: number | undefined; label?: string | undefined; description?: string | undefined; unitNetCents?: number | undefined; unitGrossCents?: number | undefined; taxRateBps?: number | undefined; currency?: string | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("CONTRACT_NOT_DRAFT") | ("CONTRACT_ITEM_NOT_FOUND")>;
  };
  "contracts.list": {
    input: { clientId?: ApiClientId | undefined; dealId?: string | undefined; query?: string | undefined; filters?: Array<ContractsCsvExportGetInputFilters> | undefined; orderBy?: ("clientName asc") | ("clientName desc") | ("productName asc") | ("productName desc") | ("title asc") | ("title desc") | ("totalGrossCents asc") | ("totalGrossCents desc") | ("totalNetCents asc") | ("totalNetCents desc") | ("sentAt asc") | ("sentAt desc") | ("signedAt asc") | ("signedAt desc") | ("paidAt asc") | ("paidAt desc") | ("expiresAt asc") | ("expiresAt desc") | ("createdAt asc") | ("createdAt desc") | ("status asc") | ("status desc") | undefined; attention?: ("awaiting_signature") | ("delivery_failed") | ("partially_paid") | ("overdue_unpaid") | ("expiring_soon") | ("warning_eligible") | ("debt_collection_eligible") | undefined; cursor?: string | undefined; includeTotals?: boolean | undefined; includeBody?: boolean | undefined; include?: Array<("capabilities") | ("custom_signing_checkboxes") | ("line_items") | ("payment_config") | ("refundable_payments") | ("voidable_payments")> | undefined; limit?: number | undefined; status?: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired") | undefined; };
    output: { items: Array<{ id: string; clientId: ApiClientId; templateId: (string) | (null); productId: (string) | (null); status: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired"); title: string; deliveryMethod: ("email") | ("sms") | ("phone"); signatureMode: ((("consent") | ("typed") | ("drawn")) | (null)) | (null); lineItems: Array<{ id: string; productId: (string) | (null); label: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; taxRateBps: number; priceBasis: ("net") | ("gross"); currency: string; }>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; dueDateDays: number; signedAt: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); paidAt: (string) | (null); cancelledAt: (string) | (null); cancellationReason: (("price") | ("timing") | ("scope") | ("duplicate") | ("client_request") | ("other")) | (null); cancellationReasonText: (string) | (null); expiresAt: (string) | (null); auditFileId: (string) | (null); auditStorageId: (string) | (null); documentFileId: (string) | (null); documentStorageId: (string) | (null); documentSha256: (string) | (null); documentRenderedAt: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); sentToPhone: (string) | (null); paymentConfig: ({ allowedMethods: ({ card: (boolean) | (null); klarna: (boolean) | (null); paypal: (boolean) | (null); wallet: (boolean) | (null); }) | (null); installments: (ContractsCancelOutputInstallments) | (null); }) | (null); customSigningCheckboxes: Array<{ id: string; text: { en: string; de: string; }; required: boolean; checked: boolean; }>; failedPaymentAttempts: (number) | (null); externalDebtCollection: ({ agencyName: string; reference: (string) | (null); note: (string) | (null); handedOverAt: string; outcome: (("collected") | ("partially_recovered") | ("uncollectible")) | (null); completedAt: (string) | (null); }) | (null); deleted: boolean; createdAt: string; updatedAt: string; body: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); clientPhoneNumber: (string) | (null); productName: (string) | (null); product: ({ id: string; name: string; priceCents: number; currency: string; }) | (null); invoiceAvailable: boolean; refundablePayments: Array<{ id: string; provider: ("stripe") | ("paypal"); amountCents: number; currency: string; }>; voidablePayments: Array<{ id: string; provider: ("external") | ("bank_transfer"); amountCents: number; currency: string; receivedAt: string; }>; paymentState: ("unpaid") | ("partially_paid") | ("paid"); paymentBalance: { totalNetCents: number; totalGrossCents: number; paidNetCents: number; paidGrossCents: number; remainingNetCents: number; remainingGrossCents: number; settled: boolean; currency: string; }; capabilities: ContractsGetOutputCapabilities; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "contracts.paymentConfig.update": {
    input: { contractId: string; paymentConfig: { allowedMethods?: { card?: boolean | undefined; klarna?: boolean | undefined; paypal?: boolean | undefined; wallet?: boolean | undefined; } | undefined; installments?: ContractsFromDraftCreateInputInstallments | undefined; }; } & { confirm?: true | undefined; };
    output: ContractsFromDraftCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INSTALLMENTS_DISABLED") | ("INSTALLMENT_FEE_TREATMENT_REQUIRED")>;
  };
  "contracts.paymentLinkSends.create": {
    input: { contractId?: string | undefined; id?: string | undefined; recipient?: { contactPointId: string; } | undefined; expectedEmail?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; templateId: (string) | (null); productId: (string) | (null); status: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired"); title: string; deliveryMethod: ("email") | ("sms") | ("phone"); signatureMode: ((("consent") | ("typed") | ("drawn")) | (null)) | (null); body: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; lineItems: Array<{ id: string; productId: (string) | (null); label: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; taxRateBps: number; priceBasis: ("net") | ("gross"); currency: string; }>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; dueDateDays: number; signedAt: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); paidAt: (string) | (null); cancelledAt: (string) | (null); cancellationReason: (("price") | ("timing") | ("scope") | ("duplicate") | ("client_request") | ("other")) | (null); cancellationReasonText: (string) | (null); expiresAt: (string) | (null); auditFileId: (string) | (null); auditStorageId: (string) | (null); documentFileId: (string) | (null); documentStorageId: (string) | (null); documentSha256: (string) | (null); documentRenderedAt: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); sentToPhone: (string) | (null); paymentConfig: ({ allowedMethods: ({ card: (boolean) | (null); klarna: (boolean) | (null); paypal: (boolean) | (null); wallet: (boolean) | (null); }) | (null); installments: (ContractsCancelOutputInstallments) | (null); }) | (null); customSigningCheckboxes: Array<{ id: string; text: { en: string; de: string; }; required: boolean; checked: boolean; }>; failedPaymentAttempts: (number) | (null); externalDebtCollection: ({ agencyName: string; reference: (string) | (null); note: (string) | (null); handedOverAt: string; outcome: (("collected") | ("partially_recovered") | ("uncollectible")) | (null); completedAt: (string) | (null); }) | (null); deleted: boolean; createdAt: string; updatedAt: string; recipientEmail: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_AUTH_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.paymentReminders.get": {
    input: { contractId: string; };
    output: { id: string; stage: ("none") | ("reminder_sent") | ("warning_sent"); history: Array<ContractsPaymentRemindersGetOutputHistory>; historyTruncated: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "contracts.paymentWarningSends.create": {
    input: { contractId?: string | undefined; id?: string | undefined; recipient?: { contactPointId: string; } | undefined; expectedEmail?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; templateId: (string) | (null); productId: (string) | (null); status: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired"); title: string; deliveryMethod: ("email") | ("sms") | ("phone"); signatureMode: ((("consent") | ("typed") | ("drawn")) | (null)) | (null); body: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; lineItems: Array<{ id: string; productId: (string) | (null); label: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; taxRateBps: number; priceBasis: ("net") | ("gross"); currency: string; }>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; dueDateDays: number; signedAt: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); paidAt: (string) | (null); cancelledAt: (string) | (null); cancellationReason: (("price") | ("timing") | ("scope") | ("duplicate") | ("client_request") | ("other")) | (null); cancellationReasonText: (string) | (null); expiresAt: (string) | (null); auditFileId: (string) | (null); auditStorageId: (string) | (null); documentFileId: (string) | (null); documentStorageId: (string) | (null); documentSha256: (string) | (null); documentRenderedAt: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); sentToPhone: (string) | (null); paymentConfig: ({ allowedMethods: ({ card: (boolean) | (null); klarna: (boolean) | (null); paypal: (boolean) | (null); wallet: (boolean) | (null); }) | (null); installments: (ContractsCancelOutputInstallments) | (null); }) | (null); customSigningCheckboxes: Array<{ id: string; text: { en: string; de: string; }; required: boolean; checked: boolean; }>; failedPaymentAttempts: (number) | (null); externalDebtCollection: ({ agencyName: string; reference: (string) | (null); note: (string) | (null); handedOverAt: string; outcome: (("collected") | ("partially_recovered") | ("uncollectible")) | (null); completedAt: (string) | (null); }) | (null); deleted: boolean; createdAt: string; updatedAt: string; checkoutUrl: string; recipientEmail: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("CLIENT_EMAIL_REQUIRED") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_AUTH_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.send": {
    input: { contractId: string; recipient?: { contactPointId: string; } | undefined; expectedEmail?: string | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("CONFIGURATION_ERROR") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PDF_SEAL_FAILED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.sign": {
    input: { contractId: string; expectedEmail?: string | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("CONFIGURATION_ERROR") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PDF_SEAL_FAILED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.sms.create": {
    input: { contractId?: string | undefined; id?: string | undefined; attemptId: string; recipient?: { contactPointId: string; } | undefined; expectedPhoneNumber: string; } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; templateId: (string) | (null); productId: (string) | (null); status: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired"); title: string; deliveryMethod: ("email") | ("sms") | ("phone"); signatureMode: ((("consent") | ("typed") | ("drawn")) | (null)) | (null); body: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; lineItems: Array<{ id: string; productId: (string) | (null); label: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; taxRateBps: number; priceBasis: ("net") | ("gross"); currency: string; }>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; dueDateDays: number; signedAt: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); paidAt: (string) | (null); cancelledAt: (string) | (null); cancellationReason: (("price") | ("timing") | ("scope") | ("duplicate") | ("client_request") | ("other")) | (null); cancellationReasonText: (string) | (null); expiresAt: (string) | (null); auditFileId: (string) | (null); auditStorageId: (string) | (null); documentFileId: (string) | (null); documentStorageId: (string) | (null); documentSha256: (string) | (null); documentRenderedAt: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); sentToPhone: (string) | (null); paymentConfig: ({ allowedMethods: ({ card: (boolean) | (null); klarna: (boolean) | (null); paypal: (boolean) | (null); wallet: (boolean) | (null); }) | (null); installments: (ContractsCancelOutputInstallments) | (null); }) | (null); customSigningCheckboxes: Array<{ id: string; text: { en: string; de: string; }; required: boolean; checked: boolean; }>; failedPaymentAttempts: (number) | (null); externalDebtCollection: ({ agencyName: string; reference: (string) | (null); note: (string) | (null); handedOverAt: string; outcome: (("collected") | ("partially_recovered") | ("uncollectible")) | (null); completedAt: (string) | (null); }) | (null); deleted: boolean; createdAt: string; updatedAt: string; recipientPhoneNumber: string; messageId: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_AUTH_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
  "contracts.summary.get": {
    input: { clientId?: ApiClientId | undefined; dealId?: string | undefined; status?: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired") | undefined; query?: string | undefined; filters?: Array<ContractsCsvExportGetInputFilters> | undefined; };
    output: { id: "contract_attention_summary"; views: Array<{ attention: ("awaiting_signature") | ("delivery_failed") | ("partially_paid") | ("overdue_unpaid") | ("expiring_soon") | ("warning_eligible") | ("debt_collection_eligible"); count: number; totalsByCurrency: Array<{ currency: string; totalGrossCents: number; totalRemainingGrossCents: number; }>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "contracts.templates.list": {
    input: { status?: ("draft") | ("active") | ("archived") | undefined; includeArchived?: boolean | undefined; query?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<ContractsTemplatesListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "contracts.templates.update": {
    input: { templateId?: string | undefined; name: string; status?: ("draft") | ("active") | ("archived") | undefined; body?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; customSigningCheckboxes?: Array<{ id: string; text: { en: string; de: string; }; required: boolean; }> | undefined; variables?: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>> | undefined; } & { confirm?: true | undefined; };
    output: ContractsTemplatesListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "contracts.update": {
    input: { contractId: string; title?: string | undefined; body?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; items?: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>> | undefined; totalNetCents?: number | undefined; totalGrossCents?: number | undefined; currency?: string | undefined; expiresAt?: (string) | (null) | undefined; customSigningCheckboxes?: Array<{ id: string; text: { en: string; de: string; }; required: boolean; checked: boolean; }> | undefined; signatureMode?: (("consent") | ("typed") | ("drawn")) | (null) | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("CONTRACT_TOTALS_DERIVED") | ("CONTRACT_TOTALS_MISMATCH")>;
  };
  "contracts.withdraw": {
    input: { contractId: string; expectedEmail?: string | undefined; } & { confirm?: true | undefined; };
    output: ContractsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("CONFIGURATION_ERROR") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PDF_SEAL_FAILED") | ("SANDBOX_REQUIRES_ACCOUNT")>;
  };
};

export type ContractsOperationId = keyof ContractsContractMap;

export const contractsOperationIds = [
  "contracts.auditLogs.list",
  "contracts.cancel",
  "contracts.create",
  "contracts.csvExport.get",
  "contracts.deal.update",
  "contracts.decline",
  "contracts.delete",
  "contracts.emailResends.create",
  "contracts.envelopes.completeCompany",
  "contracts.envelopes.create",
  "contracts.envelopes.get",
  "contracts.expire",
  "contracts.files.downloadUrl.get",
  "contracts.fromDraft.create",
  "contracts.get",
  "contracts.items.create",
  "contracts.items.delete",
  "contracts.items.update",
  "contracts.list",
  "contracts.paymentConfig.update",
  "contracts.paymentLinkSends.create",
  "contracts.paymentReminders.get",
  "contracts.paymentWarningSends.create",
  "contracts.send",
  "contracts.sign",
  "contracts.sms.create",
  "contracts.summary.get",
  "contracts.templates.list",
  "contracts.templates.update",
  "contracts.update",
  "contracts.withdraw",
] as const satisfies readonly ContractsOperationId[];

export const contractsOperationMetadata: Readonly<Record<ContractsOperationId, PublicApiOperationMetadata>> = {
  "contracts.auditLogs.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "contractsAuditLogsList",
    contractUri: "moreflow://operations/contracts.auditLogs.list/contract",
    outputSchemaUri: "moreflow://operations/contracts.auditLogs.list/output-schema",
    get errors() {
      return declaredErrors("contracts.auditLogs.list", [22,25,16,0,2,3,4,7,8,9,10,11,418,419]);
    }
  },
  "contracts.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsCancel",
    contractUri: "moreflow://operations/contracts.cancel/contract",
    outputSchemaUri: "moreflow://operations/contracts.cancel/output-schema",
    get errors() {
      return declaredErrors("contracts.cancel", [22,25,16,0,1,2,6,7,8,9,10,11,420,421,422,423,424,425,426,427,428,429,430,431,432]);
    }
  },
  "contracts.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsCreate",
    contractUri: "moreflow://operations/contracts.create/contract",
    outputSchemaUri: "moreflow://operations/contracts.create/output-schema",
    get errors() {
      return declaredErrors("contracts.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,421,433,434,435]);
    }
  },
  "contracts.csvExport.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: false,
    method: "contractsCsvExportGet",
    contractUri: "moreflow://operations/contracts.csvExport.get/contract",
    outputSchemaUri: "moreflow://operations/contracts.csvExport.get/output-schema",
    get errors() {
      return declaredErrors("contracts.csvExport.get", [22,25,16,0,2,3,4,7,8,9,10,11,436]);
    }
  },
  "contracts.deal.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsDealUpdate",
    contractUri: "moreflow://operations/contracts.deal.update/contract",
    outputSchemaUri: "moreflow://operations/contracts.deal.update/output-schema",
    get errors() {
      return declaredErrors("contracts.deal.update", [22,16,2,3,4,5,6,7,8,9,10,11,437,438,439,440,441,442,443]);
    }
  },
  "contracts.decline": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsDecline",
    contractUri: "moreflow://operations/contracts.decline/contract",
    outputSchemaUri: "moreflow://operations/contracts.decline/output-schema",
    get errors() {
      return declaredErrors("contracts.decline", [22,25,16,0,1,2,6,7,8,9,10,11,420,421,422,423,424,425,426,427,428,429,430,431,432]);
    }
  },
  "contracts.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsDelete",
    contractUri: "moreflow://operations/contracts.delete/contract",
    outputSchemaUri: "moreflow://operations/contracts.delete/output-schema",
    get errors() {
      return declaredErrors("contracts.delete", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,430]);
    }
  },
  "contracts.emailResends.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsEmailResendsCreate",
    contractUri: "moreflow://operations/contracts.emailResends.create/contract",
    outputSchemaUri: "moreflow://operations/contracts.emailResends.create/output-schema",
    get errors() {
      return declaredErrors("contracts.emailResends.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,425,426,427,428,444,445,429,432]);
    }
  },
  "contracts.envelopes.completeCompany": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsEnvelopesCompleteCompany",
    contractUri: "moreflow://operations/contracts.envelopes.completeCompany/contract",
    outputSchemaUri: "moreflow://operations/contracts.envelopes.completeCompany/output-schema",
    get errors() {
      return declaredErrors("contracts.envelopes.completeCompany", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,428,444,445]);
    }
  },
  "contracts.envelopes.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsEnvelopesCreate",
    contractUri: "moreflow://operations/contracts.envelopes.create/contract",
    outputSchemaUri: "moreflow://operations/contracts.envelopes.create/output-schema",
    get errors() {
      return declaredErrors("contracts.envelopes.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421]);
    }
  },
  "contracts.envelopes.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "contractsEnvelopesGet",
    contractUri: "moreflow://operations/contracts.envelopes.get/contract",
    outputSchemaUri: "moreflow://operations/contracts.envelopes.get/output-schema",
    get errors() {
      return declaredErrors("contracts.envelopes.get", [22,25,16,0,2,3,4,7,8,9,10,11,419]);
    }
  },
  "contracts.expire": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsExpire",
    contractUri: "moreflow://operations/contracts.expire/contract",
    outputSchemaUri: "moreflow://operations/contracts.expire/output-schema",
    get errors() {
      return declaredErrors("contracts.expire", [22,25,16,0,1,2,6,7,8,9,10,11,420,421,422,423,424,425,426,427,428,429,430,431,432]);
    }
  },
  "contracts.files.downloadUrl.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "contractsFilesDownloadUrlGet",
    contractUri: "moreflow://operations/contracts.files.downloadUrl.get/contract",
    outputSchemaUri: "moreflow://operations/contracts.files.downloadUrl.get/output-schema",
    get errors() {
      return declaredErrors("contracts.files.downloadUrl.get", [22,25,16,0,2,3,4,7,8,9,10,11,419,446]);
    }
  },
  "contracts.fromDraft.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsFromDraftCreate",
    contractUri: "moreflow://operations/contracts.fromDraft.create/contract",
    outputSchemaUri: "moreflow://operations/contracts.fromDraft.create/output-schema",
    get errors() {
      return declaredErrors("contracts.fromDraft.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,421,425,426,433,434,435,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465]);
    }
  },
  "contracts.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "contractsGet",
    contractUri: "moreflow://operations/contracts.get/contract",
    outputSchemaUri: "moreflow://operations/contracts.get/output-schema",
    get errors() {
      return declaredErrors("contracts.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "contracts.items.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsItemsCreate",
    contractUri: "moreflow://operations/contracts.items.create/contract",
    outputSchemaUri: "moreflow://operations/contracts.items.create/output-schema",
    get errors() {
      return declaredErrors("contracts.items.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,466,467]);
    }
  },
  "contracts.items.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsItemsDelete",
    contractUri: "moreflow://operations/contracts.items.delete/contract",
    outputSchemaUri: "moreflow://operations/contracts.items.delete/output-schema",
    get errors() {
      return declaredErrors("contracts.items.delete", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,466,468,469]);
    }
  },
  "contracts.items.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsItemsUpdate",
    contractUri: "moreflow://operations/contracts.items.update/contract",
    outputSchemaUri: "moreflow://operations/contracts.items.update/output-schema",
    get errors() {
      return declaredErrors("contracts.items.update", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,466,468]);
    }
  },
  "contracts.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "contractsList",
    contractUri: "moreflow://operations/contracts.list/contract",
    outputSchemaUri: "moreflow://operations/contracts.list/output-schema",
    get errors() {
      return declaredErrors("contracts.list", [22,25,16,0,2,3,4,7,8,9,10,11,470]);
    }
  },
  "contracts.paymentConfig.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsPaymentConfigUpdate",
    contractUri: "moreflow://operations/contracts.paymentConfig.update/contract",
    outputSchemaUri: "moreflow://operations/contracts.paymentConfig.update/output-schema",
    get errors() {
      return declaredErrors("contracts.paymentConfig.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,471,472]);
    }
  },
  "contracts.paymentLinkSends.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsPaymentLinkSendsCreate",
    contractUri: "moreflow://operations/contracts.paymentLinkSends.create/contract",
    outputSchemaUri: "moreflow://operations/contracts.paymentLinkSends.create/output-schema",
    get errors() {
      return declaredErrors("contracts.paymentLinkSends.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,425,426,427,428,444,445,429,432]);
    }
  },
  "contracts.paymentReminders.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "contractsPaymentRemindersGet",
    contractUri: "moreflow://operations/contracts.paymentReminders.get/contract",
    outputSchemaUri: "moreflow://operations/contracts.paymentReminders.get/output-schema",
    get errors() {
      return declaredErrors("contracts.paymentReminders.get", [22,25,16,0,2,3,4,7,8,9,10,11,419]);
    }
  },
  "contracts.paymentWarningSends.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsPaymentWarningSendsCreate",
    contractUri: "moreflow://operations/contracts.paymentWarningSends.create/contract",
    outputSchemaUri: "moreflow://operations/contracts.paymentWarningSends.create/output-schema",
    get errors() {
      return declaredErrors("contracts.paymentWarningSends.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,425,426,427,473,428,444,445,429,432]);
    }
  },
  "contracts.send": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsSend",
    contractUri: "moreflow://operations/contracts.send/contract",
    outputSchemaUri: "moreflow://operations/contracts.send/output-schema",
    get errors() {
      return declaredErrors("contracts.send", [22,25,16,0,1,2,6,7,8,9,10,11,420,421,422,423,424,425,426,427,428,429,430,431,432]);
    }
  },
  "contracts.sign": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsSign",
    contractUri: "moreflow://operations/contracts.sign/contract",
    outputSchemaUri: "moreflow://operations/contracts.sign/output-schema",
    get errors() {
      return declaredErrors("contracts.sign", [22,25,16,0,1,2,6,7,8,9,10,11,420,421,422,423,424,425,426,427,428,429,430,431,432]);
    }
  },
  "contracts.sms.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsSmsCreate",
    contractUri: "moreflow://operations/contracts.sms.create/contract",
    outputSchemaUri: "moreflow://operations/contracts.sms.create/output-schema",
    get errors() {
      return declaredErrors("contracts.sms.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421,425,426,428,444,445,429,432]);
    }
  },
  "contracts.summary.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "contractsSummaryGet",
    contractUri: "moreflow://operations/contracts.summary.get/contract",
    outputSchemaUri: "moreflow://operations/contracts.summary.get/output-schema",
    get errors() {
      return declaredErrors("contracts.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "contracts.templates.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "contractsTemplatesList",
    contractUri: "moreflow://operations/contracts.templates.list/contract",
    outputSchemaUri: "moreflow://operations/contracts.templates.list/output-schema",
    get errors() {
      return declaredErrors("contracts.templates.list", [22,25,16,0,2,3,4,7,8,9,10,11,470]);
    }
  },
  "contracts.templates.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsTemplatesUpdate",
    contractUri: "moreflow://operations/contracts.templates.update/contract",
    outputSchemaUri: "moreflow://operations/contracts.templates.update/output-schema",
    get errors() {
      return declaredErrors("contracts.templates.update", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,420,421]);
    }
  },
  "contracts.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsUpdate",
    contractUri: "moreflow://operations/contracts.update/contract",
    outputSchemaUri: "moreflow://operations/contracts.update/output-schema",
    get errors() {
      return declaredErrors("contracts.update", [22,25,16,0,2,3,4,6,7,8,9,10,11,420,421,474,475]);
    }
  },
  "contracts.withdraw": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "contractsWithdraw",
    contractUri: "moreflow://operations/contracts.withdraw/contract",
    outputSchemaUri: "moreflow://operations/contracts.withdraw/output-schema",
    get errors() {
      return declaredErrors("contracts.withdraw", [22,25,16,0,1,2,6,7,8,9,10,11,420,421,422,423,424,425,426,427,428,429,430,431,432]);
    }
  },
};

/** `client.contracts` and `createContractsClient()`: methods named without the `contracts` prefix. */
export interface ContractsModuleClient {
  /**
   * List contracts audit logs.
   *
   * Returns the chronological audit log entries recorded for contractId, each with event type,
   * actor, timestamp, and structured details such as the previous and next status or the delivery
   * channel. Use it to explain how a contract reached its current state. Read-only.
   *
   * Operation `contracts.auditLogs.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("contracts.auditLogs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `contracts.auditLogs.list`.
   *
   * @example Show the history of a disputed contract
   * ```ts
   * await moreflow.contracts.auditLogsList({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  auditLogsList(
    input: ContractsContractMap["contracts.auditLogs.list"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.auditLogs.list"]['output']>;

  /**
   * Cancel contract.
   *
   * Cancels contractId. reason is one of price, timing, scope, duplicate, client_request, other;
   * reasonText is required for other. Open Stripe and PayPal checkouts of the contract are
   * invalidated first; one that already completed returns CONFLICT. A retry replays the cancellation
   * that was persisted. Requires an idempotency key and confirmation; the transition cannot be
   * undone. Returns the updated contract.
   *
   * Operation `contracts.cancel` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Cancel a contract at the client request
   * ```ts
   * await moreflow.contracts.cancel({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   reason: "client_request",
   *   reasonText: "Client postponed the project to next year."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  cancel(
    input: ContractsContractMap["contracts.cancel"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.cancel"]['output']>;

  /**
   * Create contract.
   *
   * Creates a contract in draft status for clientId with the given title and ISO currency code.
   * Either pass lineItems, each priced from a productId in that currency, and the totals are derived
   * from them; or pass totalNetCents and totalGrossCents (integer cents) directly. Given totals must
   * match the derived ones. Optionally attach a templateId or productId, a body, a deliveryMethod,
   * an expiry, and payment due days. Nothing is sent to the client; use contracts.send to send it.
   * Confirmation is governed by policy; the draft commits no money until it is sent and signed, and
   * it can be deleted with contracts.delete.
   *
   * Operation `contracts.create` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `DEAL_NOT_FOUND`: The explicit dealId does not name a deal of this account. Recovery:
   *   `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before a contract is linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The explicit dealId belongs to a different client than the contract;
   *   pass a deal of the same client, or null to create the contract unlinked. Recovery: `deals.list`.
   *
   * @example Draft a coaching contract for a client
   * ```ts
   * await moreflow.contracts.create({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *   title: "Vertriebscoaching Q4 2026",
   *   totalNetCents: 250000,
   *   totalGrossCents: 297500,
   *   currency: "EUR",
   *   deliveryMethod: "email",
   *   dueDateDays: 14
   * });
   * ```
   *
   * @example Draft a contract from two priced lines with different VAT rates
   * ```ts
   * await moreflow.contracts.create({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *   title: "Vertriebscoaching Q4 2026",
   *   currency: "EUR",
   *   lineItems: [
   *     {
   *       productId: "5d2f8a10-3c4b-4e6f-9a1b-7c8d9e0f1a2b",
   *       quantity: 2
   *     },
   *     {
   *       productId: "6e3a9b21-4d5c-4f7a-8b2c-8d9e0f1a2b3c",
   *       taxRateBps: 700
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: ContractsContractMap["contracts.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.create"]['output']>;

  /**
   * Get contracts CSV export.
   *
   * Runs the contracts.list filter (clientId, status, query, typed filters, attention queue,
   * orderBy) over the full authorized dataset and returns the rows as CSV text with one line per
   * contract. Intended for downloads and spreadsheet handoff. A result above 20000 contracts fails
   * with EXPORT_TOO_LARGE; narrow the filter (for example a createdAt or signedAt date range) and
   * export in parts. Read-only.
   *
   * Operation `contracts.csvExport.get` (query, beta, contract v4).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXPORT_TOO_LARGE`: The filter matches more than 20000 contracts. Recovery:
   *   `contracts.csvExport.get`.
   *
   * @example Export all signed contracts of the year
   * ```ts
   * await moreflow.contracts.csvExportGet({
   *   status: "signed",
   *   filters: [
   *     {
   *       type: "date",
   *       field: "signedAt",
   *       operator: "after",
   *       value: "2026-01-01"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  csvExportGet(
    input?: ContractsContractMap["contracts.csvExport.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.csvExport.get"]['output']>;

  /**
   * Link contract to deal.
   *
   * Sets the deal a contract belongs to. The deal must be a live deal of the contract’s client, and
   * the caller needs the deal edit capability (on the deal it leaves when unlinking). The offer that
   * generated the contract is linked together with it. Its invoices, payments and installment plans
   * follow the contract. A contract linked to another deal returns DEAL_LINK_CONFLICT: unlink it
   * with dealId null first. Linking an already linked contract again returns it unchanged. The deal
   * stage and outcome never change.
   *
   * Operation `contracts.deal.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before records are linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The deal belongs to a different client than the contract. Recovery:
   *   `deals.list`.
   * - `DEAL_LINK_CONFLICT`: The contract or its offer workflow is linked to another deal; unlink it
   *   first. Recovery: `contracts.deal.update`.
   * - `DEAL_LINK_CHANGED`: The link or the deal changed concurrently; retry the update. Recovery:
   *   `contracts.deal.update`.
   *
   * @example Link a signed contract to its deal
   * ```ts
   * await moreflow.contracts.dealUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @example Unlink a contract
   * ```ts
   * await moreflow.contracts.dealUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   dealId: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealUpdate(
    input: ContractsContractMap["contracts.deal.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.deal.update"]['output']>;

  /**
   * Decline contract.
   *
   * Marks a sent, delivered, opened, clicked or viewed contractId as declined by the client.
   * Requires an idempotency key and confirmation; the transition cannot be undone. Returns the
   * updated contract.
   *
   * Operation `contracts.decline` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Record a client decline
   * ```ts
   * await moreflow.contracts.decline({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  decline(
    input: ContractsContractMap["contracts.decline"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.decline"]['output']>;

  /**
   * Delete contract.
   *
   * Removes the contract identified by contractId and its dependent shortlink and audit log rows
   * from the account. This is irreversible and always requires confirmation; prefer contracts.cancel
   * when the history must be kept. Deletion is refused when the contract capability canDelete is
   * false for its current status; repeating the call for an already deleted contract replays the
   * same result. Returns the deleted contract record.
   *
   * Operation `contracts.delete` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Delete an unsent duplicate draft
   * ```ts
   * await moreflow.contracts.delete({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  delete(
    input: ContractsContractMap["contracts.delete"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.delete"]['output']>;

  /**
   * Create contracts email resend.
   *
   * Regenerates the contract shortlink and sends the original contract email again, recording a new
   * message and the sent-to address (contract.sentToEmail); useful after a bounce, a delivery delay,
   * or when the client lost the message. The email goes to recipient.contactPointId when given (one
   * of the client's saved emails; free-form addresses are rejected with RECIPIENT_NOT_ON_CLIENT,
   * recovery clients.contactPoints.create); otherwise it prefers the last sent-to address, then the
   * draft's chosen address while either remains saved on the client, and falls back to the primary
   * email. The contract status and the client record are unchanged. An unsent draft is refused with
   * INVALID_STATE (recovery contracts.send). Requires a connected email provider and confirmation;
   * the email cannot be recalled. Returns the contract.
   *
   * Operation `contracts.emailResends.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Resend a contract email after a bounce
   * ```ts
   * await moreflow.contracts.emailResendsCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailResendsCreate(
    input?: ContractsContractMap["contracts.emailResends.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.emailResends.create"]['output']>;

  /**
   * Complete contracts envelope company.
   *
   * Records the authenticated company signer countersignature and finalizes the signed contract.
   *
   * Operation `contracts.envelopes.completeCompany` (mutation, beta, contract v3).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   *
   * @example Complete company countersignature
   * ```ts
   * await moreflow.contracts.envelopesCompleteCompany({
   *   envelopeId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   recipientId: "4b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a84",
   *   expectedDocumentVersion: "v1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  envelopesCompleteCompany(
    input: ContractsContractMap["contracts.envelopes.completeCompany"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.envelopes.completeCompany"]['output']>;

  /**
   * Create contracts envelope.
   *
   * Creates a two-party countersigning envelope (customer and company signer) for a sent contract.
   *
   * Operation `contracts.envelopes.create` (mutation, beta, contract v3).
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
   *   inconsistent. Recovery: `contracts.get`.
   *
   * @example Create a countersigning envelope
   * ```ts
   * await moreflow.contracts.envelopesCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   customerDisplayName: "Max Mustermann",
   *   companyUserId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c",
   *   companyDisplayName: "Jane Coach"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  envelopesCreate(
    input: ContractsContractMap["contracts.envelopes.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.envelopes.create"]['output']>;

  /**
   * Get contracts envelope.
   *
   * Returns the countersigning envelope, whether it has been finalized, and whether the caller can
   * complete the company signature.
   *
   * Operation `contracts.envelopes.get` (query, beta, contract v2).
   *
   * @example Get envelope by contractId
   * ```ts
   * await moreflow.contracts.envelopesGet({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  envelopesGet(
    input?: ContractsContractMap["contracts.envelopes.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.envelopes.get"]['output']>;

  /**
   * Expire contract.
   *
   * Marks an unsigned contractId (draft, sent, bounced or opened by the client) as expired so it can
   * no longer be signed. Requires an idempotency key and confirmation; the transition cannot be
   * undone. Returns the updated contract.
   *
   * Operation `contracts.expire` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Expire an unsigned contract
   * ```ts
   * await moreflow.contracts.expire({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  expire(
    input: ContractsContractMap["contracts.expire"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.expire"]['output']>;

  /**
   * Get contracts files download URL.
   *
   * Returns a short-lived presigned URL and suggested filename for downloading the contract PDF
   * artifact.
   *
   * Operation `contracts.files.downloadUrl.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STORAGE_PRESIGN_ERROR`: The stored document could not be given a download URL.
   *
   * @example Get download URL for a signed contract
   * ```ts
   * await moreflow.contracts.filesDownloadUrlGet({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesDownloadUrlGet(
    input?: ContractsContractMap["contracts.files.downloadUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.files.downloadUrl.get"]['output']>;

  /**
   * Create contracts from draft.
   *
   * Builds the contract document from templateId with the client and product data, stores it, and
   * sends it via the chosen deliveryMethod (email, sms, or phone). The payment term is either
   * dueDateDays (days after signature) or dueDate (a YYYY-MM-DD calendar date), never both;
   * invoiceCreation sets whether the invoice is created on signature or on payment. amountNetCents /
   * amountGrossCents override the single product's price (in the product currency; currency, when
   * given, must equal it); lineItems price several products instead. draft.recipient.contactPointId
   * picks one of the client's saved addresses for that delivery method (stored with the draft; the
   * client record is not changed); without it the primary address is used, which is also the rule
   * for automation sends. Returns the created contract; the address actually used is sentToEmail /
   * sentToPhone. Requires an idempotency key and confirmation; the delivery to the client cannot be
   * recalled, though the contract can later be cancelled with contracts.cancel.
   *
   * Operation `contracts.fromDraft.create` (mutation, beta, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `DEAL_NOT_FOUND`: The explicit dealId does not name a deal of this account. Recovery:
   *   `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before a contract is linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The explicit dealId belongs to a different client than the contract;
   *   pass a deal of the same client, or null to create the contract unlinked. Recovery: `deals.list`.
   * - `CONTRACT_CLIENT_NOT_FOUND`: draft.clientId does not name an active client of this account.
   *   Recovery: `clients.list`.
   * - `CONTRACT_CLIENT_BLOCKED`: The client is blocked from receiving contracts. Recovery:
   *   `clients.lifecycle.blocks.delete`.
   * - `CONTRACT_CLIENT_NAME_REQUIRED`: The client has no first and last name for the contract parties.
   *   Recovery: `clients.update`.
   * - `CONTRACT_CLIENT_ADDRESS_REQUIRED`: The client has no complete postal address for the contract
   *   parties. Recovery: `clients.update`.
   * - `CONTRACT_CLIENT_CONTACT_REQUIRED`: The client has neither an email address nor a phone number.
   *   Recovery: `clients.update`.
   * - `CONTRACT_CLIENT_EMAIL_REQUIRED`: Email delivery was chosen but the client has no email address.
   *   Recovery: `clients.update`.
   * - `CONTRACT_CLIENT_PHONE_REQUIRED`: SMS or phone delivery was chosen but the client has no phone
   *   number. Recovery: `clients.update`.
   * - `CONTRACT_PRODUCT_NOT_FOUND`: draft.productId or a draft.lineItems product is not a product of
   *   this account. Recovery: `products.list`.
   * - `CONTRACT_PRODUCT_INACTIVE`: The contract product is a draft or archived. Recovery:
   *   `products.list`.
   * - `CONTRACT_TEMPLATE_NOT_FOUND`: draft.templateId is not a contract template of this account.
   *   Recovery: `contracts.templates.list`.
   * - `CONTRACT_TEMPLATE_INACTIVE`: The contract template is not active. Recovery:
   *   `contracts.templates.list`.
   * - `CONTRACT_DATE_INVALID`: draft.date is not a valid ISO date. Recovery:
   *   `contracts.fromDraft.create`.
   * - `CONTRACT_DUE_DATE_INVALID`: Neither or both of draft.dueDateDays and draft.dueDate are given,
   *   or draft.dueDate is before draft.date. Recovery: `contracts.fromDraft.create`.
   * - `CONTRACT_AMOUNT_INVALID`: The resolved net or gross amount is not a positive integer cent
   *   amount. Recovery: `contracts.fromDraft.create`.
   * - `CONTRACT_AMOUNT_INCONSISTENT`: The resolved gross amount is lower than the net amount.
   *   Recovery: `contracts.fromDraft.create`.
   * - `CONTRACT_CURRENCY_MISMATCH`: draft.currency differs from the product currency the contract is
   *   priced in. Recovery: `products.get`.
   * - `CONTRACT_ITEM_CURRENCY_MISMATCH`: A draft.lineItems currency or product currency differs from
   *   the contract currency. Recovery: `products.list`.
   * - `INSTALLMENTS_DISABLED`: draft.paymentConfig enables installments, but installments are not
   *   enabled or entitled for this account. Recovery: `operations.discovery.get`.
   * - `INSTALLMENT_FEE_TREATMENT_REQUIRED`: Fee-bearing installment interest in draft.paymentConfig
   *   requires an explicit fee treatment. Recovery: `operations.discovery.get`.
   *
   * @example Send a product contract by email
   * ```ts
   * await moreflow.contracts.fromDraftCreate({
   *   draft: {
   *     clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *     productId: "1f7c3e9a-5d2b-4a8e-b6c1-7d4f2a9e0b35",
   *     templateId: "6d2a9f4c-1b7e-4c3a-8e5d-2f9b1c6a4d07",
   *     date: "2026-09-14",
   *     deliveryMethod: "email",
   *     dueDateDays: 14,
   *     invoiceCreation: "payment",
   *     paymentConfig: {
   *       allowedMethods: {
   *         card: true,
   *         paypal: true
   *       }
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  fromDraftCreate(
    input: ContractsContractMap["contracts.fromDraft.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.fromDraft.create"]['output']>;

  /**
   * Get contract.
   *
   * Returns the full contract record for contractId: title and body, client and product references,
   * net and gross totals, payment configuration, signing and payment dates, current status, and
   * attached files or invoices. Fails with NOT_FOUND when the contract is not in the account.
   * Read-only.
   *
   * Operation `contracts.get` (query, stable, contract v2).
   *
   * @example Open a contract before sending a payment reminder
   * ```ts
   * await moreflow.contracts.get({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: ContractsContractMap["contracts.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.get"]['output']>;

  /**
   * Create contracts item.
   *
   * Adds one line to a draft contract. The line is priced from productId in the contract currency:
   * the product price by default, or the given unit net, unit gross, or VAT rate in basis points.
   * Quantity defaults to one. Totals are recalculated from all lines. Only drafts change; a sent,
   * signed, or paid contract returns CONTRACT_NOT_DRAFT. Returns the contract with its lineItems.
   *
   * Operation `contracts.items.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONTRACT_NOT_DRAFT`: The contract is no longer a draft and its fields or lines cannot be
   *   edited. Recovery: `contracts.get`.
   * - `PRODUCT_NOT_FOUND`: The referenced product was not found in this account or is archived.
   *   Recovery: `products.list`.
   *
   * @example Add a line with reduced VAT at the end of a draft
   * ```ts
   * await moreflow.contracts.itemsCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   item: {
   *     productId: "5d2f8a10-3c4b-4e6f-9a1b-7c8d9e0f1a2b",
   *     quantity: 2,
   *     taxRateBps: 700
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  itemsCreate(
    input: ContractsContractMap["contracts.items.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.items.create"]['output']>;

  /**
   * Delete contracts item.
   *
   * Removes one line of a draft contract, identified by itemId from contracts.get lineItems, and
   * recalculates the totals from the remaining lines. A contract keeps at least one line: removing
   * the last one returns CONTRACT_ITEMS_EMPTY, and the contract itself can be deleted with
   * contracts.delete. Only drafts change.
   *
   * Operation `contracts.items.delete` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONTRACT_NOT_DRAFT`: The contract is no longer a draft and its fields or lines cannot be
   *   edited. Recovery: `contracts.get`.
   * - `CONTRACT_ITEM_NOT_FOUND`: The requested contract line item was not found on this contract.
   *   Recovery: `contracts.get`.
   * - `CONTRACT_ITEMS_EMPTY`: A contract must keep at least one line item; delete the draft contract
   *   instead. Recovery: `contracts.delete`.
   *
   * @example Remove a line that was added by mistake
   * ```ts
   * await moreflow.contracts.itemsDelete({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   itemId: "a1b2c3d4-0000-4000-8000-000000000002"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  itemsDelete(
    input: ContractsContractMap["contracts.items.delete"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.items.delete"]['output']>;

  /**
   * Update contracts item.
   *
   * Changes fields of one line of a draft contract, identified by itemId from contracts.get
   * lineItems. Give at least one field. A changed unit net or unit gross re-derives the other amount
   * with the line VAT rate; a changed VAT rate alone keeps the unit net and re-derives the gross.
   * Totals are recalculated from all lines. Only drafts change.
   *
   * Operation `contracts.items.update` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONTRACT_NOT_DRAFT`: The contract is no longer a draft and its fields or lines cannot be
   *   edited. Recovery: `contracts.get`.
   * - `CONTRACT_ITEM_NOT_FOUND`: The requested contract line item was not found on this contract.
   *   Recovery: `contracts.get`.
   *
   * @example Set the quantity of a draft line to three
   * ```ts
   * await moreflow.contracts.itemsUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   itemId: "a1b2c3d4-0000-4000-8000-000000000001",
   *   quantity: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  itemsUpdate(
    input: ContractsContractMap["contracts.items.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.items.update"]['output']>;

  /**
   * List contracts.
   *
   * Returns a keyset-paginated page of contracts with client name, product, title, net and gross
   * totals, lifecycle status, and dates. Narrow by clientId, dealId, status, a free-text query,
   * typed filters (text, money, date, status), an attention queue such as overdue_unpaid or
   * awaiting_signature, and orderBy; includeTotals adds aggregate sums and includeBody adds the
   * contract body. Read-only.
   *
   * Operation `contracts.list` (query, stable, contract v2).
   * Cursor-paginated: `iterate("contracts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `contracts.list`.
   *
   * @example Overdue unpaid contracts, newest first
   * ```ts
   * await moreflow.contracts.list({
   *   attention: "overdue_unpaid",
   *   orderBy: "createdAt desc",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: ContractsContractMap["contracts.list"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.list"]['output']>;

  /**
   * Update contracts payment config.
   *
   * Replaces the contract payment configuration: allowedMethods toggles card, klarna, paypal, and
   * wallet; installments enables split payments with maxDurationMonths, minimums, provider
   * strategies, optional upfront payment, and interest. The change applies to future checkouts of
   * this contract only and can be changed again at any time. Returns the updated contract.
   *
   * Operation `contracts.paymentConfig.update` (mutation, beta, contract v2).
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
   * - `INSTALLMENTS_DISABLED`: Installments are not enabled or entitled for this account. Recovery:
   *   `operations.discovery.get`.
   * - `INSTALLMENT_FEE_TREATMENT_REQUIRED`: Fee-bearing installment interest requires an explicit fee
   *   treatment. Recovery: `operations.discovery.get`.
   *
   * @example Allow card and PayPal with up to 6 monthly installments
   * ```ts
   * await moreflow.contracts.paymentConfigUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   paymentConfig: {
   *     allowedMethods: {
   *       card: true,
   *       paypal: true,
   *       klarna: false,
   *       wallet: false
   *     },
   *     installments: {
   *       enabled: true,
   *       maxDurationMonths: 6,
   *       minAmountCents: 50000,
   *       providerStrategies: [
   *         "stripe_automatic"
   *       ]
   *     }
   *   }
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.contracts.paymentConfigUpdate({
   *   contractId: "52000000-0000-4000-8000-000000000001",
   *   paymentConfig: {
   *     allowedMethods: {
   *       card: true,
   *       paypal: true,
   *       klarna: false,
   *       wallet: false
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentConfigUpdate(
    input: ContractsContractMap["contracts.paymentConfig.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.paymentConfig.update"]['output']>;

  /**
   * Create contracts payment link send.
   *
   * Creates or refreshes the contract payment shortlink and sends it to the contract client by
   * email, recording the message on the contract. Pass the contract as contractId (id is an accepted
   * alias). The email goes to recipient.contactPointId when given (one of the client's saved emails;
   * free-form addresses are rejected with RECIPIENT_NOT_ON_CLIENT), otherwise to the client's
   * billing-labelled email, else the primary. Requires a connected email provider and confirmation;
   * the sent email cannot be recalled. Returns the contract and the server-resolved recipientEmail
   * used for delivery.
   *
   * Operation `contracts.paymentLinkSends.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Send the payment link for a signed contract
   * ```ts
   * await moreflow.contracts.paymentLinkSendsCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentLinkSendsCreate(
    input?: ContractsContractMap["contracts.paymentLinkSends.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.paymentLinkSends.create"]['output']>;

  /**
   * Get contracts payment reminder.
   *
   * Returns the current reminder stage of one contract and the payment reminders and warnings sent
   * for it and its invoices, with channel and date. Read-only; use invoices.paymentReminders.get for
   * one invoice's dunning details.
   *
   * Operation `contracts.paymentReminders.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.contracts.paymentRemindersGet({
   *   contractId: "a1b2c3d4-e5f6-4a7b-8c9d-0000000000c2"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentRemindersGet(
    input: ContractsContractMap["contracts.paymentReminders.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.paymentReminders.get"]['output']>;

  /**
   * Create contracts payment warning send.
   *
   * Emails the contract client a payment warning with a fresh checkout link, records the message,
   * and moves the contract to warning-sent, which makes it eligible for debt collection later. Only
   * allowed for signed contracts whose payment is overdue (see the warning_eligible attention
   * queue). If the contract has no invoice, the failure provides an invoices.create recovery
   * populated from the signed contract. The email goes to recipient.contactPointId when given (one
   * of the client's saved emails), otherwise to the client's billing-labelled email, else the
   * primary. Requires a connected email provider and confirmation; the email cannot be recalled.
   * Returns the contract, checkoutUrl, and server-resolved recipientEmail.
   *
   * Operation `contracts.paymentWarningSends.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `CLIENT_EMAIL_REQUIRED`: The client has no email address on file for sending the payment
   *   warning. Recovery: `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Warn a client whose payment is two weeks overdue
   * ```ts
   * await moreflow.contracts.paymentWarningSendsCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentWarningSendsCreate(
    input?: ContractsContractMap["contracts.paymentWarningSends.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.paymentWarningSends.create"]['output']>;

  /**
   * Send contract.
   *
   * Delivers the draft contractId to the client: to recipient.contactPointId when given (one of the
   * client's saved addresses matching the delivery method; free-form addresses are rejected with
   * RECIPIENT_NOT_ON_CLIENT, recovery clients.contactPoints.create), else to the draft's chosen
   * recipient, else to the primary address, and records it as sentToEmail / sentToPhone. A bounced
   * contract can be sent again. Automations sending without a choice use the same default rule.
   * Requires an idempotency key and confirmation; the transition cannot be undone. Returns the
   * updated contract.
   *
   * Operation `contracts.send` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Send a draft contract to the client
   * ```ts
   * await moreflow.contracts.send({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  send(
    input: ContractsContractMap["contracts.send"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.send"]['output']>;

  /**
   * Sign contract.
   *
   * Marks a sent, delivered, opened, clicked or viewed contractId as signed, for a signature
   * collected outside the public signing page (for example on paper). Requires an idempotency key
   * and confirmation; the transition cannot be undone. Returns the updated contract.
   *
   * Operation `contracts.sign` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Record a paper signature
   * ```ts
   * await moreflow.contracts.sign({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sign(
    input: ContractsContractMap["contracts.sign"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.sign"]['output']>;

  /**
   * Create contracts SMS.
   *
   * Send the existing signing link to a saved phone number of the client, including when email
   * delivery failed. The SMS goes to recipient.contactPointId when given (one of the client's saved
   * phone numbers; free-form numbers are rejected with RECIPIENT_NOT_ON_CLIENT, recovery
   * clients.contactPoints.create), otherwise to the primary number; expectedPhoneNumber must equal
   * that number or the send is refused with recipient_changed. Records the number as
   * contract.sentToPhone. Requires account membership, an eligible active client, an unsigned
   * unexpired contract originally delivered by email or SMS, and a configured account SMS sender.
   * Preserves the contract, its status, original delivery method, existing link, and the client
   * record. Requires confirmation. Reuse attemptId for retries; use a new attemptId for a deliberate
   * resend.
   *
   * Operation `contracts.sms.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Send a bounced contract by SMS
   * ```ts
   * await moreflow.contracts.smsCreate({
   *   contractId: "40000000-0000-4000-8000-000000000091",
   *   expectedPhoneNumber: "+4915112345678",
   *   attemptId: "40000000-0000-4000-8000-000000000092"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  smsCreate(
    input: ContractsContractMap["contracts.sms.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.sms.create"]['output']>;

  /**
   * Get contracts summary.
   *
   * Applies the same clientId, status, query, and filters as contracts.list and returns per-queue
   * counts and totals for the attention queues the server derives (awaiting_signature,
   * delivery_failed, partially_paid, overdue_unpaid, expiring_soon, warning_eligible,
   * debt_collection_eligible). Each count equals the contracts.list totalCount for the same scope
   * with that attention selected; queues never narrow each other. Use it to render workspace badges
   * without paging through contracts. Read-only.
   *
   * Operation `contracts.summary.get` (query, stable, contract v1).
   *
   * @example Attention counts for one client
   * ```ts
   * await moreflow.contracts.summaryGet({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60"
   * });
   * ```
   *
   * @example Attention counts for the filtered contracts list
   * ```ts
   * await moreflow.contracts.summaryGet({
   *   query: "retainer",
   *   filters: [
   *     {
   *       type: "money",
   *       field: "totalGrossCents",
   *       operator: "greater_than",
   *       value: 100000
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  summaryGet(
    input?: ContractsContractMap["contracts.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.summary.get"]['output']>;

  /**
   * List contracts templates.
   *
   * Returns a paginated list of contract templates with name, status (draft, active, archived),
   * variables, and signing checkboxes. Active templates are returned by default; filter by status,
   * set includeArchived, or query by name, and pass cursor to continue. Read-only.
   *
   * Operation `contracts.templates.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("contracts.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `contracts.templates.list`.
   *
   * @example List active templates for the contract wizard
   * ```ts
   * await moreflow.contracts.templatesList({
   *   status: "active",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesList(
    input?: ContractsContractMap["contracts.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.templates.list"]['output']>;

  /**
   * Update contracts template.
   *
   * Creates a new template when templateId is omitted, otherwise updates that template. Sets the
   * name, status (draft, active, archived), rich-text body, template variables, and up to 20 custom
   * signing checkboxes with bilingual text. The template can be edited again or archived at any
   * time. Returns the saved template.
   *
   * Operation `contracts.templates.update` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   *
   * @example Add a mandatory GDPR checkbox to a template
   * ```ts
   * await moreflow.contracts.templatesUpdate({
   *   templateId: "6d2a9f4c-1b7e-4c3a-8e5d-2f9b1c6a4d07",
   *   name: "Coaching-Vertrag Standard",
   *   status: "active",
   *   customSigningCheckboxes: [
   *     {
   *       id: "gdpr-consent",
   *       text: {
   *         en: "I agree to the processing of my data as described in the privacy policy.",
   *         de: "Ich stimme der Verarbeitung meiner Daten gemäß Datenschutzerklärung zu."
   *       },
   *       required: true
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesUpdate(
    input: ContractsContractMap["contracts.templates.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.templates.update"]['output']>;

  /**
   * Update contract.
   *
   * Changes the editable fields of one draft contract by contractId: title, body, legacy items, net
   * and gross totals, expiry, custom signing checkboxes, or signature mode. Given items that carry
   * amounts derive the totals, which must not conflict with given totals. Totals alone rewrite a
   * single-line contract and are rejected for several lines, which change through
   * contracts.items.update, contracts.items.create, or contracts.items.delete. Only drafts can
   * change; a contract that was sent, signed, or paid returns INVALID_STATE naming the refused
   * fields. At least one field is required, and the gross total must not be below the net total.
   * Read the current draft with contracts.get first.
   *
   * Operation `contracts.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The resource changed concurrently, or linked client and contract records are
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONTRACT_TOTALS_DERIVED`: Contract totals are derived from its line items and cannot be edited
   *   directly. Recovery: `contracts.get`.
   * - `CONTRACT_TOTALS_MISMATCH`: The supplied contract totals do not match the totals derived from
   *   its line items. Recovery: `contracts.get`.
   *
   * @example Retitle a draft and correct its totals
   * ```ts
   * await moreflow.contracts.update({
   *   contractId: "8a3c5e7f-2b1d-4e9a-9c6f-0d4b7a2e1f38",
   *   title: "Wartungsvertrag 2026",
   *   totalNetCents: 120000,
   *   totalGrossCents: 142800
   * });
   * ```
   *
   * @example Update a draft contract title
   * ```ts
   * await moreflow.contracts.update({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   title: "Updated Coaching Agreement"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  update(
    input: ContractsContractMap["contracts.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.update"]['output']>;

  /**
   * Withdraw contract.
   *
   * Moves a draft contractId to withdrawn so it can no longer be sent. Fails with INVALID_STATE for
   * any other status. Requires an idempotency key and confirmation; the transition cannot be undone.
   * Returns the updated contract.
   *
   * Operation `contracts.withdraw` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Withdraw an unsent draft
   * ```ts
   * await moreflow.contracts.withdraw({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  withdraw(
    input: ContractsContractMap["contracts.withdraw"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.withdraw"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface ContractsFlatMethods {
  /**
   * List contracts audit logs.
   *
   * Returns the chronological audit log entries recorded for contractId, each with event type,
   * actor, timestamp, and structured details such as the previous and next status or the delivery
   * channel. Use it to explain how a contract reached its current state. Read-only.
   *
   * Operation `contracts.auditLogs.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("contracts.auditLogs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `contracts.auditLogs.list`.
   *
   * @example Show the history of a disputed contract
   * ```ts
   * await moreflow.contractsAuditLogsList({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsAuditLogsList(
    input: ContractsContractMap["contracts.auditLogs.list"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.auditLogs.list"]['output']>;

  /**
   * Cancel contract.
   *
   * Cancels contractId. reason is one of price, timing, scope, duplicate, client_request, other;
   * reasonText is required for other. Open Stripe and PayPal checkouts of the contract are
   * invalidated first; one that already completed returns CONFLICT. A retry replays the cancellation
   * that was persisted. Requires an idempotency key and confirmation; the transition cannot be
   * undone. Returns the updated contract.
   *
   * Operation `contracts.cancel` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Cancel a contract at the client request
   * ```ts
   * await moreflow.contractsCancel({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   reason: "client_request",
   *   reasonText: "Client postponed the project to next year."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsCancel(
    input: ContractsContractMap["contracts.cancel"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.cancel"]['output']>;

  /**
   * Create contract.
   *
   * Creates a contract in draft status for clientId with the given title and ISO currency code.
   * Either pass lineItems, each priced from a productId in that currency, and the totals are derived
   * from them; or pass totalNetCents and totalGrossCents (integer cents) directly. Given totals must
   * match the derived ones. Optionally attach a templateId or productId, a body, a deliveryMethod,
   * an expiry, and payment due days. Nothing is sent to the client; use contracts.send to send it.
   * Confirmation is governed by policy; the draft commits no money until it is sent and signed, and
   * it can be deleted with contracts.delete.
   *
   * Operation `contracts.create` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `DEAL_NOT_FOUND`: The explicit dealId does not name a deal of this account. Recovery:
   *   `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before a contract is linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The explicit dealId belongs to a different client than the contract;
   *   pass a deal of the same client, or null to create the contract unlinked. Recovery: `deals.list`.
   *
   * @example Draft a coaching contract for a client
   * ```ts
   * await moreflow.contractsCreate({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *   title: "Vertriebscoaching Q4 2026",
   *   totalNetCents: 250000,
   *   totalGrossCents: 297500,
   *   currency: "EUR",
   *   deliveryMethod: "email",
   *   dueDateDays: 14
   * });
   * ```
   *
   * @example Draft a contract from two priced lines with different VAT rates
   * ```ts
   * await moreflow.contractsCreate({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *   title: "Vertriebscoaching Q4 2026",
   *   currency: "EUR",
   *   lineItems: [
   *     {
   *       productId: "5d2f8a10-3c4b-4e6f-9a1b-7c8d9e0f1a2b",
   *       quantity: 2
   *     },
   *     {
   *       productId: "6e3a9b21-4d5c-4f7a-8b2c-8d9e0f1a2b3c",
   *       taxRateBps: 700
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsCreate(
    input: ContractsContractMap["contracts.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.create"]['output']>;

  /**
   * Get contracts CSV export.
   *
   * Runs the contracts.list filter (clientId, status, query, typed filters, attention queue,
   * orderBy) over the full authorized dataset and returns the rows as CSV text with one line per
   * contract. Intended for downloads and spreadsheet handoff. A result above 20000 contracts fails
   * with EXPORT_TOO_LARGE; narrow the filter (for example a createdAt or signedAt date range) and
   * export in parts. Read-only.
   *
   * Operation `contracts.csvExport.get` (query, beta, contract v4).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXPORT_TOO_LARGE`: The filter matches more than 20000 contracts. Recovery:
   *   `contracts.csvExport.get`.
   *
   * @example Export all signed contracts of the year
   * ```ts
   * await moreflow.contractsCsvExportGet({
   *   status: "signed",
   *   filters: [
   *     {
   *       type: "date",
   *       field: "signedAt",
   *       operator: "after",
   *       value: "2026-01-01"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsCsvExportGet(
    input?: ContractsContractMap["contracts.csvExport.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.csvExport.get"]['output']>;

  /**
   * Link contract to deal.
   *
   * Sets the deal a contract belongs to. The deal must be a live deal of the contract’s client, and
   * the caller needs the deal edit capability (on the deal it leaves when unlinking). The offer that
   * generated the contract is linked together with it. Its invoices, payments and installment plans
   * follow the contract. A contract linked to another deal returns DEAL_LINK_CONFLICT: unlink it
   * with dealId null first. Linking an already linked contract again returns it unchanged. The deal
   * stage and outcome never change.
   *
   * Operation `contracts.deal.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before records are linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The deal belongs to a different client than the contract. Recovery:
   *   `deals.list`.
   * - `DEAL_LINK_CONFLICT`: The contract or its offer workflow is linked to another deal; unlink it
   *   first. Recovery: `contracts.deal.update`.
   * - `DEAL_LINK_CHANGED`: The link or the deal changed concurrently; retry the update. Recovery:
   *   `contracts.deal.update`.
   *
   * @example Link a signed contract to its deal
   * ```ts
   * await moreflow.contractsDealUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @example Unlink a contract
   * ```ts
   * await moreflow.contractsDealUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   dealId: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsDealUpdate(
    input: ContractsContractMap["contracts.deal.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.deal.update"]['output']>;

  /**
   * Decline contract.
   *
   * Marks a sent, delivered, opened, clicked or viewed contractId as declined by the client.
   * Requires an idempotency key and confirmation; the transition cannot be undone. Returns the
   * updated contract.
   *
   * Operation `contracts.decline` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Record a client decline
   * ```ts
   * await moreflow.contractsDecline({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsDecline(
    input: ContractsContractMap["contracts.decline"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.decline"]['output']>;

  /**
   * Delete contract.
   *
   * Removes the contract identified by contractId and its dependent shortlink and audit log rows
   * from the account. This is irreversible and always requires confirmation; prefer contracts.cancel
   * when the history must be kept. Deletion is refused when the contract capability canDelete is
   * false for its current status; repeating the call for an already deleted contract replays the
   * same result. Returns the deleted contract record.
   *
   * Operation `contracts.delete` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Delete an unsent duplicate draft
   * ```ts
   * await moreflow.contractsDelete({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsDelete(
    input: ContractsContractMap["contracts.delete"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.delete"]['output']>;

  /**
   * Create contracts email resend.
   *
   * Regenerates the contract shortlink and sends the original contract email again, recording a new
   * message and the sent-to address (contract.sentToEmail); useful after a bounce, a delivery delay,
   * or when the client lost the message. The email goes to recipient.contactPointId when given (one
   * of the client's saved emails; free-form addresses are rejected with RECIPIENT_NOT_ON_CLIENT,
   * recovery clients.contactPoints.create); otherwise it prefers the last sent-to address, then the
   * draft's chosen address while either remains saved on the client, and falls back to the primary
   * email. The contract status and the client record are unchanged. An unsent draft is refused with
   * INVALID_STATE (recovery contracts.send). Requires a connected email provider and confirmation;
   * the email cannot be recalled. Returns the contract.
   *
   * Operation `contracts.emailResends.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Resend a contract email after a bounce
   * ```ts
   * await moreflow.contractsEmailResendsCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsEmailResendsCreate(
    input?: ContractsContractMap["contracts.emailResends.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.emailResends.create"]['output']>;

  /**
   * Complete contracts envelope company.
   *
   * Records the authenticated company signer countersignature and finalizes the signed contract.
   *
   * Operation `contracts.envelopes.completeCompany` (mutation, beta, contract v3).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   *
   * @example Complete company countersignature
   * ```ts
   * await moreflow.contractsEnvelopesCompleteCompany({
   *   envelopeId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   recipientId: "4b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a84",
   *   expectedDocumentVersion: "v1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsEnvelopesCompleteCompany(
    input: ContractsContractMap["contracts.envelopes.completeCompany"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.envelopes.completeCompany"]['output']>;

  /**
   * Create contracts envelope.
   *
   * Creates a two-party countersigning envelope (customer and company signer) for a sent contract.
   *
   * Operation `contracts.envelopes.create` (mutation, beta, contract v3).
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
   *   inconsistent. Recovery: `contracts.get`.
   *
   * @example Create a countersigning envelope
   * ```ts
   * await moreflow.contractsEnvelopesCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   customerDisplayName: "Max Mustermann",
   *   companyUserId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c",
   *   companyDisplayName: "Jane Coach"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsEnvelopesCreate(
    input: ContractsContractMap["contracts.envelopes.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.envelopes.create"]['output']>;

  /**
   * Get contracts envelope.
   *
   * Returns the countersigning envelope, whether it has been finalized, and whether the caller can
   * complete the company signature.
   *
   * Operation `contracts.envelopes.get` (query, beta, contract v2).
   *
   * @example Get envelope by contractId
   * ```ts
   * await moreflow.contractsEnvelopesGet({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsEnvelopesGet(
    input?: ContractsContractMap["contracts.envelopes.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.envelopes.get"]['output']>;

  /**
   * Expire contract.
   *
   * Marks an unsigned contractId (draft, sent, bounced or opened by the client) as expired so it can
   * no longer be signed. Requires an idempotency key and confirmation; the transition cannot be
   * undone. Returns the updated contract.
   *
   * Operation `contracts.expire` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Expire an unsigned contract
   * ```ts
   * await moreflow.contractsExpire({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsExpire(
    input: ContractsContractMap["contracts.expire"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.expire"]['output']>;

  /**
   * Get contracts files download URL.
   *
   * Returns a short-lived presigned URL and suggested filename for downloading the contract PDF
   * artifact.
   *
   * Operation `contracts.files.downloadUrl.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STORAGE_PRESIGN_ERROR`: The stored document could not be given a download URL.
   *
   * @example Get download URL for a signed contract
   * ```ts
   * await moreflow.contractsFilesDownloadUrlGet({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsFilesDownloadUrlGet(
    input?: ContractsContractMap["contracts.files.downloadUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.files.downloadUrl.get"]['output']>;

  /**
   * Create contracts from draft.
   *
   * Builds the contract document from templateId with the client and product data, stores it, and
   * sends it via the chosen deliveryMethod (email, sms, or phone). The payment term is either
   * dueDateDays (days after signature) or dueDate (a YYYY-MM-DD calendar date), never both;
   * invoiceCreation sets whether the invoice is created on signature or on payment. amountNetCents /
   * amountGrossCents override the single product's price (in the product currency; currency, when
   * given, must equal it); lineItems price several products instead. draft.recipient.contactPointId
   * picks one of the client's saved addresses for that delivery method (stored with the draft; the
   * client record is not changed); without it the primary address is used, which is also the rule
   * for automation sends. Returns the created contract; the address actually used is sentToEmail /
   * sentToPhone. Requires an idempotency key and confirmation; the delivery to the client cannot be
   * recalled, though the contract can later be cancelled with contracts.cancel.
   *
   * Operation `contracts.fromDraft.create` (mutation, beta, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `DEAL_NOT_FOUND`: The explicit dealId does not name a deal of this account. Recovery:
   *   `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before a contract is linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The explicit dealId belongs to a different client than the contract;
   *   pass a deal of the same client, or null to create the contract unlinked. Recovery: `deals.list`.
   * - `CONTRACT_CLIENT_NOT_FOUND`: draft.clientId does not name an active client of this account.
   *   Recovery: `clients.list`.
   * - `CONTRACT_CLIENT_BLOCKED`: The client is blocked from receiving contracts. Recovery:
   *   `clients.lifecycle.blocks.delete`.
   * - `CONTRACT_CLIENT_NAME_REQUIRED`: The client has no first and last name for the contract parties.
   *   Recovery: `clients.update`.
   * - `CONTRACT_CLIENT_ADDRESS_REQUIRED`: The client has no complete postal address for the contract
   *   parties. Recovery: `clients.update`.
   * - `CONTRACT_CLIENT_CONTACT_REQUIRED`: The client has neither an email address nor a phone number.
   *   Recovery: `clients.update`.
   * - `CONTRACT_CLIENT_EMAIL_REQUIRED`: Email delivery was chosen but the client has no email address.
   *   Recovery: `clients.update`.
   * - `CONTRACT_CLIENT_PHONE_REQUIRED`: SMS or phone delivery was chosen but the client has no phone
   *   number. Recovery: `clients.update`.
   * - `CONTRACT_PRODUCT_NOT_FOUND`: draft.productId or a draft.lineItems product is not a product of
   *   this account. Recovery: `products.list`.
   * - `CONTRACT_PRODUCT_INACTIVE`: The contract product is a draft or archived. Recovery:
   *   `products.list`.
   * - `CONTRACT_TEMPLATE_NOT_FOUND`: draft.templateId is not a contract template of this account.
   *   Recovery: `contracts.templates.list`.
   * - `CONTRACT_TEMPLATE_INACTIVE`: The contract template is not active. Recovery:
   *   `contracts.templates.list`.
   * - `CONTRACT_DATE_INVALID`: draft.date is not a valid ISO date. Recovery:
   *   `contracts.fromDraft.create`.
   * - `CONTRACT_DUE_DATE_INVALID`: Neither or both of draft.dueDateDays and draft.dueDate are given,
   *   or draft.dueDate is before draft.date. Recovery: `contracts.fromDraft.create`.
   * - `CONTRACT_AMOUNT_INVALID`: The resolved net or gross amount is not a positive integer cent
   *   amount. Recovery: `contracts.fromDraft.create`.
   * - `CONTRACT_AMOUNT_INCONSISTENT`: The resolved gross amount is lower than the net amount.
   *   Recovery: `contracts.fromDraft.create`.
   * - `CONTRACT_CURRENCY_MISMATCH`: draft.currency differs from the product currency the contract is
   *   priced in. Recovery: `products.get`.
   * - `CONTRACT_ITEM_CURRENCY_MISMATCH`: A draft.lineItems currency or product currency differs from
   *   the contract currency. Recovery: `products.list`.
   * - `INSTALLMENTS_DISABLED`: draft.paymentConfig enables installments, but installments are not
   *   enabled or entitled for this account. Recovery: `operations.discovery.get`.
   * - `INSTALLMENT_FEE_TREATMENT_REQUIRED`: Fee-bearing installment interest in draft.paymentConfig
   *   requires an explicit fee treatment. Recovery: `operations.discovery.get`.
   *
   * @example Send a product contract by email
   * ```ts
   * await moreflow.contractsFromDraftCreate({
   *   draft: {
   *     clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *     productId: "1f7c3e9a-5d2b-4a8e-b6c1-7d4f2a9e0b35",
   *     templateId: "6d2a9f4c-1b7e-4c3a-8e5d-2f9b1c6a4d07",
   *     date: "2026-09-14",
   *     deliveryMethod: "email",
   *     dueDateDays: 14,
   *     invoiceCreation: "payment",
   *     paymentConfig: {
   *       allowedMethods: {
   *         card: true,
   *         paypal: true
   *       }
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsFromDraftCreate(
    input: ContractsContractMap["contracts.fromDraft.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.fromDraft.create"]['output']>;

  /**
   * Get contract.
   *
   * Returns the full contract record for contractId: title and body, client and product references,
   * net and gross totals, payment configuration, signing and payment dates, current status, and
   * attached files or invoices. Fails with NOT_FOUND when the contract is not in the account.
   * Read-only.
   *
   * Operation `contracts.get` (query, stable, contract v2).
   *
   * @example Open a contract before sending a payment reminder
   * ```ts
   * await moreflow.contractsGet({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsGet(
    input: ContractsContractMap["contracts.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.get"]['output']>;

  /**
   * Create contracts item.
   *
   * Adds one line to a draft contract. The line is priced from productId in the contract currency:
   * the product price by default, or the given unit net, unit gross, or VAT rate in basis points.
   * Quantity defaults to one. Totals are recalculated from all lines. Only drafts change; a sent,
   * signed, or paid contract returns CONTRACT_NOT_DRAFT. Returns the contract with its lineItems.
   *
   * Operation `contracts.items.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONTRACT_NOT_DRAFT`: The contract is no longer a draft and its fields or lines cannot be
   *   edited. Recovery: `contracts.get`.
   * - `PRODUCT_NOT_FOUND`: The referenced product was not found in this account or is archived.
   *   Recovery: `products.list`.
   *
   * @example Add a line with reduced VAT at the end of a draft
   * ```ts
   * await moreflow.contractsItemsCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   item: {
   *     productId: "5d2f8a10-3c4b-4e6f-9a1b-7c8d9e0f1a2b",
   *     quantity: 2,
   *     taxRateBps: 700
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsItemsCreate(
    input: ContractsContractMap["contracts.items.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.items.create"]['output']>;

  /**
   * Delete contracts item.
   *
   * Removes one line of a draft contract, identified by itemId from contracts.get lineItems, and
   * recalculates the totals from the remaining lines. A contract keeps at least one line: removing
   * the last one returns CONTRACT_ITEMS_EMPTY, and the contract itself can be deleted with
   * contracts.delete. Only drafts change.
   *
   * Operation `contracts.items.delete` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONTRACT_NOT_DRAFT`: The contract is no longer a draft and its fields or lines cannot be
   *   edited. Recovery: `contracts.get`.
   * - `CONTRACT_ITEM_NOT_FOUND`: The requested contract line item was not found on this contract.
   *   Recovery: `contracts.get`.
   * - `CONTRACT_ITEMS_EMPTY`: A contract must keep at least one line item; delete the draft contract
   *   instead. Recovery: `contracts.delete`.
   *
   * @example Remove a line that was added by mistake
   * ```ts
   * await moreflow.contractsItemsDelete({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   itemId: "a1b2c3d4-0000-4000-8000-000000000002"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsItemsDelete(
    input: ContractsContractMap["contracts.items.delete"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.items.delete"]['output']>;

  /**
   * Update contracts item.
   *
   * Changes fields of one line of a draft contract, identified by itemId from contracts.get
   * lineItems. Give at least one field. A changed unit net or unit gross re-derives the other amount
   * with the line VAT rate; a changed VAT rate alone keeps the unit net and re-derives the gross.
   * Totals are recalculated from all lines. Only drafts change.
   *
   * Operation `contracts.items.update` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONTRACT_NOT_DRAFT`: The contract is no longer a draft and its fields or lines cannot be
   *   edited. Recovery: `contracts.get`.
   * - `CONTRACT_ITEM_NOT_FOUND`: The requested contract line item was not found on this contract.
   *   Recovery: `contracts.get`.
   *
   * @example Set the quantity of a draft line to three
   * ```ts
   * await moreflow.contractsItemsUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   itemId: "a1b2c3d4-0000-4000-8000-000000000001",
   *   quantity: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsItemsUpdate(
    input: ContractsContractMap["contracts.items.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.items.update"]['output']>;

  /**
   * List contracts.
   *
   * Returns a keyset-paginated page of contracts with client name, product, title, net and gross
   * totals, lifecycle status, and dates. Narrow by clientId, dealId, status, a free-text query,
   * typed filters (text, money, date, status), an attention queue such as overdue_unpaid or
   * awaiting_signature, and orderBy; includeTotals adds aggregate sums and includeBody adds the
   * contract body. Read-only.
   *
   * Operation `contracts.list` (query, stable, contract v2).
   * Cursor-paginated: `iterate("contracts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `contracts.list`.
   *
   * @example Overdue unpaid contracts, newest first
   * ```ts
   * await moreflow.contractsList({
   *   attention: "overdue_unpaid",
   *   orderBy: "createdAt desc",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsList(
    input?: ContractsContractMap["contracts.list"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.list"]['output']>;

  /**
   * Update contracts payment config.
   *
   * Replaces the contract payment configuration: allowedMethods toggles card, klarna, paypal, and
   * wallet; installments enables split payments with maxDurationMonths, minimums, provider
   * strategies, optional upfront payment, and interest. The change applies to future checkouts of
   * this contract only and can be changed again at any time. Returns the updated contract.
   *
   * Operation `contracts.paymentConfig.update` (mutation, beta, contract v2).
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
   * - `INSTALLMENTS_DISABLED`: Installments are not enabled or entitled for this account. Recovery:
   *   `operations.discovery.get`.
   * - `INSTALLMENT_FEE_TREATMENT_REQUIRED`: Fee-bearing installment interest requires an explicit fee
   *   treatment. Recovery: `operations.discovery.get`.
   *
   * @example Allow card and PayPal with up to 6 monthly installments
   * ```ts
   * await moreflow.contractsPaymentConfigUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   paymentConfig: {
   *     allowedMethods: {
   *       card: true,
   *       paypal: true,
   *       klarna: false,
   *       wallet: false
   *     },
   *     installments: {
   *       enabled: true,
   *       maxDurationMonths: 6,
   *       minAmountCents: 50000,
   *       providerStrategies: [
   *         "stripe_automatic"
   *       ]
   *     }
   *   }
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.contractsPaymentConfigUpdate({
   *   contractId: "52000000-0000-4000-8000-000000000001",
   *   paymentConfig: {
   *     allowedMethods: {
   *       card: true,
   *       paypal: true,
   *       klarna: false,
   *       wallet: false
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsPaymentConfigUpdate(
    input: ContractsContractMap["contracts.paymentConfig.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.paymentConfig.update"]['output']>;

  /**
   * Create contracts payment link send.
   *
   * Creates or refreshes the contract payment shortlink and sends it to the contract client by
   * email, recording the message on the contract. Pass the contract as contractId (id is an accepted
   * alias). The email goes to recipient.contactPointId when given (one of the client's saved emails;
   * free-form addresses are rejected with RECIPIENT_NOT_ON_CLIENT), otherwise to the client's
   * billing-labelled email, else the primary. Requires a connected email provider and confirmation;
   * the sent email cannot be recalled. Returns the contract and the server-resolved recipientEmail
   * used for delivery.
   *
   * Operation `contracts.paymentLinkSends.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Send the payment link for a signed contract
   * ```ts
   * await moreflow.contractsPaymentLinkSendsCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsPaymentLinkSendsCreate(
    input?: ContractsContractMap["contracts.paymentLinkSends.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.paymentLinkSends.create"]['output']>;

  /**
   * Get contracts payment reminder.
   *
   * Returns the current reminder stage of one contract and the payment reminders and warnings sent
   * for it and its invoices, with channel and date. Read-only; use invoices.paymentReminders.get for
   * one invoice's dunning details.
   *
   * Operation `contracts.paymentReminders.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.contractsPaymentRemindersGet({
   *   contractId: "a1b2c3d4-e5f6-4a7b-8c9d-0000000000c2"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsPaymentRemindersGet(
    input: ContractsContractMap["contracts.paymentReminders.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.paymentReminders.get"]['output']>;

  /**
   * Create contracts payment warning send.
   *
   * Emails the contract client a payment warning with a fresh checkout link, records the message,
   * and moves the contract to warning-sent, which makes it eligible for debt collection later. Only
   * allowed for signed contracts whose payment is overdue (see the warning_eligible attention
   * queue). If the contract has no invoice, the failure provides an invoices.create recovery
   * populated from the signed contract. The email goes to recipient.contactPointId when given (one
   * of the client's saved emails), otherwise to the client's billing-labelled email, else the
   * primary. Requires a connected email provider and confirmation; the email cannot be recalled.
   * Returns the contract, checkoutUrl, and server-resolved recipientEmail.
   *
   * Operation `contracts.paymentWarningSends.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `CLIENT_EMAIL_REQUIRED`: The client has no email address on file for sending the payment
   *   warning. Recovery: `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Warn a client whose payment is two weeks overdue
   * ```ts
   * await moreflow.contractsPaymentWarningSendsCreate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsPaymentWarningSendsCreate(
    input?: ContractsContractMap["contracts.paymentWarningSends.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.paymentWarningSends.create"]['output']>;

  /**
   * Send contract.
   *
   * Delivers the draft contractId to the client: to recipient.contactPointId when given (one of the
   * client's saved addresses matching the delivery method; free-form addresses are rejected with
   * RECIPIENT_NOT_ON_CLIENT, recovery clients.contactPoints.create), else to the draft's chosen
   * recipient, else to the primary address, and records it as sentToEmail / sentToPhone. A bounced
   * contract can be sent again. Automations sending without a choice use the same default rule.
   * Requires an idempotency key and confirmation; the transition cannot be undone. Returns the
   * updated contract.
   *
   * Operation `contracts.send` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Send a draft contract to the client
   * ```ts
   * await moreflow.contractsSend({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsSend(
    input: ContractsContractMap["contracts.send"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.send"]['output']>;

  /**
   * Sign contract.
   *
   * Marks a sent, delivered, opened, clicked or viewed contractId as signed, for a signature
   * collected outside the public signing page (for example on paper). Requires an idempotency key
   * and confirmation; the transition cannot be undone. Returns the updated contract.
   *
   * Operation `contracts.sign` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Record a paper signature
   * ```ts
   * await moreflow.contractsSign({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsSign(
    input: ContractsContractMap["contracts.sign"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.sign"]['output']>;

  /**
   * Create contracts SMS.
   *
   * Send the existing signing link to a saved phone number of the client, including when email
   * delivery failed. The SMS goes to recipient.contactPointId when given (one of the client's saved
   * phone numbers; free-form numbers are rejected with RECIPIENT_NOT_ON_CLIENT, recovery
   * clients.contactPoints.create), otherwise to the primary number; expectedPhoneNumber must equal
   * that number or the send is refused with recipient_changed. Records the number as
   * contract.sentToPhone. Requires account membership, an eligible active client, an unsigned
   * unexpired contract originally delivered by email or SMS, and a configured account SMS sender.
   * Preserves the contract, its status, original delivery method, existing link, and the client
   * record. Requires confirmation. Reuse attemptId for retries; use a new attemptId for a deliberate
   * resend.
   *
   * Operation `contracts.sms.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_UNAVAILABLE`: The configured delivery provider is temporarily unavailable. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `PROVIDER_AUTH_ERROR`: The configured delivery provider rejected its credentials. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Send a bounced contract by SMS
   * ```ts
   * await moreflow.contractsSmsCreate({
   *   contractId: "40000000-0000-4000-8000-000000000091",
   *   expectedPhoneNumber: "+4915112345678",
   *   attemptId: "40000000-0000-4000-8000-000000000092"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsSmsCreate(
    input: ContractsContractMap["contracts.sms.create"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.sms.create"]['output']>;

  /**
   * Get contracts summary.
   *
   * Applies the same clientId, status, query, and filters as contracts.list and returns per-queue
   * counts and totals for the attention queues the server derives (awaiting_signature,
   * delivery_failed, partially_paid, overdue_unpaid, expiring_soon, warning_eligible,
   * debt_collection_eligible). Each count equals the contracts.list totalCount for the same scope
   * with that attention selected; queues never narrow each other. Use it to render workspace badges
   * without paging through contracts. Read-only.
   *
   * Operation `contracts.summary.get` (query, stable, contract v1).
   *
   * @example Attention counts for one client
   * ```ts
   * await moreflow.contractsSummaryGet({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60"
   * });
   * ```
   *
   * @example Attention counts for the filtered contracts list
   * ```ts
   * await moreflow.contractsSummaryGet({
   *   query: "retainer",
   *   filters: [
   *     {
   *       type: "money",
   *       field: "totalGrossCents",
   *       operator: "greater_than",
   *       value: 100000
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsSummaryGet(
    input?: ContractsContractMap["contracts.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.summary.get"]['output']>;

  /**
   * List contracts templates.
   *
   * Returns a paginated list of contract templates with name, status (draft, active, archived),
   * variables, and signing checkboxes. Active templates are returned by default; filter by status,
   * set includeArchived, or query by name, and pass cursor to continue. Read-only.
   *
   * Operation `contracts.templates.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("contracts.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `contracts.templates.list`.
   *
   * @example List active templates for the contract wizard
   * ```ts
   * await moreflow.contractsTemplatesList({
   *   status: "active",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsTemplatesList(
    input?: ContractsContractMap["contracts.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.templates.list"]['output']>;

  /**
   * Update contracts template.
   *
   * Creates a new template when templateId is omitted, otherwise updates that template. Sets the
   * name, status (draft, active, archived), rich-text body, template variables, and up to 20 custom
   * signing checkboxes with bilingual text. The template can be edited again or archived at any
   * time. Returns the saved template.
   *
   * Operation `contracts.templates.update` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `contracts.get`.
   *
   * @example Add a mandatory GDPR checkbox to a template
   * ```ts
   * await moreflow.contractsTemplatesUpdate({
   *   templateId: "6d2a9f4c-1b7e-4c3a-8e5d-2f9b1c6a4d07",
   *   name: "Coaching-Vertrag Standard",
   *   status: "active",
   *   customSigningCheckboxes: [
   *     {
   *       id: "gdpr-consent",
   *       text: {
   *         en: "I agree to the processing of my data as described in the privacy policy.",
   *         de: "Ich stimme der Verarbeitung meiner Daten gemäß Datenschutzerklärung zu."
   *       },
   *       required: true
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsTemplatesUpdate(
    input: ContractsContractMap["contracts.templates.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.templates.update"]['output']>;

  /**
   * Update contract.
   *
   * Changes the editable fields of one draft contract by contractId: title, body, legacy items, net
   * and gross totals, expiry, custom signing checkboxes, or signature mode. Given items that carry
   * amounts derive the totals, which must not conflict with given totals. Totals alone rewrite a
   * single-line contract and are rejected for several lines, which change through
   * contracts.items.update, contracts.items.create, or contracts.items.delete. Only drafts can
   * change; a contract that was sent, signed, or paid returns INVALID_STATE naming the refused
   * fields. At least one field is required, and the gross total must not be below the net total.
   * Read the current draft with contracts.get first.
   *
   * Operation `contracts.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The resource changed concurrently, or linked client and contract records are
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONTRACT_TOTALS_DERIVED`: Contract totals are derived from its line items and cannot be edited
   *   directly. Recovery: `contracts.get`.
   * - `CONTRACT_TOTALS_MISMATCH`: The supplied contract totals do not match the totals derived from
   *   its line items. Recovery: `contracts.get`.
   *
   * @example Retitle a draft and correct its totals
   * ```ts
   * await moreflow.contractsUpdate({
   *   contractId: "8a3c5e7f-2b1d-4e9a-9c6f-0d4b7a2e1f38",
   *   title: "Wartungsvertrag 2026",
   *   totalNetCents: 120000,
   *   totalGrossCents: 142800
   * });
   * ```
   *
   * @example Update a draft contract title
   * ```ts
   * await moreflow.contractsUpdate({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83",
   *   title: "Updated Coaching Agreement"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsUpdate(
    input: ContractsContractMap["contracts.update"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.update"]['output']>;

  /**
   * Withdraw contract.
   *
   * Moves a draft contractId to withdrawn so it can no longer be sent. Fails with INVALID_STATE for
   * any other status. Requires an idempotency key and confirmation; the transition cannot be undone.
   * Returns the updated contract.
   *
   * Operation `contracts.withdraw` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `contracts.get`.
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   * - `PDF_SEAL_FAILED`: The generated contract evidence could not be sealed. Recovery:
   *   `contracts.get`.
   * - `SANDBOX_REQUIRES_ACCOUNT`: A sandbox demo account cannot deliver documents; sign up for a real
   *   account in the moreflow web app. Recovery: `operations.discovery.get`.
   *
   * @example Withdraw an unsent draft
   * ```ts
   * await moreflow.contractsWithdraw({
   *   contractId: "3b9e6c1d-8f2a-4d7b-a5c4-9e1f0b2d6a83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contractsWithdraw(
    input: ContractsContractMap["contracts.withdraw"]['input'],
    options?: RequestOptions
  ): Promise<ContractsContractMap["contracts.withdraw"]['output']>;
}

export const contractsMethodEntries: ReadonlyArray<readonly [method: string, operationId: ContractsOperationId]> = [
  ["contractsAuditLogsList", "contracts.auditLogs.list"],
  ["contractsCancel", "contracts.cancel"],
  ["contractsCreate", "contracts.create"],
  ["contractsCsvExportGet", "contracts.csvExport.get"],
  ["contractsDealUpdate", "contracts.deal.update"],
  ["contractsDecline", "contracts.decline"],
  ["contractsDelete", "contracts.delete"],
  ["contractsEmailResendsCreate", "contracts.emailResends.create"],
  ["contractsEnvelopesCompleteCompany", "contracts.envelopes.completeCompany"],
  ["contractsEnvelopesCreate", "contracts.envelopes.create"],
  ["contractsEnvelopesGet", "contracts.envelopes.get"],
  ["contractsExpire", "contracts.expire"],
  ["contractsFilesDownloadUrlGet", "contracts.files.downloadUrl.get"],
  ["contractsFromDraftCreate", "contracts.fromDraft.create"],
  ["contractsGet", "contracts.get"],
  ["contractsItemsCreate", "contracts.items.create"],
  ["contractsItemsDelete", "contracts.items.delete"],
  ["contractsItemsUpdate", "contracts.items.update"],
  ["contractsList", "contracts.list"],
  ["contractsPaymentConfigUpdate", "contracts.paymentConfig.update"],
  ["contractsPaymentLinkSendsCreate", "contracts.paymentLinkSends.create"],
  ["contractsPaymentRemindersGet", "contracts.paymentReminders.get"],
  ["contractsPaymentWarningSendsCreate", "contracts.paymentWarningSends.create"],
  ["contractsSend", "contracts.send"],
  ["contractsSign", "contracts.sign"],
  ["contractsSmsCreate", "contracts.sms.create"],
  ["contractsSummaryGet", "contracts.summary.get"],
  ["contractsTemplatesList", "contracts.templates.list"],
  ["contractsTemplatesUpdate", "contracts.templates.update"],
  ["contractsUpdate", "contracts.update"],
  ["contractsWithdraw", "contracts.withdraw"],
];

export function createContractsModuleClient(invoker: OperationInvoker): ContractsModuleClient {
  return {
    auditLogsList(input, options) {
      return invoker.invokeOperation("contracts.auditLogs.list", input, options) as Promise<ContractsContractMap["contracts.auditLogs.list"]['output']>;
    },
    cancel(input, options) {
      return invoker.invokeOperation("contracts.cancel", input, options) as Promise<ContractsContractMap["contracts.cancel"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("contracts.create", input, options) as Promise<ContractsContractMap["contracts.create"]['output']>;
    },
    csvExportGet(input = {}, options) {
      return invoker.invokeOperation("contracts.csvExport.get", input, options) as Promise<ContractsContractMap["contracts.csvExport.get"]['output']>;
    },
    dealUpdate(input, options) {
      return invoker.invokeOperation("contracts.deal.update", input, options) as Promise<ContractsContractMap["contracts.deal.update"]['output']>;
    },
    decline(input, options) {
      return invoker.invokeOperation("contracts.decline", input, options) as Promise<ContractsContractMap["contracts.decline"]['output']>;
    },
    delete(input, options) {
      return invoker.invokeOperation("contracts.delete", input, options) as Promise<ContractsContractMap["contracts.delete"]['output']>;
    },
    emailResendsCreate(input = {}, options) {
      return invoker.invokeOperation("contracts.emailResends.create", input, options) as Promise<ContractsContractMap["contracts.emailResends.create"]['output']>;
    },
    envelopesCompleteCompany(input, options) {
      return invoker.invokeOperation("contracts.envelopes.completeCompany", input, options) as Promise<ContractsContractMap["contracts.envelopes.completeCompany"]['output']>;
    },
    envelopesCreate(input, options) {
      return invoker.invokeOperation("contracts.envelopes.create", input, options) as Promise<ContractsContractMap["contracts.envelopes.create"]['output']>;
    },
    envelopesGet(input = {}, options) {
      return invoker.invokeOperation("contracts.envelopes.get", input, options) as Promise<ContractsContractMap["contracts.envelopes.get"]['output']>;
    },
    expire(input, options) {
      return invoker.invokeOperation("contracts.expire", input, options) as Promise<ContractsContractMap["contracts.expire"]['output']>;
    },
    filesDownloadUrlGet(input = {}, options) {
      return invoker.invokeOperation("contracts.files.downloadUrl.get", input, options) as Promise<ContractsContractMap["contracts.files.downloadUrl.get"]['output']>;
    },
    fromDraftCreate(input, options) {
      return invoker.invokeOperation("contracts.fromDraft.create", input, options) as Promise<ContractsContractMap["contracts.fromDraft.create"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("contracts.get", input, options) as Promise<ContractsContractMap["contracts.get"]['output']>;
    },
    itemsCreate(input, options) {
      return invoker.invokeOperation("contracts.items.create", input, options) as Promise<ContractsContractMap["contracts.items.create"]['output']>;
    },
    itemsDelete(input, options) {
      return invoker.invokeOperation("contracts.items.delete", input, options) as Promise<ContractsContractMap["contracts.items.delete"]['output']>;
    },
    itemsUpdate(input, options) {
      return invoker.invokeOperation("contracts.items.update", input, options) as Promise<ContractsContractMap["contracts.items.update"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("contracts.list", input, options) as Promise<ContractsContractMap["contracts.list"]['output']>;
    },
    paymentConfigUpdate(input, options) {
      return invoker.invokeOperation("contracts.paymentConfig.update", input, options) as Promise<ContractsContractMap["contracts.paymentConfig.update"]['output']>;
    },
    paymentLinkSendsCreate(input = {}, options) {
      return invoker.invokeOperation("contracts.paymentLinkSends.create", input, options) as Promise<ContractsContractMap["contracts.paymentLinkSends.create"]['output']>;
    },
    paymentRemindersGet(input, options) {
      return invoker.invokeOperation("contracts.paymentReminders.get", input, options) as Promise<ContractsContractMap["contracts.paymentReminders.get"]['output']>;
    },
    paymentWarningSendsCreate(input = {}, options) {
      return invoker.invokeOperation("contracts.paymentWarningSends.create", input, options) as Promise<ContractsContractMap["contracts.paymentWarningSends.create"]['output']>;
    },
    send(input, options) {
      return invoker.invokeOperation("contracts.send", input, options) as Promise<ContractsContractMap["contracts.send"]['output']>;
    },
    sign(input, options) {
      return invoker.invokeOperation("contracts.sign", input, options) as Promise<ContractsContractMap["contracts.sign"]['output']>;
    },
    smsCreate(input, options) {
      return invoker.invokeOperation("contracts.sms.create", input, options) as Promise<ContractsContractMap["contracts.sms.create"]['output']>;
    },
    summaryGet(input = {}, options) {
      return invoker.invokeOperation("contracts.summary.get", input, options) as Promise<ContractsContractMap["contracts.summary.get"]['output']>;
    },
    templatesList(input = {}, options) {
      return invoker.invokeOperation("contracts.templates.list", input, options) as Promise<ContractsContractMap["contracts.templates.list"]['output']>;
    },
    templatesUpdate(input, options) {
      return invoker.invokeOperation("contracts.templates.update", input, options) as Promise<ContractsContractMap["contracts.templates.update"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("contracts.update", input, options) as Promise<ContractsContractMap["contracts.update"]['output']>;
    },
    withdraw(input, options) {
      return invoker.invokeOperation("contracts.withdraw", input, options) as Promise<ContractsContractMap["contracts.withdraw"]['output']>;
    },
  };
}
