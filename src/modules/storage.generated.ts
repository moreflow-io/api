// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';

import type { ApiOperationError, StandardApiErrorCode, StorageInlineUploadsCreateOutputObject, StorageUploadsCompleteOutputObject } from '../shared-types.generated.js';

export type StorageContractMap = {
  "storage.downloadUrl.batchGet": {
    input: { storageObjectIds: Array<string>; };
    output: { items: Array<{ storageObjectId: string; download: ({ method: ("GET") | ("PUT"); url: string; headers: Record<string, string>; expiresAt: string; }) | (null); error: ({ code: string; message: string; }) | (null); }>; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "PROVIDER_ERROR">;
  };
  "storage.downloadUrl.get": {
    input: { storageObjectId: string; fileName?: string | undefined; expiresInSeconds?: number | undefined; };
    output: { id: string; storageObjectId: string; download: { method: ("GET") | ("PUT"); url: string; headers: Record<string, string>; expiresAt: string; }; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "PROVIDER_ERROR">;
  };
  "storage.inlineUploads.create": {
    input: { contentBase64: string; fileName: string; contentType: string; visibility?: ("private") | ("public") | ("account") | ("client") | undefined; purpose: string; resourceType?: string | undefined; resourceId?: string | undefined; clientId?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null)> | undefined; };
    output: { storageObjectId: string; storageRef: { kind: "object"; storageObjectId: string; }; object: StorageInlineUploadsCreateOutputObject; id: string; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "CONFLICT" | "PROVIDER_UNAVAILABLE" | "PROVIDER_ERROR">;
  };
  "storage.objects.get": {
    input: { id: string; };
    output: { id: string; provider: string; bucketAlias: string; objectKey: string; status: string; visibility: string; contentType: (string) | (null); byteSize: (number) | (null); sha256: (string) | (null); originalName: (string) | (null); purpose: (string) | (null); resourceType: (string) | (null); resourceId: (string) | (null); clientId: (string) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; uploadedAt: (string) | (null); deletedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "storage.objects.import": {
    input: { url: string; fileName?: string | undefined; contentType?: string | undefined; visibility?: ("private") | ("public") | ("account") | ("client") | undefined; purpose: string; resourceType?: string | undefined; resourceId?: string | undefined; clientId?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null)> | undefined; };
    output: { storageObjectId: string; storageRef: { kind: "object"; storageObjectId: string; }; object: StorageInlineUploadsCreateOutputObject; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "CONFLICT" | "PROVIDER_UNAVAILABLE" | "PROVIDER_ERROR">;
  };
  "storage.uploads.cancel": {
    input: { storageObjectId: string; reason?: string | undefined; failure?: { httpStatus: number; bytesSent?: number | undefined; elapsedMs?: number | undefined; online?: boolean | undefined; } | undefined; publicScope?: ({ kind: "client_upload_link"; token: string; ipHash?: string | undefined; userAgent?: string | undefined; }) | ({ kind: "portal_session"; sessionToken: string; }) | ({ kind: "public_chat"; chatbotId: string; visitorId: string; }) | undefined; } & { confirm?: true | undefined; };
    output: { storageObjectId: string; status: ("aborted") | ("already_aborted") | ("already_finalized"); cleanedUp: boolean; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "CONFLICT" | "PROVIDER_ERROR" | "STORAGE_CLEANUP_FAILED">;
  };
  "storage.uploads.complete": {
    input: { storageObjectId: string; byteSize?: number | undefined; sha256?: string | undefined; publicScope?: ({ kind: "client_upload_link"; token: string; ipHash?: string | undefined; userAgent?: string | undefined; }) | ({ kind: "portal_session"; sessionToken: string; }) | ({ kind: "public_chat"; chatbotId: string; visitorId: string; }) | undefined; } & { confirm?: true | undefined; };
    output: { storageObjectId: string; storageRef: { kind: "object"; storageObjectId: string; }; object: StorageUploadsCompleteOutputObject; };
    error: ApiOperationError<StandardApiErrorCode | "IDEMPOTENCY_KEY_REQUIRED" | "CONFLICT" | "INVALID_STATE" | "PROVIDER_UNAVAILABLE" | "PROVIDER_ERROR">;
  };
  "storage.uploads.start": {
    input: { fileName?: string | undefined; contentType: string; byteSize: number; sha256?: string | undefined; checksumSha256Base64?: string | undefined; visibility?: ("private") | ("public") | ("account") | ("client") | undefined; purpose: string; resourceType?: string | undefined; resourceId?: string | undefined; clientId?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null)> | undefined; publicScope?: ({ kind: "client_upload_link"; token: string; ipHash?: string | undefined; userAgent?: string | undefined; }) | ({ kind: "portal_session"; sessionToken: string; }) | ({ kind: "public_chat"; chatbotId: string; visitorId: string; }) | undefined; providerObjectKey?: string | undefined; } & { confirm?: true | undefined; };
    output: { storageObjectId: string; storageRef: { kind: "object"; storageObjectId: string; }; object: StorageUploadsCompleteOutputObject; upload: { method: ("GET") | ("PUT"); url: string; headers: Record<string, string>; expiresAt: string; }; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "CONFLICT" | "PROVIDER_UNAVAILABLE" | "PROVIDER_ERROR">;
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
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "storageDownloadUrlBatchGet",
    contractUri: "moreflow://operations/storage.downloadUrl.batchGet/contract",
    outputSchemaUri: "moreflow://operations/storage.downloadUrl.batchGet/output-schema",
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
  },
  "storage.objects.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "storageObjectsGet",
    contractUri: "moreflow://operations/storage.objects.get/contract",
    outputSchemaUri: "moreflow://operations/storage.objects.get/output-schema",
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
  },
};

/** `client.storage` and `createStorageClient()`: methods named without the `storage` prefix. */
export interface StorageModuleClient {
  /**
   * Batch get storage download URL.
   *
   * Returns one item per requested storage object id, in request order. Each item carries its own
   * signed GET request, or an error with the same code the single download operation would return
   * for that object (NOT_FOUND, FORBIDDEN, INVALID_STATE, VALIDATION_ERROR or PROVIDER_ERROR).
   * Accepts up to 100 ids. Each id spends one unit of the storage.downloadUrl.get rate limit, so a
   * batch presigns no more than single calls would. Presigning does not change any object.
   *
   * Operation `storage.downloadUrl.batchGet` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PROVIDER_ERROR`: The storage provider cannot issue the signed download request. Recovery:
   *   `storage.downloadUrl.get`.
   *
   * @example Get download URLs for several storage objects in one call.
   * ```ts
   * await moreflow.storage.downloadUrlBatchGet({
   *   storageObjectIds: [
   *     "13d081be-989a-450a-8ad3-b9a62917253c"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  downloadUrlBatchGet(
    input: StorageContractMap["storage.downloadUrl.batchGet"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.downloadUrl.batchGet"]['output']>;

  /**
   * Get storage download URL.
   *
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
   * await moreflow.storage.downloadUrlGet({
   *   storageObjectId: "a5e9c314-f972-4131-a426-bf1ceaa3e390"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  downloadUrlGet(
    input: StorageContractMap["storage.downloadUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.downloadUrl.get"]['output']>;

  /**
   * Create storage inline upload.
   *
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
   * await moreflow.storage.inlineUploadsCreate({
   *   contentBase64: "SGVsbG8gd29ybGQ=",
   *   fileName: "notes.txt",
   *   contentType: "text/plain",
   *   purpose: "client_file"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  inlineUploadsCreate(
    input: StorageContractMap["storage.inlineUploads.create"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.inlineUploads.create"]['output']>;

  /**
   * Get storage object.
   *
   * Returns the storage object metadata of the account by id: status, storage key and provider,
   * content type, byte size, original name, purpose, linked resource and client, and when the upload
   * was finalized. Requires account membership; fails with NOT_FOUND for an id outside the account.
   * For a download link call storage.downloadUrl.get.
   *
   * Operation `storage.objects.get` (query, beta, contract v2).
   *
   * @example Read an uploaded file
   * ```ts
   * await moreflow.storage.objectsGet({
   *   id: "f6d2b8e4-0a3c-4f7d-9e1b-5c8a2d4f6b07"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  objectsGet(
    input: StorageContractMap["storage.objects.get"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.objects.get"]['output']>;

  /**
   * Import storage objects.
   *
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
   * await moreflow.storage.objectsImport({
   *   url: "https://cdn.example.com/proposals/angebot.pdf",
   *   fileName: "angebot.pdf",
   *   purpose: "communication_attachment"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  objectsImport(
    input: StorageContractMap["storage.objects.import"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.objects.import"]['output']>;

  /**
   * Cancel storage upload.
   *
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
   * await moreflow.storage.uploadsCancel({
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
  uploadsCancel(
    input: StorageContractMap["storage.uploads.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.uploads.cancel"]['output']>;

  /**
   * Complete storage upload.
   *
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
   * - `CONFLICT`: The upload is no longer pending, the size or checksum does not match what start
   *   declared, or uploads are paused while account erasure is in progress. Upload the file again with
   *   start. Recovery: `storage.uploads.start`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified, so the upload step did
   *   not run; retry it. Recovery: `storage.uploads.complete`.
   * - `PROVIDER_ERROR`: The storage provider could not read the uploaded object. Recovery:
   *   `storage.uploads.complete`.
   *
   * @example Finalize an uploaded PDF
   * ```ts
   * await moreflow.storage.uploadsComplete({
   *   storageObjectId: "a5e9c314-f972-4131-a426-bf1ceaa3e390"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadsComplete(
    input: StorageContractMap["storage.uploads.complete"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.uploads.complete"]['output']>;

  /**
   * Start storage upload.
   *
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
   * await moreflow.storage.uploadsStart({
   *   contentType: "application/pdf",
   *   byteSize: 48213,
   *   fileName: "angebot.pdf",
   *   purpose: "communication_attachment"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadsStart(
    input: StorageContractMap["storage.uploads.start"]['input'],
    options?: RequestOptions
  ): Promise<StorageContractMap["storage.uploads.start"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface StorageFlatMethods {
  /**
   * Batch get storage download URL.
   *
   * Returns one item per requested storage object id, in request order. Each item carries its own
   * signed GET request, or an error with the same code the single download operation would return
   * for that object (NOT_FOUND, FORBIDDEN, INVALID_STATE, VALIDATION_ERROR or PROVIDER_ERROR).
   * Accepts up to 100 ids. Each id spends one unit of the storage.downloadUrl.get rate limit, so a
   * batch presigns no more than single calls would. Presigning does not change any object.
   *
   * Operation `storage.downloadUrl.batchGet` (query, beta, contract v3).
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
   * Get storage download URL.
   *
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
   * Create storage inline upload.
   *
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
   * Get storage object.
   *
   * Returns the storage object metadata of the account by id: status, storage key and provider,
   * content type, byte size, original name, purpose, linked resource and client, and when the upload
   * was finalized. Requires account membership; fails with NOT_FOUND for an id outside the account.
   * For a download link call storage.downloadUrl.get.
   *
   * Operation `storage.objects.get` (query, beta, contract v2).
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
   * Import storage objects.
   *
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
   * Cancel storage upload.
   *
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
   * Complete storage upload.
   *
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
   * - `CONFLICT`: The upload is no longer pending, the size or checksum does not match what start
   *   declared, or uploads are paused while account erasure is in progress. Upload the file again with
   *   start. Recovery: `storage.uploads.start`.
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
   * Start storage upload.
   *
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
    downloadUrlBatchGet(input, options) {
      return invoker.invokeOperation("storage.downloadUrl.batchGet", input, options) as Promise<StorageContractMap["storage.downloadUrl.batchGet"]['output']>;
    },
    downloadUrlGet(input, options) {
      return invoker.invokeOperation("storage.downloadUrl.get", input, options) as Promise<StorageContractMap["storage.downloadUrl.get"]['output']>;
    },
    inlineUploadsCreate(input, options) {
      return invoker.invokeOperation("storage.inlineUploads.create", input, options) as Promise<StorageContractMap["storage.inlineUploads.create"]['output']>;
    },
    objectsGet(input, options) {
      return invoker.invokeOperation("storage.objects.get", input, options) as Promise<StorageContractMap["storage.objects.get"]['output']>;
    },
    objectsImport(input, options) {
      return invoker.invokeOperation("storage.objects.import", input, options) as Promise<StorageContractMap["storage.objects.import"]['output']>;
    },
    uploadsCancel(input, options) {
      return invoker.invokeOperation("storage.uploads.cancel", input, options) as Promise<StorageContractMap["storage.uploads.cancel"]['output']>;
    },
    uploadsComplete(input, options) {
      return invoker.invokeOperation("storage.uploads.complete", input, options) as Promise<StorageContractMap["storage.uploads.complete"]['output']>;
    },
    uploadsStart(input, options) {
      return invoker.invokeOperation("storage.uploads.start", input, options) as Promise<StorageContractMap["storage.uploads.start"]['output']>;
    },
  };
}
