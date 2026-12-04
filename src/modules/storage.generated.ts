/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, StorageInlineUploadsCreateOutputObject, StorageUploadsCompleteOutputObject } from '../shared-types.generated.js';

export type StorageContractMap = {
  "storage.downloadUrl.batchGet": {
    input: { storageObjectIds: Array<string>; };
    output: { items: Array<{ storageObjectId: string; download: ({ method: ("GET") | ("PUT"); url: string; headers: Record<string, string>; expiresAt: string; }) | (null); error: ({ code: string; message: string; }) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN") | ("INVALID_STATE") | ("VALIDATION_ERROR") | ("PROVIDER_ERROR")>;
  };
  "storage.downloadUrl.get": {
    input: { storageObjectId: string; fileName?: string | undefined; expiresInSeconds?: number | undefined; };
    output: { id: string; storageObjectId: string; download: { method: ("GET") | ("PUT"); url: string; headers: Record<string, string>; expiresAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN") | ("INVALID_STATE") | ("VALIDATION_ERROR") | ("PROVIDER_ERROR")>;
  };
  "storage.inlineUploads.create": {
    input: { contentBase64: string; fileName: string; contentType: string; visibility?: ("private") | ("public") | ("account") | ("client") | undefined; purpose: string; resourceType?: string | undefined; resourceId?: string | undefined; clientId?: ApiClientId | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null)> | undefined; };
    output: { storageObjectId: string; storageRef: { kind: "object"; storageObjectId: string; }; object: StorageInlineUploadsCreateOutputObject; id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("CONFLICT") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "storage.objects.get": {
    input: { id: string; };
    output: { id: string; provider: string; bucketAlias: string; objectKey: string; status: string; visibility: string; contentType: (string) | (null); byteSize: (number) | (null); sha256: (string) | (null); originalName: (string) | (null); purpose: (string) | (null); resourceType: (string) | (null); resourceId: (string) | (null); clientId: (ApiClientId) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; uploadedAt: (string) | (null); deletedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "storage.objects.import": {
    input: { url: string; fileName?: string | undefined; contentType?: string | undefined; visibility?: ("private") | ("public") | ("account") | ("client") | undefined; purpose: string; resourceType?: string | undefined; resourceId?: string | undefined; clientId?: ApiClientId | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null)> | undefined; };
    output: { storageObjectId: string; storageRef: { kind: "object"; storageObjectId: string; }; object: StorageInlineUploadsCreateOutputObject; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("CONFLICT") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "storage.uploads.cancel": {
    input: { storageObjectId: string; reason?: string | undefined; failure?: { httpStatus: number; bytesSent?: number | undefined; elapsedMs?: number | undefined; online?: boolean | undefined; } | undefined; publicScope?: ({ kind: "client_upload_link"; token: string; ipHash?: string | undefined; userAgent?: string | undefined; }) | ({ kind: "portal_session"; sessionToken: string; }) | ({ kind: "public_chat"; chatbotId: string; visitorId: string; }) | undefined; } & { confirm?: true | undefined; };
    output: { storageObjectId: string; status: ("aborted") | ("already_aborted") | ("already_finalized"); cleanedUp: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_ERROR") | ("STORAGE_CLEANUP_FAILED")>;
  };
  "storage.uploads.complete": {
    input: { storageObjectId: string; byteSize?: number | undefined; sha256?: string | undefined; publicScope?: ({ kind: "client_upload_link"; token: string; ipHash?: string | undefined; userAgent?: string | undefined; }) | ({ kind: "portal_session"; sessionToken: string; }) | ({ kind: "public_chat"; chatbotId: string; visitorId: string; }) | undefined; } & { confirm?: true | undefined; };
    output: { storageObjectId: string; storageRef: { kind: "object"; storageObjectId: string; }; object: StorageUploadsCompleteOutputObject; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("INVALID_STATE") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "storage.uploads.start": {
    input: { fileName?: string | undefined; contentType: string; byteSize: number; sha256?: string | undefined; checksumSha256Base64?: string | undefined; visibility?: ("private") | ("public") | ("account") | ("client") | undefined; purpose: string; resourceType?: string | undefined; resourceId?: string | undefined; clientId?: ApiClientId | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null)> | undefined; publicScope?: ({ kind: "client_upload_link"; token: string; ipHash?: string | undefined; userAgent?: string | undefined; }) | ({ kind: "portal_session"; sessionToken: string; }) | ({ kind: "public_chat"; chatbotId: string; visitorId: string; }) | undefined; providerObjectKey?: string | undefined; } & { confirm?: true | undefined; };
    output: { storageObjectId: string; storageRef: { kind: "object"; storageObjectId: string; }; object: StorageUploadsCompleteOutputObject; upload: { method: ("GET") | ("PUT"); url: string; headers: Record<string, string>; expiresAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
};

export type StorageOperationId = keyof StorageContractMap;

export const storageOperationIds = [
  "storage.downloadUrl.batchGet",
  "storage.downloadUrl.get",
  "storage.inlineUploads.create",
  "storage.objects.get",
  "storage.objects.import",
  "storage.uploads.cancel",
  "storage.uploads.complete",
  "storage.uploads.start",
] as const satisfies readonly StorageOperationId[];

export const storageOperationMetadata: Readonly<Record<StorageOperationId, PublicApiOperationMetadata>> = {
  "storage.downloadUrl.batchGet": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "storageDownloadUrlBatchGet",
    contractUri: "moreflow://operations/storage.downloadUrl.batchGet/contract",
    outputSchemaUri: "moreflow://operations/storage.downloadUrl.batchGet/output-schema",
    errors: declaredErrors("storage.downloadUrl.batchGet", [0,4,5,6,7,8,9,10,11,1838,1839,1840,1841,1842])
  },
  "storage.downloadUrl.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "storageDownloadUrlGet",
    contractUri: "moreflow://operations/storage.downloadUrl.get/contract",
    outputSchemaUri: "moreflow://operations/storage.downloadUrl.get/output-schema",
    errors: declaredErrors("storage.downloadUrl.get", [0,4,5,6,7,8,9,10,11,1838,1839,1840,1841,1843])
  },
  "storage.inlineUploads.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "storageInlineUploadsCreate",
    contractUri: "moreflow://operations/storage.inlineUploads.create/contract",
    outputSchemaUri: "moreflow://operations/storage.inlineUploads.create/output-schema",
    errors: declaredErrors("storage.inlineUploads.create", [0,1,3,4,5,6,13,14,7,8,9,10,11,1844,1845,1846,1847])
  },
  "storage.objects.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "storageObjectsGet",
    contractUri: "moreflow://operations/storage.objects.get/contract",
    outputSchemaUri: "moreflow://operations/storage.objects.get/output-schema",
    errors: declaredErrors("storage.objects.get", [0,1,2,4,5,6,7,8,9,10,11,1848])
  },
  "storage.objects.import": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "storageObjectsImport",
    contractUri: "moreflow://operations/storage.objects.import/contract",
    outputSchemaUri: "moreflow://operations/storage.objects.import/output-schema",
    errors: declaredErrors("storage.objects.import", [0,1,3,4,5,6,13,14,7,8,9,10,11,1849,1850,1851,1852])
  },
  "storage.uploads.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "storageUploadsCancel",
    contractUri: "moreflow://operations/storage.uploads.cancel/contract",
    outputSchemaUri: "moreflow://operations/storage.uploads.cancel/output-schema",
    errors: declaredErrors("storage.uploads.cancel", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1853,1854,1855])
  },
  "storage.uploads.complete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "storageUploadsComplete",
    contractUri: "moreflow://operations/storage.uploads.complete/contract",
    outputSchemaUri: "moreflow://operations/storage.uploads.complete/output-schema",
    errors: declaredErrors("storage.uploads.complete", [0,1,2,3,4,5,6,14,7,8,9,10,11,1856,1857,1858,1859])
  },
  "storage.uploads.start": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "storageUploadsStart",
    contractUri: "moreflow://operations/storage.uploads.start/contract",
    outputSchemaUri: "moreflow://operations/storage.uploads.start/output-schema",
    errors: declaredErrors("storage.uploads.start", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1860,1861,1862])
  },
};

export interface StorageModuleClient {
  /**
   * Returns one item per requested storage object id, in request order. Each item carries its own
   * signed GET request, or an error with the same code the single download operation would return
   * for that object (NOT_FOUND, FORBIDDEN, INVALID_STATE, VALIDATION_ERROR or PROVIDER_ERROR).
   * Accepts up to 100 ids. Each id spends one unit of the storage.downloadUrl.get rate limit, so a
   * batch presigns no more than single calls would. Presigning does not change any object.
   *
   * Operation `storage.downloadUrl.batchGet` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PROVIDER_ERROR`: The storage provider cannot issue the signed download request. Recovery:
   *   `storage.downloadUrl.get`.
   *
   * @example Get download URLs for several storage objects in one call.
   * ```ts
   * await moreflow.storageDownloadUrlBatchGet({
   *   storageObjectIds: [
   *     "13d081be-989a-450a-8ad3-b9a62917253c"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  storageDownloadUrlBatchGet(
    input: StorageContractMap["storage.downloadUrl.batchGet"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.downloadUrl.batchGet"]['output']>;

  /**
   * Returns a short-lived signed GET request for an object in the credential account. The resource
   * includes its object id and complete method, URL, headers and expiry. Deleted objects cannot be
   * downloaded; workspace objects require the authorized Flow file path. Presigning does not change
   * the object.
   *
   * Operation `storage.downloadUrl.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PROVIDER_ERROR`: The storage provider cannot issue the signed download request. Recovery:
   *   `storage.downloadUrl.get`.
   *
   * @example Download an account object
   * ```ts
   * await moreflow.storageDownloadUrlGet({
   *   storageObjectId: "a5e9c314-f972-4131-a426-bf1ceaa3e390"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  storageDownloadUrlGet(
    input: StorageContractMap["storage.downloadUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.downloadUrl.get"]['output']>;

  /**
   * Decodes a base64-encoded file up to 10 MiB, reserves storage quota, stores the bytes directly in
   * private object storage, and returns a finalized storageObjectId ready for files.create,
   * communications.messages.send attachmentStorageObjectIds, proposals, and other file-consuming
   * operations. For files larger than 10 MiB, use storage.objects.import (up to 25 MiB from an HTTPS
   * URL) or the direct presigned upload flow (storage.uploads.start).
   *
   * Operation `storage.inlineUploads.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Uploads are paused while account erasure is in progress. Recovery:
   *   `storage.inlineUploads.create`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified, so the upload step did
   *   not run; retry it. Recovery: `storage.inlineUploads.create`.
   * - `PROVIDER_ERROR`: The storage provider could not store the uploaded file. Recovery:
   *   `storage.inlineUploads.create`.
   *
   * @example Upload a small text or PDF file inline
   * ```ts
   * await moreflow.storageInlineUploadsCreate({
   *   contentBase64: "SGVsbG8gd29ybGQ=",
   *   fileName: "notes.txt",
   *   contentType: "text/plain",
   *   purpose: "client_file"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  storageInlineUploadsCreate(
    input: StorageContractMap["storage.inlineUploads.create"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.inlineUploads.create"]['output']>;

  /**
   * Storage Objects Get.
   *
   * Returns the storage object metadata of the account by id: status, storage key and provider,
   * content type, byte size, original name, purpose, linked resource and client, and when the upload
   * was finalized. Requires account membership; fails with NOT_FOUND for an id outside the account.
   * For a download link call storage.downloadUrl.get.
   *
   * Operation `storage.objects.get` (query, beta, contract v1).
   *
   * @example Read an uploaded file
   * ```ts
   * await moreflow.storageObjectsGet({
   *   id: "f6d2b8e4-0a3c-4f7d-9e1b-5c8a2d4f6b07"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  storageObjectsGet(
    input: StorageContractMap["storage.objects.get"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.objects.get"]['output']>;

  /**
   * Fetches a public HTTPS URL server-side with SSRF protection (HTTPS only, no
   * private/loopback/metadata addresses, max 3 validated redirects, 30s timeout, max 25 MiB),
   * reserves storage quota, stores the bytes in private object storage, and returns a finalized
   * storageObjectId ready for files.create, communications.messages.send attachmentStorageObjectIds,
   * proposals, and other file-consuming operations.
   *
   * Operation `storage.objects.import` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Uploads are paused while account erasure is in progress. Recovery:
   *   `storage.objects.import`.
   * - `PROVIDER_UNAVAILABLE`: Outbound URL import is not configured or the account erasure state could
   *   not be verified. Recovery: `storage.objects.import`.
   * - `PROVIDER_ERROR`: The remote server returned an error or the storage provider could not store
   *   the imported file. Recovery: `storage.objects.import`.
   *
   * @example Import a PDF proposal from an HTTPS URL
   * ```ts
   * await moreflow.storageObjectsImport({
   *   url: "https://cdn.example.com/proposals/angebot.pdf",
   *   fileName: "angebot.pdf",
   *   purpose: "communication_attachment"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  storageObjectsImport(
    input: StorageContractMap["storage.objects.import"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.objects.import"]['output']>;

  /**
   * Deletes the provider object of an upload that was started but not completed, marks it aborted
   * and releases its reserved quota. An already completed object is left unchanged
   * (already_finalized) and an aborted or deleted one reports already_aborted, so the call is safe
   * to repeat. reason and failure record what went wrong on the client side.
   *
   * Operation `storage.uploads.cancel` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: An anonymous upload link has reached its file limit. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The storage provider failed while removing the uploaded object. Recovery:
   *   `storage.uploads.cancel`.
   * - `STORAGE_CLEANUP_FAILED`: The provider object could not be removed; the object is marked failed
   *   and the cancel can be retried. Recovery: `storage.uploads.cancel`.
   *
   * @example Abort an upload whose transfer failed
   * ```ts
   * await moreflow.storageUploadsCancel({
   *   storageObjectId: "a5e9c314-f972-4131-a426-bf1ceaa3e390",
   *   reason: "transfer_failed",
   *   failure: {
   *     httpStatus: 0,
   *     bytesSent: 16384
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  storageUploadsCancel(
    input: StorageContractMap["storage.uploads.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.uploads.cancel"]['output']>;

  /**
   * Checks the stored object against what storage.uploads.start declared and marks it uploaded, so
   * other operations can read it. For API callers the provider-reported size must match the declared
   * byteSize: a larger object is deleted, its quota released and the call fails, and a size the
   * provider cannot report fails until it can. Retrying with the same Idempotency-Key replays the
   * result.
   *
   * Operation `storage.uploads.complete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: The size or checksum does not match what start declared, or uploads are paused while
   *   account erasure is in progress. Upload the file again with start. Recovery:
   *   `storage.uploads.start`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified, so the upload step did
   *   not run; retry it. Recovery: `storage.uploads.complete`.
   * - `PROVIDER_ERROR`: The storage provider could not read the uploaded object. Recovery:
   *   `storage.uploads.complete`.
   *
   * @example Finalize an uploaded PDF
   * ```ts
   * await moreflow.storageUploadsComplete({
   *   storageObjectId: "a5e9c314-f972-4131-a426-bf1ceaa3e390"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  storageUploadsComplete(
    input: StorageContractMap["storage.uploads.complete"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.uploads.complete"]['output']>;

  /**
   * Reserves storage quota, records a pending storage object in the credential account and returns a
   * short-lived signed request (method, url, headers, expiresAt). Send the file bytes with exactly
   * that method and those headers, including the signed content-length for API callers, then call
   * storage.uploads.complete. Use the returned storageObjectId wherever an operation takes uploaded
   * files, for example attachmentStorageObjectIds on communications.messages.send. Single requests
   * carry files up to the storage provider single-upload limit; an object that is never completed
   * stays pending until storage.uploads.cancel removes it.
   *
   * Operation `storage.uploads.start` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or an anonymous upload link
   *   has reached its file limit. Recovery: `storage.uploads.start`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified, so the upload step did
   *   not run; retry it. Recovery: `storage.uploads.start`.
   * - `PROVIDER_ERROR`: The storage provider could not presign the upload. Recovery:
   *   `storage.uploads.start`.
   *
   * @example Upload a PDF to attach to an email
   * ```ts
   * await moreflow.storageUploadsStart({
   *   contentType: "application/pdf",
   *   byteSize: 48213,
   *   fileName: "angebot.pdf",
   *   purpose: "communication_attachment"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  storageUploadsStart(
    input: StorageContractMap["storage.uploads.start"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.uploads.start"]['output']>;
}

export const storageMethodEntries: ReadonlyArray<readonly [method: string, operationId: StorageOperationId]> = [
  ["storageDownloadUrlBatchGet", "storage.downloadUrl.batchGet"],
  ["storageDownloadUrlGet", "storage.downloadUrl.get"],
  ["storageInlineUploadsCreate", "storage.inlineUploads.create"],
  ["storageObjectsGet", "storage.objects.get"],
  ["storageObjectsImport", "storage.objects.import"],
  ["storageUploadsCancel", "storage.uploads.cancel"],
  ["storageUploadsComplete", "storage.uploads.complete"],
  ["storageUploadsStart", "storage.uploads.start"],
];

export function createStorageModuleClient(invoker: OperationInvoker): StorageModuleClient {
  return {
    storageDownloadUrlBatchGet(input, options) {
      return invoker.invokeOperation("storage.downloadUrl.batchGet", input, options) as Promise<StorageContractMap["storage.downloadUrl.batchGet"]['output']>;
    },
    storageDownloadUrlGet(input, options) {
      return invoker.invokeOperation("storage.downloadUrl.get", input, options) as Promise<StorageContractMap["storage.downloadUrl.get"]['output']>;
    },
    storageInlineUploadsCreate(input, options) {
      return invoker.invokeOperation("storage.inlineUploads.create", input, options) as Promise<StorageContractMap["storage.inlineUploads.create"]['output']>;
    },
    storageObjectsGet(input, options) {
      return invoker.invokeOperation("storage.objects.get", input, options) as Promise<StorageContractMap["storage.objects.get"]['output']>;
    },
    storageObjectsImport(input, options) {
      return invoker.invokeOperation("storage.objects.import", input, options) as Promise<StorageContractMap["storage.objects.import"]['output']>;
    },
    storageUploadsCancel(input, options) {
      return invoker.invokeOperation("storage.uploads.cancel", input, options) as Promise<StorageContractMap["storage.uploads.cancel"]['output']>;
    },
    storageUploadsComplete(input, options) {
      return invoker.invokeOperation("storage.uploads.complete", input, options) as Promise<StorageContractMap["storage.uploads.complete"]['output']>;
    },
    storageUploadsStart(input, options) {
      return invoker.invokeOperation("storage.uploads.start", input, options) as Promise<StorageContractMap["storage.uploads.start"]['output']>;
    },
  };
}
