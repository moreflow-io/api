// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, DealsFileLinksCreateOutputFile } from '../shared-types.generated.js';

export type FilesContractMap = {
  "files.batchDelete": {
    input: { clientId: ApiClientId; fileIds: Array<string>; } & { confirm?: true | undefined; };
    output: { archivedFileIds: Array<string>; alreadyArchivedFileIds: Array<string>; failures: Array<{ fileId: string; reason: ("file_not_found") | ("is_folder"); message: string; recovery: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "files.create": {
    input: { id?: string | undefined; parentId?: string | undefined; name: string; storageObjectId?: string | undefined; clientId?: ApiClientId | undefined; contractId?: string | undefined; invoiceId?: string | undefined; mimeType?: string | undefined; sizeBytes?: number | undefined; uploadedByClient?: boolean | undefined; hiddenFromClient?: boolean | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: DealsFileLinksCreateOutputFile;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND")>;
  };
  "files.delete": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "files.directoryEntries.list": {
    input: { parentId?: (string) | (null) | undefined; clientId?: ApiClientId | undefined; contractId?: string | undefined; invoiceId?: string | undefined; deleted?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<DealsFileLinksCreateOutputFile>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "files.folders.create": {
    input: { id?: string | undefined; name: string; parentId?: string | undefined; clientId?: ApiClientId | undefined; contractId?: string | undefined; invoiceId?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: DealsFileLinksCreateOutputFile;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "files.folders.delete": {
    input: { folderId: string; strategy: ("move_to_parent") | ("delete"); } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("CONFLICT")>;
  };
  "files.folders.list": {
    input: { clientId?: ApiClientId | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<DealsFileLinksCreateOutputFile>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "files.location.update": {
    input: { id: string; parentId: (string) | (null); } & { confirm?: true | undefined; };
    output: DealsFileLinksCreateOutputFile;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
  "files.name.update": {
    input: { id: string; name: string; } & { confirm?: true | undefined; };
    output: DealsFileLinksCreateOutputFile;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "files.restore": {
    input: { id: string; data?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: DealsFileLinksCreateOutputFile;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "files.update": {
    input: { id: string; parentId?: (string) | (null) | undefined; name?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; hiddenFromClient?: boolean | undefined; deleted?: boolean | undefined; } & { confirm?: true | undefined; };
    output: DealsFileLinksCreateOutputFile;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
};

export type FilesOperationId = keyof FilesContractMap;

export const filesOperationIds = [
  "files.batchDelete",
  "files.create",
  "files.delete",
  "files.directoryEntries.list",
  "files.folders.create",
  "files.folders.delete",
  "files.folders.list",
  "files.location.update",
  "files.name.update",
  "files.restore",
  "files.update",
] as const satisfies readonly FilesOperationId[];

export const filesOperationMetadata: Readonly<Record<FilesOperationId, PublicApiOperationMetadata>> = {
  "files.batchDelete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesBatchDelete",
    contractUri: "moreflow://operations/files.batchDelete/contract",
    outputSchemaUri: "moreflow://operations/files.batchDelete/output-schema",
    get errors() {
      return declaredErrors("files.batchDelete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "files.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "filesCreate",
    contractUri: "moreflow://operations/files.create/contract",
    outputSchemaUri: "moreflow://operations/files.create/output-schema",
    get errors() {
      return declaredErrors("files.create", [22,25,2,3,4,5,6,7,8,9,10,11,620,621]);
    }
  },
  "files.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "filesDelete",
    contractUri: "moreflow://operations/files.delete/contract",
    outputSchemaUri: "moreflow://operations/files.delete/output-schema",
    get errors() {
      return declaredErrors("files.delete", [22,25,16,2,3,4,5,6,7,8,9,10,11,622]);
    }
  },
  "files.directoryEntries.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "filesDirectoryEntriesList",
    contractUri: "moreflow://operations/files.directoryEntries.list/contract",
    outputSchemaUri: "moreflow://operations/files.directoryEntries.list/output-schema",
    get errors() {
      return declaredErrors("files.directoryEntries.list", [22,25,16,0,2,3,4,7,8,9,10,11,623]);
    }
  },
  "files.folders.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "filesFoldersCreate",
    contractUri: "moreflow://operations/files.folders.create/contract",
    outputSchemaUri: "moreflow://operations/files.folders.create/output-schema",
    get errors() {
      return declaredErrors("files.folders.create", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,621]);
    }
  },
  "files.folders.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "filesFoldersDelete",
    contractUri: "moreflow://operations/files.folders.delete/contract",
    outputSchemaUri: "moreflow://operations/files.folders.delete/output-schema",
    get errors() {
      return declaredErrors("files.folders.delete", [22,25,1,2,3,4,5,6,7,8,9,10,11,624,625,626]);
    }
  },
  "files.folders.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "filesFoldersList",
    contractUri: "moreflow://operations/files.folders.list/contract",
    outputSchemaUri: "moreflow://operations/files.folders.list/output-schema",
    get errors() {
      return declaredErrors("files.folders.list", [22,25,16,0,2,3,4,7,8,9,10,11,623]);
    }
  },
  "files.location.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "filesLocationUpdate",
    contractUri: "moreflow://operations/files.location.update/contract",
    outputSchemaUri: "moreflow://operations/files.location.update/output-schema",
    get errors() {
      return declaredErrors("files.location.update", [22,25,1,2,3,4,5,6,7,8,9,10,11,622,627]);
    }
  },
  "files.name.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "filesNameUpdate",
    contractUri: "moreflow://operations/files.name.update/contract",
    outputSchemaUri: "moreflow://operations/files.name.update/output-schema",
    get errors() {
      return declaredErrors("files.name.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,622]);
    }
  },
  "files.restore": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "filesRestore",
    contractUri: "moreflow://operations/files.restore/contract",
    outputSchemaUri: "moreflow://operations/files.restore/output-schema",
    get errors() {
      return declaredErrors("files.restore", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,622]);
    }
  },
  "files.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "filesUpdate",
    contractUri: "moreflow://operations/files.update/contract",
    outputSchemaUri: "moreflow://operations/files.update/output-schema",
    get errors() {
      return declaredErrors("files.update", [22,25,2,3,4,5,6,7,8,9,10,11,622,627]);
    }
  },
};

/** `client.files` and `createFilesClient()`: methods named without the `files` prefix. */
export interface FilesModuleClient {
  /**
   * Batch delete files.
   *
   * Archives up to 500 files of one client at once and reports per file whether it was archived,
   * already archived, or skipped with a reason. Folders are skipped; delete them with
   * files.folders.delete. Archived files can be brought back with files.restore.
   *
   * Operation `files.batchDelete` (mutation, beta, contract v1).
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
   * @example Archive two outdated uploads for one client
   * ```ts
   * await moreflow.files.batchDelete({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   fileIds: [
   *     "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *     "1b5e8c2d-6f3a-4d7b-9e1c-8a2f5d4b6c70"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  batchDelete(
    input: FilesContractMap["files.batchDelete"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.batchDelete"]['output']>;

  /**
   * Create file.
   *
   * Creates a file entry in the account file tree, optionally in a folder (parentId) and linked to a
   * client, contract or invoice. Upload the bytes first with storage.uploads.start and pass the
   * storageObjectId; hiddenFromClient keeps the file out of the client portal. Fails when the file
   * exceeds the upload size limit.
   *
   * Operation `files.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Create client file metadata
   * ```ts
   * await moreflow.files.create({
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96",
   *   name: "contract-2026.pdf",
   *   storageObjectId: "f6d2b8e4-0a3c-4f7d-9e1b-5c8a2d4f6b07",
   *   mimeType: "application/pdf",
   *   sizeBytes: 12450
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: FilesContractMap["files.create"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.create"]['output']>;

  /**
   * Delete file.
   *
   * Soft-deletes one file in the account file tree. Restore an archived file with files.restore.
   *
   * Operation `files.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Archive a file
   * ```ts
   * await moreflow.files.delete({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  delete(
    input: FilesContractMap["files.delete"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.delete"]['output']>;

  /**
   * List files directory entries.
   *
   * Requires account membership. Lists one folder level: parentId null or omitted is the root, a
   * folder id its children. Narrow by clientId, contractId or invoiceId; deleted true lists the
   * archived files of the scope across all folders instead. Up to 100 per page; pass nextCursor as
   * cursor for the next page. Use files.folders.list to pick a move target.
   *
   * Operation `files.directoryEntries.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("files.directoryEntries.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or was issued by a different listing. Recovery:
   *   `files.directoryEntries.list`.
   *
   * @example Root folder of a client
   * ```ts
   * await moreflow.files.directoryEntriesList({
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96"
   * });
   * ```
   *
   * @example Contents of a subfolder
   * ```ts
   * await moreflow.files.directoryEntriesList({
   *   parentId: "7a4c2e9f-1b6d-4e3a-8c5f-0d9b2e6a4c17",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  directoryEntriesList(
    input?: FilesContractMap["files.directoryEntries.list"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.directoryEntries.list"]['output']>;

  /**
   * Create files folder.
   *
   * Creates one folder record in the account file tree, optionally under a parent folder and linked
   * to one client, contract, or invoice. It moves no file content and returns the new folder record.
   * Use files.batchDelete or files.folders.delete to remove a folder that was created in error.
   *
   * Operation `files.folders.create` (mutation, beta, contract v2).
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
   * @example Create a contracts folder for one client
   * ```ts
   * await moreflow.files.foldersCreate({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   name: "Verträge 2026"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  foldersCreate(
    input: FilesContractMap["files.folders.create"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.folders.create"]['output']>;

  /**
   * Delete files folder.
   *
   * Archives the folder and, in the same transaction, either moves its active direct children to the
   * folder's parent (strategy move_to_parent) or archives every active descendant (strategy delete).
   * Archived items can be brought back with files.restore.
   *
   * Operation `files.folders.delete` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The folder is already deleted. Recovery: `files.restore`.
   *
   * @example Delete a folder and lift its children
   * ```ts
   * await moreflow.files.foldersDelete({
   *   folderId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   strategy: "move_to_parent"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  foldersDelete(
    input: FilesContractMap["files.folders.delete"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.folders.delete"]['output']>;

  /**
   * List files folders.
   *
   * Requires account membership. Returns every active folder of the account across all levels, each
   * with its display path from the root, so a move target can be chosen without walking the tree;
   * clientId limits it to one client. Up to 100 per page; pass nextCursor as cursor. Browse one
   * folder's contents with files.directoryEntries.list.
   *
   * Operation `files.folders.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("files.folders.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or was issued by a different listing. Recovery:
   *   `files.folders.list`.
   *
   * @example All folders of the account
   * ```ts
   * await moreflow.files.foldersList({});
   * ```
   *
   * @example Folders of one client
   * ```ts
   * await moreflow.files.foldersList({
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  foldersList(
    input?: FilesContractMap["files.folders.list"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.folders.list"]['output']>;

  /**
   * Update files location.
   *
   * Changes the parent folder of one file or folder in the account file tree; a null parentId moves
   * it to the top level. The move does not copy content. Moving it back to its previous parent
   * reverses the change. The operation rejects moves that would create a cycle.
   *
   * Operation `files.location.update` (mutation, beta, contract v2).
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
   * @example Move a file into a client folder
   * ```ts
   * await moreflow.files.locationUpdate({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   parentId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  locationUpdate(
    input: FilesContractMap["files.location.update"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.location.update"]['output']>;

  /**
   * Update files name.
   *
   * Changes the display name of one file or folder in the account file tree. The stored content, its
   * storage object, and its client, contract, and invoice links are unchanged. Renaming again with
   * the previous name reverses the change.
   *
   * Operation `files.name.update` (mutation, beta, contract v2).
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
   * @example Rename a signed contract PDF
   * ```ts
   * await moreflow.files.nameUpdate({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   name: "Vertrag signiert 2026-03.pdf"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  nameUpdate(
    input: FilesContractMap["files.name.update"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.name.update"]['output']>;

  /**
   * Restore file.
   *
   * Brings one archived file back into the active account file tree, which reverses
   * files.batchDelete for that file. Use it when an archive was a mistake; it returns the restored
   * file record.
   *
   * Operation `files.restore` (mutation, beta, contract v2).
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
   * @example Restore a file that was archived by mistake
   * ```ts
   * await moreflow.files.restore({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  restore(
    input: FilesContractMap["files.restore"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.restore"]['output']>;

  /**
   * Update file.
   *
   * Updates one file or folder in the account file tree: a new name, a new parent folder (null moves
   * it to the root), replacement metadata, client-portal visibility, or deleted true to archive and
   * false to restore it. Omitted fields stay unchanged.
   *
   * Operation `files.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Hide a file from the client portal
   * ```ts
   * await moreflow.files.update({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   hiddenFromClient: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  update(
    input: FilesContractMap["files.update"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.update"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface FilesFlatMethods {
  /**
   * Batch delete files.
   *
   * Archives up to 500 files of one client at once and reports per file whether it was archived,
   * already archived, or skipped with a reason. Folders are skipped; delete them with
   * files.folders.delete. Archived files can be brought back with files.restore.
   *
   * Operation `files.batchDelete` (mutation, beta, contract v1).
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
   * @example Archive two outdated uploads for one client
   * ```ts
   * await moreflow.filesBatchDelete({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   fileIds: [
   *     "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *     "1b5e8c2d-6f3a-4d7b-9e1c-8a2f5d4b6c70"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesBatchDelete(
    input: FilesContractMap["files.batchDelete"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.batchDelete"]['output']>;

  /**
   * Create file.
   *
   * Creates a file entry in the account file tree, optionally in a folder (parentId) and linked to a
   * client, contract or invoice. Upload the bytes first with storage.uploads.start and pass the
   * storageObjectId; hiddenFromClient keeps the file out of the client portal. Fails when the file
   * exceeds the upload size limit.
   *
   * Operation `files.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Create client file metadata
   * ```ts
   * await moreflow.filesCreate({
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96",
   *   name: "contract-2026.pdf",
   *   storageObjectId: "f6d2b8e4-0a3c-4f7d-9e1b-5c8a2d4f6b07",
   *   mimeType: "application/pdf",
   *   sizeBytes: 12450
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesCreate(
    input: FilesContractMap["files.create"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.create"]['output']>;

  /**
   * Delete file.
   *
   * Soft-deletes one file in the account file tree. Restore an archived file with files.restore.
   *
   * Operation `files.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Archive a file
   * ```ts
   * await moreflow.filesDelete({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesDelete(
    input: FilesContractMap["files.delete"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.delete"]['output']>;

  /**
   * List files directory entries.
   *
   * Requires account membership. Lists one folder level: parentId null or omitted is the root, a
   * folder id its children. Narrow by clientId, contractId or invoiceId; deleted true lists the
   * archived files of the scope across all folders instead. Up to 100 per page; pass nextCursor as
   * cursor for the next page. Use files.folders.list to pick a move target.
   *
   * Operation `files.directoryEntries.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("files.directoryEntries.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or was issued by a different listing. Recovery:
   *   `files.directoryEntries.list`.
   *
   * @example Root folder of a client
   * ```ts
   * await moreflow.filesDirectoryEntriesList({
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96"
   * });
   * ```
   *
   * @example Contents of a subfolder
   * ```ts
   * await moreflow.filesDirectoryEntriesList({
   *   parentId: "7a4c2e9f-1b6d-4e3a-8c5f-0d9b2e6a4c17",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesDirectoryEntriesList(
    input?: FilesContractMap["files.directoryEntries.list"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.directoryEntries.list"]['output']>;

  /**
   * Create files folder.
   *
   * Creates one folder record in the account file tree, optionally under a parent folder and linked
   * to one client, contract, or invoice. It moves no file content and returns the new folder record.
   * Use files.batchDelete or files.folders.delete to remove a folder that was created in error.
   *
   * Operation `files.folders.create` (mutation, beta, contract v2).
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
   * @example Create a contracts folder for one client
   * ```ts
   * await moreflow.filesFoldersCreate({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   name: "Verträge 2026"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesFoldersCreate(
    input: FilesContractMap["files.folders.create"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.folders.create"]['output']>;

  /**
   * Delete files folder.
   *
   * Archives the folder and, in the same transaction, either moves its active direct children to the
   * folder's parent (strategy move_to_parent) or archives every active descendant (strategy delete).
   * Archived items can be brought back with files.restore.
   *
   * Operation `files.folders.delete` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The folder is already deleted. Recovery: `files.restore`.
   *
   * @example Delete a folder and lift its children
   * ```ts
   * await moreflow.filesFoldersDelete({
   *   folderId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   strategy: "move_to_parent"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesFoldersDelete(
    input: FilesContractMap["files.folders.delete"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.folders.delete"]['output']>;

  /**
   * List files folders.
   *
   * Requires account membership. Returns every active folder of the account across all levels, each
   * with its display path from the root, so a move target can be chosen without walking the tree;
   * clientId limits it to one client. Up to 100 per page; pass nextCursor as cursor. Browse one
   * folder's contents with files.directoryEntries.list.
   *
   * Operation `files.folders.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("files.folders.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or was issued by a different listing. Recovery:
   *   `files.folders.list`.
   *
   * @example All folders of the account
   * ```ts
   * await moreflow.filesFoldersList({});
   * ```
   *
   * @example Folders of one client
   * ```ts
   * await moreflow.filesFoldersList({
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesFoldersList(
    input?: FilesContractMap["files.folders.list"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.folders.list"]['output']>;

  /**
   * Update files location.
   *
   * Changes the parent folder of one file or folder in the account file tree; a null parentId moves
   * it to the top level. The move does not copy content. Moving it back to its previous parent
   * reverses the change. The operation rejects moves that would create a cycle.
   *
   * Operation `files.location.update` (mutation, beta, contract v2).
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
   * @example Move a file into a client folder
   * ```ts
   * await moreflow.filesLocationUpdate({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   parentId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesLocationUpdate(
    input: FilesContractMap["files.location.update"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.location.update"]['output']>;

  /**
   * Update files name.
   *
   * Changes the display name of one file or folder in the account file tree. The stored content, its
   * storage object, and its client, contract, and invoice links are unchanged. Renaming again with
   * the previous name reverses the change.
   *
   * Operation `files.name.update` (mutation, beta, contract v2).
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
   * @example Rename a signed contract PDF
   * ```ts
   * await moreflow.filesNameUpdate({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   name: "Vertrag signiert 2026-03.pdf"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesNameUpdate(
    input: FilesContractMap["files.name.update"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.name.update"]['output']>;

  /**
   * Restore file.
   *
   * Brings one archived file back into the active account file tree, which reverses
   * files.batchDelete for that file. Use it when an archive was a mistake; it returns the restored
   * file record.
   *
   * Operation `files.restore` (mutation, beta, contract v2).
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
   * @example Restore a file that was archived by mistake
   * ```ts
   * await moreflow.filesRestore({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesRestore(
    input: FilesContractMap["files.restore"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.restore"]['output']>;

  /**
   * Update file.
   *
   * Updates one file or folder in the account file tree: a new name, a new parent folder (null moves
   * it to the root), replacement metadata, client-portal visibility, or deleted true to archive and
   * false to restore it. Omitted fields stay unchanged.
   *
   * Operation `files.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Hide a file from the client portal
   * ```ts
   * await moreflow.filesUpdate({
   *   id: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   hiddenFromClient: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  filesUpdate(
    input: FilesContractMap["files.update"]['input'],
    options?: RequestOptions
  ): Promise<FilesContractMap["files.update"]['output']>;
}

export const filesMethodEntries: ReadonlyArray<readonly [method: string, operationId: FilesOperationId]> = [
  ["filesBatchDelete", "files.batchDelete"],
  ["filesCreate", "files.create"],
  ["filesDelete", "files.delete"],
  ["filesDirectoryEntriesList", "files.directoryEntries.list"],
  ["filesFoldersCreate", "files.folders.create"],
  ["filesFoldersDelete", "files.folders.delete"],
  ["filesFoldersList", "files.folders.list"],
  ["filesLocationUpdate", "files.location.update"],
  ["filesNameUpdate", "files.name.update"],
  ["filesRestore", "files.restore"],
  ["filesUpdate", "files.update"],
];

export function createFilesModuleClient(invoker: OperationInvoker): FilesModuleClient {
  return {
    batchDelete(input, options) {
      return invoker.invokeOperation("files.batchDelete", input, options) as Promise<FilesContractMap["files.batchDelete"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("files.create", input, options) as Promise<FilesContractMap["files.create"]['output']>;
    },
    delete(input, options) {
      return invoker.invokeOperation("files.delete", input, options) as Promise<FilesContractMap["files.delete"]['output']>;
    },
    directoryEntriesList(input = {}, options) {
      return invoker.invokeOperation("files.directoryEntries.list", input, options) as Promise<FilesContractMap["files.directoryEntries.list"]['output']>;
    },
    foldersCreate(input, options) {
      return invoker.invokeOperation("files.folders.create", input, options) as Promise<FilesContractMap["files.folders.create"]['output']>;
    },
    foldersDelete(input, options) {
      return invoker.invokeOperation("files.folders.delete", input, options) as Promise<FilesContractMap["files.folders.delete"]['output']>;
    },
    foldersList(input = {}, options) {
      return invoker.invokeOperation("files.folders.list", input, options) as Promise<FilesContractMap["files.folders.list"]['output']>;
    },
    locationUpdate(input, options) {
      return invoker.invokeOperation("files.location.update", input, options) as Promise<FilesContractMap["files.location.update"]['output']>;
    },
    nameUpdate(input, options) {
      return invoker.invokeOperation("files.name.update", input, options) as Promise<FilesContractMap["files.name.update"]['output']>;
    },
    restore(input, options) {
      return invoker.invokeOperation("files.restore", input, options) as Promise<FilesContractMap["files.restore"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("files.update", input, options) as Promise<FilesContractMap["files.update"]['output']>;
    },
  };
}
