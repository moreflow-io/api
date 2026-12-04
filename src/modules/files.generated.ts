/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, FilesCreateOutput } from '../shared-types.generated.js';

export type FilesContractMap = {
  "files.batchDelete": {
    input: { clientId: ApiClientId; fileIds: Array<string>; } & { confirm?: true | undefined; };
    output: { archivedFileIds: Array<string>; alreadyArchivedFileIds: Array<string>; failures: Array<{ fileId: string; reason: ("file_not_found") | ("is_folder"); message: string; recovery: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "files.create": {
    input: { id?: string | undefined; parentId?: string | undefined; name: string; storageObjectId?: string | undefined; clientId?: ApiClientId | undefined; contractId?: string | undefined; invoiceId?: string | undefined; mimeType?: string | undefined; sizeBytes?: number | undefined; uploadedByClient?: boolean | undefined; hiddenFromClient?: boolean | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: FilesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND")>;
  };
  "files.delete": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "files.directoryEntries.list": {
    input: { parentId?: (string) | (null) | undefined; clientId?: ApiClientId | undefined; contractId?: string | undefined; invoiceId?: string | undefined; deleted?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<FilesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "files.folders.create": {
    input: { id?: string | undefined; name: string; parentId?: string | undefined; clientId?: ApiClientId | undefined; contractId?: string | undefined; invoiceId?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: FilesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "files.folders.delete": {
    input: { folderId: string; strategy: ("move_to_parent") | ("delete"); } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("CONFLICT")>;
  };
  "files.folders.list": {
    input: { clientId?: ApiClientId | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<FilesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "files.location.update": {
    input: { id: string; parentId: (string) | (null); } & { confirm?: true | undefined; };
    output: FilesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
  "files.name.update": {
    input: { id: string; name: string; } & { confirm?: true | undefined; };
    output: FilesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "files.restore": {
    input: { id: string; data?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: FilesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "files.update": {
    input: { id: string; parentId?: (string) | (null) | undefined; name?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; hiddenFromClient?: boolean | undefined; deleted?: boolean | undefined; } & { confirm?: true | undefined; };
    output: FilesCreateOutput;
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
    errors: declaredErrors("files.batchDelete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11])
  },
  "files.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesCreate",
    contractUri: "moreflow://operations/files.create/contract",
    outputSchemaUri: "moreflow://operations/files.create/output-schema",
    errors: declaredErrors("files.create", [0,1,4,5,6,13,14,7,8,9,10,11,572,573])
  },
  "files.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesDelete",
    contractUri: "moreflow://operations/files.delete/contract",
    outputSchemaUri: "moreflow://operations/files.delete/output-schema",
    errors: declaredErrors("files.delete", [0,1,2,4,5,6,13,14,7,8,9,10,11,574])
  },
  "files.directoryEntries.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "filesDirectoryEntriesList",
    contractUri: "moreflow://operations/files.directoryEntries.list/contract",
    outputSchemaUri: "moreflow://operations/files.directoryEntries.list/output-schema",
    errors: declaredErrors("files.directoryEntries.list", [0,1,2,3,4,5,6,7,8,9,10,11,575])
  },
  "files.folders.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesFoldersCreate",
    contractUri: "moreflow://operations/files.folders.create/contract",
    outputSchemaUri: "moreflow://operations/files.folders.create/output-schema",
    errors: declaredErrors("files.folders.create", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,573])
  },
  "files.folders.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesFoldersDelete",
    contractUri: "moreflow://operations/files.folders.delete/contract",
    outputSchemaUri: "moreflow://operations/files.folders.delete/output-schema",
    errors: declaredErrors("files.folders.delete", [0,1,4,5,6,13,14,7,8,9,10,11,576,577,578])
  },
  "files.folders.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "filesFoldersList",
    contractUri: "moreflow://operations/files.folders.list/contract",
    outputSchemaUri: "moreflow://operations/files.folders.list/output-schema",
    errors: declaredErrors("files.folders.list", [0,1,2,3,4,5,6,7,8,9,10,11,575])
  },
  "files.location.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesLocationUpdate",
    contractUri: "moreflow://operations/files.location.update/contract",
    outputSchemaUri: "moreflow://operations/files.location.update/output-schema",
    errors: declaredErrors("files.location.update", [0,1,12,4,5,6,13,14,7,8,9,10,11,574,579])
  },
  "files.name.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesNameUpdate",
    contractUri: "moreflow://operations/files.name.update/contract",
    outputSchemaUri: "moreflow://operations/files.name.update/output-schema",
    errors: declaredErrors("files.name.update", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,574])
  },
  "files.restore": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesRestore",
    contractUri: "moreflow://operations/files.restore/contract",
    outputSchemaUri: "moreflow://operations/files.restore/output-schema",
    errors: declaredErrors("files.restore", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,574])
  },
  "files.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "filesUpdate",
    contractUri: "moreflow://operations/files.update/contract",
    outputSchemaUri: "moreflow://operations/files.update/output-schema",
    errors: declaredErrors("files.update", [0,1,4,5,6,13,14,7,8,9,10,11,574,579])
  },
};

export interface FilesModuleClient {
  /**
   * Files Batch Delete.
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
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
   * Files Create.
   *
   * Create durable typed file metadata separate from object storage.
   *
   * Operation `files.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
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
   * Files Delete.
   *
   * Soft-deletes one file in the account file tree. Restore an archived file with files.restore.
   *
   * Operation `files.delete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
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
   * Files Directory Entries List.
   *
   * Requires account membership. Lists one folder level: parentId null or omitted is the root, a
   * folder id its children. Narrow by clientId, contractId or invoiceId; deleted true lists the
   * archived files of the scope across all folders instead. Up to 100 per page; pass nextCursor as
   * cursor for the next page. Use files.folders.list to pick a move target.
   *
   * Operation `files.directoryEntries.list` (query, beta, contract v1).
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
   * Files Folders Create.
   *
   * Creates one folder record in the account file tree, optionally under a parent folder and linked
   * to one client, contract, or invoice. It moves no file content and returns the new folder record.
   * Use files.batchDelete or files.folders.delete to remove a folder that was created in error.
   *
   * Operation `files.folders.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
   * Files Folders Delete.
   *
   * Archives the folder and, in the same transaction, either moves its active direct children to the
   * folder's parent (strategy move_to_parent) or archives every active descendant (strategy delete).
   * Archived items can be brought back with files.restore.
   *
   * Operation `files.folders.delete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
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
   * Files Folders List.
   *
   * Requires account membership. Returns every active folder of the account across all levels, each
   * with its display path from the root, so a move target can be chosen without walking the tree;
   * clientId limits it to one client. Up to 100 per page; pass nextCursor as cursor. Browse one
   * folder's contents with files.directoryEntries.list.
   *
   * Operation `files.folders.list` (query, beta, contract v1).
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
   * Files Location Update.
   *
   * Changes the parent folder of one file or folder in the account file tree; a null parentId moves
   * it to the top level. The move does not copy content. Moving it back to its previous parent
   * reverses the change. The operation rejects moves that would create a cycle.
   *
   * Operation `files.location.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
   * Files Name Update.
   *
   * Changes the display name of one file or folder in the account file tree. The stored content, its
   * storage object, and its client, contract, and invoice links are unchanged. Renaming again with
   * the previous name reverses the change.
   *
   * Operation `files.name.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
   * Files Restore.
   *
   * Brings one archived file back into the active account file tree, which reverses
   * files.batchDelete for that file. Use it when an archive was a mistake; it returns the restored
   * file record.
   *
   * Operation `files.restore` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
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
   * Files Update.
   *
   * Update, move, rename, or archive durable typed file metadata.
   *
   * Operation `files.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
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
    filesBatchDelete(input, options) {
      return invoker.invokeOperation("files.batchDelete", input, options) as Promise<FilesContractMap["files.batchDelete"]['output']>;
    },
    filesCreate(input, options) {
      return invoker.invokeOperation("files.create", input, options) as Promise<FilesContractMap["files.create"]['output']>;
    },
    filesDelete(input, options) {
      return invoker.invokeOperation("files.delete", input, options) as Promise<FilesContractMap["files.delete"]['output']>;
    },
    filesDirectoryEntriesList(input = {}, options) {
      return invoker.invokeOperation("files.directoryEntries.list", input, options) as Promise<FilesContractMap["files.directoryEntries.list"]['output']>;
    },
    filesFoldersCreate(input, options) {
      return invoker.invokeOperation("files.folders.create", input, options) as Promise<FilesContractMap["files.folders.create"]['output']>;
    },
    filesFoldersDelete(input, options) {
      return invoker.invokeOperation("files.folders.delete", input, options) as Promise<FilesContractMap["files.folders.delete"]['output']>;
    },
    filesFoldersList(input = {}, options) {
      return invoker.invokeOperation("files.folders.list", input, options) as Promise<FilesContractMap["files.folders.list"]['output']>;
    },
    filesLocationUpdate(input, options) {
      return invoker.invokeOperation("files.location.update", input, options) as Promise<FilesContractMap["files.location.update"]['output']>;
    },
    filesNameUpdate(input, options) {
      return invoker.invokeOperation("files.name.update", input, options) as Promise<FilesContractMap["files.name.update"]['output']>;
    },
    filesRestore(input, options) {
      return invoker.invokeOperation("files.restore", input, options) as Promise<FilesContractMap["files.restore"]['output']>;
    },
    filesUpdate(input, options) {
      return invoker.invokeOperation("files.update", input, options) as Promise<FilesContractMap["files.update"]['output']>;
    },
  };
}
