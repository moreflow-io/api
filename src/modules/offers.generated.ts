// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, OffersAcceptOutputAcceptedSnapshot, OffersCancelOutput, OffersCreateInputContent, OffersGetOutputTracking, OffersRevisionsCreateInput } from '../shared-types.generated.js';

export type OffersContractMap = {
  "offers.accept": {
    input: { offerId: string; acceptedBy: string; acceptanceChannel: ("verbal") | ("phone") | ("in_person") | ("email") | ("written") | ("other"); note?: string | undefined; selectedOptionIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; status: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled"); title: string; workflow: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment"); currency: string; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; latestVersionId: (string) | (null); acceptedVersionId: (string) | (null); acceptedSnapshot: OffersAcceptOutputAcceptedSnapshot; acceptedOptionIds: Array<string>; dealId: (string) | (null); generatedContractId: (string) | (null); generatedInvoiceId: (string) | (null); generatedPaymentId: (string) | (null); shortLink: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); acceptedAt: (string) | (null); declinedAt: (string) | (null); finalizedAt: (string) | (null); sentToEmail: (string) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; updatedAt: string; latestVersion: ({ id: string; offerId: string; version: number; content: OffersAcceptOutputAcceptedSnapshot; optionIds: Array<string>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; createdAt: string; }) | (null); validUntilAt: (string) | (null); nextStep: ("invoice_payment") | ("offer_payment") | ("contract_signature") | ("completed"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("VALIDATION_ERROR")>;
  };
  "offers.cancel": {
    input: { offerId: string; reason?: string | undefined; } & { confirm?: true | undefined; };
    output: OffersCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "offers.create": {
    input: { clientId: ApiClientId; title: string; workflow: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment"); content: OffersCreateInputContent; totalNetCents?: number | undefined; totalGrossCents?: number | undefined; amountNetCents?: number | undefined; amountGrossCents?: number | undefined; currency?: string | undefined; validUntilAt?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; dealId?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: OffersCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("DEAL_NOT_FOUND") | ("DEAL_ARCHIVED") | ("DEAL_CLIENT_MISMATCH")>;
  };
  "offers.csvExport.get": {
    input: { clientId?: ApiClientId | undefined; dealId?: string | undefined; status?: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled") | undefined; bucket?: ("draft") | ("active") | ("finalized") | undefined; workflow?: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment") | undefined; query?: string | undefined; orderBy?: ("createdAt asc") | ("createdAt desc") | ("updatedAt asc") | ("updatedAt desc") | ("title asc") | ("title desc") | ("amountGrossCents asc") | ("amountGrossCents desc") | undefined; nowAt?: string | undefined; };
    output: { id: "offers_csv_export"; filename: string; contentType: "text/csv;charset=utf-8"; content: string; rowCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "offers.deal.update": {
    input: { offerId: string; dealId: (string) | (null); };
    output: { id: string; recordType: ("contract") | ("offer"); clientId: ApiClientId; dealId: (string) | (null); partner: ({ recordType: ("contract") | ("offer"); id: string; dealId: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("DEAL_NOT_FOUND") | ("FORBIDDEN") | ("DEAL_ARCHIVED") | ("DEAL_CLIENT_MISMATCH") | ("DEAL_LINK_CONFLICT") | ("DEAL_LINK_CHANGED")>;
  };
  "offers.decline": {
    input: { offerId: string; reason?: string | undefined; } & { confirm?: true | undefined; };
    output: OffersCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "offers.duplicate": {
    input: { offerId: string; title?: string | undefined; clientId?: ApiClientId | undefined; } & { confirm?: true | undefined; };
    output: OffersCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "offers.expire": {
    input: { offerId: string; reason?: string | undefined; } & { confirm?: true | undefined; };
    output: OffersCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "offers.get": {
    input: { offerId: string; };
    output: { id: string; clientId: ApiClientId; status: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled"); title: string; workflow: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment"); currency: string; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; latestVersionId: (string) | (null); acceptedVersionId: (string) | (null); acceptedSnapshot: OffersAcceptOutputAcceptedSnapshot; acceptedOptionIds: Array<string>; dealId: (string) | (null); generatedContractId: (string) | (null); generatedInvoiceId: (string) | (null); generatedPaymentId: (string) | (null); shortLink: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); acceptedAt: (string) | (null); declinedAt: (string) | (null); finalizedAt: (string) | (null); sentToEmail: (string) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; updatedAt: string; latestVersion: ({ id: string; offerId: string; version: number; content: OffersAcceptOutputAcceptedSnapshot; optionIds: Array<string>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; createdAt: string; }) | (null); tracking: OffersGetOutputTracking; validUntilAt: (string) | (null); events: Array<{ id: string; offerId: string; eventType: string; actorUserId: (string) | (null); payload: { clientId: (ApiClientId) | (null); workflow: (("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment")) | (null); contractId: (string) | (null); invoiceId: (string) | (null); paymentId: (string) | (null); provider: (string) | (null); providerEventId: (string) | (null); providerPaymentId: (string) | (null); reason: (string) | (null); note: (string) | (null); evidence: ({ ipAddress: (string) | (null); userAgent: (string) | (null); }) | (null); transitionIdentity: (string) | (null); automationDispatch: (string) | (null); versionId: (string) | (null); version: (number) | (null); previousVersion: (number) | (null); previousStatus: (string) | (null); shortLink: (string) | (null); sendIntentId: (string) | (null); emailDelivery: (string) | (null); ipAddress: (string) | (null); userAgent: (string) | (null); selectedOptionIds: Array<string>; acceptanceEvidence: ({ buyer: ({ name: (string) | (null); firstName: (string) | (null); lastName: (string) | (null); email: (string) | (null); company: (string) | (null); phone: (string) | (null); }) | (null); consent: ({ termsAccepted: (boolean) | (null); legalTextVersion: (string) | (null); acceptedAt: (string) | (null); }) | (null); request: ({ ipAddress: (string) | (null); userAgent: (string) | (null); }) | (null); }) | (null); }; requestId: (string) | (null); traceId: (string) | (null); createdAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "offers.list": {
    input: { clientId?: ApiClientId | undefined; dealId?: string | undefined; status?: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled") | undefined; bucket?: ("draft") | ("active") | ("finalized") | undefined; workflow?: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment") | undefined; query?: string | undefined; orderBy?: ("createdAt asc") | ("createdAt desc") | ("updatedAt asc") | ("updatedAt desc") | ("title asc") | ("title desc") | ("amountGrossCents asc") | ("amountGrossCents desc") | undefined; cursor?: string | undefined; nowAt?: string | undefined; include?: Array<("accepted_snapshot") | ("latest_version") | ("metadata") | ("tracking")> | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; clientId: ApiClientId; status: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled"); title: string; workflow: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment"); currency: string; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; latestVersionId: (string) | (null); acceptedVersionId: (string) | (null); acceptedSnapshot: OffersAcceptOutputAcceptedSnapshot; acceptedOptionIds: Array<string>; dealId: (string) | (null); generatedContractId: (string) | (null); generatedInvoiceId: (string) | (null); generatedPaymentId: (string) | (null); shortLink: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); acceptedAt: (string) | (null); declinedAt: (string) | (null); finalizedAt: (string) | (null); sentToEmail: (string) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; updatedAt: string; latestVersion: ({ id: string; offerId: string; version: number; content: OffersAcceptOutputAcceptedSnapshot; optionIds: Array<string>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; createdAt: string; }) | (null); tracking: OffersGetOutputTracking; validUntilAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "offers.preview.get": {
    input: { offerId?: string | undefined; content: OffersCreateInputContent; selectedOptionIds?: Array<string> | undefined; currency?: string | undefined; };
    output: { id: string; amountNetCents: number; amountGrossCents: number; currency: string; selectedItems: Array<{ id: string; productId: (string) | (null); label: string; description: (string) | (null); quantity: number; amountNetCents: number; amountGrossCents: number; taxRateBps: (number) | (null); priceBasis: ("net") | ("gross"); optional: (boolean) | (null); currency: (string) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_INPUT")>;
  };
  "offers.revisions.create": {
    input: OffersRevisionsCreateInput & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; status: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled"); title: string; workflow: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment"); currency: string; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; latestVersionId: (string) | (null); acceptedVersionId: (string) | (null); acceptedSnapshot: OffersAcceptOutputAcceptedSnapshot; acceptedOptionIds: Array<string>; dealId: (string) | (null); generatedContractId: (string) | (null); generatedInvoiceId: (string) | (null); generatedPaymentId: (string) | (null); shortLink: (string) | (null); sentAt: (string) | (null); viewedAt: (string) | (null); acceptedAt: (string) | (null); declinedAt: (string) | (null); finalizedAt: (string) | (null); sentToEmail: (string) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; updatedAt: string; latestVersion: ({ id: string; offerId: string; version: number; content: OffersAcceptOutputAcceptedSnapshot; optionIds: Array<string>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; createdAt: string; }) | (null); validUntilAt: (string) | (null); version: { id: string; version: number; createdAt: string; itemCount: number; currency: string; totalNetCents: number; totalGrossCents: number; }; resendRequired: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "offers.send": {
    input: { offerId: string; resend?: boolean | undefined; recipient?: { contactPointId: string; } | undefined; expectedEmail?: string | undefined; baseUrl?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; status: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled"); title: string; workflow: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment"); currency: string; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; latestVersionId: (string) | (null); acceptedVersionId: (string) | (null); acceptedSnapshot: OffersAcceptOutputAcceptedSnapshot; acceptedOptionIds: Array<string>; dealId: (string) | (null); generatedContractId: (string) | (null); generatedInvoiceId: (string) | (null); generatedPaymentId: (string) | (null); shortLink: string; sentAt: (string) | (null); viewedAt: (string) | (null); acceptedAt: (string) | (null); declinedAt: (string) | (null); finalizedAt: (string) | (null); sentToEmail: (string) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; updatedAt: string; latestVersion: ({ id: string; offerId: string; version: number; content: OffersAcceptOutputAcceptedSnapshot; optionIds: Array<string>; amountNetCents: number; amountGrossCents: number; totalNetCents: number; totalGrossCents: number; currency: string; createdAt: string; }) | (null); validUntilAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("CLIENT_IDENTITY_REQUIRED") | ("CLIENT_QUALIFICATION_REQUIRED") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("PROVIDER_ERROR") | ("OUTBOUND_GOVERNOR_BLOCKED")>;
  };
  "offers.summary.get": {
    input: { fromAt?: string | undefined; toAt?: string | undefined; nowAt?: string | undefined; };
    output: { period: { fromAt: (string) | (null); toAt: (string) | (null); }; activeValueByCurrency: Array<{ currency: string; amountGrossCents: number; count: number; }>; awaitingResponseCount: number; viewedUnacceptedCount: number; expiringSoonCount: number; acceptanceRate: { acceptedCount: number; eligibleCount: number; percentage: (number) | (null); }; medianTimeToAcceptanceHours: (number) | (null); id: "offer_summary"; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_INPUT")>;
  };
  "offers.update": {
    input: OffersRevisionsCreateInput & { confirm?: true | undefined; };
    output: OffersCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "offers.versions.list": {
    input: { offerId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; version: number; createdAt: string; itemCount: number; currency: string; totalNetCents: number; totalGrossCents: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
};

export type OffersOperationId = keyof OffersContractMap;

export const offersOperationIds = [
  "offers.accept",
  "offers.cancel",
  "offers.create",
  "offers.csvExport.get",
  "offers.deal.update",
  "offers.decline",
  "offers.duplicate",
  "offers.expire",
  "offers.get",
  "offers.list",
  "offers.preview.get",
  "offers.revisions.create",
  "offers.send",
  "offers.summary.get",
  "offers.update",
  "offers.versions.list",
] as const satisfies readonly OffersOperationId[];

export const offersOperationMetadata: Readonly<Record<OffersOperationId, PublicApiOperationMetadata>> = {
  "offers.accept": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "offersAccept",
    contractUri: "moreflow://operations/offers.accept/contract",
    outputSchemaUri: "moreflow://operations/offers.accept/output-schema",
    get errors() {
      return declaredErrors("offers.accept", [22,25,1,2,6,7,8,9,10,11,1253,1254,1255,422,423,430,1256]);
    }
  },
  "offers.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "offersCancel",
    contractUri: "moreflow://operations/offers.cancel/contract",
    outputSchemaUri: "moreflow://operations/offers.cancel/output-schema",
    get errors() {
      return declaredErrors("offers.cancel", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1254,1255,430]);
    }
  },
  "offers.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "offersCreate",
    contractUri: "moreflow://operations/offers.create/contract",
    outputSchemaUri: "moreflow://operations/offers.create/output-schema",
    get errors() {
      return declaredErrors("offers.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1254,1255,433,1257,1258]);
    }
  },
  "offers.csvExport.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "offersCsvExportGet",
    contractUri: "moreflow://operations/offers.csvExport.get/contract",
    outputSchemaUri: "moreflow://operations/offers.csvExport.get/output-schema",
    get errors() {
      return declaredErrors("offers.csvExport.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "offers.deal.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "offersDealUpdate",
    contractUri: "moreflow://operations/offers.deal.update/contract",
    outputSchemaUri: "moreflow://operations/offers.deal.update/output-schema",
    get errors() {
      return declaredErrors("offers.deal.update", [22,16,2,3,4,5,6,7,8,9,10,11,1253,438,1259,440,1260,1261,1262]);
    }
  },
  "offers.decline": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "offersDecline",
    contractUri: "moreflow://operations/offers.decline/contract",
    outputSchemaUri: "moreflow://operations/offers.decline/output-schema",
    get errors() {
      return declaredErrors("offers.decline", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1254,1255,430]);
    }
  },
  "offers.duplicate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "offersDuplicate",
    contractUri: "moreflow://operations/offers.duplicate/contract",
    outputSchemaUri: "moreflow://operations/offers.duplicate/output-schema",
    get errors() {
      return declaredErrors("offers.duplicate", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1254,1255]);
    }
  },
  "offers.expire": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "offersExpire",
    contractUri: "moreflow://operations/offers.expire/contract",
    outputSchemaUri: "moreflow://operations/offers.expire/output-schema",
    get errors() {
      return declaredErrors("offers.expire", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1254,1255,430]);
    }
  },
  "offers.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "offersGet",
    contractUri: "moreflow://operations/offers.get/contract",
    outputSchemaUri: "moreflow://operations/offers.get/output-schema",
    get errors() {
      return declaredErrors("offers.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "offers.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "offersList",
    contractUri: "moreflow://operations/offers.list/contract",
    outputSchemaUri: "moreflow://operations/offers.list/output-schema",
    get errors() {
      return declaredErrors("offers.list", [22,25,16,0,2,3,4,7,8,9,10,11,470]);
    }
  },
  "offers.preview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "offersPreviewGet",
    contractUri: "moreflow://operations/offers.preview.get/contract",
    outputSchemaUri: "moreflow://operations/offers.preview.get/output-schema",
    get errors() {
      return declaredErrors("offers.preview.get", [22,25,16,0,2,3,4,7,8,9,10,11,838]);
    }
  },
  "offers.revisions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "offersRevisionsCreate",
    contractUri: "moreflow://operations/offers.revisions.create/contract",
    outputSchemaUri: "moreflow://operations/offers.revisions.create/output-schema",
    get errors() {
      return declaredErrors("offers.revisions.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1254,1255]);
    }
  },
  "offers.send": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "offersSend",
    contractUri: "moreflow://operations/offers.send/contract",
    outputSchemaUri: "moreflow://operations/offers.send/output-schema",
    get errors() {
      return declaredErrors("offers.send", [22,25,16,0,1,2,6,7,8,9,10,11,1254,1255,422,423,1263,1264,425,426,427,428,429]);
    }
  },
  "offers.summary.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "offersSummaryGet",
    contractUri: "moreflow://operations/offers.summary.get/contract",
    outputSchemaUri: "moreflow://operations/offers.summary.get/output-schema",
    get errors() {
      return declaredErrors("offers.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11,838]);
    }
  },
  "offers.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "offersUpdate",
    contractUri: "moreflow://operations/offers.update/contract",
    outputSchemaUri: "moreflow://operations/offers.update/output-schema",
    get errors() {
      return declaredErrors("offers.update", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1254,1255]);
    }
  },
  "offers.versions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "offersVersionsList",
    contractUri: "moreflow://operations/offers.versions.list/contract",
    outputSchemaUri: "moreflow://operations/offers.versions.list/output-schema",
    get errors() {
      return declaredErrors("offers.versions.list", [22,25,16,0,2,3,4,7,8,9,10,11,1265]);
    }
  },
};

/** `client.offers` and `createOffersClient()`: methods named without the `offers` prefix. */
export interface OffersModuleClient {
  /**
   * Accept offer.
   *
   * Marks a sent or viewed offer as accepted on behalf of the client after they agreed by phone, in
   * a meeting, or in writing. acceptedBy, acceptanceChannel and note are stored as acceptance
   * evidence together with the recording member; the accepted version and totals are frozen as in
   * the public acceptance. The offer workflow then continues exactly as after a shortlink
   * acceptance: invoice_before_payment creates the invoice, contract_before_payment creates the
   * contract for signature. Requires an idempotency key and confirmation; replaying an accepted
   * offer returns the same result. Use offers.decline to record a refusal.
   *
   * Operation `offers.accept` (mutation, beta, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Record a verbal acceptance from a phone call
   * ```ts
   * await moreflow.offers.accept({
   *   offerId: "f2cbb1bc-73fb-4d35-8580-20c37bbb39d8",
   *   acceptedBy: "Lena Fischer",
   *   acceptanceChannel: "phone",
   *   note: "Confirmed the Q4 coaching package on the call on 15 September."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accept(
    input: OffersContractMap["offers.accept"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.accept"]['output']>;

  /**
   * Cancel offer.
   *
   * Moves a draft, sent or viewed offer, or an accepted one that has not yet produced a contract,
   * invoice or payment, to cancelled and records the optional reason; repeating it on a cancelled
   * offer returns the offer unchanged. Any other state fails with INVALID_STATE (recovery
   * offers.get); an offer that expired meanwhile fails with CONFLICT (recovery offers.expire).
   *
   * Operation `offers.cancel` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Cancel an offer
   * ```ts
   * await moreflow.offers.cancel({
   *   offerId: "2543d28b-c189-41e3-a273-4ad48701f2cf",
   *   reason: "Client chose a different package."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  cancel(
    input: OffersContractMap["offers.cancel"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.cancel"]['output']>;

  /**
   * Create offer.
   *
   * Creates a draft offer for clientId (an existing CRM client, else NOT_FOUND with recovery
   * clients.list) with title, workflow (invoice_before_payment, payment_before_invoice or
   * contract_before_payment), content.lineItems priced in integer cents and optional validUntilAt.
   * With line items the totals are computed from the non-optional lines; every line currency must
   * equal the offer currency (default EUR). dealId links a deal; omitted, the client's only open
   * deal is used. Nothing is sent: read back with offers.get, edit with offers.update and send with
   * offers.send.
   *
   * Operation `offers.create` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `DEAL_NOT_FOUND`: The explicit dealId does not name a deal of this account. Recovery:
   *   `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before an offer is linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The explicit dealId belongs to a different client than the offer; pass a
   *   deal of the same client, or null to create the offer unlinked. Recovery: `deals.list`.
   *
   * @example Create a coaching offer draft for a client
   * ```ts
   * await moreflow.offers.create({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   title: "Vertriebscoaching Q4 2026",
   *   workflow: "invoice_before_payment",
   *   currency: "EUR",
   *   validUntilAt: "2026-10-14T23:59:59.000Z",
   *   content: {
   *     sections: [
   *       {
   *         type: "intro",
   *         heading: "Ihr individuelles Coaching-Angebot"
   *       }
   *     ],
   *     lineItems: [
   *       {
   *         id: "line-coaching-q4",
   *         label: "Vertriebscoaching Q4 2026",
   *         description: "12 Wochen Intensivbegleitung inkl. wöchentlichem 1:1 Call",
   *         quantity: 1,
   *         amountNetCents: 250000,
   *         amountGrossCents: 297500,
   *         taxRateBps: 1900,
   *         priceBasis: "net",
   *         optional: false,
   *         currency: "EUR"
   *       }
   *     ],
   *     terms: "Zahlbar innerhalb von 14 Tagen nach Annahme.",
   *     ctaText: "Angebot verbindlich annehmen"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: OffersContractMap["offers.create"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.create"]['output']>;

  /**
   * Get offers CSV export.
   *
   * Returns { filename, contentType, content, rowCount } with one CSV row per matching offer
   * (reference, title, client, status, workflow, gross cents, currency and lifecycle dates), all
   * pages included. Takes the offers.list filters: clientId, status, bucket (draft, active,
   * finalized), workflow, query and orderBy (default updatedAt desc).
   *
   * Operation `offers.csvExport.get` (query, beta, contract v3).
   *
   * @example Export all offers
   * ```ts
   * await moreflow.offers.csvExportGet({});
   * ```
   *
   * @example Export accepted offers of one client
   * ```ts
   * await moreflow.offers.csvExportGet({
   *   clientId: "2f8b6d4e-9a1c-4e37-b5f2-8c0d3a7e1b69",
   *   status: "accepted"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  csvExportGet(
    input?: OffersContractMap["offers.csvExport.get"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.csvExport.get"]['output']>;

  /**
   * Link offer to deal.
   *
   * Sets the deal an offer belongs to. The deal must be a live deal of the offer’s client, and the
   * caller needs the deal edit capability (on the deal it leaves when unlinking). The contract the
   * offer generated is linked together with it, and a contract the offer generates later inherits
   * the link. The offer’s generated invoice and payment follow the offer. An offer linked to another
   * deal returns DEAL_LINK_CONFLICT: unlink it with dealId null first. The deal stage and outcome
   * never change.
   *
   * Operation `offers.deal.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before records are linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The deal belongs to a different client than the offer. Recovery:
   *   `deals.list`.
   * - `DEAL_LINK_CONFLICT`: The offer or its offer workflow is linked to another deal; unlink it
   *   first. Recovery: `offers.deal.update`.
   * - `DEAL_LINK_CHANGED`: The link or the deal changed concurrently; retry the update. Recovery:
   *   `offers.deal.update`.
   *
   * @example Link an offer to its deal
   * ```ts
   * await moreflow.offers.dealUpdate({
   *   offerId: "8d2f4b6a-1c3e-4f5a-9b7d-2e4f6a8c0b1d",
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealUpdate(
    input: OffersContractMap["offers.deal.update"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.deal.update"]['output']>;

  /**
   * Decline offer.
   *
   * Moves a sent or viewed offer to declined, records the optional reason, publishes the
   * offer.declined webhook and starts offer_declined automations; repeating it on a declined offer
   * returns the offer unchanged. Drafts, finalized and other closed offers fail with INVALID_STATE
   * (recovery offers.get). AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE means the decline was saved but
   * automations could not start.
   *
   * Operation `offers.decline` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Record a client decline of an offer
   * ```ts
   * await moreflow.offers.decline({
   *   offerId: "2543d28b-c189-41e3-a273-4ad48701f2cf",
   *   reason: "Budget not approved."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  decline(
    input: OffersContractMap["offers.decline"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.decline"]['output']>;

  /**
   * Duplicate offer.
   *
   * Copies offerId's latest content, line items, totals, currency, workflow and validity into a new
   * draft titled title (default '<title> (copy)') for clientId (default the source client; another
   * client must exist, else NOT_FOUND). Returns the created draft offer; the source is unchanged and
   * the copy records duplicatedFromOfferId. Requires an Idempotency-Key; a repeated key returns the
   * same draft. Edit the copy with offers.update and send it with offers.send.
   *
   * Operation `offers.duplicate` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `offers.get`.
   *
   * @example Duplicate an offer
   * ```ts
   * await moreflow.offers.duplicate({
   *   offerId: "7e3a9c15-2b8d-4f06-a4e1-9d6c3b0f5a27"
   * });
   * ```
   *
   * @example Reuse an offer for another client
   * ```ts
   * await moreflow.offers.duplicate({
   *   offerId: "7e3a9c15-2b8d-4f06-a4e1-9d6c3b0f5a27",
   *   clientId: "2f8b6d4e-9a1c-4e37-b5f2-8c0d3a7e1b69",
   *   title: "Coaching-Paket Q1 2027"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  duplicate(
    input: OffersContractMap["offers.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.duplicate"]['output']>;

  /**
   * Expire offer.
   *
   * Moves a sent or viewed offer to expired now, records the optional reason and publishes the
   * offer.expired webhook and starts offer_expired automations, as reaching the validity date would.
   * Other states fail with INVALID_STATE (recovery offers.get); an offer that changed meanwhile
   * fails with CONFLICT, so read it again with offers.get. To withdraw a draft use offers.cancel
   * instead.
   *
   * Operation `offers.expire` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Expire an offer now
   * ```ts
   * await moreflow.offers.expire({
   *   offerId: "2543d28b-c189-41e3-a273-4ad48701f2cf",
   *   reason: "Campaign ended."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  expire(
    input: OffersContractMap["offers.expire"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.expire"]['output']>;

  /**
   * Get offer.
   *
   * Returns one offer of the account with its latest version (line items, totals, validity), client,
   * status and tracking data, plus its audit event history. An unknown or other-account offerId
   * fails with NOT_FOUND; find offers with offers.list.
   *
   * Operation `offers.get` (query, stable, contract v1).
   *
   * @example Read an offer with its latest version and sent event
   * ```ts
   * await moreflow.offers.get({
   *   offerId: "f2cbb1bc-73fb-4d35-8580-20c37bbb39d8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: OffersContractMap["offers.get"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.get"]['output']>;

  /**
   * List offers.
   *
   * Returns a cursor-paginated page of the account offers with status, totals, client and tracking
   * data, filterable by client, deal, status, bucket, workflow and a text query matched against
   * offer and client details. Sorted by updatedAt desc unless orderBy says otherwise; load one offer
   * with offers.get.
   *
   * Operation `offers.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("offers.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `offers.list`.
   *
   * @example List sent offers for a client
   * ```ts
   * await moreflow.offers.list({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   status: "sent",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: OffersContractMap["offers.list"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.list"]['output']>;

  /**
   * Get offers preview.
   *
   * Calculates the net and gross totals and the selected line items for proposed offer content and
   * selected option ids, in the given currency (default EUR). Nothing is saved; use offers.create or
   * offers.update to store the offer.
   *
   * Operation `offers.preview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The requested summary period does not end after it starts. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Totals with an optional add-on selected
   * ```ts
   * await moreflow.offers.previewGet({
   *   content: {
   *     lineItems: [
   *       {
   *         id: "coaching",
   *         label: "1:1 Coaching (10 Sitzungen)",
   *         amountNetCents: 150000,
   *         amountGrossCents: 178500,
   *         taxRateBps: 1900
   *       },
   *       {
   *         id: "workbook",
   *         label: "Workbook",
   *         amountNetCents: 4900,
   *         amountGrossCents: 5831,
   *         taxRateBps: 1900,
   *         optional: true
   *       }
   *     ]
   *   },
   *   selectedOptionIds: [
   *     "workbook"
   *   ],
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  previewGet(
    input: OffersContractMap["offers.preview.get"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.preview.get"]['output']>;

  /**
   * Create offers revision.
   *
   * Creates the next version of a sent or viewed offer the client has not answered, from the same
   * edit fields as offers.updateDraft. Accepted, declined, cancelled and expired offers are
   * rejected. The offer returns to sent, so the revised version goes out through offers.send with
   * resend.
   *
   * Operation `offers.revisions.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `offers.get`.
   *
   * @example Raise the price of a sent offer
   * ```ts
   * await moreflow.offers.revisionsCreate({
   *   offerId: "5d1e7a2b-9c3f-4e8a-8b6d-2f4a1c9e7b30",
   *   totalNetCents: 12000,
   *   totalGrossCents: 14280
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  revisionsCreate(
    input: OffersContractMap["offers.revisions.create"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.revisions.create"]['output']>;

  /**
   * Send offer.
   *
   * Sends a draft offer (or resends a sent one with resend: true) by email and creates its public
   * acceptance shortlink. The email goes to recipient.contactPointId when given (one of the client's
   * saved emails; free-form addresses are rejected with RECIPIENT_NOT_ON_CLIENT, recovery
   * clients.contactPoints.create), otherwise to the client's primary email; the address used is
   * returned as offer.sentToEmail. The client record is not changed. Requires confirmation; the
   * email cannot be recalled.
   *
   * Operation `offers.send` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `CLIENT_IDENTITY_REQUIRED`: The offer client is missing the business identity required for
   *   delivery. Recovery: `clients.update`.
   * - `CLIENT_QUALIFICATION_REQUIRED`: The offer client has not satisfied the required qualification.
   *   Recovery: `clients.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   *
   * @example Send a draft offer to the client primary email
   * ```ts
   * await moreflow.offers.send({
   *   offerId: "f2cbb1bc-73fb-4d35-8580-20c37bbb39d8",
   *   resend: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  send(
    input: OffersContractMap["offers.send"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.send"]['output']>;

  /**
   * Get offers summary.
   *
   * Returns the open offer value per currency, the counts awaiting a response, viewed but not
   * accepted and expiring soon, the acceptance rate and the median time to acceptance for offers
   * created in the optional fromAt/toAt period. Without a period it covers all offers; fromAt must
   * be before toAt, otherwise it fails with INVALID_INPUT.
   *
   * Operation `offers.summary.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The requested summary period does not end after it starts. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Summarize the authorized account offer pipeline for an explicit period.
   * ```ts
   * await moreflow.offers.summaryGet({
   *   fromAt: "2026-11-18T09:30:00.000Z",
   *   toAt: "2026-11-18T09:30:00.000Z",
   *   nowAt: "2026-11-18T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  summaryGet(
    input?: OffersContractMap["offers.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.summary.get"]['output']>;

  /**
   * Update offer.
   *
   * Patches offerId while it is a draft: title, workflow, currency, validUntilAt (null clears it),
   * and content and metadata as JSON merge patches (objects merge, arrays such as lineItems replace,
   * null removes a key). Totals are recomputed from the merged line items. A non-draft offer fails
   * with INVALID_STATE (create a revised offer in the moreflow web app); a concurrent edit fails
   * with CONFLICT, so read offers.get and retry.
   *
   * Operation `offers.update` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   *
   * @example Rename a draft offer before sending
   * ```ts
   * await moreflow.offers.update({
   *   offerId: "f2cbb1bc-73fb-4d35-8580-20c37bbb39d8",
   *   title: "Vertriebscoaching Q4 2026 (erweitert)"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  update(
    input: OffersContractMap["offers.update"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.update"]['output']>;

  /**
   * List offers versions.
   *
   * Returns every stored version of one offer, newest first, with its item count and totals.
   * Read-only; the offer must belong to the tenant account.
   *
   * Operation `offers.versions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("offers.versions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `offers.versions.list`.
   *
   * @example Show the revision history of an offer
   * ```ts
   * await moreflow.offers.versionsList({
   *   offerId: "5d1e7a2b-9c3f-4e8a-8b6d-2f4a1c9e7b30"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  versionsList(
    input: OffersContractMap["offers.versions.list"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.versions.list"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface OffersFlatMethods {
  /**
   * Accept offer.
   *
   * Marks a sent or viewed offer as accepted on behalf of the client after they agreed by phone, in
   * a meeting, or in writing. acceptedBy, acceptanceChannel and note are stored as acceptance
   * evidence together with the recording member; the accepted version and totals are frozen as in
   * the public acceptance. The offer workflow then continues exactly as after a shortlink
   * acceptance: invoice_before_payment creates the invoice, contract_before_payment creates the
   * contract for signature. Requires an idempotency key and confirmation; replaying an accepted
   * offer returns the same result. Use offers.decline to record a refusal.
   *
   * Operation `offers.accept` (mutation, beta, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Record a verbal acceptance from a phone call
   * ```ts
   * await moreflow.offersAccept({
   *   offerId: "f2cbb1bc-73fb-4d35-8580-20c37bbb39d8",
   *   acceptedBy: "Lena Fischer",
   *   acceptanceChannel: "phone",
   *   note: "Confirmed the Q4 coaching package on the call on 15 September."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersAccept(
    input: OffersContractMap["offers.accept"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.accept"]['output']>;

  /**
   * Cancel offer.
   *
   * Moves a draft, sent or viewed offer, or an accepted one that has not yet produced a contract,
   * invoice or payment, to cancelled and records the optional reason; repeating it on a cancelled
   * offer returns the offer unchanged. Any other state fails with INVALID_STATE (recovery
   * offers.get); an offer that expired meanwhile fails with CONFLICT (recovery offers.expire).
   *
   * Operation `offers.cancel` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Cancel an offer
   * ```ts
   * await moreflow.offersCancel({
   *   offerId: "2543d28b-c189-41e3-a273-4ad48701f2cf",
   *   reason: "Client chose a different package."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersCancel(
    input: OffersContractMap["offers.cancel"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.cancel"]['output']>;

  /**
   * Create offer.
   *
   * Creates a draft offer for clientId (an existing CRM client, else NOT_FOUND with recovery
   * clients.list) with title, workflow (invoice_before_payment, payment_before_invoice or
   * contract_before_payment), content.lineItems priced in integer cents and optional validUntilAt.
   * With line items the totals are computed from the non-optional lines; every line currency must
   * equal the offer currency (default EUR). dealId links a deal; omitted, the client's only open
   * deal is used. Nothing is sent: read back with offers.get, edit with offers.update and send with
   * offers.send.
   *
   * Operation `offers.create` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `DEAL_NOT_FOUND`: The explicit dealId does not name a deal of this account. Recovery:
   *   `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before an offer is linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The explicit dealId belongs to a different client than the offer; pass a
   *   deal of the same client, or null to create the offer unlinked. Recovery: `deals.list`.
   *
   * @example Create a coaching offer draft for a client
   * ```ts
   * await moreflow.offersCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   title: "Vertriebscoaching Q4 2026",
   *   workflow: "invoice_before_payment",
   *   currency: "EUR",
   *   validUntilAt: "2026-10-14T23:59:59.000Z",
   *   content: {
   *     sections: [
   *       {
   *         type: "intro",
   *         heading: "Ihr individuelles Coaching-Angebot"
   *       }
   *     ],
   *     lineItems: [
   *       {
   *         id: "line-coaching-q4",
   *         label: "Vertriebscoaching Q4 2026",
   *         description: "12 Wochen Intensivbegleitung inkl. wöchentlichem 1:1 Call",
   *         quantity: 1,
   *         amountNetCents: 250000,
   *         amountGrossCents: 297500,
   *         taxRateBps: 1900,
   *         priceBasis: "net",
   *         optional: false,
   *         currency: "EUR"
   *       }
   *     ],
   *     terms: "Zahlbar innerhalb von 14 Tagen nach Annahme.",
   *     ctaText: "Angebot verbindlich annehmen"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersCreate(
    input: OffersContractMap["offers.create"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.create"]['output']>;

  /**
   * Get offers CSV export.
   *
   * Returns { filename, contentType, content, rowCount } with one CSV row per matching offer
   * (reference, title, client, status, workflow, gross cents, currency and lifecycle dates), all
   * pages included. Takes the offers.list filters: clientId, status, bucket (draft, active,
   * finalized), workflow, query and orderBy (default updatedAt desc).
   *
   * Operation `offers.csvExport.get` (query, beta, contract v3).
   *
   * @example Export all offers
   * ```ts
   * await moreflow.offersCsvExportGet({});
   * ```
   *
   * @example Export accepted offers of one client
   * ```ts
   * await moreflow.offersCsvExportGet({
   *   clientId: "2f8b6d4e-9a1c-4e37-b5f2-8c0d3a7e1b69",
   *   status: "accepted"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersCsvExportGet(
    input?: OffersContractMap["offers.csvExport.get"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.csvExport.get"]['output']>;

  /**
   * Link offer to deal.
   *
   * Sets the deal an offer belongs to. The deal must be a live deal of the offer’s client, and the
   * caller needs the deal edit capability (on the deal it leaves when unlinking). The contract the
   * offer generated is linked together with it, and a contract the offer generates later inherits
   * the link. The offer’s generated invoice and payment follow the offer. An offer linked to another
   * deal returns DEAL_LINK_CONFLICT: unlink it with dealId null first. The deal stage and outcome
   * never change.
   *
   * Operation `offers.deal.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before records are linked to it. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_CLIENT_MISMATCH`: The deal belongs to a different client than the offer. Recovery:
   *   `deals.list`.
   * - `DEAL_LINK_CONFLICT`: The offer or its offer workflow is linked to another deal; unlink it
   *   first. Recovery: `offers.deal.update`.
   * - `DEAL_LINK_CHANGED`: The link or the deal changed concurrently; retry the update. Recovery:
   *   `offers.deal.update`.
   *
   * @example Link an offer to its deal
   * ```ts
   * await moreflow.offersDealUpdate({
   *   offerId: "8d2f4b6a-1c3e-4f5a-9b7d-2e4f6a8c0b1d",
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersDealUpdate(
    input: OffersContractMap["offers.deal.update"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.deal.update"]['output']>;

  /**
   * Decline offer.
   *
   * Moves a sent or viewed offer to declined, records the optional reason, publishes the
   * offer.declined webhook and starts offer_declined automations; repeating it on a declined offer
   * returns the offer unchanged. Drafts, finalized and other closed offers fail with INVALID_STATE
   * (recovery offers.get). AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE means the decline was saved but
   * automations could not start.
   *
   * Operation `offers.decline` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Record a client decline of an offer
   * ```ts
   * await moreflow.offersDecline({
   *   offerId: "2543d28b-c189-41e3-a273-4ad48701f2cf",
   *   reason: "Budget not approved."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersDecline(
    input: OffersContractMap["offers.decline"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.decline"]['output']>;

  /**
   * Duplicate offer.
   *
   * Copies offerId's latest content, line items, totals, currency, workflow and validity into a new
   * draft titled title (default '<title> (copy)') for clientId (default the source client; another
   * client must exist, else NOT_FOUND). Returns the created draft offer; the source is unchanged and
   * the copy records duplicatedFromOfferId. Requires an Idempotency-Key; a repeated key returns the
   * same draft. Edit the copy with offers.update and send it with offers.send.
   *
   * Operation `offers.duplicate` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `offers.get`.
   *
   * @example Duplicate an offer
   * ```ts
   * await moreflow.offersDuplicate({
   *   offerId: "7e3a9c15-2b8d-4f06-a4e1-9d6c3b0f5a27"
   * });
   * ```
   *
   * @example Reuse an offer for another client
   * ```ts
   * await moreflow.offersDuplicate({
   *   offerId: "7e3a9c15-2b8d-4f06-a4e1-9d6c3b0f5a27",
   *   clientId: "2f8b6d4e-9a1c-4e37-b5f2-8c0d3a7e1b69",
   *   title: "Coaching-Paket Q1 2027"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersDuplicate(
    input: OffersContractMap["offers.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.duplicate"]['output']>;

  /**
   * Expire offer.
   *
   * Moves a sent or viewed offer to expired now, records the optional reason and publishes the
   * offer.expired webhook and starts offer_expired automations, as reaching the validity date would.
   * Other states fail with INVALID_STATE (recovery offers.get); an offer that changed meanwhile
   * fails with CONFLICT, so read it again with offers.get. To withdraw a draft use offers.cancel
   * instead.
   *
   * Operation `offers.expire` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The resource change is saved, but its automation
   *   dispatch is pending.
   *
   * @example Expire an offer now
   * ```ts
   * await moreflow.offersExpire({
   *   offerId: "2543d28b-c189-41e3-a273-4ad48701f2cf",
   *   reason: "Campaign ended."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersExpire(
    input: OffersContractMap["offers.expire"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.expire"]['output']>;

  /**
   * Get offer.
   *
   * Returns one offer of the account with its latest version (line items, totals, validity), client,
   * status and tracking data, plus its audit event history. An unknown or other-account offerId
   * fails with NOT_FOUND; find offers with offers.list.
   *
   * Operation `offers.get` (query, stable, contract v1).
   *
   * @example Read an offer with its latest version and sent event
   * ```ts
   * await moreflow.offersGet({
   *   offerId: "f2cbb1bc-73fb-4d35-8580-20c37bbb39d8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersGet(
    input: OffersContractMap["offers.get"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.get"]['output']>;

  /**
   * List offers.
   *
   * Returns a cursor-paginated page of the account offers with status, totals, client and tracking
   * data, filterable by client, deal, status, bucket, workflow and a text query matched against
   * offer and client details. Sorted by updatedAt desc unless orderBy says otherwise; load one offer
   * with offers.get.
   *
   * Operation `offers.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("offers.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `offers.list`.
   *
   * @example List sent offers for a client
   * ```ts
   * await moreflow.offersList({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   status: "sent",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersList(
    input?: OffersContractMap["offers.list"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.list"]['output']>;

  /**
   * Get offers preview.
   *
   * Calculates the net and gross totals and the selected line items for proposed offer content and
   * selected option ids, in the given currency (default EUR). Nothing is saved; use offers.create or
   * offers.update to store the offer.
   *
   * Operation `offers.preview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The requested summary period does not end after it starts. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Totals with an optional add-on selected
   * ```ts
   * await moreflow.offersPreviewGet({
   *   content: {
   *     lineItems: [
   *       {
   *         id: "coaching",
   *         label: "1:1 Coaching (10 Sitzungen)",
   *         amountNetCents: 150000,
   *         amountGrossCents: 178500,
   *         taxRateBps: 1900
   *       },
   *       {
   *         id: "workbook",
   *         label: "Workbook",
   *         amountNetCents: 4900,
   *         amountGrossCents: 5831,
   *         taxRateBps: 1900,
   *         optional: true
   *       }
   *     ]
   *   },
   *   selectedOptionIds: [
   *     "workbook"
   *   ],
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersPreviewGet(
    input: OffersContractMap["offers.preview.get"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.preview.get"]['output']>;

  /**
   * Create offers revision.
   *
   * Creates the next version of a sent or viewed offer the client has not answered, from the same
   * edit fields as offers.updateDraft. Accepted, declined, cancelled and expired offers are
   * rejected. The offer returns to sent, so the revised version goes out through offers.send with
   * resend.
   *
   * Operation `offers.revisions.create` (mutation, beta, contract v2).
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
   *   inconsistent. Recovery: `offers.get`.
   *
   * @example Raise the price of a sent offer
   * ```ts
   * await moreflow.offersRevisionsCreate({
   *   offerId: "5d1e7a2b-9c3f-4e8a-8b6d-2f4a1c9e7b30",
   *   totalNetCents: 12000,
   *   totalGrossCents: 14280
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersRevisionsCreate(
    input: OffersContractMap["offers.revisions.create"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.revisions.create"]['output']>;

  /**
   * Send offer.
   *
   * Sends a draft offer (or resends a sent one with resend: true) by email and creates its public
   * acceptance shortlink. The email goes to recipient.contactPointId when given (one of the client's
   * saved emails; free-form addresses are rejected with RECIPIENT_NOT_ON_CLIENT, recovery
   * clients.contactPoints.create), otherwise to the client's primary email; the address used is
   * returned as offer.sentToEmail. The client record is not changed. Requires confirmation; the
   * email cannot be recalled.
   *
   * Operation `offers.send` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   * - `CLIENT_IDENTITY_REQUIRED`: The offer client is missing the business identity required for
   *   delivery. Recovery: `clients.update`.
   * - `CLIENT_QUALIFICATION_REQUIRED`: The offer client has not satisfied the required qualification.
   *   Recovery: `clients.get`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected delivery address is not a saved contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen delivery method.
   *   Recovery: `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no email address suitable for this delivery. Recovery:
   *   `clients.update`.
   * - `PROVIDER_ERROR`: The configured delivery provider rejected the request. Recovery:
   *   `integrations.connectionHealth.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The account outbound-delivery policy prevents sending the document.
   *
   * @example Send a draft offer to the client primary email
   * ```ts
   * await moreflow.offersSend({
   *   offerId: "f2cbb1bc-73fb-4d35-8580-20c37bbb39d8",
   *   resend: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersSend(
    input: OffersContractMap["offers.send"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.send"]['output']>;

  /**
   * Get offers summary.
   *
   * Returns the open offer value per currency, the counts awaiting a response, viewed but not
   * accepted and expiring soon, the acceptance rate and the median time to acceptance for offers
   * created in the optional fromAt/toAt period. Without a period it covers all offers; fromAt must
   * be before toAt, otherwise it fails with INVALID_INPUT.
   *
   * Operation `offers.summary.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The requested summary period does not end after it starts. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Summarize the authorized account offer pipeline for an explicit period.
   * ```ts
   * await moreflow.offersSummaryGet({
   *   fromAt: "2026-11-18T09:30:00.000Z",
   *   toAt: "2026-11-18T09:30:00.000Z",
   *   nowAt: "2026-11-18T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersSummaryGet(
    input?: OffersContractMap["offers.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.summary.get"]['output']>;

  /**
   * Update offer.
   *
   * Patches offerId while it is a draft: title, workflow, currency, validUntilAt (null clears it),
   * and content and metadata as JSON merge patches (objects merge, arrays such as lineItems replace,
   * null removes a key). Totals are recomputed from the merged line items. A non-draft offer fails
   * with INVALID_STATE (create a revised offer in the moreflow web app); a concurrent edit fails
   * with CONFLICT, so read offers.get and retry.
   *
   * Operation `offers.update` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `offers.get`.
   *
   * @example Rename a draft offer before sending
   * ```ts
   * await moreflow.offersUpdate({
   *   offerId: "f2cbb1bc-73fb-4d35-8580-20c37bbb39d8",
   *   title: "Vertriebscoaching Q4 2026 (erweitert)"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersUpdate(
    input: OffersContractMap["offers.update"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.update"]['output']>;

  /**
   * List offers versions.
   *
   * Returns every stored version of one offer, newest first, with its item count and totals.
   * Read-only; the offer must belong to the tenant account.
   *
   * Operation `offers.versions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("offers.versions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `offers.versions.list`.
   *
   * @example Show the revision history of an offer
   * ```ts
   * await moreflow.offersVersionsList({
   *   offerId: "5d1e7a2b-9c3f-4e8a-8b6d-2f4a1c9e7b30"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  offersVersionsList(
    input: OffersContractMap["offers.versions.list"]['input'],
    options?: RequestOptions
  ): Promise<OffersContractMap["offers.versions.list"]['output']>;
}

export const offersMethodEntries: ReadonlyArray<readonly [method: string, operationId: OffersOperationId]> = [
  ["offersAccept", "offers.accept"],
  ["offersCancel", "offers.cancel"],
  ["offersCreate", "offers.create"],
  ["offersCsvExportGet", "offers.csvExport.get"],
  ["offersDealUpdate", "offers.deal.update"],
  ["offersDecline", "offers.decline"],
  ["offersDuplicate", "offers.duplicate"],
  ["offersExpire", "offers.expire"],
  ["offersGet", "offers.get"],
  ["offersList", "offers.list"],
  ["offersPreviewGet", "offers.preview.get"],
  ["offersRevisionsCreate", "offers.revisions.create"],
  ["offersSend", "offers.send"],
  ["offersSummaryGet", "offers.summary.get"],
  ["offersUpdate", "offers.update"],
  ["offersVersionsList", "offers.versions.list"],
];

export function createOffersModuleClient(invoker: OperationInvoker): OffersModuleClient {
  return {
    accept(input, options) {
      return invoker.invokeOperation("offers.accept", input, options) as Promise<OffersContractMap["offers.accept"]['output']>;
    },
    cancel(input, options) {
      return invoker.invokeOperation("offers.cancel", input, options) as Promise<OffersContractMap["offers.cancel"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("offers.create", input, options) as Promise<OffersContractMap["offers.create"]['output']>;
    },
    csvExportGet(input = {}, options) {
      return invoker.invokeOperation("offers.csvExport.get", input, options) as Promise<OffersContractMap["offers.csvExport.get"]['output']>;
    },
    dealUpdate(input, options) {
      return invoker.invokeOperation("offers.deal.update", input, options) as Promise<OffersContractMap["offers.deal.update"]['output']>;
    },
    decline(input, options) {
      return invoker.invokeOperation("offers.decline", input, options) as Promise<OffersContractMap["offers.decline"]['output']>;
    },
    duplicate(input, options) {
      return invoker.invokeOperation("offers.duplicate", input, options) as Promise<OffersContractMap["offers.duplicate"]['output']>;
    },
    expire(input, options) {
      return invoker.invokeOperation("offers.expire", input, options) as Promise<OffersContractMap["offers.expire"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("offers.get", input, options) as Promise<OffersContractMap["offers.get"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("offers.list", input, options) as Promise<OffersContractMap["offers.list"]['output']>;
    },
    previewGet(input, options) {
      return invoker.invokeOperation("offers.preview.get", input, options) as Promise<OffersContractMap["offers.preview.get"]['output']>;
    },
    revisionsCreate(input, options) {
      return invoker.invokeOperation("offers.revisions.create", input, options) as Promise<OffersContractMap["offers.revisions.create"]['output']>;
    },
    send(input, options) {
      return invoker.invokeOperation("offers.send", input, options) as Promise<OffersContractMap["offers.send"]['output']>;
    },
    summaryGet(input = {}, options) {
      return invoker.invokeOperation("offers.summary.get", input, options) as Promise<OffersContractMap["offers.summary.get"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("offers.update", input, options) as Promise<OffersContractMap["offers.update"]['output']>;
    },
    versionsList(input, options) {
      return invoker.invokeOperation("offers.versions.list", input, options) as Promise<OffersContractMap["offers.versions.list"]['output']>;
    },
  };
}
