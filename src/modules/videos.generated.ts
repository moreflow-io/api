/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, VideosCaptionsGetOutputTracks, VideosDeleteOutput, VideosImportsCreateInputPlayerConfig, VideosSharesCreateOutput, VideosSharesGetOutput } from '../shared-types.generated.js';

export type VideosContractMap = {
  "videos.captions.get": {
    input: { hostedVideoId: string; language?: string | undefined; };
    output: { id: string; hostedVideoId: string; tracks: Array<VideosCaptionsGetOutputTracks>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "videos.captions.regenerations.create": {
    input: { hostedVideoId: string; language?: string | undefined; };
    output: VideosCaptionsGetOutputTracks;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("VIDEO_HOSTING_NOT_CONFIGURED") | ("VIDEO_PROVIDER_ERROR")>;
  };
  "videos.captions.update": {
    input: { hostedVideoId: string; language: string; label?: string | undefined; cues: Array<{ start: number; end: number; text: string; }>; };
    output: VideosCaptionsGetOutputTracks;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_INPUT")>;
  };
  "videos.delete": {
    input: { hostedVideoId: string; } & { confirm?: true | undefined; };
    output: VideosDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VIDEO_HOSTING_NOT_CONFIGURED") | ("VIDEO_PROVIDER_ERROR")>;
  };
  "videos.get": {
    input: { hostedVideoId: string; };
    output: VideosDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "videos.imports.create": {
    input: { storageObjectId: string; title?: string | undefined; provider?: "r2_hls" | undefined; accessMode?: ("signed") | ("public") | undefined; playerConfig?: VideosImportsCreateInputPlayerConfig | undefined; chapters?: Array<{ title: string; startSeconds: number; }> | undefined; posterSeconds?: number | undefined; previewStartSeconds?: number | undefined; allowedOrigins?: Array<string> | undefined; };
    output: VideosDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("STORAGE_OBJECT_NOT_VIDEO") | ("STORAGE_OBJECT_NOT_UPLOADED") | ("VIDEO_HOSTING_NOT_CONFIGURED") | ("VIDEO_PROVIDER_ERROR")>;
  };
  "videos.list": {
    input: { status?: ("processing") | ("ready") | ("errored") | ("deleted") | undefined; hostedVideoIds?: Array<string> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<VideosDeleteOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "videos.shares.create": {
    input: { hostedVideoId: string; clientId?: ApiClientId | undefined; emailCampaignId?: string | undefined; meetingTypeId?: string | undefined; personalMessage?: string | undefined; } & { confirm?: true | undefined; };
    output: VideosSharesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("HOSTED_VIDEO_NOT_PLAYABLE") | ("CONFLICT")>;
  };
  "videos.shares.get": {
    input: { videoShareId: string; };
    output: VideosSharesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VIDEO_SHARE_NOT_FOUND")>;
  };
  "videos.shares.leadMatchProposals.get": {
    input: { fileNames: Array<string>; };
    output: { id: string; proposals: Array<{ fileName: string; status: ("matched") | ("ambiguous") | ("unmatched"); clientId: (ApiClientId) | (null); candidates: Array<{ clientId: ApiClientId; name: string; email: (string) | (null); }>; matchedBy: (("email") | ("name")) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "videos.shares.links.create": {
    input: { videoShareId: string; } & { confirm?: true | undefined; };
    output: VideosSharesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VIDEO_SHARE_NOT_FOUND") | ("VIDEO_SHARE_REVOKED")>;
  };
  "videos.shares.list": {
    input: { hostedVideoId?: string | undefined; clientId?: ApiClientId | undefined; emailCampaignId?: string | undefined; status?: ("active") | ("revoked") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<VideosSharesGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "videos.shares.revoke": {
    input: { videoShareId: string; } & { confirm?: true | undefined; };
    output: VideosSharesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VIDEO_SHARE_NOT_FOUND")>;
  };
  "videos.shares.update": {
    input: { videoShareId: string; personalMessage?: (string) | (null) | undefined; meetingTypeId?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: VideosSharesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VIDEO_SHARE_NOT_FOUND") | ("VIDEO_SHARE_REVOKED") | ("NOT_FOUND")>;
  };
  "videos.transcript.get": {
    input: { hostedVideoId: string; language?: string | undefined; };
    output: { id: string; hostedVideoId: string; language: string; fullText: string; segments: Array<{ start: number; end: number; text: string; }>; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "videos.update": {
    input: { hostedVideoId: string; title?: (string) | (null) | undefined; posterSeconds?: (number) | (null) | undefined; customPosterStorageObjectId?: (string) | (null) | undefined; previewStartSeconds?: (number) | (null) | undefined; chapters?: (Array<{ title: string; startSeconds: number; }>) | (null) | undefined; playerConfig?: (VideosImportsCreateInputPlayerConfig) | (null) | undefined; accessMode?: ("signed") | ("public") | undefined; allowedOrigins?: (Array<string>) | (null) | undefined; };
    output: VideosDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("STORAGE_OBJECT_NOT_UPLOADED") | ("VIDEO_HOSTING_NOT_CONFIGURED") | ("VIDEO_PROVIDER_ERROR")>;
  };
  "videos.uploads.cancel": {
    input: { uploadSessionId: string; reason?: string | undefined; };
    output: { uploadSessionId: string; storageObjectId: string; status: ("aborted") | ("already_aborted") | ("already_completed"); cleanedUp: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "videos.uploads.complete": {
    input: { uploadSessionId: string; parts: Array<{ partNumber: number; etag: string; byteSize: number; checksumSha256Base64?: string | undefined; }>; sha256?: string | undefined; };
    output: { uploadSessionId: string; storageObjectId: string; kind: ("video") | ("poster"); status: "uploaded"; byteSize: (number) | (null); contentType: string; originalName: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "videos.uploads.partUrls.create": {
    input: { uploadSessionId: string; partNumbers: Array<number>; };
    output: { id: string; uploadSessionId: string; storageObjectId: string; parts: Array<{ partNumber: number; byteSize: number; method: "PUT"; url: string; headers: Record<string, string>; expiresAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("INVALID_STATE") | ("CONFLICT") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "videos.uploads.start": {
    input: { fileName: string; contentType: string; byteSize: number; kind?: ("video") | ("poster") | undefined; partSize?: number | undefined; sha256?: string | undefined; fingerprint?: string | undefined; uploadSessionId?: string | undefined; forceNew?: boolean | undefined; };
    output: { uploadSessionId: string; storageObjectId: string; kind: ("video") | ("poster"); status: ("pending") | ("uploading") | ("completed") | ("failed") | ("aborted") | ("expired"); resumed: boolean; byteSize: number; partSize: number; expectedPartCount: number; expiresAt: string; completedParts: Array<{ partNumber: number; etag: string; byteSize: number; uploadedAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("CONFLICT") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "videos.uploads.status.get": {
    input: { uploadSessionId: string; };
    output: { id: string; uploadSessionId: string; storageObjectId: string; kind: ("video") | ("poster"); status: ("pending") | ("uploading") | ("completed") | ("failed") | ("aborted") | ("expired"); byteSize: number; partSize: number; expectedPartCount: number; expiresAt: string; completedParts: Array<{ partNumber: number; etag: string; byteSize: number; uploadedAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
};

export type VideosOperationId = keyof VideosContractMap;

export const videosOperationIds = [
  "videos.captions.get",
  "videos.captions.regenerations.create",
  "videos.captions.update",
  "videos.delete",
  "videos.get",
  "videos.imports.create",
  "videos.list",
  "videos.shares.create",
  "videos.shares.get",
  "videos.shares.leadMatchProposals.get",
  "videos.shares.links.create",
  "videos.shares.list",
  "videos.shares.revoke",
  "videos.shares.update",
  "videos.transcript.get",
  "videos.update",
  "videos.uploads.cancel",
  "videos.uploads.complete",
  "videos.uploads.partUrls.create",
  "videos.uploads.start",
  "videos.uploads.status.get",
] as const satisfies readonly VideosOperationId[];

export const videosOperationMetadata: Readonly<Record<VideosOperationId, PublicApiOperationMetadata>> = {
  "videos.captions.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "videosCaptionsGet",
    contractUri: "moreflow://operations/videos.captions.get/contract",
    outputSchemaUri: "moreflow://operations/videos.captions.get/output-schema",
    errors: declaredErrors("videos.captions.get", [0,1,2,4,5,6,7,8,9,10,11,2034])
  },
  "videos.captions.regenerations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosCaptionsRegenerationsCreate",
    contractUri: "moreflow://operations/videos.captions.regenerations.create/contract",
    outputSchemaUri: "moreflow://operations/videos.captions.regenerations.create/output-schema",
    errors: declaredErrors("videos.captions.regenerations.create", [0,1,2,4,5,6,14,7,8,9,10,11,2035,2036,2037,2038])
  },
  "videos.captions.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosCaptionsUpdate",
    contractUri: "moreflow://operations/videos.captions.update/contract",
    outputSchemaUri: "moreflow://operations/videos.captions.update/output-schema",
    errors: declaredErrors("videos.captions.update", [0,1,2,4,5,6,13,14,7,8,9,10,11,2035,2039])
  },
  "videos.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosDelete",
    contractUri: "moreflow://operations/videos.delete/contract",
    outputSchemaUri: "moreflow://operations/videos.delete/output-schema",
    errors: declaredErrors("videos.delete", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,2035,2040,2041])
  },
  "videos.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "videosGet",
    contractUri: "moreflow://operations/videos.get/contract",
    outputSchemaUri: "moreflow://operations/videos.get/output-schema",
    errors: declaredErrors("videos.get", [0,1,2,4,5,6,7,8,9,10,11,2034])
  },
  "videos.imports.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosImportsCreate",
    contractUri: "moreflow://operations/videos.imports.create/contract",
    outputSchemaUri: "moreflow://operations/videos.imports.create/output-schema",
    errors: declaredErrors("videos.imports.create", [0,1,2,4,5,6,13,14,7,8,9,10,11,2042,2043,2044,2045,2046])
  },
  "videos.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "videosList",
    contractUri: "moreflow://operations/videos.list/contract",
    outputSchemaUri: "moreflow://operations/videos.list/output-schema",
    errors: declaredErrors("videos.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "videos.shares.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosSharesCreate",
    contractUri: "moreflow://operations/videos.shares.create/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.create/output-schema",
    errors: declaredErrors("videos.shares.create", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,2047,2048,2049])
  },
  "videos.shares.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "videosSharesGet",
    contractUri: "moreflow://operations/videos.shares.get/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.get/output-schema",
    errors: declaredErrors("videos.shares.get", [0,1,2,3,4,5,6,7,8,9,10,11,2050])
  },
  "videos.shares.leadMatchProposals.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "videosSharesLeadMatchProposalsGet",
    contractUri: "moreflow://operations/videos.shares.leadMatchProposals.get/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.leadMatchProposals.get/output-schema",
    errors: declaredErrors("videos.shares.leadMatchProposals.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "videos.shares.links.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosSharesLinksCreate",
    contractUri: "moreflow://operations/videos.shares.links.create/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.links.create/output-schema",
    errors: declaredErrors("videos.shares.links.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2050,2051])
  },
  "videos.shares.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "videosSharesList",
    contractUri: "moreflow://operations/videos.shares.list/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.list/output-schema",
    errors: declaredErrors("videos.shares.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "videos.shares.revoke": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosSharesRevoke",
    contractUri: "moreflow://operations/videos.shares.revoke/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.revoke/output-schema",
    errors: declaredErrors("videos.shares.revoke", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2050])
  },
  "videos.shares.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosSharesUpdate",
    contractUri: "moreflow://operations/videos.shares.update/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.update/output-schema",
    errors: declaredErrors("videos.shares.update", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,2050,2052,2053])
  },
  "videos.transcript.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "videosTranscriptGet",
    contractUri: "moreflow://operations/videos.transcript.get/contract",
    outputSchemaUri: "moreflow://operations/videos.transcript.get/output-schema",
    errors: declaredErrors("videos.transcript.get", [0,1,2,4,5,6,7,8,9,10,11,2054])
  },
  "videos.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosUpdate",
    contractUri: "moreflow://operations/videos.update/contract",
    outputSchemaUri: "moreflow://operations/videos.update/output-schema",
    errors: declaredErrors("videos.update", [0,1,4,5,6,13,14,7,8,9,10,11,2055,2056,2057,2045,2058])
  },
  "videos.uploads.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosUploadsCancel",
    contractUri: "moreflow://operations/videos.uploads.cancel/contract",
    outputSchemaUri: "moreflow://operations/videos.uploads.cancel/output-schema",
    errors: declaredErrors("videos.uploads.cancel", [0,1,4,5,6,14,7,8,9,10,11,2059,2060,2061,2062,2063,2064])
  },
  "videos.uploads.complete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosUploadsComplete",
    contractUri: "moreflow://operations/videos.uploads.complete/contract",
    outputSchemaUri: "moreflow://operations/videos.uploads.complete/output-schema",
    errors: declaredErrors("videos.uploads.complete", [0,1,4,5,6,14,7,8,9,10,11,2059,2060,2061,2062,2063,2064])
  },
  "videos.uploads.partUrls.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosUploadsPartUrlsCreate",
    contractUri: "moreflow://operations/videos.uploads.partUrls.create/contract",
    outputSchemaUri: "moreflow://operations/videos.uploads.partUrls.create/output-schema",
    errors: declaredErrors("videos.uploads.partUrls.create", [0,1,4,5,6,14,7,8,9,10,11,2059,2060,2061,2062,2063,2064])
  },
  "videos.uploads.start": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "videosUploadsStart",
    contractUri: "moreflow://operations/videos.uploads.start/contract",
    outputSchemaUri: "moreflow://operations/videos.uploads.start/output-schema",
    errors: declaredErrors("videos.uploads.start", [0,1,3,4,5,6,13,14,7,8,9,10,11,2065,2066,2067,2068])
  },
  "videos.uploads.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "videosUploadsStatusGet",
    contractUri: "moreflow://operations/videos.uploads.status.get/contract",
    outputSchemaUri: "moreflow://operations/videos.uploads.status.get/output-schema",
    errors: declaredErrors("videos.uploads.status.get", [0,1,2,4,5,6,7,8,9,10,11,2059])
  },
};

export interface VideosModuleClient {
  /**
   * Videos Captions Get.
   *
   * Returns all caption tracks (or the requested language) for a hosted video, including status,
   * WebVTT URL, transcript URL, and editable cues.
   *
   * Operation `videos.captions.get` (query, beta, contract v1).
   *
   * @example Get German captions for a video
   * ```ts
   * await moreflow.videosCaptionsGet({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18",
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosCaptionsGet(
    input: VideosContractMap["videos.captions.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.captions.get"]['output']>;

  /**
   * Captions Regenerations Create.
   *
   * Marks the target caption track as processing and starts background audio extraction and Gemini
   * transcription on the video-transcode queue.
   *
   * Operation `videos.captions.regenerations.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `VIDEO_HOSTING_NOT_CONFIGURED`: Video transcription workflow is not configured for this
   *   environment. Recovery: `operations.discovery.get`.
   * - `VIDEO_PROVIDER_ERROR`: The video transcription workflow could not be started. Recovery:
   *   `videos.captions.get`.
   *
   * @example Regenerate German captions
   * ```ts
   * await moreflow.videosCaptionsRegenerationsCreate({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18",
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosCaptionsRegenerationsCreate(
    input: VideosContractMap["videos.captions.regenerations.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.captions.regenerations.create"]['output']>;

  /**
   * Videos Captions Update.
   *
   * Validates monotonic cue timings, marks the track manual and ready, regenerates WebVTT and
   * transcript.json at a new immutable revision, uploads to public R2 when public, bumps
   * manifestRevision, and republishes manifest.json.
   *
   * Operation `videos.captions.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: One or more caption cues have invalid or non-monotonic timestamps. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Save edited German captions
   * ```ts
   * await moreflow.videosCaptionsUpdate({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18",
   *   language: "de",
   *   cues: [
   *     {
   *       start: 0,
   *       end: 3.5,
   *       text: "Willkommen bei moreflow."
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosCaptionsUpdate(
    input: VideosContractMap["videos.captions.update"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.captions.update"]['output']>;

  /**
   * Videos Delete.
   *
   * Deletes the video host asset and marks the hosted video deleted. The uploaded original in
   * storage is kept, so the video can be imported again. Deleting an already deleted video returns
   * it unchanged. A webinar that points at the video stops offering it. Refused with NOT_FOUND, or
   * VIDEO_PROVIDER_ERROR when the host cannot delete the asset (the video then stays as it was).
   *
   * Operation `videos.delete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `VIDEO_HOSTING_NOT_CONFIGURED`: Video hosting storage is not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `VIDEO_PROVIDER_ERROR`: The video host could not delete the transcoded assets. Recovery:
   *   `videos.get`.
   *
   * @example Delete a hosted video
   * ```ts
   * await moreflow.videosDelete({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosDelete(
    input: VideosContractMap["videos.delete"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.delete"]['output']>;

  /**
   * Videos Get.
   *
   * Returns the hosted video with its status (processing, ready, errored, deleted), publicKey,
   * posterUrl, durationSeconds, playerConfig, chapters, and playable flag. Refused with NOT_FOUND
   * when the video is not in this account.
   *
   * Operation `videos.get` (query, beta, contract v1).
   *
   * @example Check whether a video is ready
   * ```ts
   * await moreflow.videosGet({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosGet(
    input: VideosContractMap["videos.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.get"]['output']>;

  /**
   * Videos Imports Create.
   *
   * Starts R2 HLS transcoding for a video uploaded via videos.uploads.start ->
   * videos.uploads.partUrls.create -> HTTP PUT -> videos.uploads.complete. Pass accessMode "public"
   * for website embeds (/websites/videos and @moreflow/video) or "signed" (default) for private
   * webinar/share playback. The video starts as processing and becomes ready (playable, with
   * publicKey, posterUrl, and durationSeconds) once encoding finishes; poll videos.get or
   * videos.list. The uploaded original in R2 is kept.
   *
   * Operation `videos.imports.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STORAGE_OBJECT_NOT_VIDEO`: The referenced storage object is not a video file. Recovery:
   *   `videos.uploads.start`.
   * - `STORAGE_OBJECT_NOT_UPLOADED`: The storage object upload has not been completed yet. Recovery:
   *   `videos.uploads.status.get`.
   * - `VIDEO_HOSTING_NOT_CONFIGURED`: Video hosting transcoding is not configured for this
   *   environment. Recovery: `operations.discovery.get`.
   * - `VIDEO_PROVIDER_ERROR`: The video host could not start transcoding the video. Recovery:
   *   `videos.list`.
   *
   * @example Import an uploaded website video
   * ```ts
   * await moreflow.videosImportsCreate({
   *   storageObjectId: "f6d2b8e4-0a3c-4f7d-9e1b-5c8a2d4f6b07",
   *   title: "Product Walkthrough",
   *   provider: "r2_hls",
   *   accessMode: "public"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosImportsCreate(
    input: VideosContractMap["videos.imports.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.imports.create"]['output']>;

  /**
   * Videos List.
   *
   * Returns hosted videos newest first. Filter by status (ready, processing, errored, deleted) or
   * pass up to 100 hostedVideoIds to poll encoding status in one call; ids not in the account are
   * left out.
   *
   * Operation `videos.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("videos.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `videos.list`.
   *
   * @example Ready videos for website embeds
   * ```ts
   * await moreflow.videosList({
   *   status: "ready"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosList(
    input?: VideosContractMap["videos.list"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.list"]['output']>;

  /**
   * Videos Shares Create.
   *
   * Creates a share of one hosted video for one lead, optionally tied to a campaign and a meeting
   * type to book into. The response carries the token and path (/v/<token>) to send; it is shown
   * only here, since only its hash is stored. To share the link again, call
   * videos.shares.links.create. A lead has at most one active share per campaign: a second one is
   * refused with CONFLICT and the existing share id. Refused with NOT_FOUND (video, lead, campaign
   * or meeting type not in this account), HOSTED_VIDEO_NOT_PLAYABLE for an errored video, or
   * CONFLICT.
   *
   * Operation `videos.shares.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `HOSTED_VIDEO_NOT_PLAYABLE`: The hosted video failed to encode and cannot be shared. Recovery:
   *   `videos.get`.
   * - `CONFLICT`: This lead already has an active video share for this campaign. Recovery:
   *   `videos.shares.list`.
   *
   * @example Personal video for a lead in a campaign
   * ```ts
   * await moreflow.videosSharesCreate({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18",
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96",
   *   emailCampaignId: "2d6f8b1a-4e9c-4b3d-8a7f-0c5e1d9b3a42",
   *   meetingTypeId: "9a1c3e5b-7d2f-4c8a-b6e0-4f2d8a1c7e35",
   *   personalMessage: "Hallo Anna, ich habe dir ein kurzes Video zu deinem Coaching-Ziel aufgenommen."
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.videosSharesCreate({
   *   hostedVideoId: "11111111-2222-4333-8444-000000000088",
   *   clientId: "11111111-2222-4333-8444-000000000089",
   *   emailCampaignId: "11111111-2222-4333-8444-000000000090",
   *   meetingTypeId: "11111111-2222-4333-8444-000000000091",
   *   personalMessage: "personalMessage_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesCreate(
    input: VideosContractMap["videos.shares.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.create"]['output']>;

  /**
   * Videos Shares Get.
   *
   * Returns the share with its personal message, status, and views (opens, plays, watch milestones,
   * booking). The link is not returned: only its hash is stored, so get a new one with
   * videos.shares.links.create. Refused with VIDEO_SHARE_NOT_FOUND when the share is not in this
   * account.
   *
   * Operation `videos.shares.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `VIDEO_SHARE_NOT_FOUND`: The requested video share was not found in this account. Recovery:
   *   `videos.shares.list`.
   *
   * @example Read a share and its views
   * ```ts
   * await moreflow.videosSharesGet({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.videosSharesGet({
   *   videoShareId: "11111111-2222-4333-8444-000000000098"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesGet(
    input: VideosContractMap["videos.shares.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.get"]['output']>;

  /**
   * Shares Lead Match Proposals Get.
   *
   * For each file name, matches one lead of the account: by an email address in the name (exact,
   * case-insensitive), or else by the lead’s full name in either order (accents and separators
   * ignored). Returns matched, ambiguous (several candidates, pick one) or unmatched per file, in
   * input order. Creates nothing; confirm each file with videos.shares.create after
   * videos.imports.create.
   *
   * Operation `videos.shares.leadMatchProposals.get` (query, beta, contract v1).
   *
   * @example Match recorded videos to leads
   * ```ts
   * await moreflow.videosSharesLeadMatchProposalsGet({
   *   fileNames: [
   *     "anna.schmidt@example.de.mp4",
   *     "Mueller Thomas.mov"
   *   ]
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.videosSharesLeadMatchProposalsGet({
   *   fileNames: [
   *     "Autumn coaching report"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesLeadMatchProposalsGet(
    input: VideosContractMap["videos.shares.leadMatchProposals.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.leadMatchProposals.get"]['output']>;

  /**
   * Shares Links Create.
   *
   * Mints a new token for an active share and returns it with its path (/v/<token>), shown only in
   * this response. Links are stored only as a hash, so this is how a link is shared again: every
   * earlier link of the share then answers not found. The note, meeting type and view history stay.
   * Refused with VIDEO_SHARE_NOT_FOUND or VIDEO_SHARE_REVOKED.
   *
   * Operation `videos.shares.links.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `VIDEO_SHARE_NOT_FOUND`: The requested video share was not found in this account. Recovery:
   *   `videos.shares.list`.
   * - `VIDEO_SHARE_REVOKED`: The video share has already been revoked and cannot mint a new link.
   *   Recovery: `videos.shares.create`.
   *
   * @example New link for an active share
   * ```ts
   * await moreflow.videosSharesLinksCreate({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.videosSharesLinksCreate({
   *   videoShareId: "11111111-2222-4333-8444-000000000108"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesLinksCreate(
    input: VideosContractMap["videos.shares.links.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.links.create"]['output']>;

  /**
   * Videos Shares List.
   *
   * Returns video shares newest first. Filter by hostedVideoId, clientId, emailCampaignId or status
   * (active or revoked). Each share carries its views; links are not returned
   * (videos.shares.links.create mints a new one).
   *
   * Operation `videos.shares.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("videos.shares.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `videos.shares.list`.
   *
   * @example Active links of a campaign
   * ```ts
   * await moreflow.videosSharesList({
   *   emailCampaignId: "2d6f8b1a-4e9c-4b3d-8a7f-0c5e1d9b3a42",
   *   status: "active"
   * });
   * ```
   *
   * @example Links of one lead
   * ```ts
   * await moreflow.videosSharesList({
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.videosSharesList({
   *   hostedVideoId: "11111111-2222-4333-8444-000000000115",
   *   clientId: "11111111-2222-4333-8444-000000000116",
   *   emailCampaignId: "11111111-2222-4333-8444-000000000117",
   *   status: "active",
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesList(
    input?: VideosContractMap["videos.shares.list"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.list"]['output']>;

  /**
   * Videos Shares Revoke.
   *
   * Revokes the share: its public page then answers not found. The row and its view history are
   * kept. Revoking a revoked share returns it unchanged. Refused with VIDEO_SHARE_NOT_FOUND when the
   * share is not in this account.
   *
   * Operation `videos.shares.revoke` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `VIDEO_SHARE_NOT_FOUND`: The requested video share was not found in this account. Recovery:
   *   `videos.shares.list`.
   *
   * @example Revoke a share
   * ```ts
   * await moreflow.videosSharesRevoke({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.videosSharesRevoke({
   *   videoShareId: "11111111-2222-4333-8444-000000000124"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesRevoke(
    input: VideosContractMap["videos.shares.revoke"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.revoke"]['output']>;

  /**
   * Videos Shares Update.
   *
   * Updates the personal message (null or empty clears it) and the meeting type the page books into
   * (null removes the booking step). The link and the video do not change. Refused with
   * VIDEO_SHARE_NOT_FOUND, VIDEO_SHARE_REVOKED, or NOT_FOUND for a meeting type outside this
   * account.
   *
   * Operation `videos.shares.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `VIDEO_SHARE_NOT_FOUND`: The requested video share was not found in this account. Recovery:
   *   `videos.shares.list`.
   * - `VIDEO_SHARE_REVOKED`: The video share has already been revoked and cannot be updated. Recovery:
   *   `videos.shares.create`.
   *
   * @example Change the note
   * ```ts
   * await moreflow.videosSharesUpdate({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60",
   *   personalMessage: "Hier ist das Video zu unserem Gespräch."
   * });
   * ```
   *
   * @example Remove the booking step
   * ```ts
   * await moreflow.videosSharesUpdate({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60",
   *   meetingTypeId: null
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.videosSharesUpdate({
   *   videoShareId: "11111111-2222-4333-8444-000000000131",
   *   personalMessage: "personalMessage_value",
   *   meetingTypeId: "11111111-2222-4333-8444-000000000132"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesUpdate(
    input: VideosContractMap["videos.shares.update"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.update"]['output']>;

  /**
   * Videos Transcript Get.
   *
   * Returns the full text and timed transcript segments for a hosted video, suitable for AI search,
   * summarization, and SEO/AEO consumption.
   *
   * Operation `videos.transcript.get` (query, beta, contract v1).
   *
   * @example Read transcript of a hosted video
   * ```ts
   * await moreflow.videosTranscriptGet({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosTranscriptGet(
    input: VideosContractMap["videos.transcript.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.transcript.get"]['output']>;

  /**
   * Videos Update.
   *
   * Updates metadata, player config, chapters, access mode, or poster/preview settings on a hosted
   * video. Switching an r2_hls video from public to signed purges its public R2 objects while
   * keeping the private original. Updating poster or preview triggers background regeneration.
   *
   * Operation `videos.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STORAGE_OBJECT_NOT_UPLOADED`: The custom poster storage object upload is not finished yet.
   *   Recovery: `videos.uploads.status.get`.
   * - `VIDEO_HOSTING_NOT_CONFIGURED`: Video hosting transcoding is not configured for this
   *   environment. Recovery: `operations.discovery.get`.
   * - `VIDEO_PROVIDER_ERROR`: The video host failed to purge assets or trigger media regeneration.
   *   Recovery: `videos.get`.
   *
   * @example Update video title and player accent color
   * ```ts
   * await moreflow.videosUpdate({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18",
   *   title: "Homepage Hero Video",
   *   playerConfig: {
   *     accentColor: "#2563eb",
   *     posterMode: "animated"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosUpdate(
    input: VideosContractMap["videos.update"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.update"]['output']>;

  /**
   * Videos Uploads Cancel.
   *
   * Aborts an active video or poster multipart upload in R2 and releases its reserved storage quota.
   * Already completed or already aborted sessions return their current state idempotently.
   *
   * Operation `videos.uploads.cancel` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or the uploaded size does
   *   not match. Recovery: `videos.uploads.status.get`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified. Recovery:
   *   `videos.uploads.status.get`.
   * - `PROVIDER_ERROR`: The storage provider could not complete the multipart upload request.
   *   Recovery: `videos.uploads.status.get`.
   *
   * @example Cancel an interrupted video upload
   * ```ts
   * await moreflow.videosUploadsCancel({
   *   uploadSessionId: "4a7b2c1d-8e9f-4a1b-9c2d-3e4f5a6b7c8d",
   *   reason: "caller_cancelled"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosUploadsCancel(
    input: VideosContractMap["videos.uploads.cancel"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.cancel"]['output']>;

  /**
   * Videos Uploads Complete.
   *
   * Step 3 of uploading a video: records the ETag and byte size of every uploaded part and finalizes
   * the R2 multipart upload. Returns storageObjectId with status "uploaded". Next: call
   * videos.imports.create with that storageObjectId (use accessMode "public" for website embeds) or
   * pass it to videos.update customPosterStorageObjectId for posters.
   *
   * Operation `videos.uploads.complete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or the uploaded size does
   *   not match. Recovery: `videos.uploads.status.get`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified. Recovery:
   *   `videos.uploads.status.get`.
   * - `PROVIDER_ERROR`: The storage provider could not complete the multipart upload request.
   *   Recovery: `videos.uploads.status.get`.
   *
   * @example Complete a 2-part video upload
   * ```ts
   * await moreflow.videosUploadsComplete({
   *   uploadSessionId: "4a7b2c1d-8e9f-4a1b-9c2d-3e4f5a6b7c8d",
   *   parts: [
   *     {
   *       partNumber: 1,
   *       etag: "\"a1b2c3d4e5f6\"",
   *       byteSize: 16777216
   *     },
   *     {
   *       partNumber: 2,
   *       etag: "\"f6e5d4c3b2a1\"",
   *       byteSize: 5242880
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosUploadsComplete(
    input: VideosContractMap["videos.uploads.complete"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.complete"]['output']>;

  /**
   * Uploads Part Urls Create.
   *
   * Step 2 of uploading a video: signs up to 100 part numbers (1..expectedPartCount) for an active
   * session from videos.uploads.start. Send each exact byte slice with HTTP PUT to the returned url
   * using the returned headers, and capture the ETag response header for videos.uploads.complete.
   *
   * Operation `videos.uploads.partUrls.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or the uploaded size does
   *   not match. Recovery: `videos.uploads.status.get`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified. Recovery:
   *   `videos.uploads.status.get`.
   * - `PROVIDER_ERROR`: The storage provider could not complete the multipart upload request.
   *   Recovery: `videos.uploads.status.get`.
   *
   * @example Sign part 1 and part 2 for an active upload session
   * ```ts
   * await moreflow.videosUploadsPartUrlsCreate({
   *   uploadSessionId: "4a7b2c1d-8e9f-4a1b-9c2d-3e4f5a6b7c8d",
   *   partNumbers: [
   *     1,
   *     2
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosUploadsPartUrlsCreate(
    input: VideosContractMap["videos.uploads.partUrls.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.partUrls.create"]['output']>;

  /**
   * Videos Uploads Start.
   *
   * Step 1 of uploading a video to /websites/videos: reserves quota and creates (or resumes) a
   * durable R2 multipart upload session for a video file (MP4, MOV, or WebM up to 10 GiB) or custom
   * poster image (PNG, JPEG, or WebP up to 20 MiB). Next: call videos.uploads.partUrls.create for
   * partNumbers [1..expectedPartCount], HTTP PUT each byte slice directly to its presigned R2 URL
   * and capture the ETag response header, call videos.uploads.complete, then pass storageObjectId to
   * videos.imports.create (for videos, use accessMode "public" for website embeds) or videos.update
   * (customPosterStorageObjectId for posters).
   *
   * Operation `videos.uploads.start` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or the storage quota was
   *   exceeded. Recovery: `videos.uploads.start`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified, so no upload was
   *   started. Recovery: `videos.uploads.start`.
   * - `PROVIDER_ERROR`: The storage provider could not start the multipart upload session. Recovery:
   *   `videos.uploads.start`.
   *
   * @example Start uploading a website walkthrough video
   * ```ts
   * await moreflow.videosUploadsStart({
   *   fileName: "product-demo.mp4",
   *   contentType: "video/mp4",
   *   byteSize: 22020096,
   *   kind: "video"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosUploadsStart(
    input: VideosContractMap["videos.uploads.start"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.start"]['output']>;

  /**
   * Uploads Status Get.
   *
   * Returns the current state, expectedPartCount, partSize, expiration, and completedParts for a
   * resumable upload session created by videos.uploads.start.
   *
   * Operation `videos.uploads.status.get` (query, beta, contract v1).
   *
   * @example Check progress of a video upload session
   * ```ts
   * await moreflow.videosUploadsStatusGet({
   *   uploadSessionId: "4a7b2c1d-8e9f-4a1b-9c2d-3e4f5a6b7c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosUploadsStatusGet(
    input: VideosContractMap["videos.uploads.status.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.status.get"]['output']>;
}

export const videosMethodEntries: ReadonlyArray<readonly [method: string, operationId: VideosOperationId]> = [
  ["videosCaptionsGet", "videos.captions.get"],
  ["videosCaptionsRegenerationsCreate", "videos.captions.regenerations.create"],
  ["videosCaptionsUpdate", "videos.captions.update"],
  ["videosDelete", "videos.delete"],
  ["videosGet", "videos.get"],
  ["videosImportsCreate", "videos.imports.create"],
  ["videosList", "videos.list"],
  ["videosSharesCreate", "videos.shares.create"],
  ["videosSharesGet", "videos.shares.get"],
  ["videosSharesLeadMatchProposalsGet", "videos.shares.leadMatchProposals.get"],
  ["videosSharesLinksCreate", "videos.shares.links.create"],
  ["videosSharesList", "videos.shares.list"],
  ["videosSharesRevoke", "videos.shares.revoke"],
  ["videosSharesUpdate", "videos.shares.update"],
  ["videosTranscriptGet", "videos.transcript.get"],
  ["videosUpdate", "videos.update"],
  ["videosUploadsCancel", "videos.uploads.cancel"],
  ["videosUploadsComplete", "videos.uploads.complete"],
  ["videosUploadsPartUrlsCreate", "videos.uploads.partUrls.create"],
  ["videosUploadsStart", "videos.uploads.start"],
  ["videosUploadsStatusGet", "videos.uploads.status.get"],
];

export function createVideosModuleClient(invoker: OperationInvoker): VideosModuleClient {
  return {
    videosCaptionsGet(input, options) {
      return invoker.invokeOperation("videos.captions.get", input, options) as Promise<VideosContractMap["videos.captions.get"]['output']>;
    },
    videosCaptionsRegenerationsCreate(input, options) {
      return invoker.invokeOperation("videos.captions.regenerations.create", input, options) as Promise<VideosContractMap["videos.captions.regenerations.create"]['output']>;
    },
    videosCaptionsUpdate(input, options) {
      return invoker.invokeOperation("videos.captions.update", input, options) as Promise<VideosContractMap["videos.captions.update"]['output']>;
    },
    videosDelete(input, options) {
      return invoker.invokeOperation("videos.delete", input, options) as Promise<VideosContractMap["videos.delete"]['output']>;
    },
    videosGet(input, options) {
      return invoker.invokeOperation("videos.get", input, options) as Promise<VideosContractMap["videos.get"]['output']>;
    },
    videosImportsCreate(input, options) {
      return invoker.invokeOperation("videos.imports.create", input, options) as Promise<VideosContractMap["videos.imports.create"]['output']>;
    },
    videosList(input = {}, options) {
      return invoker.invokeOperation("videos.list", input, options) as Promise<VideosContractMap["videos.list"]['output']>;
    },
    videosSharesCreate(input, options) {
      return invoker.invokeOperation("videos.shares.create", input, options) as Promise<VideosContractMap["videos.shares.create"]['output']>;
    },
    videosSharesGet(input, options) {
      return invoker.invokeOperation("videos.shares.get", input, options) as Promise<VideosContractMap["videos.shares.get"]['output']>;
    },
    videosSharesLeadMatchProposalsGet(input, options) {
      return invoker.invokeOperation("videos.shares.leadMatchProposals.get", input, options) as Promise<VideosContractMap["videos.shares.leadMatchProposals.get"]['output']>;
    },
    videosSharesLinksCreate(input, options) {
      return invoker.invokeOperation("videos.shares.links.create", input, options) as Promise<VideosContractMap["videos.shares.links.create"]['output']>;
    },
    videosSharesList(input = {}, options) {
      return invoker.invokeOperation("videos.shares.list", input, options) as Promise<VideosContractMap["videos.shares.list"]['output']>;
    },
    videosSharesRevoke(input, options) {
      return invoker.invokeOperation("videos.shares.revoke", input, options) as Promise<VideosContractMap["videos.shares.revoke"]['output']>;
    },
    videosSharesUpdate(input, options) {
      return invoker.invokeOperation("videos.shares.update", input, options) as Promise<VideosContractMap["videos.shares.update"]['output']>;
    },
    videosTranscriptGet(input, options) {
      return invoker.invokeOperation("videos.transcript.get", input, options) as Promise<VideosContractMap["videos.transcript.get"]['output']>;
    },
    videosUpdate(input, options) {
      return invoker.invokeOperation("videos.update", input, options) as Promise<VideosContractMap["videos.update"]['output']>;
    },
    videosUploadsCancel(input, options) {
      return invoker.invokeOperation("videos.uploads.cancel", input, options) as Promise<VideosContractMap["videos.uploads.cancel"]['output']>;
    },
    videosUploadsComplete(input, options) {
      return invoker.invokeOperation("videos.uploads.complete", input, options) as Promise<VideosContractMap["videos.uploads.complete"]['output']>;
    },
    videosUploadsPartUrlsCreate(input, options) {
      return invoker.invokeOperation("videos.uploads.partUrls.create", input, options) as Promise<VideosContractMap["videos.uploads.partUrls.create"]['output']>;
    },
    videosUploadsStart(input, options) {
      return invoker.invokeOperation("videos.uploads.start", input, options) as Promise<VideosContractMap["videos.uploads.start"]['output']>;
    },
    videosUploadsStatusGet(input, options) {
      return invoker.invokeOperation("videos.uploads.status.get", input, options) as Promise<VideosContractMap["videos.uploads.status.get"]['output']>;
    },
  };
}
