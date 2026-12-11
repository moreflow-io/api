// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, VideosCaptionsGetOutputTracks, VideosDeleteOutput, VideosImportsCreateInputPlayerConfig, VideosSharesCreateInputPitch, VideosSharesCreateOutput, VideosSharesGetOutput } from '../shared-types.generated.js';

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
  "videos.outreachQueue.list": {
    input: { source: ("crm") | ("lead_radar"); tagId?: string | undefined; query?: string | undefined; discoveryId?: string | undefined; jobId?: string | undefined; minScore?: number | undefined; salesCadenceId?: string | undefined; includeRecorded?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ source: ("crm") | ("lead_radar"); clientId: (ApiClientId) | (null); candidateId: (string) | (null); jobId: (string) | (null); displayName: string; company: (string) | (null); email: (string) | (null); phone: (string) | (null); websiteUrl: (string) | (null); sourceUrl: (string) | (null); notes: (string) | (null); icpScore: (number) | (null); detectedTechnologies: Array<string>; legalNoticeOwner: (string) | (null); legalNoticePhone: (string) | (null); outreachHook: (string) | (null); detectedPainPoint: (string) | (null); suggestedSubjectLine: (string) | (null); activeVideoShare: boolean; cadenceEnrollmentStatus: ("none") | ("active") | ("paused_missing_video") | ("paused") | ("completed") | ("stopped"); cadenceEnrollmentId: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_DISCOVERY_NOT_FOUND") | ("LEAD_CRAWL_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "videos.shares.create": {
    input: { hostedVideoId: string; clientId?: ApiClientId | undefined; emailCampaignId?: string | undefined; salesCadenceId?: string | undefined; meetingTypeId?: string | undefined; personalMessage?: string | undefined; headline?: string | undefined; mergeFields?: Record<string, string> | undefined; actionLink?: { label: string; url: string; } | undefined; showSender?: boolean | undefined; notifyOnEngagement?: boolean | undefined; pitch?: VideosSharesCreateInputPitch | undefined; } & { confirm?: true | undefined; };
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
    input: { hostedVideoId?: string | undefined; clientId?: ApiClientId | undefined; emailCampaignId?: string | undefined; salesCadenceId?: string | undefined; status?: ("active") | ("revoked") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<VideosSharesGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "videos.shares.revoke": {
    input: { videoShareId: string; } & { confirm?: true | undefined; };
    output: VideosSharesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VIDEO_SHARE_NOT_FOUND")>;
  };
  "videos.shares.update": {
    input: { videoShareId: string; personalMessage?: (string) | (null) | undefined; meetingTypeId?: (string) | (null) | undefined; headline?: (string) | (null) | undefined; mergeFields?: (Record<string, string>) | (null) | undefined; actionLink?: ({ label: string; url: string; }) | (null) | undefined; showSender?: boolean | undefined; notifyOnEngagement?: boolean | undefined; pitch?: (VideosSharesCreateInputPitch) | (null) | undefined; } & { confirm?: true | undefined; };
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
  "videos.outreachQueue.list",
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
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "videosCaptionsGet",
    contractUri: "moreflow://operations/videos.captions.get/contract",
    outputSchemaUri: "moreflow://operations/videos.captions.get/output-schema",
    get errors() {
      return declaredErrors("videos.captions.get", [22,25,16,2,3,4,7,8,9,10,11,2100]);
    }
  },
  "videos.captions.regenerations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosCaptionsRegenerationsCreate",
    contractUri: "moreflow://operations/videos.captions.regenerations.create/contract",
    outputSchemaUri: "moreflow://operations/videos.captions.regenerations.create/output-schema",
    get errors() {
      return declaredErrors("videos.captions.regenerations.create", [22,25,16,2,3,4,6,7,8,9,10,11,2101,2102,2103,2104]);
    }
  },
  "videos.captions.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosCaptionsUpdate",
    contractUri: "moreflow://operations/videos.captions.update/contract",
    outputSchemaUri: "moreflow://operations/videos.captions.update/output-schema",
    get errors() {
      return declaredErrors("videos.captions.update", [22,25,16,2,3,4,5,6,7,8,9,10,11,2101,2105]);
    }
  },
  "videos.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosDelete",
    contractUri: "moreflow://operations/videos.delete/contract",
    outputSchemaUri: "moreflow://operations/videos.delete/output-schema",
    get errors() {
      return declaredErrors("videos.delete", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,2101,2106,2107]);
    }
  },
  "videos.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "videosGet",
    contractUri: "moreflow://operations/videos.get/contract",
    outputSchemaUri: "moreflow://operations/videos.get/output-schema",
    get errors() {
      return declaredErrors("videos.get", [22,25,16,2,3,4,7,8,9,10,11,2100]);
    }
  },
  "videos.imports.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosImportsCreate",
    contractUri: "moreflow://operations/videos.imports.create/contract",
    outputSchemaUri: "moreflow://operations/videos.imports.create/output-schema",
    get errors() {
      return declaredErrors("videos.imports.create", [22,25,16,2,3,4,5,6,7,8,9,10,11,2108,2109,2110,2111,2112]);
    }
  },
  "videos.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "videosList",
    contractUri: "moreflow://operations/videos.list/contract",
    outputSchemaUri: "moreflow://operations/videos.list/output-schema",
    get errors() {
      return declaredErrors("videos.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "videos.outreachQueue.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "videosOutreachQueueList",
    contractUri: "moreflow://operations/videos.outreachQueue.list/contract",
    outputSchemaUri: "moreflow://operations/videos.outreachQueue.list/output-schema",
    get errors() {
      return declaredErrors("videos.outreachQueue.list", [22,25,16,0,2,3,4,7,8,9,10,11,2113,2114,2115]);
    }
  },
  "videos.shares.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosSharesCreate",
    contractUri: "moreflow://operations/videos.shares.create/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.create/output-schema",
    get errors() {
      return declaredErrors("videos.shares.create", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,2116,2117,2118]);
    }
  },
  "videos.shares.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "videosSharesGet",
    contractUri: "moreflow://operations/videos.shares.get/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.get/output-schema",
    get errors() {
      return declaredErrors("videos.shares.get", [22,25,16,0,2,3,4,7,8,9,10,11,2119]);
    }
  },
  "videos.shares.leadMatchProposals.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "videosSharesLeadMatchProposalsGet",
    contractUri: "moreflow://operations/videos.shares.leadMatchProposals.get/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.leadMatchProposals.get/output-schema",
    get errors() {
      return declaredErrors("videos.shares.leadMatchProposals.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "videos.shares.links.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosSharesLinksCreate",
    contractUri: "moreflow://operations/videos.shares.links.create/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.links.create/output-schema",
    get errors() {
      return declaredErrors("videos.shares.links.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2119,2120]);
    }
  },
  "videos.shares.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "videosSharesList",
    contractUri: "moreflow://operations/videos.shares.list/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.list/output-schema",
    get errors() {
      return declaredErrors("videos.shares.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "videos.shares.revoke": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosSharesRevoke",
    contractUri: "moreflow://operations/videos.shares.revoke/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.revoke/output-schema",
    get errors() {
      return declaredErrors("videos.shares.revoke", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2119]);
    }
  },
  "videos.shares.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosSharesUpdate",
    contractUri: "moreflow://operations/videos.shares.update/contract",
    outputSchemaUri: "moreflow://operations/videos.shares.update/output-schema",
    get errors() {
      return declaredErrors("videos.shares.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,2119,2121,2122]);
    }
  },
  "videos.transcript.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "videosTranscriptGet",
    contractUri: "moreflow://operations/videos.transcript.get/contract",
    outputSchemaUri: "moreflow://operations/videos.transcript.get/output-schema",
    get errors() {
      return declaredErrors("videos.transcript.get", [22,25,16,2,3,4,7,8,9,10,11,2123]);
    }
  },
  "videos.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "videosUpdate",
    contractUri: "moreflow://operations/videos.update/contract",
    outputSchemaUri: "moreflow://operations/videos.update/output-schema",
    get errors() {
      return declaredErrors("videos.update", [22,25,2,3,4,5,6,7,8,9,10,11,2124,2125,2126,2111,2127]);
    }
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
    get errors() {
      return declaredErrors("videos.uploads.cancel", [22,25,2,3,4,6,7,8,9,10,11,2128,2129,2130,2131,2132,2133]);
    }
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
    get errors() {
      return declaredErrors("videos.uploads.complete", [22,25,2,3,4,6,7,8,9,10,11,2128,2129,2130,2131,2132,2133]);
    }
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
    get errors() {
      return declaredErrors("videos.uploads.partUrls.create", [22,25,2,3,4,6,7,8,9,10,11,2128,2129,2130,2131,2132,2133]);
    }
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
    get errors() {
      return declaredErrors("videos.uploads.start", [22,25,0,2,3,4,5,6,7,8,9,10,11,2134,2135,2136,2137]);
    }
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
    get errors() {
      return declaredErrors("videos.uploads.status.get", [22,25,16,2,3,4,7,8,9,10,11,2128]);
    }
  },
};

