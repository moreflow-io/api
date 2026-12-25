// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';

import type { ApiOperationError, StandardApiErrorCode, MediaAssetsCreateOutput, MediaImagesCreateInputQuote, MediaImagesEstimateOutput, MediaJobsCancelOutput, MediaTranscriptionsCreateOutputTranscript, MediaUploadSessionsCancelOutput } from '../shared-types.generated.js';

export type MediaContractMap = {
  "media.assets.create": {
    input: { storageObjectId?: string | undefined; sourceKind: ("upload") | ("generated") | ("narration") | ("render"); contentType: string; byteSize: number; sha256?: string | undefined; finalized?: boolean | undefined; width?: number | undefined; height?: number | undefined; rotationDegrees?: number | undefined; durationSeconds?: number | undefined; title?: string | undefined; /** @deprecated metadata was removed: media assets store no caller metadata. Name the asset with title. */ metadata?: never | undefined; } & { confirm?: true | undefined; };
    output: MediaAssetsCreateOutput;
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "MEDIA_ASSET_INVALID" | "MEDIA_ASSET_NOT_FOUND" | "MEDIA_CONTENT_TYPE_UNSUPPORTED" | "MEDIA_DURATION_LIMIT" | "MEDIA_STORAGE_REFERENCE_REQUIRED" | "MEDIA_TOO_LARGE" | "MEDIA_SIZE_INVALID" | "MEDIA_NOT_FINALIZED">;
  };
  "media.assets.delete": {
    input: { assetId: string; } & { confirm?: true | undefined; };
    output: MediaAssetsCreateOutput;
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED">;
  };
  "media.assets.get": {
    input: { assetId: string; };
    output: MediaAssetsCreateOutput;
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "media.assets.import": {
    input: { url: string; filename?: string | undefined; title?: string | undefined; };
    output: MediaAssetsCreateOutput;
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "INVALID_INPUT" | "MEDIA_CONTENT_TYPE_UNSUPPORTED" | "MEDIA_TOO_LARGE" | "MEDIA_SIZE_INVALID" | "MEDIA_UPLOAD_UNAVAILABLE">;
  };
  "media.assets.inlineUploads.create": {
    input: { contentBase64: string; filename: string; contentType: string; title?: string | undefined; };
    output: MediaAssetsCreateOutput;
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "MEDIA_ASSET_INVALID" | "MEDIA_CONTENT_TYPE_UNSUPPORTED" | "MEDIA_TOO_LARGE" | "MEDIA_SIZE_INVALID" | "MEDIA_UPLOAD_UNAVAILABLE">;
  };
  "media.assets.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; sourceKind?: ("upload") | ("generated") | ("narration") | ("render") | undefined; sourceRunId?: string | undefined; };
    output: { items: Array<MediaAssetsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_CURSOR">;
  };
  "media.assets.playbackUrl.batchGet": {
    input: { assetIds: Array<string>; };
    output: { items: Array<{ id: string; url: (string) | (null); expiresAt: (string) | (null); error: ({ code: string; message: string; }) | (null); }>; };
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "media.assets.playbackUrl.get": {
    input: { assetId: string; fileName?: string | undefined; };
    output: { id: string; url: (string) | (null); expiresAt: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "media.images.compositions.create": {
    input: { layers: Array<{ assetId: string; visible?: boolean | undefined; x?: number | undefined; y?: number | undefined; scale?: number | undefined; text?: { content: string; fontSize?: number | undefined; color?: string | undefined; fontFamily?: string | undefined; fontWeight?: ("normal") | ("bold") | undefined; } | undefined; }>; background?: ("transparent") | (string) | undefined; width?: number | undefined; height?: number | undefined; format?: ("square") | ("portrait") | ("landscape") | ("story") | undefined; title?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; assetId: string; storageObjectId: string; contentType: ("image/jpeg") | ("image/png") | ("image/webp"); alphaChannelPresent: boolean; width: (number) | (null); height: (number) | (null); url: (string) | (null); urlExpiresAt: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "IMAGE_EDITOR_SOURCE_NOT_FOUND" | "IMAGE_EDITOR_UNAVAILABLE" | "IMAGE_EDITOR_CANVAS_INVALID">;
  };
  "media.images.create": {
    input: { brief: { angle: string; audience?: string | undefined; offer?: string | undefined; callToAction?: string | undefined; instructions?: string | undefined; mustInclude?: Array<string> | undefined; avoid?: Array<string> | undefined; }; brandSnapshotId?: string | undefined; count: number; format: ("square") | ("portrait") | ("landscape") | ("story"); referenceMediaAssetIds?: Array<string> | undefined; referenceStorageObjectIds?: Array<string> | undefined; referenceLabels?: Array<{ referenceId: string; label: string; }> | undefined; backgroundMode?: ("auto") | ("transparent") | ("opaque") | undefined; layers?: { background?: string | undefined; subject?: string | undefined; graphics?: string | undefined; text?: string | undefined; } | undefined; quote: MediaImagesCreateInputQuote; } & { confirm?: true | undefined; };
    output: { id: string; job: { id: string; kind: "generation"; currency: "EUR"; reservedCents: (number) | (null); settledCents: (number) | (null); reservedMicroCents: (number) | (null); settledMicroCents: (number) | (null); resourceId: string; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); createdAt: string; startedAt: (string) | (null); completedAt: (string) | (null); progress: ({ completed: number; total: (number) | (null); }) | (null); error: ({ code: string; message: string; retryable: boolean; recoveryOperationId: (string) | (null); }) | (null); result: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }) | (null); cancellationRequested: boolean; providerTaskId: (string) | (null); updatedAt: string; }; assets: Array<{ id: string; title: string; variantIndex: number; }>; };
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "CREATIVE_IMAGE_REFERENCE_NOT_FOUND" | "MEDIA_MODEL_CAPABILITY_VIOLATION" | "CREATIVE_IMAGE_QUOTE_INVALID" | "CREATIVE_IMAGE_QUOTE_EXPIRED" | "CREATIVE_IMAGE_QUOTE_STALE" | "CREATIVE_IMAGE_QUOTE_CONSUMED" | "MEDIA_JOB_LIMIT" | "AI_QUOTA_EXCEEDED">;
  };
  "media.images.edits.create": {
    input: { mediaAssetId?: string | undefined; storageObjectId?: string | undefined; compositionMediaAssetId?: string | undefined; compositionStorageObjectId?: string | undefined; maskMediaAssetId?: string | undefined; maskStorageObjectId?: string | undefined; prompt: string; backgroundMode?: ("auto") | ("transparent") | ("opaque") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; assetId: string; storageObjectId: string; contentType: ("image/jpeg") | ("image/png") | ("image/webp"); alphaChannelPresent: boolean; width: (number) | (null); height: (number) | (null); url: (string) | (null); urlExpiresAt: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "IMAGE_EDITOR_SOURCE_NOT_FOUND" | "IMAGE_EDITOR_UNAVAILABLE" | "AI_QUOTA_EXCEEDED" | "IMAGE_EDITOR_PROVIDER_FAILED">;
  };
  "media.images.estimate": {
    input: { brief: { angle: string; audience?: string | undefined; offer?: string | undefined; callToAction?: string | undefined; instructions?: string | undefined; mustInclude?: Array<string> | undefined; avoid?: Array<string> | undefined; }; brandSnapshotId?: string | undefined; count: number; format: ("square") | ("portrait") | ("landscape") | ("story"); referenceMediaAssetIds?: Array<string> | undefined; referenceStorageObjectIds?: Array<string> | undefined; referenceLabels?: Array<{ referenceId: string; label: string; }> | undefined; backgroundMode?: ("auto") | ("transparent") | ("opaque") | undefined; layers?: { background?: string | undefined; subject?: string | undefined; graphics?: string | undefined; text?: string | undefined; } | undefined; };
    output: MediaImagesEstimateOutput;
    error: ApiOperationError<StandardApiErrorCode | "CREATIVE_IMAGE_REFERENCE_NOT_FOUND" | "MEDIA_MODEL_CAPABILITY_VIOLATION">;
  };
  "media.images.generate": {
    input: { prompt: string; layers?: { background?: string | undefined; subject?: string | undefined; graphics?: string | undefined; text?: string | undefined; } | undefined; backgroundMode?: ("auto") | ("transparent") | ("opaque") | undefined; format?: ("square") | ("portrait") | ("landscape") | ("story") | undefined; brandSnapshotId?: string | undefined; referenceMediaAssetIds?: Array<string> | undefined; referenceStorageObjectIds?: Array<string> | undefined; referenceLabels?: Array<{ referenceId: string; label: string; }> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; assetId: string; storageObjectId: string; contentType: ("image/jpeg") | ("image/png") | ("image/webp"); alphaChannelPresent: boolean; width: (number) | (null); height: (number) | (null); url: (string) | (null); urlExpiresAt: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "IMAGE_EDITOR_SOURCE_NOT_FOUND" | "IMAGE_EDITOR_UNAVAILABLE" | "AI_QUOTA_EXCEEDED" | "IMAGE_EDITOR_PROVIDER_FAILED" | "MEDIA_MODEL_CAPABILITY_VIOLATION">;
  };
  "media.images.layers.generate": {
    input: { mediaAssetId?: string | undefined; storageObjectId?: string | undefined; maxLayers?: number | undefined; layerLabels?: Array<string> | undefined; includeSvg?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { layers: Array<{ id: string; assetId: string; storageObjectId: string; contentType: ("image/jpeg") | ("image/png") | ("image/webp"); alphaChannelPresent: boolean; width: (number) | (null); height: (number) | (null); url: (string) | (null); urlExpiresAt: (string) | (null); index: number; role: ("background") | ("element"); label: (string) | (null); editableText: (string) | (null); }>; svg: ({ markup: string; }) | (null); notes: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "IMAGE_EDITOR_SOURCE_NOT_FOUND" | "IMAGE_EDITOR_UNAVAILABLE" | "AI_QUOTA_EXCEEDED" | "IMAGE_EDITOR_PROVIDER_FAILED">;
  };
  "media.jobs.cancel": {
    input: { jobId: string; } & { confirm?: true | undefined; };
    output: MediaJobsCancelOutput;
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED">;
  };
  "media.jobs.get": {
    input: { jobId: string; };
    output: MediaJobsCancelOutput;
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "media.jobs.reconcile": {
    input: { jobId: string; };
    output: MediaJobsCancelOutput;
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED">;
  };
  "media.transcriptions.create": {
    input: { mediaAssetId?: string | undefined; storageObjectId?: string | undefined; language?: string | undefined; quote: MediaImagesCreateInputQuote; } & { confirm?: true | undefined; };
    output: { id: string; transcript: MediaTranscriptionsCreateOutputTranscript; job: MediaJobsCancelOutput; };
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "WORKER_FFMPEG_UNAVAILABLE" | "TRANSCRIPTION_SOURCE_TOO_LARGE" | "TRANSCRIPTION_DURATION_LIMIT" | "TRANSCRIPTION_QUOTE_INVALID" | "TRANSCRIPTION_QUOTE_EXPIRED" | "TRANSCRIPTION_QUOTE_STALE" | "TRANSCRIPTION_QUOTE_CONSUMED" | "MEDIA_JOB_LIMIT" | "AI_QUOTA_EXCEEDED">;
  };
  "media.transcriptions.estimate": {
    input: { mediaAssetId?: string | undefined; storageObjectId?: string | undefined; language?: string | undefined; };
    output: MediaImagesEstimateOutput;
    error: ApiOperationError<StandardApiErrorCode | "WORKER_FFMPEG_UNAVAILABLE" | "TRANSCRIPTION_SOURCE_TOO_LARGE" | "TRANSCRIPTION_DURATION_LIMIT">;
  };
  "media.transcriptions.get": {
    input: { transcriptId: string; };
    output: MediaTranscriptionsCreateOutputTranscript;
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "media.uploadSessions.cancel": {
    input: { uploadSessionId: string; } & { confirm?: true | undefined; };
    output: MediaUploadSessionsCancelOutput;
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "MEDIA_UPLOAD_SESSION_NOT_FOUND">;
  };
  "media.uploadSessions.complete": {
    input: { uploadSessionId: string; } & { confirm?: true | undefined; };
    output: MediaUploadSessionsCancelOutput;
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "MEDIA_UPLOAD_COMPLETE_FAILED" | "MEDIA_UPLOAD_CONTRACT_INVALID" | "MEDIA_UPLOAD_INCOMPLETE" | "MEDIA_UPLOAD_SESSION_CLOSED" | "MEDIA_UPLOAD_SESSION_NOT_FOUND" | "MEDIA_UPLOAD_UNAVAILABLE">;
  };
  "media.uploadSessions.part.complete": {
    input: { uploadSessionId: string; partNumber: number; etag: string; byteSize: number; checksumSha256Base64?: string | undefined; } & { confirm?: true | undefined; };
    output: MediaUploadSessionsCancelOutput;
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "MEDIA_UPLOAD_PART_INVALID" | "MEDIA_UPLOAD_SESSION_CLOSED" | "MEDIA_UPLOAD_SESSION_NOT_FOUND" | "MEDIA_UPLOAD_SIZE_MISMATCH">;
  };
  "media.uploadSessions.partUrls.create": {
    input: { uploadSessionId: string; partNumbers: Array<number>; } & { confirm?: true | undefined; };
    output: { id: string; uploadSessionId: string; urls: Array<{ partNumber: number; url: string; expiresAt: string; }>; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "MEDIA_UPLOAD_PART_INVALID" | "MEDIA_UPLOAD_PRESIGN_FAILED" | "MEDIA_UPLOAD_SESSION_CLOSED" | "MEDIA_UPLOAD_SESSION_NOT_FOUND" | "MEDIA_UPLOAD_UNAVAILABLE">;
  };
  "media.uploadSessions.start": {
    input: { contentType: string; byteSize: number; sha256?: string | undefined; fingerprint?: string | undefined; partSize?: number | undefined; } & { confirm?: true | undefined; };
    output: MediaUploadSessionsCancelOutput;
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "MEDIA_UPLOAD_BEGIN_FAILED" | "MEDIA_UPLOAD_CONTRACT_INVALID" | "MEDIA_UPLOAD_UNAVAILABLE" | "MEDIA_TYPE_UNSUPPORTED" | "MEDIA_SIZE_INVALID" | "MEDIA_TOO_LARGE" | "MEDIA_UPLOAD_INVALID">;
  };
  "media.uploadSessions.status.get": {
    input: { uploadSessionId: string; };
    output: MediaUploadSessionsCancelOutput;
    error: ApiOperationError<StandardApiErrorCode>;
  };
};

export type MediaOperationId = keyof MediaContractMap;

export const mediaOperationIds = [
  "media.assets.create",
  "media.assets.delete",
  "media.assets.get",
  "media.assets.import",
  "media.assets.inlineUploads.create",
  "media.assets.list",
  "media.assets.playbackUrl.batchGet",
  "media.assets.playbackUrl.get",
  "media.images.compositions.create",
  "media.images.create",
  "media.images.edits.create",
  "media.images.estimate",
  "media.images.generate",
  "media.images.layers.generate",
  "media.jobs.cancel",
  "media.jobs.get",
  "media.jobs.reconcile",
  "media.transcriptions.create",
  "media.transcriptions.estimate",
  "media.transcriptions.get",
  "media.uploadSessions.cancel",
  "media.uploadSessions.complete",
  "media.uploadSessions.part.complete",
  "media.uploadSessions.partUrls.create",
  "media.uploadSessions.start",
  "media.uploadSessions.status.get",
] as const satisfies readonly MediaOperationId[];

export const mediaOperationMetadata: Readonly<Record<MediaOperationId, PublicApiOperationMetadata>> = {
  "media.assets.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaAssetsCreate",
    contractUri: "moreflow://operations/media.assets.create/contract",
    outputSchemaUri: "moreflow://operations/media.assets.create/output-schema",
  },
  "media.assets.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 5,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaAssetsDelete",
    contractUri: "moreflow://operations/media.assets.delete/contract",
    outputSchemaUri: "moreflow://operations/media.assets.delete/output-schema",
  },
  "media.assets.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "mediaAssetsGet",
    contractUri: "moreflow://operations/media.assets.get/contract",
    outputSchemaUri: "moreflow://operations/media.assets.get/output-schema",
  },
  "media.assets.import": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaAssetsImport",
    contractUri: "moreflow://operations/media.assets.import/contract",
    outputSchemaUri: "moreflow://operations/media.assets.import/output-schema",
  },
  "media.assets.inlineUploads.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaAssetsInlineUploadsCreate",
    contractUri: "moreflow://operations/media.assets.inlineUploads.create/contract",
    outputSchemaUri: "moreflow://operations/media.assets.inlineUploads.create/output-schema",
  },
  "media.assets.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "mediaAssetsList",
    contractUri: "moreflow://operations/media.assets.list/contract",
    outputSchemaUri: "moreflow://operations/media.assets.list/output-schema",
  },
  "media.assets.playbackUrl.batchGet": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "mediaAssetsPlaybackUrlBatchGet",
    contractUri: "moreflow://operations/media.assets.playbackUrl.batchGet/contract",
    outputSchemaUri: "moreflow://operations/media.assets.playbackUrl.batchGet/output-schema",
  },
  "media.assets.playbackUrl.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "mediaAssetsPlaybackUrlGet",
    contractUri: "moreflow://operations/media.assets.playbackUrl.get/contract",
    outputSchemaUri: "moreflow://operations/media.assets.playbackUrl.get/output-schema",
  },
  "media.images.compositions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaImagesCompositionsCreate",
    contractUri: "moreflow://operations/media.images.compositions.create/contract",
    outputSchemaUri: "moreflow://operations/media.images.compositions.create/output-schema",
  },
  "media.images.create": {
    kind: "job",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaImagesCreate",
    contractUri: "moreflow://operations/media.images.create/contract",
    outputSchemaUri: "moreflow://operations/media.images.create/output-schema",
  },
  "media.images.edits.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaImagesEditsCreate",
    contractUri: "moreflow://operations/media.images.edits.create/contract",
    outputSchemaUri: "moreflow://operations/media.images.edits.create/output-schema",
  },
  "media.images.estimate": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "mediaImagesEstimate",
    contractUri: "moreflow://operations/media.images.estimate/contract",
    outputSchemaUri: "moreflow://operations/media.images.estimate/output-schema",
  },
  "media.images.generate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaImagesGenerate",
    contractUri: "moreflow://operations/media.images.generate/contract",
    outputSchemaUri: "moreflow://operations/media.images.generate/output-schema",
  },
  "media.images.layers.generate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaImagesLayersGenerate",
    contractUri: "moreflow://operations/media.images.layers.generate/contract",
    outputSchemaUri: "moreflow://operations/media.images.layers.generate/output-schema",
  },
  "media.jobs.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaJobsCancel",
    contractUri: "moreflow://operations/media.jobs.cancel/contract",
    outputSchemaUri: "moreflow://operations/media.jobs.cancel/output-schema",
  },
  "media.jobs.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "mediaJobsGet",
    contractUri: "moreflow://operations/media.jobs.get/contract",
    outputSchemaUri: "moreflow://operations/media.jobs.get/output-schema",
  },
  "media.jobs.reconcile": {
    kind: "job",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaJobsReconcile",
    contractUri: "moreflow://operations/media.jobs.reconcile/contract",
    outputSchemaUri: "moreflow://operations/media.jobs.reconcile/output-schema",
  },
  "media.transcriptions.create": {
    kind: "job",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaTranscriptionsCreate",
    contractUri: "moreflow://operations/media.transcriptions.create/contract",
    outputSchemaUri: "moreflow://operations/media.transcriptions.create/output-schema",
  },
  "media.transcriptions.estimate": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "mediaTranscriptionsEstimate",
    contractUri: "moreflow://operations/media.transcriptions.estimate/contract",
    outputSchemaUri: "moreflow://operations/media.transcriptions.estimate/output-schema",
  },
  "media.transcriptions.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "mediaTranscriptionsGet",
    contractUri: "moreflow://operations/media.transcriptions.get/contract",
    outputSchemaUri: "moreflow://operations/media.transcriptions.get/output-schema",
  },
  "media.uploadSessions.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaUploadSessionsCancel",
    contractUri: "moreflow://operations/media.uploadSessions.cancel/contract",
    outputSchemaUri: "moreflow://operations/media.uploadSessions.cancel/output-schema",
  },
  "media.uploadSessions.complete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaUploadSessionsComplete",
    contractUri: "moreflow://operations/media.uploadSessions.complete/contract",
    outputSchemaUri: "moreflow://operations/media.uploadSessions.complete/output-schema",
  },
  "media.uploadSessions.part.complete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaUploadSessionsPartComplete",
    contractUri: "moreflow://operations/media.uploadSessions.part.complete/contract",
    outputSchemaUri: "moreflow://operations/media.uploadSessions.part.complete/output-schema",
  },
  "media.uploadSessions.partUrls.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaUploadSessionsPartUrlsCreate",
    contractUri: "moreflow://operations/media.uploadSessions.partUrls.create/contract",
    outputSchemaUri: "moreflow://operations/media.uploadSessions.partUrls.create/output-schema",
  },
  "media.uploadSessions.start": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "mediaUploadSessionsStart",
    contractUri: "moreflow://operations/media.uploadSessions.start/contract",
    outputSchemaUri: "moreflow://operations/media.uploadSessions.start/output-schema",
  },
  "media.uploadSessions.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "mediaUploadSessionsStatusGet",
    contractUri: "moreflow://operations/media.uploadSessions.status.get/contract",
    outputSchemaUri: "moreflow://operations/media.uploadSessions.status.get/output-schema",
  },
};

