// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ProductsArchiveOutput, ProductsDiscountCodeReactivationsCreateOutput } from '../shared-types.generated.js';

export type ProductsContractMap = {
  "products.archive": {
    input: { productId?: string | undefined; } & { confirm?: true | undefined; };
    output: ProductsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "products.create": {
    input: { name: string; description?: string | undefined; status?: ("draft") | ("active") | ("archived") | undefined; contractTemplateId?: (string) | (null) | undefined; priceCents: number; currency: string; taxRateBps?: number | undefined; vatExemptionReason?: (string) | (null) | undefined; publicVisible?: boolean | undefined; } & { confirm?: true | undefined; };
    output: ProductsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "products.digitalAssets.create": {
    input: { productId: string; storageId: string; filename: string; contentType?: string | undefined; size: number; };
    output: { id: string; storageId: string; filename: string; contentType: (string) | (null); size: number; createdAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UNSUPPORTED_DIGITAL_ASSET")>;
  };
  "products.digitalAssets.delete": {
    input: { productId: string; assetId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "products.digitalAssets.list": {
    input: { productId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; storageId: string; filename: string; contentType: (string) | (null); size: number; createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "products.discountCodeReactivations.create": {
    input: { id: string; };
    output: ProductsDiscountCodeReactivationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "products.discountCodes.create": {
    input: { id?: string | undefined; name: string; description?: (string) | (null) | undefined; type: ("percentage") | ("fixed"); percentageBps?: number | undefined; amountCents?: number | undefined; currency?: "EUR" | undefined; limit?: (number) | (null) | undefined; expiresAt?: (string) | (null) | undefined; net?: boolean | undefined; productIds?: (Array<string>) | (null) | undefined; } & { confirm?: true | undefined; };
    output: ProductsDiscountCodeReactivationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "products.discountCodes.delete": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "products.discountCodes.list": {
    input: { includeArchived?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; description: (string) | (null); type: ("percentage") | ("fixed"); percentageBps: (number) | (null); amountCents: (number) | (null); currency: "EUR"; limit: (number) | (null); usageCount: number; expiresAt: (string) | (null); net: boolean; status: ("active") | ("archived"); productIds: Array<string>; createdAt: string; updatedAt: string; paidPaymentCount: number; paidRevenueCents: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "products.discountCodes.update": {
    input: { id: string; name: string; description?: (string) | (null) | undefined; type: ("percentage") | ("fixed"); percentageBps?: number | undefined; amountCents?: number | undefined; currency?: "EUR" | undefined; limit?: (number) | (null) | undefined; expiresAt?: (string) | (null) | undefined; net?: boolean | undefined; productIds?: (Array<string>) | (null) | undefined; } & { confirm?: true | undefined; };
    output: ProductsDiscountCodeReactivationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "products.duplicate": {
    input: { productId?: string | undefined; id?: string | undefined; name?: string | undefined; } & { confirm?: true | undefined; };
    output: ProductsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INSTALLMENTS_DISABLED")>;
  };
  "products.get": {
    input: { productId?: string | undefined; };
    output: ProductsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "products.list": {
    input: { status?: ("draft") | ("active") | ("archived") | undefined; includeArchived?: boolean | undefined; query?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<ProductsArchiveOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "products.status.update": {
    input: { productId?: string | undefined; active?: boolean | undefined; enable?: boolean | undefined; status?: ("draft") | ("active") | ("archived") | undefined; } & { confirm?: true | undefined; };
    output: ProductsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INSTALLMENTS_DISABLED")>;
  };
  "products.unarchive": {
    input: { productId?: string | undefined; } & { confirm?: true | undefined; };
    output: ProductsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "products.update": {
    input: { productId: string; name?: string | undefined; description?: string | undefined; status?: ("draft") | ("active") | ("archived") | undefined; contractTemplateId?: (string) | (null) | undefined; priceCents?: number | undefined; currency?: string | undefined; taxRateBps?: number | undefined; vatExemptionReason?: (string) | (null) | undefined; publicVisible?: boolean | undefined; } & { confirm?: true | undefined; };
    output: ProductsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("CONFLICT")>;
  };
};

export type ProductsOperationId = keyof ProductsContractMap;

export const productsOperationIds = [
  "products.archive",
  "products.create",
  "products.digitalAssets.create",
  "products.digitalAssets.delete",
  "products.digitalAssets.list",
  "products.discountCodeReactivations.create",
  "products.discountCodes.create",
  "products.discountCodes.delete",
  "products.discountCodes.list",
  "products.discountCodes.update",
  "products.duplicate",
  "products.get",
  "products.list",
  "products.status.update",
  "products.unarchive",
  "products.update",
] as const satisfies readonly ProductsOperationId[];

export const productsOperationMetadata: Readonly<Record<ProductsOperationId, PublicApiOperationMetadata>> = {
  "products.archive": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsArchive",
    contractUri: "moreflow://operations/products.archive/contract",
    outputSchemaUri: "moreflow://operations/products.archive/output-schema",
    get errors() {
      return declaredErrors("products.archive", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1383]);
    }
  },
  "products.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "productsCreate",
    contractUri: "moreflow://operations/products.create/contract",
    outputSchemaUri: "moreflow://operations/products.create/output-schema",
    get errors() {
      return declaredErrors("products.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1384,1385]);
    }
  },
  "products.digitalAssets.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsDigitalAssetsCreate",
    contractUri: "moreflow://operations/products.digitalAssets.create/contract",
    outputSchemaUri: "moreflow://operations/products.digitalAssets.create/output-schema",
    get errors() {
      return declaredErrors("products.digitalAssets.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1386]);
    }
  },
  "products.digitalAssets.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "productsDigitalAssetsDelete",
    contractUri: "moreflow://operations/products.digitalAssets.delete/contract",
    outputSchemaUri: "moreflow://operations/products.digitalAssets.delete/output-schema",
    get errors() {
      return declaredErrors("products.digitalAssets.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "products.digitalAssets.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "productsDigitalAssetsList",
    contractUri: "moreflow://operations/products.digitalAssets.list/contract",
    outputSchemaUri: "moreflow://operations/products.digitalAssets.list/output-schema",
    get errors() {
      return declaredErrors("products.digitalAssets.list", [22,25,16,0,2,3,4,7,8,9,10,11,1387]);
    }
  },
  "products.discountCodeReactivations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsDiscountCodeReactivationsCreate",
    contractUri: "moreflow://operations/products.discountCodeReactivations.create/contract",
    outputSchemaUri: "moreflow://operations/products.discountCodeReactivations.create/output-schema",
    get errors() {
      return declaredErrors("products.discountCodeReactivations.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "products.discountCodes.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsDiscountCodesCreate",
    contractUri: "moreflow://operations/products.discountCodes.create/contract",
    outputSchemaUri: "moreflow://operations/products.discountCodes.create/output-schema",
    get errors() {
      return declaredErrors("products.discountCodes.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1388]);
    }
  },
  "products.discountCodes.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsDiscountCodesDelete",
    contractUri: "moreflow://operations/products.discountCodes.delete/contract",
    outputSchemaUri: "moreflow://operations/products.discountCodes.delete/output-schema",
    get errors() {
      return declaredErrors("products.discountCodes.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "products.discountCodes.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "productsDiscountCodesList",
    contractUri: "moreflow://operations/products.discountCodes.list/contract",
    outputSchemaUri: "moreflow://operations/products.discountCodes.list/output-schema",
    get errors() {
      return declaredErrors("products.discountCodes.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "products.discountCodes.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsDiscountCodesUpdate",
    contractUri: "moreflow://operations/products.discountCodes.update/contract",
    outputSchemaUri: "moreflow://operations/products.discountCodes.update/output-schema",
    get errors() {
      return declaredErrors("products.discountCodes.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "products.duplicate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsDuplicate",
    contractUri: "moreflow://operations/products.duplicate/contract",
    outputSchemaUri: "moreflow://operations/products.duplicate/output-schema",
    get errors() {
      return declaredErrors("products.duplicate", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1389,1390]);
    }
  },
  "products.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "productsGet",
    contractUri: "moreflow://operations/products.get/contract",
    outputSchemaUri: "moreflow://operations/products.get/output-schema",
    get errors() {
      return declaredErrors("products.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "products.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "productsList",
    contractUri: "moreflow://operations/products.list/contract",
    outputSchemaUri: "moreflow://operations/products.list/output-schema",
    get errors() {
      return declaredErrors("products.list", [22,25,16,0,2,3,4,7,8,9,10,11,470]);
    }
  },
  "products.status.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsStatusUpdate",
    contractUri: "moreflow://operations/products.status.update/contract",
    outputSchemaUri: "moreflow://operations/products.status.update/output-schema",
    get errors() {
      return declaredErrors("products.status.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1391]);
    }
  },
  "products.unarchive": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "productsUnarchive",
    contractUri: "moreflow://operations/products.unarchive/contract",
    outputSchemaUri: "moreflow://operations/products.unarchive/output-schema",
    get errors() {
      return declaredErrors("products.unarchive", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1383]);
    }
  },
  "products.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "productsUpdate",
    contractUri: "moreflow://operations/products.update/contract",
    outputSchemaUri: "moreflow://operations/products.update/output-schema",
    get errors() {
      return declaredErrors("products.update", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1384,1385]);
    }
  },
};

/** `client.products` and `createProductsClient()`: methods named without the `products` prefix. */
export interface ProductsModuleClient {
  /**
   * Archive product.
   *
   * Sets the product status to archived and removes it from active catalogs and public product
   * pages; existing contracts and payments that reference it are untouched. Reversible with
   * products.unarchive.
   *
   * Operation `products.archive` (mutation, beta, contract v2).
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
   * @example Retire a discontinued offer
   * ```ts
   * await moreflow.products.archive({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.archive({
   *   productId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  archive(
    input?: ProductsContractMap["products.archive"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.archive"]['output']>;

  /**
   * Create product.
   *
   * Creates a product of the account. Requires name, priceCents (gross price in cents), and a
   * three-letter currency; optional fields set the description, status (draft by default), public
   * visibility, tax rate in basis points, the legal basis of a VAT-exempt 0% price
   * (vatExemptionReason), and a contract template. Returns the stored product; products.update
   * changes it and archiving is done in the moreflow web app.
   *
   * Operation `products.create` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `operations.discovery.get`.
   *
   * @example Create an active coaching package
   * ```ts
   * await moreflow.products.create({
   *   name: "Onboarding-Coaching (4 Sessions)",
   *   description: "Vier Einzelsessions à 60 Minuten inklusive Vorbereitungsmaterial.",
   *   priceCents: 89000,
   *   currency: "EUR",
   *   taxRateBps: 1900,
   *   status: "active",
   *   publicVisible: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: ProductsContractMap["products.create"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.create"]['output']>;

  /**
   * Create products digital asset.
   *
   * Validates the file extension and size against the digital asset policy and attaches the uploaded
   * storage object to the product.
   *
   * Operation `products.digitalAssets.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `UNSUPPORTED_DIGITAL_ASSET`: The digital asset file extension is not allowed or its size exceeds
   *   the maximum limit. Recovery: `operations.discovery.get`.
   *
   * @example example
   * ```ts
   * await moreflow.products.digitalAssetsCreate({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   storageId: "storage_1",
   *   filename: "guide.pdf",
   *   size: 1024
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  digitalAssetsCreate(
    input: ProductsContractMap["products.digitalAssets.create"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.digitalAssets.create"]['output']>;

  /**
   * Delete products digital asset.
   *
   * Detaches a digital asset entry from a product by assetId.
   *
   * Operation `products.digitalAssets.delete` (mutation, beta, contract v3).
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
   * await moreflow.products.digitalAssetsDelete({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   assetId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  digitalAssetsDelete(
    input: ProductsContractMap["products.digitalAssets.delete"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.digitalAssets.delete"]['output']>;

  /**
   * List products digital assets.
   *
   * Returns the digital asset entries (storage id, filename, content type, size) stored in the
   * metadata of one product, which buyers receive after checkout.
   *
   * Operation `products.digitalAssets.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("products.digitalAssets.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `products.digitalAssets.list`.
   *
   * @example Files delivered with a digital product
   * ```ts
   * await moreflow.products.digitalAssetsList({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.digitalAssetsList({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  digitalAssetsList(
    input: ProductsContractMap["products.digitalAssets.list"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.digitalAssets.list"]['output']>;

  /**
   * Create products discount code reactivation.
   *
   * Restores an archived discount code to active status so it can be redeemed again.
   *
   * Operation `products.discountCodeReactivations.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example example
   * ```ts
   * await moreflow.products.discountCodeReactivationsCreate({
   *   id: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  discountCodeReactivationsCreate(
    input: ProductsContractMap["products.discountCodeReactivations.create"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodeReactivations.create"]['output']>;

  /**
   * Create products discount code.
   *
   * Creates an account discount code with a unique name, a percentage (percentageBps) or fixed
   * amount (amountCents), an optional description, usage limit, expiry time, and net-price flag. A
   * name already used by another code returns CONFLICT with that code. Requires billing management
   * rights, which the operation enforces.
   *
   * Operation `products.discountCodes.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: A discount code with the same name already exists in this account (active or
   *   archived). Recovery: `products.discountCodeReactivations.create`.
   *
   * @example Create a 15 percent early-booking code
   * ```ts
   * await moreflow.products.discountCodesCreate({
   *   name: "Frühbucher 15",
   *   type: "percentage",
   *   percentageBps: 1500,
   *   limit: 50
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.discountCodesCreate({
   *   name: "EARLY15",
   *   type: "percentage",
   *   percentageBps: 1500,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  discountCodesCreate(
    input: ProductsContractMap["products.discountCodes.create"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodes.create"]['output']>;

  /**
   * Delete products discount code.
   *
   * Archives one account discount code by id. An archived code is hidden from the default
   * products.discountCodes.list result and shows only when includeArchived is set. Reactivating the
   * code reverses the archive.
   *
   * Operation `products.discountCodes.delete` (mutation, beta, contract v2).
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
   * @example Archive a discount code that ended
   * ```ts
   * await moreflow.products.discountCodesDelete({
   *   id: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.discountCodesDelete({
   *   id: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  discountCodesDelete(
    input: ProductsContractMap["products.discountCodes.delete"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodes.delete"]['output']>;

  /**
   * List products discount codes.
   *
   * Returns every discount code configured for the account with its name, discount type and value
   * (percentageBps or amountCents), status, and usage limits. Creating, updating, or archiving codes
   * requires billing management rights. Active codes are returned by default; set includeArchived to
   * include archived codes. Read-only.
   *
   * Operation `products.discountCodes.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("products.discountCodes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `products.discountCodes.list`.
   *
   * @example List active and archived discount codes
   * ```ts
   * await moreflow.products.discountCodesList({
   *   includeArchived: true
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.discountCodesList({
   *   includeArchived: false,
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  discountCodesList(
    input?: ProductsContractMap["products.discountCodes.list"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodes.list"]['output']>;

  /**
   * Update products discount code.
   *
   * Replaces the stored fields of one account discount code by id. Name, type, and
   * percentageBps/amountCents are required on every call, so send the complete code. A code outside
   * the account returns NOT_FOUND. Requires billing management rights, which the operation enforces.
   *
   * Operation `products.discountCodes.update` (mutation, beta, contract v2).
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
   * @example Raise an early-booking code to 20 percent
   * ```ts
   * await moreflow.products.discountCodesUpdate({
   *   id: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   name: "Frühbucher 20",
   *   type: "percentage",
   *   percentageBps: 2000
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.discountCodesUpdate({
   *   id: "52000000-0000-4000-8000-000000000001",
   *   name: "EARLY20",
   *   type: "percentage",
   *   percentageBps: 2000,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  discountCodesUpdate(
    input: ProductsContractMap["products.discountCodes.update"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodes.update"]['output']>;

  /**
   * Duplicate product.
   *
   * Creates a new product in draft status copying description, price, currency, tax rate, contract
   * template, digital asset, visibility, and metadata from the source product; the checkout link is
   * not copied. The name defaults to the source name with a Copy suffix unless a new name is given.
   * Returns the new product, or null when the source does not exist; delete or archive the copy to
   * undo.
   *
   * Operation `products.duplicate` (mutation, beta, contract v2).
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
   * - `INSTALLMENTS_DISABLED`: The source product has installments enabled, but installments are not
   *   enabled or entitled for this account. Recovery: `billing.entitlements.get`.
   *
   * @example Clone a package to build a premium variant
   * ```ts
   * await moreflow.products.duplicate({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c",
   *   name: "Onboarding-Coaching Premium (8 Sessions)"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.duplicate({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   name: "Coaching Copy"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  duplicate(
    input?: ProductsContractMap["products.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.duplicate"]['output']>;

  /**
   * Get product.
   *
   * Loads a single product of the account by productId (id is accepted as an alias) and returns its
   * name, description, price, currency, tax rate, status, checkout link, and contract-template
   * reference. Returns NOT_FOUND when no product id is given or the product does not belong to the
   * account.
   *
   * Operation `products.get` (query, stable, contract v1).
   *
   * @example Product details for a checkout
   * ```ts
   * await moreflow.products.get({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input?: ProductsContractMap["products.get"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.get"]['output']>;

  /**
   * List products.
   *
   * Returns the account products in pages (limit up to 100, opaque cursor in nextCursor), each with
   * name, price, currency, tax rate, status, and the fields needed to attach the product to a
   * contract or checkout. Filter by status, include archived products, or narrow by a query on the
   * name.
   *
   * Operation `products.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("products.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `products.list`.
   *
   * @example Active products matching a query
   * ```ts
   * await moreflow.products.list({
   *   status: "active",
   *   query: "Coaching",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: ProductsContractMap["products.list"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.list"]['output']>;

  /**
   * Update products status.
   *
   * Updates the lifecycle status of one product. Pass status explicitly (draft, active, archived) or
   * active=true/false, which maps to active or draft. Activating a product with installment
   * configuration checks the account installment entitlement first. Returns the updated product, or
   * null when it does not exist; the change is local and reversible by setting another status.
   *
   * Operation `products.status.update` (mutation, beta, contract v2).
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
   * - `INSTALLMENTS_DISABLED`: Activating a product with installments enabled while installments are
   *   not enabled or entitled for this account. Recovery: `operations.discovery.get`.
   *
   * @example Activate a draft product
   * ```ts
   * await moreflow.products.statusUpdate({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c",
   *   status: "active"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.statusUpdate({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   status: "active"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  statusUpdate(
    input?: ProductsContractMap["products.status.update"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.status.update"]['output']>;

  /**
   * Unarchive product.
   *
   * Restores an archived product to draft status so it appears in listings again and can be
   * activated. Reversible with products.archive.
   *
   * Operation `products.unarchive` (mutation, beta, contract v2).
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
   * @example Restore an archived offer
   * ```ts
   * await moreflow.products.unarchive({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.products.unarchive({
   *   productId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  unarchive(
    input?: ProductsContractMap["products.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.unarchive"]['output']>;

  /**
   * Update product.
   *
   * Applies a JSON Merge Patch to the product named by productId: only the fields sent change, null
   * clears contractTemplateId or vatExemptionReason, and an empty description clears it. Price
   * (priceCents, gross in cents), currency, tax rate, status, public visibility, name, and contract
   * template are patchable. Returns the stored product, or NOT_FOUND when the product does not
   * belong to the account.
   *
   * Operation `products.update` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `operations.discovery.get`.
   *
   * @example Raise the price of a product
   * ```ts
   * await moreflow.products.update({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c",
   *   priceCents: 99000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  update(
    input: ProductsContractMap["products.update"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.update"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface ProductsFlatMethods {
  /**
   * Archive product.
   *
   * Sets the product status to archived and removes it from active catalogs and public product
   * pages; existing contracts and payments that reference it are untouched. Reversible with
   * products.unarchive.
   *
   * Operation `products.archive` (mutation, beta, contract v2).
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
   * @example Retire a discontinued offer
   * ```ts
   * await moreflow.productsArchive({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsArchive({
   *   productId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsArchive(
    input?: ProductsContractMap["products.archive"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.archive"]['output']>;

  /**
   * Create product.
   *
   * Creates a product of the account. Requires name, priceCents (gross price in cents), and a
   * three-letter currency; optional fields set the description, status (draft by default), public
   * visibility, tax rate in basis points, the legal basis of a VAT-exempt 0% price
   * (vatExemptionReason), and a contract template. Returns the stored product; products.update
   * changes it and archiving is done in the moreflow web app.
   *
   * Operation `products.create` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `operations.discovery.get`.
   *
   * @example Create an active coaching package
   * ```ts
   * await moreflow.productsCreate({
   *   name: "Onboarding-Coaching (4 Sessions)",
   *   description: "Vier Einzelsessions à 60 Minuten inklusive Vorbereitungsmaterial.",
   *   priceCents: 89000,
   *   currency: "EUR",
   *   taxRateBps: 1900,
   *   status: "active",
   *   publicVisible: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsCreate(
    input: ProductsContractMap["products.create"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.create"]['output']>;

  /**
   * Create products digital asset.
   *
   * Validates the file extension and size against the digital asset policy and attaches the uploaded
   * storage object to the product.
   *
   * Operation `products.digitalAssets.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `UNSUPPORTED_DIGITAL_ASSET`: The digital asset file extension is not allowed or its size exceeds
   *   the maximum limit. Recovery: `operations.discovery.get`.
   *
   * @example example
   * ```ts
   * await moreflow.productsDigitalAssetsCreate({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   storageId: "storage_1",
   *   filename: "guide.pdf",
   *   size: 1024
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDigitalAssetsCreate(
    input: ProductsContractMap["products.digitalAssets.create"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.digitalAssets.create"]['output']>;

  /**
   * Delete products digital asset.
   *
   * Detaches a digital asset entry from a product by assetId.
   *
   * Operation `products.digitalAssets.delete` (mutation, beta, contract v3).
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
   * await moreflow.productsDigitalAssetsDelete({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   assetId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDigitalAssetsDelete(
    input: ProductsContractMap["products.digitalAssets.delete"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.digitalAssets.delete"]['output']>;

  /**
   * List products digital assets.
   *
   * Returns the digital asset entries (storage id, filename, content type, size) stored in the
   * metadata of one product, which buyers receive after checkout.
   *
   * Operation `products.digitalAssets.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("products.digitalAssets.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `products.digitalAssets.list`.
   *
   * @example Files delivered with a digital product
   * ```ts
   * await moreflow.productsDigitalAssetsList({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsDigitalAssetsList({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDigitalAssetsList(
    input: ProductsContractMap["products.digitalAssets.list"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.digitalAssets.list"]['output']>;

  /**
   * Create products discount code reactivation.
   *
   * Restores an archived discount code to active status so it can be redeemed again.
   *
   * Operation `products.discountCodeReactivations.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example example
   * ```ts
   * await moreflow.productsDiscountCodeReactivationsCreate({
   *   id: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDiscountCodeReactivationsCreate(
    input: ProductsContractMap["products.discountCodeReactivations.create"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodeReactivations.create"]['output']>;

  /**
   * Create products discount code.
   *
   * Creates an account discount code with a unique name, a percentage (percentageBps) or fixed
   * amount (amountCents), an optional description, usage limit, expiry time, and net-price flag. A
   * name already used by another code returns CONFLICT with that code. Requires billing management
   * rights, which the operation enforces.
   *
   * Operation `products.discountCodes.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: A discount code with the same name already exists in this account (active or
   *   archived). Recovery: `products.discountCodeReactivations.create`.
   *
   * @example Create a 15 percent early-booking code
   * ```ts
   * await moreflow.productsDiscountCodesCreate({
   *   name: "Frühbucher 15",
   *   type: "percentage",
   *   percentageBps: 1500,
   *   limit: 50
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsDiscountCodesCreate({
   *   name: "EARLY15",
   *   type: "percentage",
   *   percentageBps: 1500,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDiscountCodesCreate(
    input: ProductsContractMap["products.discountCodes.create"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodes.create"]['output']>;

  /**
   * Delete products discount code.
   *
   * Archives one account discount code by id. An archived code is hidden from the default
   * products.discountCodes.list result and shows only when includeArchived is set. Reactivating the
   * code reverses the archive.
   *
   * Operation `products.discountCodes.delete` (mutation, beta, contract v2).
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
   * @example Archive a discount code that ended
   * ```ts
   * await moreflow.productsDiscountCodesDelete({
   *   id: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsDiscountCodesDelete({
   *   id: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDiscountCodesDelete(
    input: ProductsContractMap["products.discountCodes.delete"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodes.delete"]['output']>;

  /**
   * List products discount codes.
   *
   * Returns every discount code configured for the account with its name, discount type and value
   * (percentageBps or amountCents), status, and usage limits. Creating, updating, or archiving codes
   * requires billing management rights. Active codes are returned by default; set includeArchived to
   * include archived codes. Read-only.
   *
   * Operation `products.discountCodes.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("products.discountCodes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `products.discountCodes.list`.
   *
   * @example List active and archived discount codes
   * ```ts
   * await moreflow.productsDiscountCodesList({
   *   includeArchived: true
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsDiscountCodesList({
   *   includeArchived: false,
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDiscountCodesList(
    input?: ProductsContractMap["products.discountCodes.list"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodes.list"]['output']>;

  /**
   * Update products discount code.
   *
   * Replaces the stored fields of one account discount code by id. Name, type, and
   * percentageBps/amountCents are required on every call, so send the complete code. A code outside
   * the account returns NOT_FOUND. Requires billing management rights, which the operation enforces.
   *
   * Operation `products.discountCodes.update` (mutation, beta, contract v2).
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
   * @example Raise an early-booking code to 20 percent
   * ```ts
   * await moreflow.productsDiscountCodesUpdate({
   *   id: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   name: "Frühbucher 20",
   *   type: "percentage",
   *   percentageBps: 2000
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsDiscountCodesUpdate({
   *   id: "52000000-0000-4000-8000-000000000001",
   *   name: "EARLY20",
   *   type: "percentage",
   *   percentageBps: 2000,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDiscountCodesUpdate(
    input: ProductsContractMap["products.discountCodes.update"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.discountCodes.update"]['output']>;

  /**
   * Duplicate product.
   *
   * Creates a new product in draft status copying description, price, currency, tax rate, contract
   * template, digital asset, visibility, and metadata from the source product; the checkout link is
   * not copied. The name defaults to the source name with a Copy suffix unless a new name is given.
   * Returns the new product, or null when the source does not exist; delete or archive the copy to
   * undo.
   *
   * Operation `products.duplicate` (mutation, beta, contract v2).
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
   * - `INSTALLMENTS_DISABLED`: The source product has installments enabled, but installments are not
   *   enabled or entitled for this account. Recovery: `billing.entitlements.get`.
   *
   * @example Clone a package to build a premium variant
   * ```ts
   * await moreflow.productsDuplicate({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c",
   *   name: "Onboarding-Coaching Premium (8 Sessions)"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsDuplicate({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   name: "Coaching Copy"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsDuplicate(
    input?: ProductsContractMap["products.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.duplicate"]['output']>;

  /**
   * Get product.
   *
   * Loads a single product of the account by productId (id is accepted as an alias) and returns its
   * name, description, price, currency, tax rate, status, checkout link, and contract-template
   * reference. Returns NOT_FOUND when no product id is given or the product does not belong to the
   * account.
   *
   * Operation `products.get` (query, stable, contract v1).
   *
   * @example Product details for a checkout
   * ```ts
   * await moreflow.productsGet({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsGet(
    input?: ProductsContractMap["products.get"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.get"]['output']>;

  /**
   * List products.
   *
   * Returns the account products in pages (limit up to 100, opaque cursor in nextCursor), each with
   * name, price, currency, tax rate, status, and the fields needed to attach the product to a
   * contract or checkout. Filter by status, include archived products, or narrow by a query on the
   * name.
   *
   * Operation `products.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("products.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The supplied cursor is malformed, expired, or incompatible with the requested
   *   sort. Recovery: `products.list`.
   *
   * @example Active products matching a query
   * ```ts
   * await moreflow.productsList({
   *   status: "active",
   *   query: "Coaching",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsList(
    input?: ProductsContractMap["products.list"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.list"]['output']>;

  /**
   * Update products status.
   *
   * Updates the lifecycle status of one product. Pass status explicitly (draft, active, archived) or
   * active=true/false, which maps to active or draft. Activating a product with installment
   * configuration checks the account installment entitlement first. Returns the updated product, or
   * null when it does not exist; the change is local and reversible by setting another status.
   *
   * Operation `products.status.update` (mutation, beta, contract v2).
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
   * - `INSTALLMENTS_DISABLED`: Activating a product with installments enabled while installments are
   *   not enabled or entitled for this account. Recovery: `operations.discovery.get`.
   *
   * @example Activate a draft product
   * ```ts
   * await moreflow.productsStatusUpdate({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c",
   *   status: "active"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsStatusUpdate({
   *   productId: "52000000-0000-4000-8000-000000000001",
   *   status: "active"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsStatusUpdate(
    input?: ProductsContractMap["products.status.update"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.status.update"]['output']>;

  /**
   * Unarchive product.
   *
   * Restores an archived product to draft status so it appears in listings again and can be
   * activated. Reversible with products.archive.
   *
   * Operation `products.unarchive` (mutation, beta, contract v2).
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
   * @example Restore an archived offer
   * ```ts
   * await moreflow.productsUnarchive({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c"
   * });
   * ```
   *
   * @example example
   * ```ts
   * await moreflow.productsUnarchive({
   *   productId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsUnarchive(
    input?: ProductsContractMap["products.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.unarchive"]['output']>;

  /**
   * Update product.
   *
   * Applies a JSON Merge Patch to the product named by productId: only the fields sent change, null
   * clears contractTemplateId or vatExemptionReason, and an empty description clears it. Price
   * (priceCents, gross in cents), currency, tax rate, status, public visibility, name, and contract
   * template are patchable. Returns the stored product, or NOT_FOUND when the product does not
   * belong to the account.
   *
   * Operation `products.update` (mutation, stable, contract v1).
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
   *   inconsistent. Recovery: `operations.discovery.get`.
   *
   * @example Raise the price of a product
   * ```ts
   * await moreflow.productsUpdate({
   *   productId: "2f6a9c3e-7d1b-4e5f-8c2a-9b4d6e0f1a3c",
   *   priceCents: 99000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  productsUpdate(
    input: ProductsContractMap["products.update"]['input'],
    options?: RequestOptions
  ): Promise<ProductsContractMap["products.update"]['output']>;
}

export const productsMethodEntries: ReadonlyArray<readonly [method: string, operationId: ProductsOperationId]> = [
  ["productsArchive", "products.archive"],
  ["productsCreate", "products.create"],
  ["productsDigitalAssetsCreate", "products.digitalAssets.create"],
  ["productsDigitalAssetsDelete", "products.digitalAssets.delete"],
  ["productsDigitalAssetsList", "products.digitalAssets.list"],
  ["productsDiscountCodeReactivationsCreate", "products.discountCodeReactivations.create"],
  ["productsDiscountCodesCreate", "products.discountCodes.create"],
  ["productsDiscountCodesDelete", "products.discountCodes.delete"],
  ["productsDiscountCodesList", "products.discountCodes.list"],
  ["productsDiscountCodesUpdate", "products.discountCodes.update"],
  ["productsDuplicate", "products.duplicate"],
  ["productsGet", "products.get"],
  ["productsList", "products.list"],
  ["productsStatusUpdate", "products.status.update"],
  ["productsUnarchive", "products.unarchive"],
  ["productsUpdate", "products.update"],
];

export function createProductsModuleClient(invoker: OperationInvoker): ProductsModuleClient {
  return {
    archive(input = {}, options) {
      return invoker.invokeOperation("products.archive", input, options) as Promise<ProductsContractMap["products.archive"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("products.create", input, options) as Promise<ProductsContractMap["products.create"]['output']>;
    },
    digitalAssetsCreate(input, options) {
      return invoker.invokeOperation("products.digitalAssets.create", input, options) as Promise<ProductsContractMap["products.digitalAssets.create"]['output']>;
    },
    digitalAssetsDelete(input, options) {
      return invoker.invokeOperation("products.digitalAssets.delete", input, options) as Promise<ProductsContractMap["products.digitalAssets.delete"]['output']>;
    },
    digitalAssetsList(input, options) {
      return invoker.invokeOperation("products.digitalAssets.list", input, options) as Promise<ProductsContractMap["products.digitalAssets.list"]['output']>;
    },
    discountCodeReactivationsCreate(input, options) {
      return invoker.invokeOperation("products.discountCodeReactivations.create", input, options) as Promise<ProductsContractMap["products.discountCodeReactivations.create"]['output']>;
    },
    discountCodesCreate(input, options) {
      return invoker.invokeOperation("products.discountCodes.create", input, options) as Promise<ProductsContractMap["products.discountCodes.create"]['output']>;
    },
    discountCodesDelete(input, options) {
      return invoker.invokeOperation("products.discountCodes.delete", input, options) as Promise<ProductsContractMap["products.discountCodes.delete"]['output']>;
    },
    discountCodesList(input = {}, options) {
      return invoker.invokeOperation("products.discountCodes.list", input, options) as Promise<ProductsContractMap["products.discountCodes.list"]['output']>;
    },
    discountCodesUpdate(input, options) {
      return invoker.invokeOperation("products.discountCodes.update", input, options) as Promise<ProductsContractMap["products.discountCodes.update"]['output']>;
    },
    duplicate(input = {}, options) {
      return invoker.invokeOperation("products.duplicate", input, options) as Promise<ProductsContractMap["products.duplicate"]['output']>;
    },
    get(input = {}, options) {
      return invoker.invokeOperation("products.get", input, options) as Promise<ProductsContractMap["products.get"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("products.list", input, options) as Promise<ProductsContractMap["products.list"]['output']>;
    },
    statusUpdate(input = {}, options) {
      return invoker.invokeOperation("products.status.update", input, options) as Promise<ProductsContractMap["products.status.update"]['output']>;
    },
    unarchive(input = {}, options) {
      return invoker.invokeOperation("products.unarchive", input, options) as Promise<ProductsContractMap["products.unarchive"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("products.update", input, options) as Promise<ProductsContractMap["products.update"]['output']>;
    },
  };
}