/** `client.videos` and `createVideosClient()`: methods named without the `videos` prefix. */
export interface VideosModuleClient {
  /**
   * Get videos caption.
   *
   * Returns all caption tracks (or the requested language) for a hosted video, including status,
   * WebVTT URL, transcript URL, and editable cues.
   *
   * Operation `videos.captions.get` (query, beta, contract v2).
   *
   * @example Get German captions for a video
   * ```ts
   * await moreflow.videos.captionsGet({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18",
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  captionsGet(
    input: VideosContractMap["videos.captions.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.captions.get"]['output']>;

  /**
   * Create videos captions regeneration.
   *
   * Marks the target caption track as processing and starts background audio extraction and Gemini
   * transcription on the video-transcode queue.
   *
   * Operation `videos.captions.regenerations.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `VIDEO_HOSTING_NOT_CONFIGURED`: Video transcription workflow is not configured for this
   *   environment. Recovery: `operations.discovery.get`.
   * - `VIDEO_PROVIDER_ERROR`: The video transcription workflow could not be started. Recovery:
   *   `videos.captions.get`.
   *
   * @example Regenerate German captions
   * ```ts
   * await moreflow.videos.captionsRegenerationsCreate({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18",
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  captionsRegenerationsCreate(
    input: VideosContractMap["videos.captions.regenerations.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.captions.regenerations.create"]['output']>;

  /**
   * Update videos caption.
   *
   * Validates monotonic cue timings, marks the track manual and ready, regenerates WebVTT and
   * transcript.json at a new immutable revision, uploads to public R2 when public, bumps
   * manifestRevision, and republishes manifest.json.
   *
   * Operation `videos.captions.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `INVALID_INPUT`: One or more caption cues have invalid or non-monotonic timestamps. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Save edited German captions
   * ```ts
   * await moreflow.videos.captionsUpdate({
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
  captionsUpdate(
    input: VideosContractMap["videos.captions.update"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.captions.update"]['output']>;

  /**
   * Delete video.
   *
   * Deletes the video host asset and marks the hosted video deleted. The uploaded original in
   * storage is kept, so the video can be imported again. Deleting an already deleted video returns
   * it unchanged. A webinar that points at the video stops offering it. Refused with NOT_FOUND, or
   * VIDEO_PROVIDER_ERROR when the host cannot delete the asset (the video then stays as it was).
   *
   * Operation `videos.delete` (mutation, beta, contract v2).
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
   * - `VIDEO_HOSTING_NOT_CONFIGURED`: Video hosting storage is not configured for this environment.
   *   Recovery: `operations.discovery.get`.
   * - `VIDEO_PROVIDER_ERROR`: The video host could not delete the transcoded assets. Recovery:
   *   `videos.get`.
   *
   * @example Delete a hosted video
   * ```ts
   * await moreflow.videos.delete({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  delete(
    input: VideosContractMap["videos.delete"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.delete"]['output']>;

  /**
   * Get video.
   *
   * Returns the hosted video with its status (processing, ready, errored, deleted), publicKey,
   * posterUrl, durationSeconds, playerConfig, chapters, and playable flag. Refused with NOT_FOUND
   * when the video is not in this account.
   *
   * Operation `videos.get` (query, beta, contract v2).
   *
   * @example Check whether a video is ready
   * ```ts
   * await moreflow.videos.get({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: VideosContractMap["videos.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.get"]['output']>;

  /**
   * Create videos import.
   *
   * Starts R2 HLS transcoding for a video uploaded via videos.uploads.start ->
   * videos.uploads.partUrls.create -> HTTP PUT -> videos.uploads.complete. Pass accessMode "public"
   * for website embeds (/websites/videos and @moreflow/video) or "signed" (default) for private
   * webinar/share playback. The video starts as processing and becomes ready (playable, with
   * publicKey, posterUrl, and durationSeconds) once encoding finishes; poll videos.get or
   * videos.list. The uploaded original in R2 is kept.
   *
   * Operation `videos.imports.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * await moreflow.videos.importsCreate({
   *   storageObjectId: "f6d2b8e4-0a3c-4f7d-9e1b-5c8a2d4f6b07",
   *   title: "Product Walkthrough",
   *   provider: "r2_hls",
   *   accessMode: "public"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  importsCreate(
    input: VideosContractMap["videos.imports.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.imports.create"]['output']>;

  /**
   * List videos.
   *
   * Returns hosted videos newest first. Filter by status (ready, processing, errored, deleted) or
   * pass up to 100 hostedVideoIds to poll encoding status in one call; ids not in the account are
   * left out.
   *
   * Operation `videos.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("videos.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `videos.list`.
   *
   * @example Ready videos for website embeds
   * ```ts
   * await moreflow.videos.list({
   *   status: "ready"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: VideosContractMap["videos.list"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.list"]['output']>;

  /**
   * List videos outreach queue.
   *
   * Read-only; requires account membership. source crm lists unarchived CRM clients (optional tagId,
   * query) with their newest note as notes and, for clients imported from Lead Radar, the dossier of
   * the candidate they came from; source lead_radar lists the Lead Radar candidates of one
   * discoveryId or jobId (optional minScore), leaving out candidates suppressed or ineligible on
   * import, each with its enrichment dossier (website, source page, detected technologies,
   * legal-notice owner and phone, outreach hook, pain point, subject line) and the clientId once
   * imported. With salesCadenceId, prospects that already have an active video share for that
   * cadence are left out unless includeRecorded, and each item carries its enrollment:
   * paused_missing_video means the cadence waits for this video, and those prospects are listed
   * first. Paged with limit and cursor (pass the same filters). Next:
   * research.leads.candidateImports.create for unimported candidates, videos.imports.create or
   * videos.uploads.create to record, videos.shares.create with salesCadenceId and clientId, then
   * enroll the client in the cadence (or resume its paused enrollment) in the moreflow app.
   *
   * Operation `videos.outreachQueue.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("videos.outreachQueue.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `LEAD_DISCOVERY_NOT_FOUND`: The discoveryId names no lead discovery of the account. Recovery:
   *   `research.leads.reviewQueue.list`.
   * - `LEAD_CRAWL_NOT_FOUND`: The jobId names no lead-sourcing job of the account. Recovery:
   *   `research.leads.jobs.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `videos.outreachQueue.list`.
   *
   * @example Tagged CRM leads not recorded for a cadence
   * ```ts
   * await moreflow.videos.outreachQueueList({
   *   source: "crm",
   *   salesCadenceId: "8c2e4a6f-1b3d-4e5f-9a7c-0d2b4f6e8a13",
   *   limit: 25
   * });
   * ```
   *
   * @example High-score Lead Radar candidates of a discovery
   * ```ts
   * await moreflow.videos.outreachQueueList({
   *   source: "lead_radar",
   *   discoveryId: "7d1e3b5a-9c2f-4a8e-b0d6-1f4c8e2a9b37",
   *   minScore: 70,
   *   salesCadenceId: "8c2e4a6f-1b3d-4e5f-9a7c-0d2b4f6e8a13"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outreachQueueList(
    input: VideosContractMap["videos.outreachQueue.list"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.outreachQueue.list"]['output']>;

  /**
   * Create videos share.
   *
   * Creates a share of one hosted video for one lead, optionally tied to a campaign or a sales
   * cadence, and to a meeting type to book into. The lead page can carry its own headline, note,
   * button (actionLink), sender line (showSender) and merge fields; {{tokens}} in the headline, note
   * and button label are filled from mergeFields, then the lead’s CRM custom fields ({{fieldId}} or
   * {{custom.fieldId}}), then the standard fields such as {{firstName}} and {{company}}. Share
   * settings win over the campaign page. The response carries the token and path (/v/<token>) to
   * send; it is shown only here, since only its hash is stored. To share the link again, call
   * videos.shares.links.create. A lead has at most one active share per campaign and per sales
   * cadence: a second one is refused with CONFLICT and the existing share id. Refused with NOT_FOUND
   * (video, lead, campaign, cadence or meeting type not in this account), HOSTED_VIDEO_NOT_PLAYABLE
   * for an errored video, or CONFLICT. Send emailCampaignId or salesCadenceId, not both
   * (VALIDATION_ERROR).
   *
   * Operation `videos.shares.create` (mutation, beta, contract v2).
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
   * - `HOSTED_VIDEO_NOT_PLAYABLE`: The hosted video failed to encode and cannot be shared. Recovery:
   *   `videos.get`.
   * - `CONFLICT`: This lead already has an active video share for this campaign or sales cadence.
   *   Recovery: `videos.shares.list`.
   *
   * @example Personal video for a lead in a campaign
   * ```ts
   * await moreflow.videos.sharesCreate({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18",
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96",
   *   emailCampaignId: "2d6f8b1a-4e9c-4b3d-8a7f-0c5e1d9b3a42",
   *   meetingTypeId: "9a1c3e5b-7d2f-4c8a-b6e0-4f2d8a1c7e35",
   *   personalMessage: "Hallo Anna, ich habe dir ein kurzes Video zu deinem Coaching-Ziel aufgenommen."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sharesCreate(
    input: VideosContractMap["videos.shares.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.create"]['output']>;

  /**
   * Get videos share.
   *
   * Returns the share with its personal message, status, and views (opens, plays, watch milestones,
   * booking). The link is not returned: only its hash is stored, so get a new one with
   * videos.shares.links.create. Refused with VIDEO_SHARE_NOT_FOUND when the share is not in this
   * account.
   *
   * Operation `videos.shares.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `VIDEO_SHARE_NOT_FOUND`: The requested video share was not found in this account. Recovery:
   *   `videos.shares.list`.
   *
   * @example Read a share and its views
   * ```ts
   * await moreflow.videos.sharesGet({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sharesGet(
    input: VideosContractMap["videos.shares.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.get"]['output']>;

  /**
   * Get videos shares lead match proposal.
   *
   * For each file name, matches one lead of the account: by an email address in the name (exact,
   * case-insensitive), or else by the lead’s full name in either order (accents and separators
   * ignored). Returns matched, ambiguous (several candidates, pick one) or unmatched per file, in
   * input order. Creates nothing; confirm each file with videos.shares.create after
   * videos.imports.create.
   *
   * Operation `videos.shares.leadMatchProposals.get` (query, beta, contract v2).
   *
   * @example Match recorded videos to leads
   * ```ts
   * await moreflow.videos.sharesLeadMatchProposalsGet({
   *   fileNames: [
   *     "anna.schmidt@example.de.mp4",
   *     "Mueller Thomas.mov"
   *   ]
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.videos.sharesLeadMatchProposalsGet({
   *   fileNames: [
   *     "Autumn coaching report"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sharesLeadMatchProposalsGet(
    input: VideosContractMap["videos.shares.leadMatchProposals.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.leadMatchProposals.get"]['output']>;

  /**
   * Create videos shares link.
   *
   * Mints a new token for an active share and returns it with its path (/v/<token>), shown only in
   * this response. Links are stored only as a hash, so this is how a link is shared again: every
   * earlier link of the share then answers not found. The note, meeting type and view history stay.
   * Refused with VIDEO_SHARE_NOT_FOUND or VIDEO_SHARE_REVOKED.
   *
   * Operation `videos.shares.links.create` (mutation, beta, contract v2).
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
   * - `VIDEO_SHARE_NOT_FOUND`: The requested video share was not found in this account. Recovery:
   *   `videos.shares.list`.
   * - `VIDEO_SHARE_REVOKED`: The video share has already been revoked and cannot mint a new link.
   *   Recovery: `videos.shares.create`.
   *
   * @example New link for an active share
   * ```ts
   * await moreflow.videos.sharesLinksCreate({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sharesLinksCreate(
    input: VideosContractMap["videos.shares.links.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.links.create"]['output']>;

  /**
   * List videos shares.
   *
   * Returns video shares newest first. Filter by hostedVideoId, clientId, emailCampaignId,
   * salesCadenceId or status (active or revoked). Each share carries its views; links are not
   * returned (videos.shares.links.create mints a new one).
   *
   * Operation `videos.shares.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("videos.shares.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `videos.shares.list`.
   *
   * @example Active links of a campaign
   * ```ts
   * await moreflow.videos.sharesList({
   *   emailCampaignId: "2d6f8b1a-4e9c-4b3d-8a7f-0c5e1d9b3a42",
   *   status: "active"
   * });
   * ```
   *
   * @example Links of one lead
   * ```ts
   * await moreflow.videos.sharesList({
   *   clientId: "e3a9c5f1-6b2d-4d7e-9f08-1c4b7a2e5d96"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sharesList(
    input?: VideosContractMap["videos.shares.list"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.list"]['output']>;

  /**
   * Revoke videos share.
   *
   * Revokes the share: its public page then answers not found. The row and its view history are
   * kept. Revoking a revoked share returns it unchanged. Refused with VIDEO_SHARE_NOT_FOUND when the
   * share is not in this account.
   *
   * Operation `videos.shares.revoke` (mutation, beta, contract v2).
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
   * - `VIDEO_SHARE_NOT_FOUND`: The requested video share was not found in this account. Recovery:
   *   `videos.shares.list`.
   *
   * @example Revoke a share
   * ```ts
   * await moreflow.videos.sharesRevoke({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sharesRevoke(
    input: VideosContractMap["videos.shares.revoke"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.revoke"]['output']>;

  /**
   * Update videos share.
   *
   * Updates the personal message and headline (null or empty clears them), the merge fields
   * (replaced as a whole; null clears them), the button (null removes it), whether the sender is
   * shown, and the meeting type the page books into (null removes the booking step). Omitted fields
   * keep their value. The link and the video do not change. Refused with VIDEO_SHARE_NOT_FOUND,
   * VIDEO_SHARE_REVOKED, or NOT_FOUND for a meeting type outside this account.
   *
   * Operation `videos.shares.update` (mutation, beta, contract v2).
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
   * - `VIDEO_SHARE_NOT_FOUND`: The requested video share was not found in this account. Recovery:
   *   `videos.shares.list`.
   * - `VIDEO_SHARE_REVOKED`: The video share has already been revoked and cannot be updated. Recovery:
   *   `videos.shares.create`.
   *
   * @example Change the note
   * ```ts
   * await moreflow.videos.sharesUpdate({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60",
   *   personalMessage: "Hier ist das Video zu unserem Gespräch."
   * });
   * ```
   *
   * @example Remove the booking step
   * ```ts
   * await moreflow.videos.sharesUpdate({
   *   videoShareId: "5b1f0c2e-8d4a-4f6b-9c3e-2a7d1e8f4b60",
   *   meetingTypeId: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sharesUpdate(
    input: VideosContractMap["videos.shares.update"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.update"]['output']>;

  /**
   * Get videos transcript.
   *
   * Returns the full text and timed transcript segments for a hosted video, suitable for AI search,
   * summarization, and SEO/AEO consumption.
   *
   * Operation `videos.transcript.get` (query, beta, contract v2).
   *
   * @example Read transcript of a hosted video
   * ```ts
   * await moreflow.videos.transcriptGet({
   *   hostedVideoId: "7c2e4b9a-1d3f-4a6e-8b5c-9e0f2a4d6c18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  transcriptGet(
    input: VideosContractMap["videos.transcript.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.transcript.get"]['output']>;

  /**
   * Update video.
   *
   * Updates metadata, player config, chapters, access mode, or poster/preview settings on a hosted
   * video. Switching an r2_hls video from public to signed purges its public R2 objects while
   * keeping the private original. Updating poster or preview triggers background regeneration.
   *
   * Operation `videos.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `STORAGE_OBJECT_NOT_UPLOADED`: The custom poster storage object upload is not finished yet.
   *   Recovery: `videos.uploads.status.get`.
   * - `VIDEO_HOSTING_NOT_CONFIGURED`: Video hosting transcoding is not configured for this
   *   environment. Recovery: `operations.discovery.get`.
   * - `VIDEO_PROVIDER_ERROR`: The video host failed to purge assets or trigger media regeneration.
   *   Recovery: `videos.get`.
   *
   * @example Update video title and player accent color
   * ```ts
   * await moreflow.videos.update({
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
  update(
    input: VideosContractMap["videos.update"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.update"]['output']>;

  /**
   * Cancel videos upload.
   *
   * Aborts an active video or poster multipart upload in R2 and releases its reserved storage quota.
   * Already completed or already aborted sessions return their current state idempotently.
   *
   * Operation `videos.uploads.cancel` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or the uploaded size does
   *   not match. Recovery: `videos.uploads.status.get`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified. Recovery:
   *   `videos.uploads.status.get`.
   * - `PROVIDER_ERROR`: The storage provider could not complete the multipart upload request.
   *   Recovery: `videos.uploads.status.get`.
   *
   * @example Cancel an interrupted video upload
   * ```ts
   * await moreflow.videos.uploadsCancel({
   *   uploadSessionId: "4a7b2c1d-8e9f-4a1b-9c2d-3e4f5a6b7c8d",
   *   reason: "caller_cancelled"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadsCancel(
    input: VideosContractMap["videos.uploads.cancel"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.cancel"]['output']>;

  /**
   * Complete videos upload.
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
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or the uploaded size does
   *   not match. Recovery: `videos.uploads.status.get`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified. Recovery:
   *   `videos.uploads.status.get`.
   * - `PROVIDER_ERROR`: The storage provider could not complete the multipart upload request.
   *   Recovery: `videos.uploads.status.get`.
   *
   * @example Complete a 2-part video upload
   * ```ts
   * await moreflow.videos.uploadsComplete({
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
  uploadsComplete(
    input: VideosContractMap["videos.uploads.complete"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.complete"]['output']>;

  /**
   * Create videos uploads part URLs.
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
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or the uploaded size does
   *   not match. Recovery: `videos.uploads.status.get`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified. Recovery:
   *   `videos.uploads.status.get`.
   * - `PROVIDER_ERROR`: The storage provider could not complete the multipart upload request.
   *   Recovery: `videos.uploads.status.get`.
   *
   * @example Sign part 1 and part 2 for an active upload session
   * ```ts
   * await moreflow.videos.uploadsPartUrlsCreate({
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
  uploadsPartUrlsCreate(
    input: VideosContractMap["videos.uploads.partUrls.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.partUrls.create"]['output']>;

  /**
   * Start videos upload.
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
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: Uploads are paused while account erasure is in progress, or the storage quota was
   *   exceeded. Recovery: `videos.uploads.start`.
   * - `PROVIDER_UNAVAILABLE`: The account erasure state could not be verified, so no upload was
   *   started. Recovery: `videos.uploads.start`.
   * - `PROVIDER_ERROR`: The storage provider could not start the multipart upload session. Recovery:
   *   `videos.uploads.start`.
   *
   * @example Start uploading a website walkthrough video
   * ```ts
   * await moreflow.videos.uploadsStart({
   *   fileName: "product-demo.mp4",
   *   contentType: "video/mp4",
   *   byteSize: 22020096,
   *   kind: "video"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadsStart(
    input: VideosContractMap["videos.uploads.start"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.start"]['output']>;

  /**
   * Get videos uploads status.
   *
   * Returns the current state, expectedPartCount, partSize, expiration, and completedParts for a
   * resumable upload session created by videos.uploads.start.
   *
   * Operation `videos.uploads.status.get` (query, beta, contract v1).
   *
   * @example Check progress of a video upload session
   * ```ts
   * await moreflow.videos.uploadsStatusGet({
   *   uploadSessionId: "4a7b2c1d-8e9f-4a1b-9c2d-3e4f5a6b7c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadsStatusGet(
    input: VideosContractMap["videos.uploads.status.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.uploads.status.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface VideosFlatMethods {
  /**
   * Get videos caption.
   *
   * Returns all caption tracks (or the requested language) for a hosted video, including status,
   * WebVTT URL, transcript URL, and editable cues.
   *
   * Operation `videos.captions.get` (query, beta, contract v2).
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
   * Create videos captions regeneration.
   *
   * Marks the target caption track as processing and starts background audio extraction and Gemini
   * transcription on the video-transcode queue.
   *
   * Operation `videos.captions.regenerations.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Update videos caption.
   *
   * Validates monotonic cue timings, marks the track manual and ready, regenerates WebVTT and
   * transcript.json at a new immutable revision, uploads to public R2 when public, bumps
   * manifestRevision, and republishes manifest.json.
   *
   * Operation `videos.captions.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Delete video.
   *
   * Deletes the video host asset and marks the hosted video deleted. The uploaded original in
   * storage is kept, so the video can be imported again. Deleting an already deleted video returns
   * it unchanged. A webinar that points at the video stops offering it. Refused with NOT_FOUND, or
   * VIDEO_PROVIDER_ERROR when the host cannot delete the asset (the video then stays as it was).
   *
   * Operation `videos.delete` (mutation, beta, contract v2).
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
   * Get video.
   *
   * Returns the hosted video with its status (processing, ready, errored, deleted), publicKey,
   * posterUrl, durationSeconds, playerConfig, chapters, and playable flag. Refused with NOT_FOUND
   * when the video is not in this account.
   *
   * Operation `videos.get` (query, beta, contract v2).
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
   * Create videos import.
   *
   * Starts R2 HLS transcoding for a video uploaded via videos.uploads.start ->
   * videos.uploads.partUrls.create -> HTTP PUT -> videos.uploads.complete. Pass accessMode "public"
   * for website embeds (/websites/videos and @moreflow/video) or "signed" (default) for private
   * webinar/share playback. The video starts as processing and becomes ready (playable, with
   * publicKey, posterUrl, and durationSeconds) once encoding finishes; poll videos.get or
   * videos.list. The uploaded original in R2 is kept.
   *
   * Operation `videos.imports.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * List videos.
   *
   * Returns hosted videos newest first. Filter by status (ready, processing, errored, deleted) or
   * pass up to 100 hostedVideoIds to poll encoding status in one call; ids not in the account are
   * left out.
   *
   * Operation `videos.list` (query, beta, contract v3).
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
   * List videos outreach queue.
   *
   * Read-only; requires account membership. source crm lists unarchived CRM clients (optional tagId,
   * query) with their newest note as notes and, for clients imported from Lead Radar, the dossier of
   * the candidate they came from; source lead_radar lists the Lead Radar candidates of one
   * discoveryId or jobId (optional minScore), leaving out candidates suppressed or ineligible on
   * import, each with its enrichment dossier (website, source page, detected technologies,
   * legal-notice owner and phone, outreach hook, pain point, subject line) and the clientId once
   * imported. With salesCadenceId, prospects that already have an active video share for that
   * cadence are left out unless includeRecorded, and each item carries its enrollment:
   * paused_missing_video means the cadence waits for this video, and those prospects are listed
   * first. Paged with limit and cursor (pass the same filters). Next:
   * research.leads.candidateImports.create for unimported candidates, videos.imports.create or
   * videos.uploads.create to record, videos.shares.create with salesCadenceId and clientId, then
   * enroll the client in the cadence (or resume its paused enrollment) in the moreflow app.
   *
   * Operation `videos.outreachQueue.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("videos.outreachQueue.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `LEAD_DISCOVERY_NOT_FOUND`: The discoveryId names no lead discovery of the account. Recovery:
   *   `research.leads.reviewQueue.list`.
   * - `LEAD_CRAWL_NOT_FOUND`: The jobId names no lead-sourcing job of the account. Recovery:
   *   `research.leads.jobs.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `videos.outreachQueue.list`.
   *
   * @example Tagged CRM leads not recorded for a cadence
   * ```ts
   * await moreflow.videosOutreachQueueList({
   *   source: "crm",
   *   salesCadenceId: "8c2e4a6f-1b3d-4e5f-9a7c-0d2b4f6e8a13",
   *   limit: 25
   * });
   * ```
   *
   * @example High-score Lead Radar candidates of a discovery
   * ```ts
   * await moreflow.videosOutreachQueueList({
   *   source: "lead_radar",
   *   discoveryId: "7d1e3b5a-9c2f-4a8e-b0d6-1f4c8e2a9b37",
   *   minScore: 70,
   *   salesCadenceId: "8c2e4a6f-1b3d-4e5f-9a7c-0d2b4f6e8a13"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosOutreachQueueList(
    input: VideosContractMap["videos.outreachQueue.list"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.outreachQueue.list"]['output']>;

  /**
   * Create videos share.
   *
   * Creates a share of one hosted video for one lead, optionally tied to a campaign or a sales
   * cadence, and to a meeting type to book into. The lead page can carry its own headline, note,
   * button (actionLink), sender line (showSender) and merge fields; {{tokens}} in the headline, note
   * and button label are filled from mergeFields, then the lead’s CRM custom fields ({{fieldId}} or
   * {{custom.fieldId}}), then the standard fields such as {{firstName}} and {{company}}. Share
   * settings win over the campaign page. The response carries the token and path (/v/<token>) to
   * send; it is shown only here, since only its hash is stored. To share the link again, call
   * videos.shares.links.create. A lead has at most one active share per campaign and per sales
   * cadence: a second one is refused with CONFLICT and the existing share id. Refused with NOT_FOUND
   * (video, lead, campaign, cadence or meeting type not in this account), HOSTED_VIDEO_NOT_PLAYABLE
   * for an errored video, or CONFLICT. Send emailCampaignId or salesCadenceId, not both
   * (VALIDATION_ERROR).
   *
   * Operation `videos.shares.create` (mutation, beta, contract v2).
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
   * - `HOSTED_VIDEO_NOT_PLAYABLE`: The hosted video failed to encode and cannot be shared. Recovery:
   *   `videos.get`.
   * - `CONFLICT`: This lead already has an active video share for this campaign or sales cadence.
   *   Recovery: `videos.shares.list`.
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesCreate(
    input: VideosContractMap["videos.shares.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.create"]['output']>;

  /**
   * Get videos share.
   *
   * Returns the share with its personal message, status, and views (opens, plays, watch milestones,
   * booking). The link is not returned: only its hash is stored, so get a new one with
   * videos.shares.links.create. Refused with VIDEO_SHARE_NOT_FOUND when the share is not in this
   * account.
   *
   * Operation `videos.shares.get` (query, beta, contract v2).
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesGet(
    input: VideosContractMap["videos.shares.get"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.get"]['output']>;

  /**
   * Get videos shares lead match proposal.
   *
   * For each file name, matches one lead of the account: by an email address in the name (exact,
   * case-insensitive), or else by the lead’s full name in either order (accents and separators
   * ignored). Returns matched, ambiguous (several candidates, pick one) or unmatched per file, in
   * input order. Creates nothing; confirm each file with videos.shares.create after
   * videos.imports.create.
   *
   * Operation `videos.shares.leadMatchProposals.get` (query, beta, contract v2).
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
   * Create videos shares link.
   *
   * Mints a new token for an active share and returns it with its path (/v/<token>), shown only in
   * this response. Links are stored only as a hash, so this is how a link is shared again: every
   * earlier link of the share then answers not found. The note, meeting type and view history stay.
   * Refused with VIDEO_SHARE_NOT_FOUND or VIDEO_SHARE_REVOKED.
   *
   * Operation `videos.shares.links.create` (mutation, beta, contract v2).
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesLinksCreate(
    input: VideosContractMap["videos.shares.links.create"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.links.create"]['output']>;

  /**
   * List videos shares.
   *
   * Returns video shares newest first. Filter by hostedVideoId, clientId, emailCampaignId,
   * salesCadenceId or status (active or revoked). Each share carries its views; links are not
   * returned (videos.shares.links.create mints a new one).
   *
   * Operation `videos.shares.list` (query, beta, contract v2).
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesList(
    input?: VideosContractMap["videos.shares.list"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.list"]['output']>;

  /**
   * Revoke videos share.
   *
   * Revokes the share: its public page then answers not found. The row and its view history are
   * kept. Revoking a revoked share returns it unchanged. Refused with VIDEO_SHARE_NOT_FOUND when the
   * share is not in this account.
   *
   * Operation `videos.shares.revoke` (mutation, beta, contract v2).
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesRevoke(
    input: VideosContractMap["videos.shares.revoke"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.revoke"]['output']>;

  /**
   * Update videos share.
   *
   * Updates the personal message and headline (null or empty clears them), the merge fields
   * (replaced as a whole; null clears them), the button (null removes it), whether the sender is
   * shown, and the meeting type the page books into (null removes the booking step). Omitted fields
   * keep their value. The link and the video do not change. Refused with VIDEO_SHARE_NOT_FOUND,
   * VIDEO_SHARE_REVOKED, or NOT_FOUND for a meeting type outside this account.
   *
   * Operation `videos.shares.update` (mutation, beta, contract v2).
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
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSharesUpdate(
    input: VideosContractMap["videos.shares.update"]['input'],
    options?: RequestOptions
  ): Promise<VideosContractMap["videos.shares.update"]['output']>;

  /**
   * Get videos transcript.
   *
   * Returns the full text and timed transcript segments for a hosted video, suitable for AI search,
   * summarization, and SEO/AEO consumption.
   *
   * Operation `videos.transcript.get` (query, beta, contract v2).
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
   * Update video.
   *
   * Updates metadata, player config, chapters, access mode, or poster/preview settings on a hosted
   * video. Switching an r2_hls video from public to signed purges its public R2 objects while
   * keeping the private original. Updating poster or preview triggers background regeneration.
   *
   * Operation `videos.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Cancel videos upload.
   *
   * Aborts an active video or poster multipart upload in R2 and releases its reserved storage quota.
   * Already completed or already aborted sessions return their current state idempotently.
   *
   * Operation `videos.uploads.cancel` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Complete videos upload.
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
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Create videos uploads part URLs.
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
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Start videos upload.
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
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Get videos uploads status.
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
  ["videosOutreachQueueList", "videos.outreachQueue.list"],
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
    captionsGet(input, options) {
      return invoker.invokeOperation("videos.captions.get", input, options) as Promise<VideosContractMap["videos.captions.get"]['output']>;
    },
    captionsRegenerationsCreate(input, options) {
      return invoker.invokeOperation("videos.captions.regenerations.create", input, options) as Promise<VideosContractMap["videos.captions.regenerations.create"]['output']>;
    },
    captionsUpdate(input, options) {
      return invoker.invokeOperation("videos.captions.update", input, options) as Promise<VideosContractMap["videos.captions.update"]['output']>;
    },
    delete(input, options) {
      return invoker.invokeOperation("videos.delete", input, options) as Promise<VideosContractMap["videos.delete"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("videos.get", input, options) as Promise<VideosContractMap["videos.get"]['output']>;
    },
    importsCreate(input, options) {
      return invoker.invokeOperation("videos.imports.create", input, options) as Promise<VideosContractMap["videos.imports.create"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("videos.list", input, options) as Promise<VideosContractMap["videos.list"]['output']>;
    },
    outreachQueueList(input, options) {
      return invoker.invokeOperation("videos.outreachQueue.list", input, options) as Promise<VideosContractMap["videos.outreachQueue.list"]['output']>;
    },
    sharesCreate(input, options) {
      return invoker.invokeOperation("videos.shares.create", input, options) as Promise<VideosContractMap["videos.shares.create"]['output']>;
    },
    sharesGet(input, options) {
      return invoker.invokeOperation("videos.shares.get", input, options) as Promise<VideosContractMap["videos.shares.get"]['output']>;
    },
    sharesLeadMatchProposalsGet(input, options) {
      return invoker.invokeOperation("videos.shares.leadMatchProposals.get", input, options) as Promise<VideosContractMap["videos.shares.leadMatchProposals.get"]['output']>;
    },
    sharesLinksCreate(input, options) {
      return invoker.invokeOperation("videos.shares.links.create", input, options) as Promise<VideosContractMap["videos.shares.links.create"]['output']>;
    },
    sharesList(input = {}, options) {
      return invoker.invokeOperation("videos.shares.list", input, options) as Promise<VideosContractMap["videos.shares.list"]['output']>;
    },
    sharesRevoke(input, options) {
      return invoker.invokeOperation("videos.shares.revoke", input, options) as Promise<VideosContractMap["videos.shares.revoke"]['output']>;
    },
    sharesUpdate(input, options) {
      return invoker.invokeOperation("videos.shares.update", input, options) as Promise<VideosContractMap["videos.shares.update"]['output']>;
    },
    transcriptGet(input, options) {
      return invoker.invokeOperation("videos.transcript.get", input, options) as Promise<VideosContractMap["videos.transcript.get"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("videos.update", input, options) as Promise<VideosContractMap["videos.update"]['output']>;
    },
    uploadsCancel(input, options) {
      return invoker.invokeOperation("videos.uploads.cancel", input, options) as Promise<VideosContractMap["videos.uploads.cancel"]['output']>;
    },
    uploadsComplete(input, options) {
      return invoker.invokeOperation("videos.uploads.complete", input, options) as Promise<VideosContractMap["videos.uploads.complete"]['output']>;
    },
    uploadsPartUrlsCreate(input, options) {
      return invoker.invokeOperation("videos.uploads.partUrls.create", input, options) as Promise<VideosContractMap["videos.uploads.partUrls.create"]['output']>;
    },
    uploadsStart(input, options) {
      return invoker.invokeOperation("videos.uploads.start", input, options) as Promise<VideosContractMap["videos.uploads.start"]['output']>;
    },
    uploadsStatusGet(input, options) {
      return invoker.invokeOperation("videos.uploads.status.get", input, options) as Promise<VideosContractMap["videos.uploads.status.get"]['output']>;
    },
  };
}
