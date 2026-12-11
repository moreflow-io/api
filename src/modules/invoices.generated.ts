// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ContractsPaymentRemindersGetOutputHistory, InvoicesCancelOutput } from '../shared-types.generated.js';

export type InvoicesContractMap = {
  "invoices.cancel": {
    input: { invoiceId: string; } & { confirm?: true | undefined; };
    output: InvoicesCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "invoices.create": {
    input: { clientId: ApiClientId; contractId?: string | undefined; totalNetCents?: number | undefined; totalGrossCents?: number | undefined; amountNetCents?: number | undefined; amountGrossCents?: number | undefined; currency: ("EUR") | ("USD"); type: ("contract") | ("product") | ("meeting") | ("offer") | ("manual"); items: Array<{ productId?: (string) | (null) | undefined; name: string; description?: (string) | (null) | undefined; quantity: number; unitNetCents: number; unitGrossCents: number; currency?: ("EUR") | ("USD") | undefined; vatPercentage?: number | undefined; vatExemptionReason?: (string) | (null) | undefined; priceBasis?: (("net") | ("gross")) | (null) | undefined; }>; dueAt?: string | undefined; ccEmails?: Array<string> | undefined; servicePeriodStartDate?: string | undefined; servicePeriodEndDate?: string | undefined; language?: ("de") | ("en") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; contractId: (string) | (null); invoiceNumber: number; status: ("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded"); type: ("contract") | ("product") | ("meeting") | ("offer") | ("manual"); totalNetCents: number; totalGrossCents: number; currency: ("EUR") | ("USD"); dueAt: (string) | (null); sentAt: (string) | (null); paidAt: (string) | (null); clientFirstName: (string) | (null); clientLastName: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); ccEmails: Array<string>; language: (("de") | ("en")) | (null); servicePeriodStartDate: (string) | (null); servicePeriodEndDate: (string) | (null); createdAt: string; updatedAt: string; lineItems: Array<{ productId: (string) | (null); name: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; currency: string; vatPercentage: number; vatExemptionReason: (string) | (null); priceBasis: (("net") | ("gross")) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "invoices.datevExport.get": {
    input: { dateFrom: string; dateTo: string; chartOfAccounts?: ("skr03") | ("skr04") | undefined; consultantNumber?: number | undefined; clientNumber?: number | undefined; };
    output: { id: "datev_export"; fileName: string; contentType: "application/zip"; zipBase64: string; csvFileName: string; documentCount: number; bookingCount: number; documentsWithoutPdf: Array<number>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_INPUT") | ("INVALID_STATE")>;
  };
  "invoices.downloadUrl.get": {
    input: { invoiceId?: string | undefined; };
    output: { id: string; invoiceUrl: string; filename: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVOICE_FILE_UNAVAILABLE") | ("STORAGE_PRESIGN_ERROR")>;
  };
  "invoices.eInvoice.get": {
    input: { invoiceId: string; };
    output: { id: string; invoiceNumber: number; profile: ("xrechnung") | ("en16931") | ("other"); fileName: string; contentType: "application/xml"; xml: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVOICE_FILE_UNAVAILABLE")>;
  };
  "invoices.eInvoiceReadiness.get": {
    input: { clientId: ApiClientId; items?: Array<{ taxRateBps: number; }> | undefined; dueAt?: string | undefined; };
    output: { id: "e_invoice_readiness"; clientId: ApiClientId; profile: ("en16931") | ("xrechnung"); ready: boolean; issues: Array<{ code: ("SELLER_NAME_MISSING") | ("SELLER_ADDRESS_INCOMPLETE") | ("SELLER_COUNTRY_UNKNOWN") | ("SELLER_TAX_IDENTIFIER_MISSING") | ("SELLER_CONTACT_INCOMPLETE") | ("SELLER_IBAN_MISSING") | ("BUYER_NAME_MISSING") | ("BUYER_ADDRESS_INCOMPLETE") | ("BUYER_COUNTRY_UNKNOWN") | ("BUYER_EMAIL_MISSING") | ("BUYER_VAT_ID_MISSING"); party: ("seller") | ("buyer"); fields: Array<string>; blocking: boolean; message: string; recovery: { operation: ("account.company.update") | ("clients.update"); args: Record<string, string>; requiredFields: Array<string>; }; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "invoices.emailSends.create": {
    input: { invoiceId: string; recipient?: { contactPointId: string; } | undefined; expectedEmail?: string | undefined; ccEmails?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; invoiceId: string; deliveries: Array<{ recipientRole: ("client") | ("account_owner"); messageId: (string) | (null); }>; recipientEmail: (string) | (null); ccEmails: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_AUTH_ERROR") | ("CONFIGURATION_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED")>;
  };
  "invoices.get": {
    input: { invoiceId: string; };
    output: { id: string; clientId: ApiClientId; contractId: (string) | (null); invoiceNumber: number; status: ("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded"); type: ("contract") | ("product") | ("meeting") | ("offer") | ("manual"); totalNetCents: number; totalGrossCents: number; currency: ("EUR") | ("USD"); dueAt: (string) | (null); sentAt: (string) | (null); paidAt: (string) | (null); clientFirstName: (string) | (null); clientLastName: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); ccEmails: Array<string>; language: (("de") | ("en")) | (null); servicePeriodStartDate: (string) | (null); servicePeriodEndDate: (string) | (null); createdAt: string; updatedAt: string; lineItems: Array<{ productId: (string) | (null); name: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; currency: string; vatPercentage: number; vatExemptionReason: (string) | (null); priceBasis: (("net") | ("gross")) | (null); }>; clientEmail: (string) | (null); fileAvailable: boolean; correctionKind: (("cancellation") | ("credit_note")) | (null); correctsInvoice: ({ id: string; invoiceNumber: number; }) | (null); correctionDocuments: Array<{ id: string; invoiceNumber: number; kind: ("cancellation") | ("credit_note"); totalGrossCents: number; currency: ("EUR") | ("USD"); createdAt: string; }>; capabilities: { canDownload: boolean; canSendEmail: boolean; canMarkSent: boolean; canMarkPaid: boolean; canCancel: boolean; canRefund: boolean; }; paymentLinkUrl: (string) | (null); payments: Array<{ id: string; amountCents: number; currency: string; status: ("pending") | ("requires_action") | ("succeeded") | ("failed") | ("refunded") | ("cancelled") | ("voided"); paymentMethod: string; paidAt: (string) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "invoices.list": {
    input: { clientId?: ApiClientId | undefined; contractId?: string | undefined; statuses?: Array<("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded")> | undefined; dueStartAt?: string | undefined; dueEndAt?: string | undefined; createdStartAt?: string | undefined; createdEndAt?: string | undefined; query?: string | undefined; orderBy?: ("invoiceNumber asc") | ("invoiceNumber desc") | ("createdAt asc") | ("createdAt desc") | ("totalGross asc") | ("totalGross desc") | ("status asc") | ("status desc") | ("client asc") | ("client desc") | undefined; limit?: number | undefined; cursor?: string | undefined; includeTotal?: boolean | undefined; };
    output: { nextCursor: (string) | (null); items: Array<{ id: string; clientId: ApiClientId; contractId: (string) | (null); invoiceNumber: number; status: ("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded"); type: ("contract") | ("product") | ("meeting") | ("offer") | ("manual"); totalNetCents: number; totalGrossCents: number; currency: ("EUR") | ("USD"); dueAt: (string) | (null); sentAt: (string) | (null); paidAt: (string) | (null); clientFirstName: (string) | (null); clientLastName: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); ccEmails: Array<string>; language: (("de") | ("en")) | (null); servicePeriodStartDate: (string) | (null); servicePeriodEndDate: (string) | (null); createdAt: string; updatedAt: string; lineItems: Array<{ productId: (string) | (null); name: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; currency: string; vatPercentage: number; vatExemptionReason: (string) | (null); priceBasis: (("net") | ("gross")) | (null); }>; clientEmail: (string) | (null); fileAvailable: boolean; correctionKind: (("cancellation") | ("credit_note")) | (null); correctsInvoice: ({ id: string; invoiceNumber: number; }) | (null); correctionDocuments: Array<{ id: string; invoiceNumber: number; kind: ("cancellation") | ("credit_note"); totalGrossCents: number; currency: ("EUR") | ("USD"); createdAt: string; }>; capabilities: { canDownload: boolean; canSendEmail: boolean; canMarkSent: boolean; canMarkPaid: boolean; canCancel: boolean; canRefund: boolean; }; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "invoices.overdue.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; clientId?: ApiClientId | undefined; contractId?: string | undefined; dueStartAt?: string | undefined; };
    output: { items: Array<{ id: string; clientId: ApiClientId; contractId: (string) | (null); invoiceNumber: number; status: ("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded"); type: ("contract") | ("product") | ("meeting") | ("offer") | ("manual"); totalNetCents: number; totalGrossCents: number; currency: ("EUR") | ("USD"); dueAt: (string) | (null); sentAt: (string) | (null); paidAt: (string) | (null); clientFirstName: (string) | (null); clientLastName: (string) | (null); clientName: (string) | (null); sentToEmail: (string) | (null); ccEmails: Array<string>; language: (("de") | ("en")) | (null); servicePeriodStartDate: (string) | (null); servicePeriodEndDate: (string) | (null); createdAt: string; updatedAt: string; items: Array<{ productId: (string) | (null); name: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; currency: string; vatPercentage: number; vatExemptionReason: (string) | (null); priceBasis: (("net") | ("gross")) | (null); }>; }>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "invoices.pay": {
    input: { invoiceId: string; } & { confirm?: true | undefined; };
    output: InvoicesCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "invoices.paymentReminders.get": {
    input: { invoiceId: string; };
    output: { id: string; stage: ("none") | ("reminder_sent") | ("warning_sent"); history: Array<ContractsPaymentRemindersGetOutputHistory>; historyTruncated: boolean; paymentRemindersEnabled: (boolean) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "invoices.pdf.create": {
    input: { invoiceId?: string | undefined; contractId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; fileId: (string) | (null); storageId: (string) | (null); filename: (string) | (null); size: (number) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "invoices.send": {
    input: { invoiceId: string; } & { confirm?: true | undefined; };
    output: InvoicesCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "invoices.summary.get": {
    input: { clientId?: ApiClientId | undefined; statuses?: Array<("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded")> | undefined; createdStartAt?: string | undefined; createdEndAt?: string | undefined; query?: string | undefined; };
    output: { id: "invoice_summary"; matched: { count: number; totals: Array<{ currency: ("EUR") | ("USD"); count: number; grossCents: number; netCents: number; }>; byStatus: Array<{ status: ("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded"); count: number; totals: Array<{ currency: ("EUR") | ("USD"); count: number; grossCents: number; netCents: number; }>; }>; }; statusFacets: Array<{ status: ("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded"); count: number; }>; accountTotal: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "invoices.totals.preview": {
    input: { currency: ("EUR") | ("USD"); items: Array<{ productId?: string | undefined; name: string; description?: string | undefined; quantity: number; unitNetCents: number; currency?: ("EUR") | ("USD") | undefined; vatPercentage: number; vatExemptionReason?: string | undefined; }>; };
    output: { id: "invoice_totals"; items: Array<{ productId: (string) | (null); name: string; description: (string) | (null); quantity: number; unitNetCents: number; unitGrossCents: number; currency: ("EUR") | ("USD"); vatPercentage: number; vatExemptionReason: (string) | (null); priceBasis: (("net") | ("gross")) | (null); }>; lines: Array<{ netCents: number; vatCents: number; grossCents: number; currency: ("EUR") | ("USD"); }>; vatBreakdown: Array<{ vatPercentage: number; netCents: number; vatCents: number; currency: ("EUR") | ("USD"); }>; totalNetCents: number; totalVatCents: number; totalGrossCents: number; currency: ("EUR") | ("USD"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type InvoicesOperationId = keyof InvoicesContractMap;

export const invoicesOperationIds = [
  "invoices.cancel",
  "invoices.create",
  "invoices.datevExport.get",
  "invoices.downloadUrl.get",
  "invoices.eInvoice.get",
  "invoices.eInvoiceReadiness.get",
  "invoices.emailSends.create",
  "invoices.get",
  "invoices.list",
  "invoices.overdue.list",
  "invoices.pay",
  "invoices.paymentReminders.get",
  "invoices.pdf.create",
  "invoices.send",
  "invoices.summary.get",
  "invoices.totals.preview",
] as const satisfies readonly InvoicesOperationId[];

export const invoicesOperationMetadata: Readonly<Record<InvoicesOperationId, PublicApiOperationMetadata>> = {
  "invoices.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "invoicesCancel",
    contractUri: "moreflow://operations/invoices.cancel/contract",
    outputSchemaUri: "moreflow://operations/invoices.cancel/output-schema",
    get errors() {
      return declaredErrors("invoices.cancel", [22,25,16,0,1,2,4,6,7,8,9,10,11,836,837,422,430]);
    }
  },
  "invoices.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "invoicesCreate",
    contractUri: "moreflow://operations/invoices.create/contract",
    outputSchemaUri: "moreflow://operations/invoices.create/output-schema",
    get errors() {
      return declaredErrors("invoices.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,421]);
    }
  },
  "invoices.datevExport.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "invoicesDatevExportGet",
    contractUri: "moreflow://operations/invoices.datevExport.get/contract",
    outputSchemaUri: "moreflow://operations/invoices.datevExport.get/output-schema",
    get errors() {
      return declaredErrors("invoices.datevExport.get", [22,25,16,0,2,3,4,7,8,9,10,11,838,839]);
    }
  },
  "invoices.downloadUrl.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "invoicesDownloadUrlGet",
    contractUri: "moreflow://operations/invoices.downloadUrl.get/contract",
    outputSchemaUri: "moreflow://operations/invoices.downloadUrl.get/output-schema",
    get errors() {
      return declaredErrors("invoices.downloadUrl.get", [22,25,16,0,2,3,4,7,8,9,10,11,840,446]);
    }
  },
  "invoices.eInvoice.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "invoicesEInvoiceGet",
    contractUri: "moreflow://operations/invoices.eInvoice.get/contract",
    outputSchemaUri: "moreflow://operations/invoices.eInvoice.get/output-schema",
    get errors() {
      return declaredErrors("invoices.eInvoice.get", [22,25,16,0,2,3,4,7,8,9,10,11,840]);
    }
  },
  "invoices.eInvoiceReadiness.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "invoicesEInvoiceReadinessGet",
    contractUri: "moreflow://operations/invoices.eInvoiceReadiness.get/contract",
    outputSchemaUri: "moreflow://operations/invoices.eInvoiceReadiness.get/output-schema",
    get errors() {
      return declaredErrors("invoices.eInvoiceReadiness.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "invoices.emailSends.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "invoicesEmailSendsCreate",
    contractUri: "moreflow://operations/invoices.emailSends.create/contract",
    outputSchemaUri: "moreflow://operations/invoices.emailSends.create/output-schema",
    get errors() {
      return declaredErrors("invoices.emailSends.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,836,837,425,426,427,428,444,445,424,429]);
    }
  },
  "invoices.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "invoicesGet",
    contractUri: "moreflow://operations/invoices.get/contract",
    outputSchemaUri: "moreflow://operations/invoices.get/output-schema",
    get errors() {
      return declaredErrors("invoices.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "invoices.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "invoicesList",
    contractUri: "moreflow://operations/invoices.list/contract",
    outputSchemaUri: "moreflow://operations/invoices.list/output-schema",
    get errors() {
      return declaredErrors("invoices.list", [22,25,16,0,2,3,4,7,8,9,10,11,470]);
    }
  },
  "invoices.overdue.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "invoicesOverdueList",
    contractUri: "moreflow://operations/invoices.overdue.list/contract",
    outputSchemaUri: "moreflow://operations/invoices.overdue.list/output-schema",
    get errors() {
      return declaredErrors("invoices.overdue.list", [22,25,16,0,2,3,4,7,8,9,10,11,470]);
    }
  },
  "invoices.pay": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "invoicesPay",
    contractUri: "moreflow://operations/invoices.pay/contract",
    outputSchemaUri: "moreflow://operations/invoices.pay/output-schema",
    get errors() {
      return declaredErrors("invoices.pay", [22,25,16,0,1,2,4,6,7,8,9,10,11,836,837,422,430]);
    }
  },
  "invoices.paymentReminders.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "invoicesPaymentRemindersGet",
    contractUri: "moreflow://operations/invoices.paymentReminders.get/contract",
    outputSchemaUri: "moreflow://operations/invoices.paymentReminders.get/output-schema",
    get errors() {
      return declaredErrors("invoices.paymentReminders.get", [22,25,16,0,2,3,4,7,8,9,10,11,839]);
    }
  },
  "invoices.pdf.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "invoicesPdfCreate",
    contractUri: "moreflow://operations/invoices.pdf.create/contract",
    outputSchemaUri: "moreflow://operations/invoices.pdf.create/output-schema",
    get errors() {
      return declaredErrors("invoices.pdf.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "invoices.send": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "invoicesSend",
    contractUri: "moreflow://operations/invoices.send/contract",
    outputSchemaUri: "moreflow://operations/invoices.send/output-schema",
    get errors() {
      return declaredErrors("invoices.send", [22,25,16,0,1,2,4,6,7,8,9,10,11,836,837,422,430]);
    }
  },
  "invoices.summary.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "invoicesSummaryGet",
    contractUri: "moreflow://operations/invoices.summary.get/contract",
    outputSchemaUri: "moreflow://operations/invoices.summary.get/output-schema",
    get errors() {
      return declaredErrors("invoices.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "invoices.totals.preview": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "invoicesTotalsPreview",
    contractUri: "moreflow://operations/invoices.totals.preview/contract",
    outputSchemaUri: "moreflow://operations/invoices.totals.preview/output-schema",
    get errors() {
      return declaredErrors("invoices.totals.preview", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.invoices` and `createInvoicesClient()`: methods named without the `invoices` prefix. */
export interface InvoicesModuleClient {
  /**
   * Cancel invoice.
   *
   * Cancels the invoice. Cancelling an issued (non-draft) invoice writes exactly one linked
   * cancellation invoice in the same transaction: its own number from the invoice sequence, the
   * original lines and totals negated on its PDF, emailed to the client, and listed on the original
   * as correctionDocuments. A draft is cancelled without a document. A partially refunded invoice
   * may be cancelled while anything remains to correct. Calling it again for an invoice whose
   * cancellation document exists is a safe convergence retry. Requires billing membership and always
   * requires confirmation; status changes are not undone automatically.
   *
   * Operation `invoices.cancel` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `invoices.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Cancel an issued invoice
   * ```ts
   * await moreflow.invoices.cancel({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  cancel(
    input: InvoicesContractMap["invoices.cancel"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.cancel"]['output']>;

  /**
   * Create invoice.
   *
   * Inserts a new invoice in draft status for the given client, validates the client (and contract,
   * when contractId is set) exists in the account, numbers it with the next number of the account
   * invoice sequence (callers never choose one), and publishes an operation event. Items are lines
   * in the stored invoice shape (name, quantity, unitNetCents and unitGrossCents per unit,
   * vatPercentage, optional productId, description, vatExemptionReason and priceBasis), exactly what
   * invoices.totals.preview returns, so price lines there first and pass its items unchanged; the
   * invoice PDF and its e-invoice render these lines with their VAT rates. Totals are stored as
   * cents; omitted totals are derived with the VAT computed once per rate on the summed net (EN
   * 16931 BR-CO-17). Every invoice is an EN 16931 e-invoice, so missing seller or buyer data it
   * legally needs fails with VALIDATION_ERROR (reason e_invoice_data_incomplete), listing each gap
   * in context.issues with its fix (check first with invoices.eInvoiceReadiness.get).
   * servicePeriodStartDate/End state the service date or period printed on the invoice. The draft
   * moves no money and confirmation is governed by policy; use invoices.send, invoices.pay, or
   * invoices.cancel afterwards.
   *
   * Operation `invoices.create` (mutation, stable, contract v1).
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
   * @example Invoice a consulting package due in 14 days
   * ```ts
   * await moreflow.invoices.create({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   currency: "EUR",
   *   type: "manual",
   *   items: [
   *     {
   *       name: "Beratungspaket September",
   *       quantity: 1,
   *       unitNetCents: 250000,
   *       unitGrossCents: 297500,
   *       vatPercentage: 19
   *     }
   *   ],
   *   totalNetCents: 250000,
   *   totalGrossCents: 297500,
   *   dueAt: "2026-09-28T00:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: InvoicesContractMap["invoices.create"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.create"]['output']>;

  /**
   * Get invoices datev export.
   *
   * Builds the DATEV EXTF Buchungsstapel (format 700) of every issued invoice, cancellation invoice
   * and credit note whose invoice date lies in dateFrom..dateTo (inclusive, one calendar year;
   * drafts are never exported), booking one gross line per VAT rate on the SKR03 or SKR04 default
   * receivable and revenue accounts with the BU-Schlüssel for 19 % and 7 %; 0 % rows book on the §
   * 19 UStG, VAT-exempt, reverse-charge or not-taxable revenue account. Net and VAT per rate equal
   * the invoice totals to the cent. Returns a base64 ZIP with the CSV and each document PDF under
   * Belege/, named as the CSV Beleglink column. Fails with INVALID_INPUT for a period that ends
   * before it starts or spans two years, or for a VAT rate other than 19, 7 or 0 %, and with
   * INVALID_STATE when the period holds more documents or PDF bytes than one export carries.
   *
   * Operation `invoices.datevExport.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The requested summary period does not end after it starts. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Export March 2026 in SKR03
   * ```ts
   * await moreflow.invoices.datevExportGet({
   *   dateFrom: "2026-03-01",
   *   dateTo: "2026-03-31",
   *   chartOfAccounts: "skr03"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  datevExportGet(
    input: InvoicesContractMap["invoices.datevExport.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.datevExport.get"]['output']>;

  /**
   * Get invoices download URL.
   *
   * Returns { id, invoiceUrl, filename } for the generated PDF of invoiceId (take it from
   * invoices.list or invoices.get); the URL is short-lived, so request a fresh one per download.
   * Needs an account member acting as a signed-in user, OAuth-delegated user or verified
   * integration. A missing invoice fails with NOT_FOUND and an invoice without a stored PDF with
   * INVOICE_FILE_UNAVAILABLE (recovery invoices.get).
   *
   * Operation `invoices.downloadUrl.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVOICE_FILE_UNAVAILABLE`: The invoice has no currently downloadable PDF artifact. Recovery:
   *   `invoices.get`.
   * - `STORAGE_PRESIGN_ERROR`: The stored document could not be given a download URL.
   *
   * @example Get a short-lived PDF download URL for an invoice
   * ```ts
   * await moreflow.invoices.downloadUrlGet({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  downloadUrlGet(
    input?: InvoicesContractMap["invoices.downloadUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.downloadUrl.get"]['output']>;

  /**
   * Get invoices e invoice.
   *
   * Every issued invoice PDF is a ZUGFeRD / Factur-X hybrid that embeds its EN 16931 CII XML
   * (XRechnung when the client has a buyer reference). This returns that XML unchanged with its
   * profile and a file name, for public-sector portals and accounting systems that take the XML on
   * its own. Fails with INVOICE_FILE_UNAVAILABLE when the invoice has no stored PDF or its PDF
   * carries no XML; regenerate the invoice in the moreflow web app to embed one.
   *
   * Operation `invoices.eInvoice.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVOICE_FILE_UNAVAILABLE`: The invoice has no currently downloadable PDF artifact. Recovery:
   *   `invoices.get`.
   *
   * @example Download the XRechnung of an invoice
   * ```ts
   * await moreflow.invoices.eInvoiceGet({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eInvoiceGet(
    input: InvoicesContractMap["invoices.eInvoice.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.eInvoice.get"]['output']>;

  /**
   * Get invoices e invoice readiness.
   *
   * Every invoice is an EN 16931 e-invoice (ZUGFeRD, or XRechnung when the client has a buyer
   * reference). This read-only check applies the same rules invoices.create enforces: seller name,
   * address and VAT ID or tax number; buyer name and, for business buyers, address; XRechnung
   * contact data; the VAT ID of an EU business billed at 0 %. Each issue names the missing fields;
   * fix buyer issues with clients.update and seller issues with account.company.update. Non-blocking
   * issues (an IBAN for a due invoice) do not stop invoices.create.
   *
   * Operation `invoices.eInvoiceReadiness.get` (query, stable, contract v2).
   *
   * @example Check a client before invoicing
   * ```ts
   * await moreflow.invoices.eInvoiceReadinessGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   items: [
   *     {
   *       taxRateBps: 1900
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eInvoiceReadinessGet(
    input: InvoicesContractMap["invoices.eInvoiceReadiness.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.eInvoiceReadiness.get"]['output']>;

  /**
   * Create invoices email send.
   *
   * Emails the invoice PDF to the client and a copy to the account owner. The client copy goes to
   * recipient.contactPointId when given (one of the client's saved emails; free-form addresses are
   * rejected with RECIPIENT_NOT_ON_CLIENT, recovery clients.contactPoints.create), otherwise to the
   * client's first billing-labelled email, else the primary. The client copy carries the invoice's
   * ccEmails as CC recipients (ccEmails in the input overrides them for this send; an address equal
   * to the recipient is left out). Automatic invoice emails use the same default rules. The address
   * used is recorded as invoice.sentToEmail and the CC recipients on the delivery record.
   *
   * Operation `invoices.emailSends.create` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `invoices.get`.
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
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   *
   * @example Email an invoice to the default address
   * ```ts
   * await moreflow.invoices.emailSendsCreate({
   *   invoiceId: "8d2e4f6a-1c3b-4a7e-9f05-6b8c2d4e1a93"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailSendsCreate(
    input: InvoicesContractMap["invoices.emailSends.create"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.emailSends.create"]['output']>;

  /**
   * Get invoice.
   *
   * Loads one invoice of the account by invoiceId, with the same item shape as invoices.list (client
   * name and email, hasFile, and the capabilities that gate download, send, mark-sent, mark-paid,
   * cancel and refund). Also returns the payment ledger rows linked to the invoice and the public
   * pay link of an existing active short link, or null when none exists. Read-only: it never creates
   * a payment link. Returns NOT_FOUND with a recovery to invoices.list when the invoice is missing
   * or belongs to another account.
   *
   * Operation `invoices.get` (query, stable, contract v1).
   *
   * @example Read an invoice before deciding whether it can be emailed
   * ```ts
   * await moreflow.invoices.get({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: InvoicesContractMap["invoices.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.get"]['output']>;

  /**
   * List invoices.
   *
   * Returns a cursor page of invoices (default invoiceNumber desc) with status, amounts and due
   * dates, plus total on the first page (later pages skip the count unless includeTotal is true).
   * Filter by clientId, contractId, statuses, a dueStartAt (inclusive)/dueEndAt (exclusive) due-date
   * window, a createdStartAt (inclusive)/createdEndAt (exclusive) creation window and query (invoice
   * number, client name, company or email). Pass page.nextCursor as cursor for the next page; a
   * stale cursor fails with INVALID_CURSOR. Use invoices.get for one invoice and
   * invoices.downloadUrl.get for its PDF.
   *
   * Operation `invoices.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("invoices.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `invoices.list`.
   *
   * @example List sent invoices for a client
   * ```ts
   * await moreflow.invoices.list({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   statuses: [
   *     "sent"
   *   ],
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: InvoicesContractMap["invoices.list"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.list"]['output']>;

  /**
   * List invoices overdue.
   *
   * Returns a cursor page of up to limit (default 25, max 100) collectible invoices whose dueAt is
   * before now: status sent or overdue, and not tied to a cancelled or settled contract, oldest due
   * date first, with totalCount across all of them. dueStartAt keeps only invoices due after that
   * instant; clientId and contractId narrow to one client or contract. Pass nextCursor as cursor for
   * the next page; a stale cursor fails with INVALID_CURSOR. invoices.paymentReminders.get shows the
   * reminders already sent for one invoice.
   *
   * Operation `invoices.overdue.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("invoices.overdue.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `invoices.overdue.list`.
   *
   * @example Top overdue invoices
   * ```ts
   * await moreflow.invoices.overdueList({
   *   limit: 10
   * });
   * ```
   *
   * @example Overdue since November
   * ```ts
   * await moreflow.invoices.overdueList({
   *   limit: 25,
   *   dueStartAt: "2026-11-01T00:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  overdueList(
    input?: InvoicesContractMap["invoices.overdue.list"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.overdue.list"]['output']>;

  /**
   * Pay invoice.
   *
   * Marks a sent or overdue invoice as paid after a payment that arrived outside moreflow (for
   * example a bank transfer), writes the succeeded settlement row in the payment ledger, records the
   * conversion event and dispatches the payment-received automation trigger. Calling it again for an
   * already paid invoice is a safe convergence retry that repairs a missing ledger row, conversion
   * event or automation dispatch. Requires billing membership and always requires confirmation;
   * status changes are not undone automatically.
   *
   * Operation `invoices.pay` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `invoices.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Mark an invoice as paid after a bank transfer arrived
   * ```ts
   * await moreflow.invoices.pay({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  pay(
    input: InvoicesContractMap["invoices.pay"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.pay"]['output']>;

  /**
   * Get invoices payment reminder.
   *
   * Returns the current reminder stage of one invoice and every payment reminder and payment warning
   * sent for it, with channel and date, plus any dunning level, fee and default interest. Read-only;
   * use it before chasing an overdue invoice so the client is not reminded twice.
   *
   * Operation `invoices.paymentReminders.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.invoices.paymentRemindersGet({
   *   invoiceId: "a1b2c3d4-e5f6-4a7b-8c9d-00000000010d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  paymentRemindersGet(
    input: InvoicesContractMap["invoices.paymentReminders.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.paymentReminders.get"]['output']>;

  /**
   * Create invoices PDF.
   *
   * Re-renders and stores the PDF (including embedded ZUGFeRD / Factur-X XML) for an invoice
   * identified by invoiceId or contractId without altering the invoice number or financial totals.
   *
   * Operation `invoices.pdf.create` (mutation, beta, contract v3).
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
   *
   * @example example
   * ```ts
   * await moreflow.invoices.pdfCreate({
   *   invoiceId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  pdfCreate(
    input?: InvoicesContractMap["invoices.pdf.create"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.pdf.create"]['output']>;

  /**
   * Send invoice.
   *
   * Moves a draft invoice to sent and publishes an operation event that downstream automations
   * consume. It does not deliver anything; email the invoice with invoices.emailSends.create. Fails
   * with INVALID_STATE unless the invoice is a draft. Requires billing membership and always
   * requires confirmation; status changes are not undone automatically.
   *
   * Operation `invoices.send` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `invoices.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Mark a draft invoice as sent
   * ```ts
   * await moreflow.invoices.send({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  send(
    input: InvoicesContractMap["invoices.send"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.send"]['output']>;

  /**
   * Get invoices summary.
   *
   * Takes the same filters as invoices.list (clientId, statuses, createdStartAt/createdEndAt on
   * createdAt, query) and returns the matched count, gross/net volume per currency, a per-status
   * breakdown, status facet counts that ignore the statuses filter, and the unfiltered account
   * total. Cancellation invoices and credit notes subtract. Drafts, and cancelled invoices together
   * with their cancellation documents, count toward matched.count but not toward matched.totals
   * unless statuses includes draft or cancelled respectively; refund credit notes on paid or
   * refunded invoices keep subtracting. Read-only.
   *
   * Operation `invoices.summary.get` (query, stable, contract v1).
   *
   * @example Unpaid and overdue volume in Q3
   * ```ts
   * await moreflow.invoices.summaryGet({
   *   statuses: [
   *     "sent",
   *     "overdue"
   *   ],
   *   createdStartAt: "2026-07-01T00:00:00.000Z",
   *   createdEndAt: "2026-10-01T00:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  summaryGet(
    input?: InvoicesContractMap["invoices.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.summary.get"]['output']>;

  /**
   * Preview invoices totals.
   *
   * Computes the gross amount per unit (unit net plus VAT, rounded to the cent), line net, VAT and
   * gross, the VAT breakdown grouped by rate with the VAT computed once per rate on the summed net
   * (EN 16931 BR-CO-17), and the invoice totals (net plus the per-rate VAT) from line items given as
   * unit net cents and VAT percentages. Read-only: it never reserves an invoice number or writes a
   * row. The returned items are in the stored invoice shape, so passing them to invoices.create with
   * the same currency stores the same totals.
   *
   * Operation `invoices.totals.preview` (query, stable, contract v1).
   *
   * @example Preview a consulting invoice with 19 and 7 percent VAT
   * ```ts
   * await moreflow.invoices.totalsPreview({
   *   currency: "EUR",
   *   items: [
   *     {
   *       name: "Beratungspaket September",
   *       quantity: 1,
   *       unitNetCents: 250000,
   *       vatPercentage: 19
   *     },
   *     {
   *       name: "Fachbuch",
   *       quantity: 2,
   *       unitNetCents: 1000,
   *       vatPercentage: 7
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  totalsPreview(
    input: InvoicesContractMap["invoices.totals.preview"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.totals.preview"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface InvoicesFlatMethods {
  /**
   * Cancel invoice.
   *
   * Cancels the invoice. Cancelling an issued (non-draft) invoice writes exactly one linked
   * cancellation invoice in the same transaction: its own number from the invoice sequence, the
   * original lines and totals negated on its PDF, emailed to the client, and listed on the original
   * as correctionDocuments. A draft is cancelled without a document. A partially refunded invoice
   * may be cancelled while anything remains to correct. Calling it again for an invoice whose
   * cancellation document exists is a safe convergence retry. Requires billing membership and always
   * requires confirmation; status changes are not undone automatically.
   *
   * Operation `invoices.cancel` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `invoices.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Cancel an issued invoice
   * ```ts
   * await moreflow.invoicesCancel({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesCancel(
    input: InvoicesContractMap["invoices.cancel"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.cancel"]['output']>;

  /**
   * Create invoice.
   *
   * Inserts a new invoice in draft status for the given client, validates the client (and contract,
   * when contractId is set) exists in the account, numbers it with the next number of the account
   * invoice sequence (callers never choose one), and publishes an operation event. Items are lines
   * in the stored invoice shape (name, quantity, unitNetCents and unitGrossCents per unit,
   * vatPercentage, optional productId, description, vatExemptionReason and priceBasis), exactly what
   * invoices.totals.preview returns, so price lines there first and pass its items unchanged; the
   * invoice PDF and its e-invoice render these lines with their VAT rates. Totals are stored as
   * cents; omitted totals are derived with the VAT computed once per rate on the summed net (EN
   * 16931 BR-CO-17). Every invoice is an EN 16931 e-invoice, so missing seller or buyer data it
   * legally needs fails with VALIDATION_ERROR (reason e_invoice_data_incomplete), listing each gap
   * in context.issues with its fix (check first with invoices.eInvoiceReadiness.get).
   * servicePeriodStartDate/End state the service date or period printed on the invoice. The draft
   * moves no money and confirmation is governed by policy; use invoices.send, invoices.pay, or
   * invoices.cancel afterwards.
   *
   * Operation `invoices.create` (mutation, stable, contract v1).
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
   * @example Invoice a consulting package due in 14 days
   * ```ts
   * await moreflow.invoicesCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   currency: "EUR",
   *   type: "manual",
   *   items: [
   *     {
   *       name: "Beratungspaket September",
   *       quantity: 1,
   *       unitNetCents: 250000,
   *       unitGrossCents: 297500,
   *       vatPercentage: 19
   *     }
   *   ],
   *   totalNetCents: 250000,
   *   totalGrossCents: 297500,
   *   dueAt: "2026-09-28T00:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesCreate(
    input: InvoicesContractMap["invoices.create"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.create"]['output']>;

  /**
   * Get invoices datev export.
   *
   * Builds the DATEV EXTF Buchungsstapel (format 700) of every issued invoice, cancellation invoice
   * and credit note whose invoice date lies in dateFrom..dateTo (inclusive, one calendar year;
   * drafts are never exported), booking one gross line per VAT rate on the SKR03 or SKR04 default
   * receivable and revenue accounts with the BU-Schlüssel for 19 % and 7 %; 0 % rows book on the §
   * 19 UStG, VAT-exempt, reverse-charge or not-taxable revenue account. Net and VAT per rate equal
   * the invoice totals to the cent. Returns a base64 ZIP with the CSV and each document PDF under
   * Belege/, named as the CSV Beleglink column. Fails with INVALID_INPUT for a period that ends
   * before it starts or spans two years, or for a VAT rate other than 19, 7 or 0 %, and with
   * INVALID_STATE when the period holds more documents or PDF bytes than one export carries.
   *
   * Operation `invoices.datevExport.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The requested summary period does not end after it starts. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Export March 2026 in SKR03
   * ```ts
   * await moreflow.invoicesDatevExportGet({
   *   dateFrom: "2026-03-01",
   *   dateTo: "2026-03-31",
   *   chartOfAccounts: "skr03"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesDatevExportGet(
    input: InvoicesContractMap["invoices.datevExport.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.datevExport.get"]['output']>;

  /**
   * Get invoices download URL.
   *
   * Returns { id, invoiceUrl, filename } for the generated PDF of invoiceId (take it from
   * invoices.list or invoices.get); the URL is short-lived, so request a fresh one per download.
   * Needs an account member acting as a signed-in user, OAuth-delegated user or verified
   * integration. A missing invoice fails with NOT_FOUND and an invoice without a stored PDF with
   * INVOICE_FILE_UNAVAILABLE (recovery invoices.get).
   *
   * Operation `invoices.downloadUrl.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVOICE_FILE_UNAVAILABLE`: The invoice has no currently downloadable PDF artifact. Recovery:
   *   `invoices.get`.
   * - `STORAGE_PRESIGN_ERROR`: The stored document could not be given a download URL.
   *
   * @example Get a short-lived PDF download URL for an invoice
   * ```ts
   * await moreflow.invoicesDownloadUrlGet({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesDownloadUrlGet(
    input?: InvoicesContractMap["invoices.downloadUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.downloadUrl.get"]['output']>;

  /**
   * Get invoices e invoice.
   *
   * Every issued invoice PDF is a ZUGFeRD / Factur-X hybrid that embeds its EN 16931 CII XML
   * (XRechnung when the client has a buyer reference). This returns that XML unchanged with its
   * profile and a file name, for public-sector portals and accounting systems that take the XML on
   * its own. Fails with INVOICE_FILE_UNAVAILABLE when the invoice has no stored PDF or its PDF
   * carries no XML; regenerate the invoice in the moreflow web app to embed one.
   *
   * Operation `invoices.eInvoice.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVOICE_FILE_UNAVAILABLE`: The invoice has no currently downloadable PDF artifact. Recovery:
   *   `invoices.get`.
   *
   * @example Download the XRechnung of an invoice
   * ```ts
   * await moreflow.invoicesEInvoiceGet({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesEInvoiceGet(
    input: InvoicesContractMap["invoices.eInvoice.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.eInvoice.get"]['output']>;

  /**
   * Get invoices e invoice readiness.
   *
   * Every invoice is an EN 16931 e-invoice (ZUGFeRD, or XRechnung when the client has a buyer
   * reference). This read-only check applies the same rules invoices.create enforces: seller name,
   * address and VAT ID or tax number; buyer name and, for business buyers, address; XRechnung
   * contact data; the VAT ID of an EU business billed at 0 %. Each issue names the missing fields;
   * fix buyer issues with clients.update and seller issues with account.company.update. Non-blocking
   * issues (an IBAN for a due invoice) do not stop invoices.create.
   *
   * Operation `invoices.eInvoiceReadiness.get` (query, stable, contract v2).
   *
   * @example Check a client before invoicing
   * ```ts
   * await moreflow.invoicesEInvoiceReadinessGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   items: [
   *     {
   *       taxRateBps: 1900
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesEInvoiceReadinessGet(
    input: InvoicesContractMap["invoices.eInvoiceReadiness.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.eInvoiceReadiness.get"]['output']>;

  /**
   * Create invoices email send.
   *
   * Emails the invoice PDF to the client and a copy to the account owner. The client copy goes to
   * recipient.contactPointId when given (one of the client's saved emails; free-form addresses are
   * rejected with RECIPIENT_NOT_ON_CLIENT, recovery clients.contactPoints.create), otherwise to the
   * client's first billing-labelled email, else the primary. The client copy carries the invoice's
   * ccEmails as CC recipients (ccEmails in the input overrides them for this send; an address equal
   * to the recipient is left out). Automatic invoice emails use the same default rules. The address
   * used is recorded as invoice.sentToEmail and the CC recipients on the delivery record.
   *
   * Operation `invoices.emailSends.create` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `invoices.get`.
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
   * - `CONFIGURATION_ERROR`: A required document or delivery adapter is not configured.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   *
   * @example Email an invoice to the default address
   * ```ts
   * await moreflow.invoicesEmailSendsCreate({
   *   invoiceId: "8d2e4f6a-1c3b-4a7e-9f05-6b8c2d4e1a93"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesEmailSendsCreate(
    input: InvoicesContractMap["invoices.emailSends.create"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.emailSends.create"]['output']>;

  /**
   * Get invoice.
   *
   * Loads one invoice of the account by invoiceId, with the same item shape as invoices.list (client
   * name and email, hasFile, and the capabilities that gate download, send, mark-sent, mark-paid,
   * cancel and refund). Also returns the payment ledger rows linked to the invoice and the public
   * pay link of an existing active short link, or null when none exists. Read-only: it never creates
   * a payment link. Returns NOT_FOUND with a recovery to invoices.list when the invoice is missing
   * or belongs to another account.
   *
   * Operation `invoices.get` (query, stable, contract v1).
   *
   * @example Read an invoice before deciding whether it can be emailed
   * ```ts
   * await moreflow.invoicesGet({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesGet(
    input: InvoicesContractMap["invoices.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.get"]['output']>;

  /**
   * List invoices.
   *
   * Returns a cursor page of invoices (default invoiceNumber desc) with status, amounts and due
   * dates, plus total on the first page (later pages skip the count unless includeTotal is true).
   * Filter by clientId, contractId, statuses, a dueStartAt (inclusive)/dueEndAt (exclusive) due-date
   * window, a createdStartAt (inclusive)/createdEndAt (exclusive) creation window and query (invoice
   * number, client name, company or email). Pass page.nextCursor as cursor for the next page; a
   * stale cursor fails with INVALID_CURSOR. Use invoices.get for one invoice and
   * invoices.downloadUrl.get for its PDF.
   *
   * Operation `invoices.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("invoices.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `invoices.list`.
   *
   * @example List sent invoices for a client
   * ```ts
   * await moreflow.invoicesList({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   statuses: [
   *     "sent"
   *   ],
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesList(
    input?: InvoicesContractMap["invoices.list"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.list"]['output']>;

  /**
   * List invoices overdue.
   *
   * Returns a cursor page of up to limit (default 25, max 100) collectible invoices whose dueAt is
   * before now: status sent or overdue, and not tied to a cancelled or settled contract, oldest due
   * date first, with totalCount across all of them. dueStartAt keeps only invoices due after that
   * instant; clientId and contractId narrow to one client or contract. Pass nextCursor as cursor for
   * the next page; a stale cursor fails with INVALID_CURSOR. invoices.paymentReminders.get shows the
   * reminders already sent for one invoice.
   *
   * Operation `invoices.overdue.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("invoices.overdue.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `invoices.overdue.list`.
   *
   * @example Top overdue invoices
   * ```ts
   * await moreflow.invoicesOverdueList({
   *   limit: 10
   * });
   * ```
   *
   * @example Overdue since November
   * ```ts
   * await moreflow.invoicesOverdueList({
   *   limit: 25,
   *   dueStartAt: "2026-11-01T00:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesOverdueList(
    input?: InvoicesContractMap["invoices.overdue.list"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.overdue.list"]['output']>;

  /**
   * Pay invoice.
   *
   * Marks a sent or overdue invoice as paid after a payment that arrived outside moreflow (for
   * example a bank transfer), writes the succeeded settlement row in the payment ledger, records the
   * conversion event and dispatches the payment-received automation trigger. Calling it again for an
   * already paid invoice is a safe convergence retry that repairs a missing ledger row, conversion
   * event or automation dispatch. Requires billing membership and always requires confirmation;
   * status changes are not undone automatically.
   *
   * Operation `invoices.pay` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `invoices.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Mark an invoice as paid after a bank transfer arrived
   * ```ts
   * await moreflow.invoicesPay({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesPay(
    input: InvoicesContractMap["invoices.pay"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.pay"]['output']>;

  /**
   * Get invoices payment reminder.
   *
   * Returns the current reminder stage of one invoice and every payment reminder and payment warning
   * sent for it, with channel and date, plus any dunning level, fee and default interest. Read-only;
   * use it before chasing an overdue invoice so the client is not reminded twice.
   *
   * Operation `invoices.paymentReminders.get` (query, beta, contract v2).
   *
   * @example Typical request
   * ```ts
   * await moreflow.invoicesPaymentRemindersGet({
   *   invoiceId: "a1b2c3d4-e5f6-4a7b-8c9d-00000000010d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesPaymentRemindersGet(
    input: InvoicesContractMap["invoices.paymentReminders.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.paymentReminders.get"]['output']>;

  /**
   * Create invoices PDF.
   *
   * Re-renders and stores the PDF (including embedded ZUGFeRD / Factur-X XML) for an invoice
   * identified by invoiceId or contractId without altering the invoice number or financial totals.
   *
   * Operation `invoices.pdf.create` (mutation, beta, contract v3).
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
   *
   * @example example
   * ```ts
   * await moreflow.invoicesPdfCreate({
   *   invoiceId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesPdfCreate(
    input?: InvoicesContractMap["invoices.pdf.create"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.pdf.create"]['output']>;

  /**
   * Send invoice.
   *
   * Moves a draft invoice to sent and publishes an operation event that downstream automations
   * consume. It does not deliver anything; email the invoice with invoices.emailSends.create. Fails
   * with INVALID_STATE unless the invoice is a draft. Requires billing membership and always
   * requires confirmation; status changes are not undone automatically.
   *
   * Operation `invoices.send` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `invoices.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Mark a draft invoice as sent
   * ```ts
   * await moreflow.invoicesSend({
   *   invoiceId: "5b8e3d1c-7f2a-4c9e-8d6b-0a4f1e2c3b57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesSend(
    input: InvoicesContractMap["invoices.send"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.send"]['output']>;

  /**
   * Get invoices summary.
   *
   * Takes the same filters as invoices.list (clientId, statuses, createdStartAt/createdEndAt on
   * createdAt, query) and returns the matched count, gross/net volume per currency, a per-status
   * breakdown, status facet counts that ignore the statuses filter, and the unfiltered account
   * total. Cancellation invoices and credit notes subtract. Drafts, and cancelled invoices together
   * with their cancellation documents, count toward matched.count but not toward matched.totals
   * unless statuses includes draft or cancelled respectively; refund credit notes on paid or
   * refunded invoices keep subtracting. Read-only.
   *
   * Operation `invoices.summary.get` (query, stable, contract v1).
   *
   * @example Unpaid and overdue volume in Q3
   * ```ts
   * await moreflow.invoicesSummaryGet({
   *   statuses: [
   *     "sent",
   *     "overdue"
   *   ],
   *   createdStartAt: "2026-07-01T00:00:00.000Z",
   *   createdEndAt: "2026-10-01T00:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesSummaryGet(
    input?: InvoicesContractMap["invoices.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.summary.get"]['output']>;

  /**
   * Preview invoices totals.
   *
   * Computes the gross amount per unit (unit net plus VAT, rounded to the cent), line net, VAT and
   * gross, the VAT breakdown grouped by rate with the VAT computed once per rate on the summed net
   * (EN 16931 BR-CO-17), and the invoice totals (net plus the per-rate VAT) from line items given as
   * unit net cents and VAT percentages. Read-only: it never reserves an invoice number or writes a
   * row. The returned items are in the stored invoice shape, so passing them to invoices.create with
   * the same currency stores the same totals.
   *
   * Operation `invoices.totals.preview` (query, stable, contract v1).
   *
   * @example Preview a consulting invoice with 19 and 7 percent VAT
   * ```ts
   * await moreflow.invoicesTotalsPreview({
   *   currency: "EUR",
   *   items: [
   *     {
   *       name: "Beratungspaket September",
   *       quantity: 1,
   *       unitNetCents: 250000,
   *       vatPercentage: 19
   *     },
   *     {
   *       name: "Fachbuch",
   *       quantity: 2,
   *       unitNetCents: 1000,
   *       vatPercentage: 7
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  invoicesTotalsPreview(
    input: InvoicesContractMap["invoices.totals.preview"]['input'],
    options?: RequestOptions
  ): Promise<InvoicesContractMap["invoices.totals.preview"]['output']>;
}

export const invoicesMethodEntries: ReadonlyArray<readonly [method: string, operationId: InvoicesOperationId]> = [
  ["invoicesCancel", "invoices.cancel"],
  ["invoicesCreate", "invoices.create"],
  ["invoicesDatevExportGet", "invoices.datevExport.get"],
  ["invoicesDownloadUrlGet", "invoices.downloadUrl.get"],
  ["invoicesEInvoiceGet", "invoices.eInvoice.get"],
  ["invoicesEInvoiceReadinessGet", "invoices.eInvoiceReadiness.get"],
  ["invoicesEmailSendsCreate", "invoices.emailSends.create"],
  ["invoicesGet", "invoices.get"],
  ["invoicesList", "invoices.list"],
  ["invoicesOverdueList", "invoices.overdue.list"],
  ["invoicesPay", "invoices.pay"],
  ["invoicesPaymentRemindersGet", "invoices.paymentReminders.get"],
  ["invoicesPdfCreate", "invoices.pdf.create"],
  ["invoicesSend", "invoices.send"],
  ["invoicesSummaryGet", "invoices.summary.get"],
  ["invoicesTotalsPreview", "invoices.totals.preview"],
];

export function createInvoicesModuleClient(invoker: OperationInvoker): InvoicesModuleClient {
  return {
    cancel(input, options) {
      return invoker.invokeOperation("invoices.cancel", input, options) as Promise<InvoicesContractMap["invoices.cancel"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("invoices.create", input, options) as Promise<InvoicesContractMap["invoices.create"]['output']>;
    },
    datevExportGet(input, options) {
      return invoker.invokeOperation("invoices.datevExport.get", input, options) as Promise<InvoicesContractMap["invoices.datevExport.get"]['output']>;
    },
    downloadUrlGet(input = {}, options) {
      return invoker.invokeOperation("invoices.downloadUrl.get", input, options) as Promise<InvoicesContractMap["invoices.downloadUrl.get"]['output']>;
    },
    eInvoiceGet(input, options) {
      return invoker.invokeOperation("invoices.eInvoice.get", input, options) as Promise<InvoicesContractMap["invoices.eInvoice.get"]['output']>;
    },
    eInvoiceReadinessGet(input, options) {
      return invoker.invokeOperation("invoices.eInvoiceReadiness.get", input, options) as Promise<InvoicesContractMap["invoices.eInvoiceReadiness.get"]['output']>;
    },
    emailSendsCreate(input, options) {
      return invoker.invokeOperation("invoices.emailSends.create", input, options) as Promise<InvoicesContractMap["invoices.emailSends.create"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("invoices.get", input, options) as Promise<InvoicesContractMap["invoices.get"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("invoices.list", input, options) as Promise<InvoicesContractMap["invoices.list"]['output']>;
    },
    overdueList(input = {}, options) {
      return invoker.invokeOperation("invoices.overdue.list", input, options) as Promise<InvoicesContractMap["invoices.overdue.list"]['output']>;
    },
    pay(input, options) {
      return invoker.invokeOperation("invoices.pay", input, options) as Promise<InvoicesContractMap["invoices.pay"]['output']>;
    },
    paymentRemindersGet(input, options) {
      return invoker.invokeOperation("invoices.paymentReminders.get", input, options) as Promise<InvoicesContractMap["invoices.paymentReminders.get"]['output']>;
    },
    pdfCreate(input = {}, options) {
      return invoker.invokeOperation("invoices.pdf.create", input, options) as Promise<InvoicesContractMap["invoices.pdf.create"]['output']>;
    },
    send(input, options) {
      return invoker.invokeOperation("invoices.send", input, options) as Promise<InvoicesContractMap["invoices.send"]['output']>;
    },
    summaryGet(input = {}, options) {
      return invoker.invokeOperation("invoices.summary.get", input, options) as Promise<InvoicesContractMap["invoices.summary.get"]['output']>;
    },
    totalsPreview(input, options) {
      return invoker.invokeOperation("invoices.totals.preview", input, options) as Promise<InvoicesContractMap["invoices.totals.preview"]['output']>;
    },
  };
}