/** `client.media` and `createMediaClient()`: methods named without the `media` prefix. */
export interface MediaModuleClient {
  /**
   * Create media asset.
   *
   * Registers an already-owned Moreflow storage object as a media asset. Upload bytes through the
   * canonical storage upload operations first.
   *
   * Operation `media.assets.create` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `MEDIA_ASSET_INVALID`: The uploaded asset cannot be validated. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: A source asset or finalized storage object is unavailable to this
   *   account. Recovery: `media.assets.list`.
   * - `MEDIA_CONTENT_TYPE_UNSUPPORTED`: The media MIME type is unsupported. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_DURATION_LIMIT`: A source or aggregate sources exceed twenty minutes. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_STORAGE_REFERENCE_REQUIRED`: Uploaded media does not reference a finalized private
   *   storage object. Recovery: `operations.discovery.get`.
   * - `MEDIA_TOO_LARGE`: The uploaded source exceeds 250 MiB. Recovery: `operations.discovery.get`.
   * - `MEDIA_SIZE_INVALID`: The upload size is not a positive integer. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_NOT_FINALIZED`: The source upload has not been finalized. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Register an uploaded or generated media asset in the private media library.
   * ```ts
   * await moreflow.media.assetsCreate({
   *   storageObjectId: "storage-object-media-2026-01",
   *   sourceKind: "upload",
   *   contentType: "video/mp4",
   *   byteSize: 9437184,
   *   finalized: true,
   *   title: "Product update footage"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  assetsCreate(
    input: MediaContractMap["media.assets.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.create"]['output']>;

  /**
   * Delete media asset.
   *
   * Archive a private media asset so it is no longer active.
   *
   * Operation `media.assets.delete` (mutation, beta, contract v5).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *
   * @example Archive a private media asset.
   * ```ts
   * await moreflow.media.assetsDelete({
   *   assetId: "22345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  assetsDelete(
    input: MediaContractMap["media.assets.delete"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.delete"]['output']>;

  /**
   * Get media asset.
   *
   * Read one private media asset and its immutable source metadata.
   *
   * Operation `media.assets.get` (query, beta, contract v3).
   *
   * @example Get a private media asset.
   * ```ts
   * await moreflow.media.assetsGet({
   *   assetId: "22345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  assetsGet(
    input: MediaContractMap["media.assets.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.get"]['output']>;

  /**
   * Import media assets.
   *
   * Fetches a public HTTPS media URL server-side with SSRF protection, enforces size (<= 25 MiB),
   * MIME type, and storage quota limits, stores the bytes in private object storage, and registers
   * the MediaAsset.
   *
   * Operation `media.assets.import` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The clip end must be after the clip start. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_CONTENT_TYPE_UNSUPPORTED`: The media MIME type is unsupported. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_TOO_LARGE`: The uploaded source exceeds 250 MiB. Recovery: `operations.discovery.get`.
   * - `MEDIA_SIZE_INVALID`: The upload size is not a positive integer. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.media.assetsImport({
   *   url: "https://nordlicht-coaching.de/guide"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  assetsImport(
    input: MediaContractMap["media.assets.import"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.import"]['output']>;

  /**
   * Create media assets inline upload.
   *
   * Decodes a base64-encoded media file up to 10 MiB, validates MIME type and storage quota, stores
   * the bytes in private object storage, and registers the MediaAsset.
   *
   * Operation `media.assets.inlineUploads.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_ASSET_INVALID`: The uploaded asset cannot be validated. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_CONTENT_TYPE_UNSUPPORTED`: The media MIME type is unsupported. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_TOO_LARGE`: The uploaded source exceeds 250 MiB. Recovery: `operations.discovery.get`.
   * - `MEDIA_SIZE_INVALID`: The upload size is not a positive integer. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.media.assetsInlineUploadsCreate({
   *   contentBase64: "SGVsbG8=",
   *   filename: "Nordlicht Coaching",
   *   contentType: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  assetsInlineUploadsCreate(
    input: MediaContractMap["media.assets.inlineUploads.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.inlineUploads.create"]['output']>;

  /**
   * List media assets.
   *
   * List the account's private media assets, optionally narrowed to one source kind or the Flow run
   * that generated them. Generated assets carry sourceRunId, sourceOperationId, and variantIndex;
   * creative image assets also carry their format.
   *
   * Operation `media.assets.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("media.assets.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `media.assets.list`.
   *
   * @example List private media assets.
   * ```ts
   * await moreflow.media.assetsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  assetsList(
    input?: MediaContractMap["media.assets.list"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.list"]['output']>;

  /**
   * Batch get media assets playback URL.
   *
   * Returns one item per requested asset id, in request order. Each item carries its own url and
   * expiresAt, or an error with code NOT_FOUND when the asset is missing or not active and
   * PROVIDER_ERROR when its URL could not be resolved. Accepts up to 100 asset ids and requires
   * membership in the account.
   *
   * Operation `media.assets.playbackUrl.batchGet` (query, beta, contract v2).
   *
   * @example Resolve short-lived private media playback URLs for a set of assets in one call.
   * ```ts
   * await moreflow.media.assetsPlaybackUrlBatchGet({
   *   assetIds: [
   *     "22345678-1234-4234-8234-123456789abd"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  assetsPlaybackUrlBatchGet(
    input: MediaContractMap["media.assets.playbackUrl.batchGet"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.playbackUrl.batchGet"]['output']>;

  /**
   * Get media assets playback URL.
   *
   * Resolve a short-lived playback URL for a private media asset without exposing durable storage
   * keys.
   *
   * Operation `media.assets.playbackUrl.get` (query, beta, contract v2).
   *
   * @example Resolve a short-lived private media playback URL.
   * ```ts
   * await moreflow.media.assetsPlaybackUrlGet({
   *   assetId: "22345678-1234-4234-8234-123456789abd",
   *   fileName: "product-update.mp4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  assetsPlaybackUrlGet(
    input: MediaContractMap["media.assets.playbackUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.playbackUrl.get"]['output']>;

  /**
   * Create media images composition.
   *
   * Render an ordered stack of account-owned image layers (with visibility, position, scale, and
   * optional live text) onto a transparent or solid-color canvas server-side, and save the RGBA PNG
   * as a new media asset. Uses no AI quota.
   *
   * Operation `media.images.compositions.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `IMAGE_EDITOR_SOURCE_NOT_FOUND`: An image asset or storage object is not available to this
   *   account. Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_UNAVAILABLE`: Managed image generation or image storage is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_CANVAS_INVALID`: The canvas size is missing, too large, or a layer could not be
   *   decoded. Recovery: `operations.discovery.get`.
   *
   * @example Flatten decomposed layers with new headline text
   * ```ts
   * await moreflow.media.imagesCompositionsCreate({
   *   layers: [
   *     {
   *       assetId: "30000000-0000-4000-8000-000000000003",
   *       visible: true,
   *       x: 0,
   *       y: 0,
   *       scale: 1
   *     },
   *     {
   *       assetId: "30000000-0000-4000-8000-000000000004",
   *       visible: true,
   *       x: 40,
   *       y: 40,
   *       scale: 1,
   *       text: {
   *         content: "Book now",
   *         fontSize: 64,
   *         color: "#FFFFFF",
   *         fontFamily: "sans-serif",
   *         fontWeight: "bold"
   *       }
   *     }
   *   ],
   *   background: "transparent"
   * });
   * ```
   *
   * @example Flatten a layer stack into a transparent PNG
   * ```ts
   * await moreflow.media.imagesCompositionsCreate({
   *   layers: [
   *     {
   *       assetId: "30000000-0000-4000-8000-000000000021",
   *       visible: true,
   *       x: 0,
   *       y: 0,
   *       scale: 1
   *     }
   *   ],
   *   background: "transparent"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  imagesCompositionsCreate(
    input: MediaContractMap["media.images.compositions.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.compositions.create"]['output']>;

  /**
   * Create media image.
   *
   * Start a quoted, durable image job from the same brief, edit instructions, and reference images,
   * including private Flow chat attachments, and return canonical media asset references for each
   * planned variant. Referenced people and products are preserved unless the instructions change
   * them.
   *
   * Operation `media.images.create` (job, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `CREATIVE_IMAGE_REFERENCE_NOT_FOUND`: A reference image or brand snapshot is not available to
   *   this account. Recovery: `operations.discovery.get`.
   * - `MEDIA_MODEL_CAPABILITY_VIOLATION`: The active image model does not support the requested format
   *   or reference count. Recovery: `operations.discovery.get`.
   * - `CREATIVE_IMAGE_QUOTE_INVALID`: The image estimate is invalid or does not match the brief.
   *   Recovery: `operations.discovery.get`.
   * - `CREATIVE_IMAGE_QUOTE_EXPIRED`: The image estimate has expired. Recovery:
   *   `operations.discovery.get`.
   * - `CREATIVE_IMAGE_QUOTE_STALE`: The brief, model, brand snapshot, or reference image changed after
   *   estimation. Recovery: `operations.discovery.get`.
   * - `CREATIVE_IMAGE_QUOTE_CONSUMED`: The image estimate has already been used. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_JOB_LIMIT`: The account already has two active media jobs. Recovery:
   *   `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   *
   * @example Generate the approved campaign images
   * ```ts
   * await moreflow.media.imagesCreate({
   *   brief: {
   *     angle: "Spring launch",
   *     audience: "Returning customers",
   *     offer: "20% off",
   *     callToAction: "Shop now"
   *   },
   *   count: 2,
   *   format: "landscape",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: [],
   *   quote: {
   *     quoteId: "20000000-0000-4000-8000-000000000001",
   *     inputFingerprint: "input-fingerprint-00000001",
   *     revisionFingerprint: "revision-fingerprint-0001",
   *     pricingVersion: "creative-image-eur-2026-10",
   *     spendDomain: "ai_generation",
   *     estimatedMicroCents: 100000,
   *     estimatedCents: 10,
   *     expiresAt: "2030-01-01T00:00:00.000Z",
   *     reservedAt: null,
   *     settledAt: null
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.media.imagesCreate({
   *   brief: {
   *     angle: "angle_value",
   *     audience: "Independent business coaches",
   *     offer: "12-week client acquisition program",
   *     callToAction: "Book a strategy call"
   *   },
   *   brandSnapshotId: "11111111-2222-4333-8444-000000000053",
   *   count: 1,
   *   format: "square",
   *   referenceMediaAssetIds: [
   *     "11111111-2222-4333-8444-000000000054"
   *   ],
   *   referenceStorageObjectIds: [
   *     "11111111-2222-4333-8444-000000000055"
   *   ],
   *   quote: {
   *     quoteId: "11111111-2222-4333-8444-000000000057",
   *     inputFingerprint: "inputFingerprint_value",
   *     revisionFingerprint: "revisionFingerprint_value",
   *     pricingVersion: "pricingVersion_value",
   *     spendDomain: "none",
   *     estimatedMicroCents: 0,
   *     estimatedCents: 0,
   *     expiresAt: "2026-11-18T09:30:00.000Z",
   *     reservedAt: "2026-11-18T09:30:00.000Z",
   *     settledAt: "2026-11-18T09:30:00.000Z"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  imagesCreate(
    input: MediaContractMap["media.images.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.create"]['output']>;

  /**
   * Create media images edit.
   *
   * Regenerate a single account-owned layer (or the region a mask marks) from an instruction,
   * keeping its transparency and untouched pixels, and save the result as a new PNG media asset.
   * Pass the flattened composition for context. The source layer is left unchanged. Runs
   * synchronously against the plan AI quota.
   *
   * Operation `media.images.edits.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `IMAGE_EDITOR_SOURCE_NOT_FOUND`: An image asset or storage object is not available to this
   *   account. Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_UNAVAILABLE`: Managed image generation or image storage is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   * - `IMAGE_EDITOR_PROVIDER_FAILED`: The image model failed or returned unusable output. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Recolour a logo layer
   * ```ts
   * await moreflow.media.imagesEditsCreate({
   *   mediaAssetId: "30000000-0000-4000-8000-000000000002",
   *   prompt: "Make the logo dark blue"
   * });
   * ```
   *
   * @example Regenerate a single image layer while keeping transparency
   * ```ts
   * await moreflow.media.imagesEditsCreate({
   *   mediaAssetId: "30000000-0000-4000-8000-000000000021",
   *   prompt: "Recolor the logo to deep navy blue"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  imagesEditsCreate(
    input: MediaContractMap["media.images.edits.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.edits.create"]['output']>;

  /**
   * Estimate media image.
   *
   * Price one to ten account-owned image variants from a structured brief or free-form edit
   * instructions, an optional brand snapshot, canonical media images, or private Flow chat image
   * attachments. An edit-only brief (angle plus instructions and a reference image) needs no
   * audience, offer, or call to action.
   *
   * Operation `media.images.estimate` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CREATIVE_IMAGE_REFERENCE_NOT_FOUND`: A reference image or brand snapshot is not available to
   *   this account. Recovery: `operations.discovery.get`.
   * - `MEDIA_MODEL_CAPABILITY_VIOLATION`: The active image model does not support the requested format
   *   or reference count. Recovery: `operations.discovery.get`.
   *
   * @example Quote an edit of an attached photo
   * ```ts
   * await moreflow.media.imagesEstimate({
   *   brief: {
   *     angle: "Tram ad with driving licence",
   *     instructions: "Show the same person riding a tram, holding a German driving licence instead of the book."
   *   },
   *   count: 1,
   *   format: "portrait",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: [
   *     "60000000-0000-4000-8000-000000000001"
   *   ]
   * });
   * ```
   *
   * @example Quote two landscape campaign images
   * ```ts
   * await moreflow.media.imagesEstimate({
   *   brief: {
   *     angle: "Spring launch",
   *     audience: "Returning customers",
   *     offer: "20% off",
   *     callToAction: "Shop now"
   *   },
   *   count: 2,
   *   format: "landscape",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: []
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.media.imagesEstimate({
   *   brief: {
   *     angle: "angle_value",
   *     audience: "Independent business coaches",
   *     offer: "12-week client acquisition program",
   *     callToAction: "Book a strategy call"
   *   },
   *   brandSnapshotId: "11111111-2222-4333-8444-000000000064",
   *   count: 1,
   *   format: "square",
   *   referenceMediaAssetIds: [
   *     "11111111-2222-4333-8444-000000000065"
   *   ],
   *   referenceStorageObjectIds: [
   *     "11111111-2222-4333-8444-000000000066"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  imagesEstimate(
    input: MediaContractMap["media.images.estimate"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.estimate"]['output']>;

  /**
   * Generate media image.
   *
   * Generate one image from a prompt, an optional back-to-front layer brief, a background mode
   * (transparent returns an RGBA PNG), a brand snapshot, and up to five @label reference images.
   * Runs synchronously against the plan AI quota and returns the saved media asset with a
   * short-lived URL. For quoted batches use media.images.estimate and media.images.create.
   *
   * Operation `media.images.generate` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `IMAGE_EDITOR_SOURCE_NOT_FOUND`: An image asset or storage object is not available to this
   *   account. Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_UNAVAILABLE`: Managed image generation or image storage is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   * - `IMAGE_EDITOR_PROVIDER_FAILED`: The image model failed or returned unusable output. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_MODEL_CAPABILITY_VIOLATION`: The active image model does not support the requested format
   *   or reference count. Recovery: `operations.discovery.get`.
   *
   * @example Transparent product cut-out
   * ```ts
   * await moreflow.media.imagesGenerate({
   *   prompt: "A ceramic coffee mug, studio lighting",
   *   backgroundMode: "transparent",
   *   format: "square",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: [],
   *   referenceLabels: []
   * });
   * ```
   *
   * @example Generate a transparent product cut-out image
   * ```ts
   * await moreflow.media.imagesGenerate({
   *   prompt: "A ceramic coffee mug, studio lighting",
   *   backgroundMode: "transparent",
   *   format: "square",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: [],
   *   referenceLabels: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  imagesGenerate(
    input: MediaContractMap["media.images.generate"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.generate"]['output']>;

  /**
   * Generate media images layer.
   *
   * Split an account-owned image into an inpainted background (index 0) and up to five transparent
   * full-canvas element layers, save each as a PNG media asset, and return them back to front with
   * short-lived URLs. Edit a layer with media.images.edits.create and flatten the stack with
   * media.images.compositions.create. Runs synchronously against the plan AI quota.
   *
   * Operation `media.images.layers.generate` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `IMAGE_EDITOR_SOURCE_NOT_FOUND`: An image asset or storage object is not available to this
   *   account. Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_UNAVAILABLE`: Managed image generation or image storage is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   * - `IMAGE_EDITOR_PROVIDER_FAILED`: The image model failed or returned unusable output. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Split an ad into layers
   * ```ts
   * await moreflow.media.imagesLayersGenerate({
   *   mediaAssetId: "30000000-0000-4000-8000-000000000001",
   *   maxLayers: 3,
   *   layerLabels: [
   *     "person",
   *     "logo",
   *     "headline"
   *   ],
   *   includeSvg: false
   * });
   * ```
   *
   * @example Split an image into background and foreground layers
   * ```ts
   * await moreflow.media.imagesLayersGenerate({
   *   mediaAssetId: "30000000-0000-4000-8000-000000000010",
   *   maxLayers: 3,
   *   layerLabels: [
   *     "subject",
   *     "logo",
   *     "headline"
   *   ],
   *   includeSvg: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  imagesLayersGenerate(
    input?: MediaContractMap["media.images.layers.generate"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.layers.generate"]['output']>;

  /**
   * Cancel media job.
   *
   * Cancel a queued or running media job.
   *
   * Operation `media.jobs.cancel` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *
   * @example Cancel a queued or running media job.
   * ```ts
   * await moreflow.media.jobsCancel({
   *   jobId: "92345678-1234-4234-8234-123456789ac4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  jobsCancel(
    input: MediaContractMap["media.jobs.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.jobs.cancel"]['output']>;

  /**
   * Get media job.
   *
   * Read a durable media job handle and bounded progress state.
   *
   * Operation `media.jobs.get` (query, beta, contract v2).
   *
   * @example Read a durable media job handle.
   * ```ts
   * await moreflow.media.jobsGet({
   *   jobId: "92345678-1234-4234-8234-123456789ac4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  jobsGet(
    input: MediaContractMap["media.jobs.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.jobs.get"]['output']>;

  /**
   * Reconcile media job.
   *
   * Reconcile a media job idempotently after reconnect, restart, or worker completion.
   *
   * Operation `media.jobs.reconcile` (job, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example Reconcile a durable media job after reconnect or worker restart.
   * ```ts
   * await moreflow.media.jobsReconcile({
   *   jobId: "92345678-1234-4234-8234-123456789ac4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  jobsReconcile(
    input: MediaContractMap["media.jobs.reconcile"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.jobs.reconcile"]['output']>;

  /**
   * Create media transcription.
   *
   * Start an idempotent transcription job from an account-owned media asset using a fresh quote;
   * read completion and text through the transcript handle.
   *
   * Operation `media.transcriptions.create` (job, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `WORKER_FFMPEG_UNAVAILABLE`: Video transcription requires the managed FFmpeg worker. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_SOURCE_TOO_LARGE`: The source media exceeds the supported size limit. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_DURATION_LIMIT`: The source media exceeds the 20-minute transcription limit.
   *   Recovery: `operations.discovery.get`.
   * - `TRANSCRIPTION_QUOTE_INVALID`: The transcript estimate is invalid or does not match the request.
   *   Recovery: `operations.discovery.get`.
   * - `TRANSCRIPTION_QUOTE_EXPIRED`: The transcript estimate has expired. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_QUOTE_STALE`: The source media changed after estimation. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_QUOTE_CONSUMED`: The transcript estimate has already been used. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_JOB_LIMIT`: The account already has two active media jobs. Recovery:
   *   `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   *
   * @example Start the quoted call transcription
   * ```ts
   * await moreflow.media.transcriptionsCreate({
   *   mediaAssetId: "40000000-0000-4000-8000-000000000001",
   *   language: "en",
   *   quote: {
   *     quoteId: "20000000-0000-4000-8000-000000000002",
   *     inputFingerprint: "input-fingerprint-00000002",
   *     revisionFingerprint: "revision-fingerprint-0002",
   *     pricingVersion: "creative-transcription-eur-2026-10",
   *     spendDomain: "ai_generation",
   *     estimatedMicroCents: 18000,
   *     estimatedCents: 1,
   *     expiresAt: "2030-01-01T00:00:00.000Z",
   *     reservedAt: null,
   *     settledAt: null
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.media.transcriptionsCreate({
   *   mediaAssetId: "11111111-2222-4333-8444-000000000069",
   *   language: "language_value",
   *   quote: {
   *     quoteId: "11111111-2222-4333-8444-000000000071",
   *     inputFingerprint: "inputFingerprint_value",
   *     revisionFingerprint: "revisionFingerprint_value",
   *     pricingVersion: "pricingVersion_value",
   *     spendDomain: "none",
   *     estimatedMicroCents: 0,
   *     estimatedCents: 0,
   *     expiresAt: "2026-11-18T09:30:00.000Z",
   *     reservedAt: "2026-11-18T09:30:00.000Z",
   *     settledAt: "2026-11-18T09:30:00.000Z"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  transcriptionsCreate(
    input: MediaContractMap["media.transcriptions.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.transcriptions.create"]['output']>;

  /**
   * Estimate media transcription.
   *
   * Check that an account-owned audio or video source fits the transcription size and duration
   * limits, then return its euro AI usage quote.
   *
   * Operation `media.transcriptions.estimate` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WORKER_FFMPEG_UNAVAILABLE`: Video transcription requires the managed FFmpeg worker. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_SOURCE_TOO_LARGE`: The source media exceeds the supported size limit. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_DURATION_LIMIT`: The source media exceeds the 20-minute transcription limit.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Estimate a call recording
   * ```ts
   * await moreflow.media.transcriptionsEstimate({
   *   mediaAssetId: "40000000-0000-4000-8000-000000000001",
   *   language: "en"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.media.transcriptionsEstimate({
   *   mediaAssetId: "11111111-2222-4333-8444-000000000080",
   *   language: "language_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  transcriptionsEstimate(
    input?: MediaContractMap["media.transcriptions.estimate"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.transcriptions.estimate"]['output']>;

  /**
   * Get media transcription.
   *
   * Read one account-owned transcript by its returned transcript ID, including text, language,
   * timing segments, duration, and job status.
   *
   * Operation `media.transcriptions.get` (query, beta, contract v2).
   *
   * @example Read a completed call transcript
   * ```ts
   * await moreflow.media.transcriptionsGet({
   *   transcriptId: "30000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.media.transcriptionsGet({
   *   transcriptId: "11111111-2222-4333-8444-000000000083"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  transcriptionsGet(
    input: MediaContractMap["media.transcriptions.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.transcriptions.get"]['output']>;

  /**
   * Cancel media upload session.
   *
   * Abort a resumable media upload session.
   *
   * Operation `media.uploadSessions.cancel` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_SESSION_NOT_FOUND`: The resumable upload session is unavailable to this account.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Abort a resumable media upload session.
   * ```ts
   * await moreflow.media.uploadSessionsCancel({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadSessionsCancel(
    input: MediaContractMap["media.uploadSessions.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.cancel"]['output']>;

  /**
   * Complete media upload session.
   *
   * Complete a resumable media upload after every part is present.
   *
   * Operation `media.uploadSessions.complete` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_COMPLETE_FAILED`: Managed storage could not finish the resumable upload. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_UPLOAD_CONTRACT_INVALID`: The managed storage adapter returned an invalid resumable
   *   upload contract. Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_INCOMPLETE`: The recorded parts do not form a complete contiguous upload with the
   *   declared size. Recovery: `media.uploadSessions.status.get`.
   * - `MEDIA_UPLOAD_SESSION_CLOSED`: The upload has expired or its lifecycle no longer accepts this
   *   action. Recovery: `media.uploadSessions.start`.
   * - `MEDIA_UPLOAD_SESSION_NOT_FOUND`: The resumable upload session is unavailable to this account.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Complete a resumable media upload after every part is present.
   * ```ts
   * await moreflow.media.uploadSessionsComplete({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadSessionsComplete(
    input: MediaContractMap["media.uploadSessions.complete"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.complete"]['output']>;

  /**
   * Complete media upload sessions part.
   *
   * Record one completed resumable media upload part.
   *
   * Operation `media.uploadSessions.part.complete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_PART_INVALID`: A part number or size is outside the declared upload contract.
   *   Recovery: `media.uploadSessions.status.get`.
   * - `MEDIA_UPLOAD_SESSION_CLOSED`: The upload has expired or its lifecycle no longer accepts this
   *   action. Recovery: `media.uploadSessions.start`.
   * - `MEDIA_UPLOAD_SESSION_NOT_FOUND`: The resumable upload session is unavailable to this account.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_SIZE_MISMATCH`: Recorded part sizes exceed the declared upload size. Recovery:
   *   `media.uploadSessions.status.get`.
   *
   * @example Record one completed resumable media upload part.
   * ```ts
   * await moreflow.media.uploadSessionsPartComplete({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5",
   *   partNumber: 1,
   *   etag: "upload-part-1-etag",
   *   byteSize: 5242880
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadSessionsPartComplete(
    input: MediaContractMap["media.uploadSessions.part.complete"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.part.complete"]['output']>;

  /**
   * Create media upload sessions part URLs.
   *
   * Create short-lived URLs for resumable media upload parts.
   *
   * Operation `media.uploadSessions.partUrls.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_PART_INVALID`: A part number or size is outside the declared upload contract.
   *   Recovery: `media.uploadSessions.status.get`.
   * - `MEDIA_UPLOAD_PRESIGN_FAILED`: Managed storage could not sign the requested upload part URLs.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_SESSION_CLOSED`: The upload has expired or its lifecycle no longer accepts this
   *   action. Recovery: `media.uploadSessions.start`.
   * - `MEDIA_UPLOAD_SESSION_NOT_FOUND`: The resumable upload session is unavailable to this account.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Create short-lived URLs for resumable media upload parts.
   * ```ts
   * await moreflow.media.uploadSessionsPartUrlsCreate({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5",
   *   partNumbers: [
   *     1,
   *     2
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadSessionsPartUrlsCreate(
    input: MediaContractMap["media.uploadSessions.partUrls.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.partUrls.create"]['output']>;

  /**
   * Start media upload session.
   *
   * Creates only a bounded server-owned upload session. Provider credentials and object-store keys
   * remain behind the injected storage adapter.
   *
   * Operation `media.uploadSessions.start` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_BEGIN_FAILED`: Managed storage could not start the resumable upload. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_UPLOAD_CONTRACT_INVALID`: The managed storage adapter returned an invalid resumable
   *   upload contract. Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_TYPE_UNSUPPORTED`: The upload MIME type is unsupported. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_SIZE_INVALID`: The upload size is not a positive integer. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_TOO_LARGE`: The uploaded source exceeds 250 MiB. Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_INVALID`: The resumable upload cannot be validated. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Begin a resumable private media upload session.
   * ```ts
   * await moreflow.media.uploadSessionsStart({
   *   contentType: "video/mp4",
   *   byteSize: 9437184,
   *   partSize: 5242880
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadSessionsStart(
    input: MediaContractMap["media.uploadSessions.start"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.start"]['output']>;

  /**
   * Get media upload sessions status.
   *
   * Read private resumable upload progress and completed parts.
   *
   * Operation `media.uploadSessions.status.get` (query, beta, contract v2).
   *
   * @example Read resumable media upload progress.
   * ```ts
   * await moreflow.media.uploadSessionsStatusGet({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadSessionsStatusGet(
    input: MediaContractMap["media.uploadSessions.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.status.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface MediaFlatMethods {
  /**
   * Create media asset.
   *
   * Registers an already-owned Moreflow storage object as a media asset. Upload bytes through the
   * canonical storage upload operations first.
   *
   * Operation `media.assets.create` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `MEDIA_ASSET_INVALID`: The uploaded asset cannot be validated. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: A source asset or finalized storage object is unavailable to this
   *   account. Recovery: `media.assets.list`.
   * - `MEDIA_CONTENT_TYPE_UNSUPPORTED`: The media MIME type is unsupported. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_DURATION_LIMIT`: A source or aggregate sources exceed twenty minutes. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_STORAGE_REFERENCE_REQUIRED`: Uploaded media does not reference a finalized private
   *   storage object. Recovery: `operations.discovery.get`.
   * - `MEDIA_TOO_LARGE`: The uploaded source exceeds 250 MiB. Recovery: `operations.discovery.get`.
   * - `MEDIA_SIZE_INVALID`: The upload size is not a positive integer. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_NOT_FINALIZED`: The source upload has not been finalized. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Register an uploaded or generated media asset in the private media library.
   * ```ts
   * await moreflow.mediaAssetsCreate({
   *   storageObjectId: "storage-object-media-2026-01",
   *   sourceKind: "upload",
   *   contentType: "video/mp4",
   *   byteSize: 9437184,
   *   finalized: true,
   *   title: "Product update footage"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaAssetsCreate(
    input: MediaContractMap["media.assets.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.create"]['output']>;

  /**
   * Delete media asset.
   *
   * Archive a private media asset so it is no longer active.
   *
   * Operation `media.assets.delete` (mutation, beta, contract v5).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *
   * @example Archive a private media asset.
   * ```ts
   * await moreflow.mediaAssetsDelete({
   *   assetId: "22345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaAssetsDelete(
    input: MediaContractMap["media.assets.delete"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.delete"]['output']>;

  /**
   * Get media asset.
   *
   * Read one private media asset and its immutable source metadata.
   *
   * Operation `media.assets.get` (query, beta, contract v3).
   *
   * @example Get a private media asset.
   * ```ts
   * await moreflow.mediaAssetsGet({
   *   assetId: "22345678-1234-4234-8234-123456789abd"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaAssetsGet(
    input: MediaContractMap["media.assets.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.get"]['output']>;

  /**
   * Import media assets.
   *
   * Fetches a public HTTPS media URL server-side with SSRF protection, enforces size (<= 25 MiB),
   * MIME type, and storage quota limits, stores the bytes in private object storage, and registers
   * the MediaAsset.
   *
   * Operation `media.assets.import` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The clip end must be after the clip start. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_CONTENT_TYPE_UNSUPPORTED`: The media MIME type is unsupported. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_TOO_LARGE`: The uploaded source exceeds 250 MiB. Recovery: `operations.discovery.get`.
   * - `MEDIA_SIZE_INVALID`: The upload size is not a positive integer. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.mediaAssetsImport({
   *   url: "https://nordlicht-coaching.de/guide"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaAssetsImport(
    input: MediaContractMap["media.assets.import"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.import"]['output']>;

  /**
   * Create media assets inline upload.
   *
   * Decodes a base64-encoded media file up to 10 MiB, validates MIME type and storage quota, stores
   * the bytes in private object storage, and registers the MediaAsset.
   *
   * Operation `media.assets.inlineUploads.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_ASSET_INVALID`: The uploaded asset cannot be validated. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_CONTENT_TYPE_UNSUPPORTED`: The media MIME type is unsupported. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_TOO_LARGE`: The uploaded source exceeds 250 MiB. Recovery: `operations.discovery.get`.
   * - `MEDIA_SIZE_INVALID`: The upload size is not a positive integer. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.mediaAssetsInlineUploadsCreate({
   *   contentBase64: "SGVsbG8=",
   *   filename: "Nordlicht Coaching",
   *   contentType: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaAssetsInlineUploadsCreate(
    input: MediaContractMap["media.assets.inlineUploads.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.inlineUploads.create"]['output']>;

  /**
   * List media assets.
   *
   * List the account's private media assets, optionally narrowed to one source kind or the Flow run
   * that generated them. Generated assets carry sourceRunId, sourceOperationId, and variantIndex;
   * creative image assets also carry their format.
   *
   * Operation `media.assets.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("media.assets.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `media.assets.list`.
   *
   * @example List private media assets.
   * ```ts
   * await moreflow.mediaAssetsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaAssetsList(
    input?: MediaContractMap["media.assets.list"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.list"]['output']>;

  /**
   * Batch get media assets playback URL.
   *
   * Returns one item per requested asset id, in request order. Each item carries its own url and
   * expiresAt, or an error with code NOT_FOUND when the asset is missing or not active and
   * PROVIDER_ERROR when its URL could not be resolved. Accepts up to 100 asset ids and requires
   * membership in the account.
   *
   * Operation `media.assets.playbackUrl.batchGet` (query, beta, contract v2).
   *
   * @example Resolve short-lived private media playback URLs for a set of assets in one call.
   * ```ts
   * await moreflow.mediaAssetsPlaybackUrlBatchGet({
   *   assetIds: [
   *     "22345678-1234-4234-8234-123456789abd"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaAssetsPlaybackUrlBatchGet(
    input: MediaContractMap["media.assets.playbackUrl.batchGet"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.playbackUrl.batchGet"]['output']>;

  /**
   * Get media assets playback URL.
   *
   * Resolve a short-lived playback URL for a private media asset without exposing durable storage
   * keys.
   *
   * Operation `media.assets.playbackUrl.get` (query, beta, contract v2).
   *
   * @example Resolve a short-lived private media playback URL.
   * ```ts
   * await moreflow.mediaAssetsPlaybackUrlGet({
   *   assetId: "22345678-1234-4234-8234-123456789abd",
   *   fileName: "product-update.mp4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaAssetsPlaybackUrlGet(
    input: MediaContractMap["media.assets.playbackUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.assets.playbackUrl.get"]['output']>;

  /**
   * Create media images composition.
   *
   * Render an ordered stack of account-owned image layers (with visibility, position, scale, and
   * optional live text) onto a transparent or solid-color canvas server-side, and save the RGBA PNG
   * as a new media asset. Uses no AI quota.
   *
   * Operation `media.images.compositions.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `IMAGE_EDITOR_SOURCE_NOT_FOUND`: An image asset or storage object is not available to this
   *   account. Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_UNAVAILABLE`: Managed image generation or image storage is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_CANVAS_INVALID`: The canvas size is missing, too large, or a layer could not be
   *   decoded. Recovery: `operations.discovery.get`.
   *
   * @example Flatten decomposed layers with new headline text
   * ```ts
   * await moreflow.mediaImagesCompositionsCreate({
   *   layers: [
   *     {
   *       assetId: "30000000-0000-4000-8000-000000000003",
   *       visible: true,
   *       x: 0,
   *       y: 0,
   *       scale: 1
   *     },
   *     {
   *       assetId: "30000000-0000-4000-8000-000000000004",
   *       visible: true,
   *       x: 40,
   *       y: 40,
   *       scale: 1,
   *       text: {
   *         content: "Book now",
   *         fontSize: 64,
   *         color: "#FFFFFF",
   *         fontFamily: "sans-serif",
   *         fontWeight: "bold"
   *       }
   *     }
   *   ],
   *   background: "transparent"
   * });
   * ```
   *
   * @example Flatten a layer stack into a transparent PNG
   * ```ts
   * await moreflow.mediaImagesCompositionsCreate({
   *   layers: [
   *     {
   *       assetId: "30000000-0000-4000-8000-000000000021",
   *       visible: true,
   *       x: 0,
   *       y: 0,
   *       scale: 1
   *     }
   *   ],
   *   background: "transparent"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaImagesCompositionsCreate(
    input: MediaContractMap["media.images.compositions.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.compositions.create"]['output']>;

  /**
   * Create media image.
   *
   * Start a quoted, durable image job from the same brief, edit instructions, and reference images,
   * including private Flow chat attachments, and return canonical media asset references for each
   * planned variant. Referenced people and products are preserved unless the instructions change
   * them.
   *
   * Operation `media.images.create` (job, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `CREATIVE_IMAGE_REFERENCE_NOT_FOUND`: A reference image or brand snapshot is not available to
   *   this account. Recovery: `operations.discovery.get`.
   * - `MEDIA_MODEL_CAPABILITY_VIOLATION`: The active image model does not support the requested format
   *   or reference count. Recovery: `operations.discovery.get`.
   * - `CREATIVE_IMAGE_QUOTE_INVALID`: The image estimate is invalid or does not match the brief.
   *   Recovery: `operations.discovery.get`.
   * - `CREATIVE_IMAGE_QUOTE_EXPIRED`: The image estimate has expired. Recovery:
   *   `operations.discovery.get`.
   * - `CREATIVE_IMAGE_QUOTE_STALE`: The brief, model, brand snapshot, or reference image changed after
   *   estimation. Recovery: `operations.discovery.get`.
   * - `CREATIVE_IMAGE_QUOTE_CONSUMED`: The image estimate has already been used. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_JOB_LIMIT`: The account already has two active media jobs. Recovery:
   *   `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   *
   * @example Generate the approved campaign images
   * ```ts
   * await moreflow.mediaImagesCreate({
   *   brief: {
   *     angle: "Spring launch",
   *     audience: "Returning customers",
   *     offer: "20% off",
   *     callToAction: "Shop now"
   *   },
   *   count: 2,
   *   format: "landscape",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: [],
   *   quote: {
   *     quoteId: "20000000-0000-4000-8000-000000000001",
   *     inputFingerprint: "input-fingerprint-00000001",
   *     revisionFingerprint: "revision-fingerprint-0001",
   *     pricingVersion: "creative-image-eur-2026-10",
   *     spendDomain: "ai_generation",
   *     estimatedMicroCents: 100000,
   *     estimatedCents: 10,
   *     expiresAt: "2030-01-01T00:00:00.000Z",
   *     reservedAt: null,
   *     settledAt: null
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.mediaImagesCreate({
   *   brief: {
   *     angle: "angle_value",
   *     audience: "Independent business coaches",
   *     offer: "12-week client acquisition program",
   *     callToAction: "Book a strategy call"
   *   },
   *   brandSnapshotId: "11111111-2222-4333-8444-000000000053",
   *   count: 1,
   *   format: "square",
   *   referenceMediaAssetIds: [
   *     "11111111-2222-4333-8444-000000000054"
   *   ],
   *   referenceStorageObjectIds: [
   *     "11111111-2222-4333-8444-000000000055"
   *   ],
   *   quote: {
   *     quoteId: "11111111-2222-4333-8444-000000000057",
   *     inputFingerprint: "inputFingerprint_value",
   *     revisionFingerprint: "revisionFingerprint_value",
   *     pricingVersion: "pricingVersion_value",
   *     spendDomain: "none",
   *     estimatedMicroCents: 0,
   *     estimatedCents: 0,
   *     expiresAt: "2026-11-18T09:30:00.000Z",
   *     reservedAt: "2026-11-18T09:30:00.000Z",
   *     settledAt: "2026-11-18T09:30:00.000Z"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaImagesCreate(
    input: MediaContractMap["media.images.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.create"]['output']>;

  /**
   * Create media images edit.
   *
   * Regenerate a single account-owned layer (or the region a mask marks) from an instruction,
   * keeping its transparency and untouched pixels, and save the result as a new PNG media asset.
   * Pass the flattened composition for context. The source layer is left unchanged. Runs
   * synchronously against the plan AI quota.
   *
   * Operation `media.images.edits.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `IMAGE_EDITOR_SOURCE_NOT_FOUND`: An image asset or storage object is not available to this
   *   account. Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_UNAVAILABLE`: Managed image generation or image storage is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   * - `IMAGE_EDITOR_PROVIDER_FAILED`: The image model failed or returned unusable output. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Recolour a logo layer
   * ```ts
   * await moreflow.mediaImagesEditsCreate({
   *   mediaAssetId: "30000000-0000-4000-8000-000000000002",
   *   prompt: "Make the logo dark blue"
   * });
   * ```
   *
   * @example Regenerate a single image layer while keeping transparency
   * ```ts
   * await moreflow.mediaImagesEditsCreate({
   *   mediaAssetId: "30000000-0000-4000-8000-000000000021",
   *   prompt: "Recolor the logo to deep navy blue"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaImagesEditsCreate(
    input: MediaContractMap["media.images.edits.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.edits.create"]['output']>;

  /**
   * Estimate media image.
   *
   * Price one to ten account-owned image variants from a structured brief or free-form edit
   * instructions, an optional brand snapshot, canonical media images, or private Flow chat image
   * attachments. An edit-only brief (angle plus instructions and a reference image) needs no
   * audience, offer, or call to action.
   *
   * Operation `media.images.estimate` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CREATIVE_IMAGE_REFERENCE_NOT_FOUND`: A reference image or brand snapshot is not available to
   *   this account. Recovery: `operations.discovery.get`.
   * - `MEDIA_MODEL_CAPABILITY_VIOLATION`: The active image model does not support the requested format
   *   or reference count. Recovery: `operations.discovery.get`.
   *
   * @example Quote an edit of an attached photo
   * ```ts
   * await moreflow.mediaImagesEstimate({
   *   brief: {
   *     angle: "Tram ad with driving licence",
   *     instructions: "Show the same person riding a tram, holding a German driving licence instead of the book."
   *   },
   *   count: 1,
   *   format: "portrait",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: [
   *     "60000000-0000-4000-8000-000000000001"
   *   ]
   * });
   * ```
   *
   * @example Quote two landscape campaign images
   * ```ts
   * await moreflow.mediaImagesEstimate({
   *   brief: {
   *     angle: "Spring launch",
   *     audience: "Returning customers",
   *     offer: "20% off",
   *     callToAction: "Shop now"
   *   },
   *   count: 2,
   *   format: "landscape",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: []
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.mediaImagesEstimate({
   *   brief: {
   *     angle: "angle_value",
   *     audience: "Independent business coaches",
   *     offer: "12-week client acquisition program",
   *     callToAction: "Book a strategy call"
   *   },
   *   brandSnapshotId: "11111111-2222-4333-8444-000000000064",
   *   count: 1,
   *   format: "square",
   *   referenceMediaAssetIds: [
   *     "11111111-2222-4333-8444-000000000065"
   *   ],
   *   referenceStorageObjectIds: [
   *     "11111111-2222-4333-8444-000000000066"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaImagesEstimate(
    input: MediaContractMap["media.images.estimate"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.estimate"]['output']>;

  /**
   * Generate media image.
   *
   * Generate one image from a prompt, an optional back-to-front layer brief, a background mode
   * (transparent returns an RGBA PNG), a brand snapshot, and up to five @label reference images.
   * Runs synchronously against the plan AI quota and returns the saved media asset with a
   * short-lived URL. For quoted batches use media.images.estimate and media.images.create.
   *
   * Operation `media.images.generate` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `IMAGE_EDITOR_SOURCE_NOT_FOUND`: An image asset or storage object is not available to this
   *   account. Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_UNAVAILABLE`: Managed image generation or image storage is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   * - `IMAGE_EDITOR_PROVIDER_FAILED`: The image model failed or returned unusable output. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_MODEL_CAPABILITY_VIOLATION`: The active image model does not support the requested format
   *   or reference count. Recovery: `operations.discovery.get`.
   *
   * @example Transparent product cut-out
   * ```ts
   * await moreflow.mediaImagesGenerate({
   *   prompt: "A ceramic coffee mug, studio lighting",
   *   backgroundMode: "transparent",
   *   format: "square",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: [],
   *   referenceLabels: []
   * });
   * ```
   *
   * @example Generate a transparent product cut-out image
   * ```ts
   * await moreflow.mediaImagesGenerate({
   *   prompt: "A ceramic coffee mug, studio lighting",
   *   backgroundMode: "transparent",
   *   format: "square",
   *   referenceMediaAssetIds: [],
   *   referenceStorageObjectIds: [],
   *   referenceLabels: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaImagesGenerate(
    input: MediaContractMap["media.images.generate"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.generate"]['output']>;

  /**
   * Generate media images layer.
   *
   * Split an account-owned image into an inpainted background (index 0) and up to five transparent
   * full-canvas element layers, save each as a PNG media asset, and return them back to front with
   * short-lived URLs. Edit a layer with media.images.edits.create and flatten the stack with
   * media.images.compositions.create. Runs synchronously against the plan AI quota.
   *
   * Operation `media.images.layers.generate` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `IMAGE_EDITOR_SOURCE_NOT_FOUND`: An image asset or storage object is not available to this
   *   account. Recovery: `operations.discovery.get`.
   * - `IMAGE_EDITOR_UNAVAILABLE`: Managed image generation or image storage is not configured.
   *   Recovery: `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   * - `IMAGE_EDITOR_PROVIDER_FAILED`: The image model failed or returned unusable output. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Split an ad into layers
   * ```ts
   * await moreflow.mediaImagesLayersGenerate({
   *   mediaAssetId: "30000000-0000-4000-8000-000000000001",
   *   maxLayers: 3,
   *   layerLabels: [
   *     "person",
   *     "logo",
   *     "headline"
   *   ],
   *   includeSvg: false
   * });
   * ```
   *
   * @example Split an image into background and foreground layers
   * ```ts
   * await moreflow.mediaImagesLayersGenerate({
   *   mediaAssetId: "30000000-0000-4000-8000-000000000010",
   *   maxLayers: 3,
   *   layerLabels: [
   *     "subject",
   *     "logo",
   *     "headline"
   *   ],
   *   includeSvg: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaImagesLayersGenerate(
    input?: MediaContractMap["media.images.layers.generate"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.images.layers.generate"]['output']>;

  /**
   * Cancel media job.
   *
   * Cancel a queued or running media job.
   *
   * Operation `media.jobs.cancel` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *
   * @example Cancel a queued or running media job.
   * ```ts
   * await moreflow.mediaJobsCancel({
   *   jobId: "92345678-1234-4234-8234-123456789ac4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaJobsCancel(
    input: MediaContractMap["media.jobs.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.jobs.cancel"]['output']>;

  /**
   * Get media job.
   *
   * Read a durable media job handle and bounded progress state.
   *
   * Operation `media.jobs.get` (query, beta, contract v2).
   *
   * @example Read a durable media job handle.
   * ```ts
   * await moreflow.mediaJobsGet({
   *   jobId: "92345678-1234-4234-8234-123456789ac4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaJobsGet(
    input: MediaContractMap["media.jobs.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.jobs.get"]['output']>;

  /**
   * Reconcile media job.
   *
   * Reconcile a media job idempotently after reconnect, restart, or worker completion.
   *
   * Operation `media.jobs.reconcile` (job, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example Reconcile a durable media job after reconnect or worker restart.
   * ```ts
   * await moreflow.mediaJobsReconcile({
   *   jobId: "92345678-1234-4234-8234-123456789ac4"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaJobsReconcile(
    input: MediaContractMap["media.jobs.reconcile"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.jobs.reconcile"]['output']>;

  /**
   * Create media transcription.
   *
   * Start an idempotent transcription job from an account-owned media asset using a fresh quote;
   * read completion and text through the transcript handle.
   *
   * Operation `media.transcriptions.create` (job, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `WORKER_FFMPEG_UNAVAILABLE`: Video transcription requires the managed FFmpeg worker. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_SOURCE_TOO_LARGE`: The source media exceeds the supported size limit. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_DURATION_LIMIT`: The source media exceeds the 20-minute transcription limit.
   *   Recovery: `operations.discovery.get`.
   * - `TRANSCRIPTION_QUOTE_INVALID`: The transcript estimate is invalid or does not match the request.
   *   Recovery: `operations.discovery.get`.
   * - `TRANSCRIPTION_QUOTE_EXPIRED`: The transcript estimate has expired. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_QUOTE_STALE`: The source media changed after estimation. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_QUOTE_CONSUMED`: The transcript estimate has already been used. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_JOB_LIMIT`: The account already has two active media jobs. Recovery:
   *   `operations.discovery.get`.
   * - `AI_QUOTA_EXCEEDED`: The account does not have enough included AI usage. Recovery:
   *   `billing.entitlements.get`.
   *
   * @example Start the quoted call transcription
   * ```ts
   * await moreflow.mediaTranscriptionsCreate({
   *   mediaAssetId: "40000000-0000-4000-8000-000000000001",
   *   language: "en",
   *   quote: {
   *     quoteId: "20000000-0000-4000-8000-000000000002",
   *     inputFingerprint: "input-fingerprint-00000002",
   *     revisionFingerprint: "revision-fingerprint-0002",
   *     pricingVersion: "creative-transcription-eur-2026-10",
   *     spendDomain: "ai_generation",
   *     estimatedMicroCents: 18000,
   *     estimatedCents: 1,
   *     expiresAt: "2030-01-01T00:00:00.000Z",
   *     reservedAt: null,
   *     settledAt: null
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.mediaTranscriptionsCreate({
   *   mediaAssetId: "11111111-2222-4333-8444-000000000069",
   *   language: "language_value",
   *   quote: {
   *     quoteId: "11111111-2222-4333-8444-000000000071",
   *     inputFingerprint: "inputFingerprint_value",
   *     revisionFingerprint: "revisionFingerprint_value",
   *     pricingVersion: "pricingVersion_value",
   *     spendDomain: "none",
   *     estimatedMicroCents: 0,
   *     estimatedCents: 0,
   *     expiresAt: "2026-11-18T09:30:00.000Z",
   *     reservedAt: "2026-11-18T09:30:00.000Z",
   *     settledAt: "2026-11-18T09:30:00.000Z"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaTranscriptionsCreate(
    input: MediaContractMap["media.transcriptions.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.transcriptions.create"]['output']>;

  /**
   * Estimate media transcription.
   *
   * Check that an account-owned audio or video source fits the transcription size and duration
   * limits, then return its euro AI usage quote.
   *
   * Operation `media.transcriptions.estimate` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WORKER_FFMPEG_UNAVAILABLE`: Video transcription requires the managed FFmpeg worker. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_SOURCE_TOO_LARGE`: The source media exceeds the supported size limit. Recovery:
   *   `operations.discovery.get`.
   * - `TRANSCRIPTION_DURATION_LIMIT`: The source media exceeds the 20-minute transcription limit.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Estimate a call recording
   * ```ts
   * await moreflow.mediaTranscriptionsEstimate({
   *   mediaAssetId: "40000000-0000-4000-8000-000000000001",
   *   language: "en"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.mediaTranscriptionsEstimate({
   *   mediaAssetId: "11111111-2222-4333-8444-000000000080",
   *   language: "language_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaTranscriptionsEstimate(
    input?: MediaContractMap["media.transcriptions.estimate"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.transcriptions.estimate"]['output']>;

  /**
   * Get media transcription.
   *
   * Read one account-owned transcript by its returned transcript ID, including text, language,
   * timing segments, duration, and job status.
   *
   * Operation `media.transcriptions.get` (query, beta, contract v2).
   *
   * @example Read a completed call transcript
   * ```ts
   * await moreflow.mediaTranscriptionsGet({
   *   transcriptId: "30000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.mediaTranscriptionsGet({
   *   transcriptId: "11111111-2222-4333-8444-000000000083"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaTranscriptionsGet(
    input: MediaContractMap["media.transcriptions.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.transcriptions.get"]['output']>;

  /**
   * Cancel media upload session.
   *
   * Abort a resumable media upload session.
   *
   * Operation `media.uploadSessions.cancel` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_SESSION_NOT_FOUND`: The resumable upload session is unavailable to this account.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Abort a resumable media upload session.
   * ```ts
   * await moreflow.mediaUploadSessionsCancel({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaUploadSessionsCancel(
    input: MediaContractMap["media.uploadSessions.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.cancel"]['output']>;

  /**
   * Complete media upload session.
   *
   * Complete a resumable media upload after every part is present.
   *
   * Operation `media.uploadSessions.complete` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_COMPLETE_FAILED`: Managed storage could not finish the resumable upload. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_UPLOAD_CONTRACT_INVALID`: The managed storage adapter returned an invalid resumable
   *   upload contract. Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_INCOMPLETE`: The recorded parts do not form a complete contiguous upload with the
   *   declared size. Recovery: `media.uploadSessions.status.get`.
   * - `MEDIA_UPLOAD_SESSION_CLOSED`: The upload has expired or its lifecycle no longer accepts this
   *   action. Recovery: `media.uploadSessions.start`.
   * - `MEDIA_UPLOAD_SESSION_NOT_FOUND`: The resumable upload session is unavailable to this account.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Complete a resumable media upload after every part is present.
   * ```ts
   * await moreflow.mediaUploadSessionsComplete({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaUploadSessionsComplete(
    input: MediaContractMap["media.uploadSessions.complete"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.complete"]['output']>;

  /**
   * Complete media upload sessions part.
   *
   * Record one completed resumable media upload part.
   *
   * Operation `media.uploadSessions.part.complete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_PART_INVALID`: A part number or size is outside the declared upload contract.
   *   Recovery: `media.uploadSessions.status.get`.
   * - `MEDIA_UPLOAD_SESSION_CLOSED`: The upload has expired or its lifecycle no longer accepts this
   *   action. Recovery: `media.uploadSessions.start`.
   * - `MEDIA_UPLOAD_SESSION_NOT_FOUND`: The resumable upload session is unavailable to this account.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_SIZE_MISMATCH`: Recorded part sizes exceed the declared upload size. Recovery:
   *   `media.uploadSessions.status.get`.
   *
   * @example Record one completed resumable media upload part.
   * ```ts
   * await moreflow.mediaUploadSessionsPartComplete({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5",
   *   partNumber: 1,
   *   etag: "upload-part-1-etag",
   *   byteSize: 5242880
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaUploadSessionsPartComplete(
    input: MediaContractMap["media.uploadSessions.part.complete"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.part.complete"]['output']>;

  /**
   * Create media upload sessions part URLs.
   *
   * Create short-lived URLs for resumable media upload parts.
   *
   * Operation `media.uploadSessions.partUrls.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_PART_INVALID`: A part number or size is outside the declared upload contract.
   *   Recovery: `media.uploadSessions.status.get`.
   * - `MEDIA_UPLOAD_PRESIGN_FAILED`: Managed storage could not sign the requested upload part URLs.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_SESSION_CLOSED`: The upload has expired or its lifecycle no longer accepts this
   *   action. Recovery: `media.uploadSessions.start`.
   * - `MEDIA_UPLOAD_SESSION_NOT_FOUND`: The resumable upload session is unavailable to this account.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Create short-lived URLs for resumable media upload parts.
   * ```ts
   * await moreflow.mediaUploadSessionsPartUrlsCreate({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5",
   *   partNumbers: [
   *     1,
   *     2
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaUploadSessionsPartUrlsCreate(
    input: MediaContractMap["media.uploadSessions.partUrls.create"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.partUrls.create"]['output']>;

  /**
   * Start media upload session.
   *
   * Creates only a bounded server-owned upload session. Provider credentials and object-store keys
   * remain behind the injected storage adapter.
   *
   * Operation `media.uploadSessions.start` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEDIA_UPLOAD_BEGIN_FAILED`: Managed storage could not start the resumable upload. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_UPLOAD_CONTRACT_INVALID`: The managed storage adapter returned an invalid resumable
   *   upload contract. Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_UNAVAILABLE`: Managed storage is not ready for the requested upload action.
   *   Recovery: `operations.discovery.get`.
   * - `MEDIA_TYPE_UNSUPPORTED`: The upload MIME type is unsupported. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_SIZE_INVALID`: The upload size is not a positive integer. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_TOO_LARGE`: The uploaded source exceeds 250 MiB. Recovery: `operations.discovery.get`.
   * - `MEDIA_UPLOAD_INVALID`: The resumable upload cannot be validated. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Begin a resumable private media upload session.
   * ```ts
   * await moreflow.mediaUploadSessionsStart({
   *   contentType: "video/mp4",
   *   byteSize: 9437184,
   *   partSize: 5242880
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaUploadSessionsStart(
    input: MediaContractMap["media.uploadSessions.start"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.start"]['output']>;

  /**
   * Get media upload sessions status.
   *
   * Read private resumable upload progress and completed parts.
   *
   * Operation `media.uploadSessions.status.get` (query, beta, contract v2).
   *
   * @example Read resumable media upload progress.
   * ```ts
   * await moreflow.mediaUploadSessionsStatusGet({
   *   uploadSessionId: "a2345678-1234-4234-8234-123456789ac5"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mediaUploadSessionsStatusGet(
    input: MediaContractMap["media.uploadSessions.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MediaContractMap["media.uploadSessions.status.get"]['output']>;
}

export const mediaMethodEntries: ReadonlyArray<readonly [method: string, operationId: MediaOperationId]> = [
  ["mediaAssetsCreate", "media.assets.create"],
  ["mediaAssetsDelete", "media.assets.delete"],
  ["mediaAssetsGet", "media.assets.get"],
  ["mediaAssetsImport", "media.assets.import"],
  ["mediaAssetsInlineUploadsCreate", "media.assets.inlineUploads.create"],
  ["mediaAssetsList", "media.assets.list"],
  ["mediaAssetsPlaybackUrlBatchGet", "media.assets.playbackUrl.batchGet"],
  ["mediaAssetsPlaybackUrlGet", "media.assets.playbackUrl.get"],
  ["mediaImagesCompositionsCreate", "media.images.compositions.create"],
  ["mediaImagesCreate", "media.images.create"],
  ["mediaImagesEditsCreate", "media.images.edits.create"],
  ["mediaImagesEstimate", "media.images.estimate"],
  ["mediaImagesGenerate", "media.images.generate"],
  ["mediaImagesLayersGenerate", "media.images.layers.generate"],
  ["mediaJobsCancel", "media.jobs.cancel"],
  ["mediaJobsGet", "media.jobs.get"],
  ["mediaJobsReconcile", "media.jobs.reconcile"],
  ["mediaTranscriptionsCreate", "media.transcriptions.create"],
  ["mediaTranscriptionsEstimate", "media.transcriptions.estimate"],
  ["mediaTranscriptionsGet", "media.transcriptions.get"],
  ["mediaUploadSessionsCancel", "media.uploadSessions.cancel"],
  ["mediaUploadSessionsComplete", "media.uploadSessions.complete"],
  ["mediaUploadSessionsPartComplete", "media.uploadSessions.part.complete"],
  ["mediaUploadSessionsPartUrlsCreate", "media.uploadSessions.partUrls.create"],
  ["mediaUploadSessionsStart", "media.uploadSessions.start"],
  ["mediaUploadSessionsStatusGet", "media.uploadSessions.status.get"],
];

export function createMediaModuleClient(invoker: OperationInvoker): MediaModuleClient {
  return {
    assetsCreate(input, options) {
      return invoker.invokeOperation("media.assets.create", input, options) as Promise<MediaContractMap["media.assets.create"]['output']>;
    },
    assetsDelete(input, options) {
      return invoker.invokeOperation("media.assets.delete", input, options) as Promise<MediaContractMap["media.assets.delete"]['output']>;
    },
    assetsGet(input, options) {
      return invoker.invokeOperation("media.assets.get", input, options) as Promise<MediaContractMap["media.assets.get"]['output']>;
    },
    assetsImport(input, options) {
      return invoker.invokeOperation("media.assets.import", input, options) as Promise<MediaContractMap["media.assets.import"]['output']>;
    },
    assetsInlineUploadsCreate(input, options) {
      return invoker.invokeOperation("media.assets.inlineUploads.create", input, options) as Promise<MediaContractMap["media.assets.inlineUploads.create"]['output']>;
    },
    assetsList(input = {}, options) {
      return invoker.invokeOperation("media.assets.list", input, options) as Promise<MediaContractMap["media.assets.list"]['output']>;
    },
    assetsPlaybackUrlBatchGet(input, options) {
      return invoker.invokeOperation("media.assets.playbackUrl.batchGet", input, options) as Promise<MediaContractMap["media.assets.playbackUrl.batchGet"]['output']>;
    },
    assetsPlaybackUrlGet(input, options) {
      return invoker.invokeOperation("media.assets.playbackUrl.get", input, options) as Promise<MediaContractMap["media.assets.playbackUrl.get"]['output']>;
    },
    imagesCompositionsCreate(input, options) {
      return invoker.invokeOperation("media.images.compositions.create", input, options) as Promise<MediaContractMap["media.images.compositions.create"]['output']>;
    },
    imagesCreate(input, options) {
      return invoker.invokeOperation("media.images.create", input, options) as Promise<MediaContractMap["media.images.create"]['output']>;
    },
    imagesEditsCreate(input, options) {
      return invoker.invokeOperation("media.images.edits.create", input, options) as Promise<MediaContractMap["media.images.edits.create"]['output']>;
    },
    imagesEstimate(input, options) {
      return invoker.invokeOperation("media.images.estimate", input, options) as Promise<MediaContractMap["media.images.estimate"]['output']>;
    },
    imagesGenerate(input, options) {
      return invoker.invokeOperation("media.images.generate", input, options) as Promise<MediaContractMap["media.images.generate"]['output']>;
    },
    imagesLayersGenerate(input = {}, options) {
      return invoker.invokeOperation("media.images.layers.generate", input, options) as Promise<MediaContractMap["media.images.layers.generate"]['output']>;
    },
    jobsCancel(input, options) {
      return invoker.invokeOperation("media.jobs.cancel", input, options) as Promise<MediaContractMap["media.jobs.cancel"]['output']>;
    },
    jobsGet(input, options) {
      return invoker.invokeOperation("media.jobs.get", input, options) as Promise<MediaContractMap["media.jobs.get"]['output']>;
    },
    jobsReconcile(input, options) {
      return invoker.invokeOperation("media.jobs.reconcile", input, options) as Promise<MediaContractMap["media.jobs.reconcile"]['output']>;
    },
    transcriptionsCreate(input, options) {
      return invoker.invokeOperation("media.transcriptions.create", input, options) as Promise<MediaContractMap["media.transcriptions.create"]['output']>;
    },
    transcriptionsEstimate(input = {}, options) {
      return invoker.invokeOperation("media.transcriptions.estimate", input, options) as Promise<MediaContractMap["media.transcriptions.estimate"]['output']>;
    },
    transcriptionsGet(input, options) {
      return invoker.invokeOperation("media.transcriptions.get", input, options) as Promise<MediaContractMap["media.transcriptions.get"]['output']>;
    },
    uploadSessionsCancel(input, options) {
      return invoker.invokeOperation("media.uploadSessions.cancel", input, options) as Promise<MediaContractMap["media.uploadSessions.cancel"]['output']>;
    },
    uploadSessionsComplete(input, options) {
      return invoker.invokeOperation("media.uploadSessions.complete", input, options) as Promise<MediaContractMap["media.uploadSessions.complete"]['output']>;
    },
    uploadSessionsPartComplete(input, options) {
      return invoker.invokeOperation("media.uploadSessions.part.complete", input, options) as Promise<MediaContractMap["media.uploadSessions.part.complete"]['output']>;
    },
    uploadSessionsPartUrlsCreate(input, options) {
      return invoker.invokeOperation("media.uploadSessions.partUrls.create", input, options) as Promise<MediaContractMap["media.uploadSessions.partUrls.create"]['output']>;
    },
    uploadSessionsStart(input, options) {
      return invoker.invokeOperation("media.uploadSessions.start", input, options) as Promise<MediaContractMap["media.uploadSessions.start"]['output']>;
    },
    uploadSessionsStatusGet(input, options) {
      return invoker.invokeOperation("media.uploadSessions.status.get", input, options) as Promise<MediaContractMap["media.uploadSessions.status.get"]['output']>;
    },
  };
}
