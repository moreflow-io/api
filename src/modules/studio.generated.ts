// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, StudioAdsBriefsProposeOutputBrief, StudioAdsDeliveryGetOutputExport, StudioAdsDeliveryGetOutputPlacements, StudioAdsDeliveryGetOutputQc, StudioAdsFormatsGetOutput, StudioAdsScriptsGenerateOutputScript, StudioAdsVariantsCreateOutputVariants, StudioCharactersArchiveOutput, StudioGenerationsCancelOutput, StudioIdeasGenerateOutput, StudioIdeasGetOutput, StudioIdeationIdeasCreateOutputSession, StudioPostsCancelOutput, StudioPostsGetOutputLatestMetric, StudioPresentersGetOutput, StudioProjectsArchiveOutput, StudioProjectsGetOutput, StudioSettingsGetOutput, StudioTemplatesGetOutput, StudioVideosChangesProposeOutput, StudioVideosChangesProposeOutputDocument, StudioVideosCreateOutput, StudioVideosCreateOutputBrief, StudioVideosGetOutputCurrentVersion, StudioVideosKeyframesApproveOutputKeyframes } from '../shared-types.generated.js';

export type StudioContractMap = {
  "studio.ads.briefs.propose": {
    input: { projectId?: string | undefined; websiteUrl?: string | undefined; offerHint?: string | undefined; language?: ("de") | ("en") | undefined; };
    output: { brief: StudioAdsBriefsProposeOutputBrief; missingFields: Array<("offer.description") | ("offer.priceText") | ("audience") | ("mainPain") | ("objections") | ("proof") | ("landingUrl")>; removedClaims: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_WEBSITE_UNREACHABLE")>;
  };
  "studio.ads.delivery.get": {
    input: { videoId: string; versionId?: string | undefined; };
    output: { id: string; videoId: string; versionId: (string) | (null); placements: Array<StudioAdsDeliveryGetOutputPlacements>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.ads.formats.get": {
    input: { formatId: ("myth_vs_fact") | ("problem_solution") | ("testimonial_style") | ("objection_handling") | ("three_things"); };
    output: StudioAdsFormatsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.ads.formats.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioAdsFormatsGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.ads.hooks.propose": {
    input: { videoId: string; count?: number | undefined; exclude?: Array<string> | undefined; winningHooks?: Array<{ variantId: string; hook: string; formatId: (("myth_vs_fact") | ("problem_solution") | ("testimonial_style") | ("objection_handling") | ("three_things")) | (null); presenterId: (string) | (null); language: (("de") | ("en")) | (null); metrics: { impressions: number; spendCents: number; currency: (string) | (null); ctr: (number) | (null); hookRate: (number) | (null); cplCents: (number) | (null); leads: number; dealsWon: number; }; incompleteSources?: Array<("meta_ads") | ("tiktok_ads") | ("crm")> | undefined; }> | undefined; };
    output: { videoId: string; language: ("de") | ("en"); formatId: ("myth_vs_fact") | ("problem_solution") | ("testimonial_style") | ("objection_handling") | ("three_things"); hooks: Array<{ hook: string; wordCount: number; }>; rejected: Array<{ hook: string; reason: ("empty") | ("hook_too_long") | ("unsupported_claim") | ("duplicate") | ("already_used"); message: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE") | ("STUDIO_AD_BASE_NOT_AN_AD")>;
  };
  "studio.ads.qc.get": {
    input: { exportId: string; };
    output: StudioAdsDeliveryGetOutputQc;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_EXPORT_NOT_FOUND") | ("STUDIO_AD_QC_NOT_FOUND")>;
  };
  "studio.ads.qc.list": {
    input: { videoId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioAdsDeliveryGetOutputQc>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.ads.scripts.generate": {
    input: { formatId: ("myth_vs_fact") | ("problem_solution") | ("testimonial_style") | ("objection_handling") | ("three_things"); brief: StudioAdsBriefsProposeOutputBrief; hook?: string | undefined; };
    output: { script: StudioAdsScriptsGenerateOutputScript; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE") | ("STUDIO_AD_PROOF_REQUIRED") | ("STUDIO_AD_SCRIPT_INVALID")>;
  };
  "studio.ads.variants.create": {
    input: { videoId: string; hooks: Array<string>; presenterIds?: Array<string> | undefined; expectedTotalCents: number; currency?: "EUR" | undefined; confirmed?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; batchId: string; baseVideoId: string; totalCents: number; currency: "EUR"; variants: Array<StudioAdsVariantsCreateOutputVariants>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_COST_CONFIRMATION_REQUIRED") | ("STUDIO_ESTIMATE_CHANGED") | ("STUDIO_AD_BASE_NOT_AN_AD") | ("STUDIO_AD_BASE_NOT_GENERATED") | ("STUDIO_AD_QC_NOT_PASSED") | ("STUDIO_AD_SCRIPT_INVALID") | ("STUDIO_PROJECT_ARCHIVED")>;
  };
  "studio.ads.variants.creativePlan.get": {
    input: { variantId: string; platform: ("meta_ads") | ("tiktok_ads"); landingPageUrl?: string | undefined; };
    output: { id: string; variantId: string; videoId: string; platform: ("meta_ads") | ("tiktok_ads"); hook: string; aiDisclosure: { required: boolean; syntheticPresenter: boolean; method: ("platform_field") | ("primary_text") | ("none"); text: (string) | (null); }; trackingTag: string; landingPageUrl: (string) | (null); creatives: Array<{ placement: ("vertical") | ("feed") | ("square"); aspectRatio: ("9:16") | ("4:5") | ("1:1"); optional: boolean; status: ("not_exported") | ("rendering") | ("render_failed") | ("checking") | ("regenerating") | ("passed") | ("failed") | ("error"); publishable: boolean; exportId: (string) | (null); mediaAssetId: (string) | (null); coverMediaAssetId: (string) | (null); positions: ({ platform: "meta_ads"; publisherPlatforms: Array<string>; facebookPositions: Array<string>; instagramPositions: Array<string>; }) | ({ platform: "tiktok_ads"; placements: Array<string>; }); name: string; headline: (string) | (null); text: string; steps: Array<{ operation: string; args: Record<string, (string) | (boolean)>; requiredFields: Array<string>; }>; recovery: ({ operation: string; args: Record<string, string>; requiredFields: Array<string>; }) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_AD_VARIANT_NOT_FOUND")>;
  };
  "studio.ads.variants.estimate": {
    input: { videoId: string; hooks: Array<string>; presenterIds?: Array<string> | undefined; };
    output: { videoId: string; versionId: string; control: { variantId: (string) | (null); hook: string; presenterId: (string) | (null); }; variants: Array<{ position: number; hook: string; presenterId: (string) | (null); body: ("base") | ("own") | ("variant"); bodyPosition: (number) | (null); estimatedCents: number; currency: "EUR"; scenes: Array<{ sceneId: string; reused: boolean; estimatedCents: number; currency: "EUR"; model: string; }>; }>; totalCents: number; fullGenerationCents: number; withoutReuseCents: number; currency: "EUR"; pricingVersion: string; confirmationRequired: true; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_AD_BASE_NOT_AN_AD") | ("STUDIO_AD_BASE_NOT_GENERATED") | ("STUDIO_AD_QC_NOT_PASSED") | ("STUDIO_AD_SCRIPT_INVALID")>;
  };
  "studio.ads.variants.get": {
    input: { variantId: string; };
    output: { id: string; batchId: string; control: boolean; videoId: string; baseVideoId: string; bodyVideoId: (string) | (null); position: number; hook: string; presenterId: (string) | (null); quotedCents: number; currency: "EUR"; start: { status: ("started") | ("waiting_for_body") | ("refused"); code: (string) | (null); generationId: (string) | (null); }; video: ({ status: ("drafting") | ("draft") | ("generating") | ("ready") | ("failed"); currentVersionId: (string) | (null); }) | (null); recovery: ({ operation: string; args: Record<string, string>; requiredFields: Array<string>; }) | (null); createdAt: string; placements: Array<StudioAdsDeliveryGetOutputPlacements>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_AD_VARIANT_NOT_FOUND")>;
  };
  "studio.ads.variants.launches.create": {
    input: { variantId: string; platform: ("meta_ads") | ("tiktok_ads"); placement: ("vertical") | ("feed") | ("square"); landingPageUrl?: string | undefined; adSetId?: string | undefined; pageId?: string | undefined; adGroupId?: string | undefined; identityType?: ("CUSTOMIZED_USER") | ("BC_AUTH_TT") | ("TT_USER") | ("AUTH_CODE") | undefined; identityId?: string | undefined; identityAuthorizedBusinessCenterId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; publication: { id: string; variantId: string; videoId: string; exportId: string; placement: ("vertical") | ("feed") | ("square"); platform: ("meta_ads") | ("tiktok_ads"); providerAccountId: (string) | (null); adId: string; creativeId: (string) | (null); createdAt: string; updatedAt: string; }; adStatus: ("PAUSED") | ("DISABLE"); activation: { operation: string; args: Record<string, string>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_AD_VARIANT_NOT_FOUND") | ("STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM") | ("STUDIO_AD_QC_NOT_PASSED") | ("STUDIO_AD_LANDING_URL_REQUIRED") | ("STUDIO_AD_COVER_MISSING") | ("STUDIO_AD_PUBLISH_STEP_INCOMPLETE") | ("OPERATION_UNAVAILABLE")>;
  };
  "studio.ads.variants.list": {
    input: { batchId?: string | undefined; videoId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioAdsVariantsCreateOutputVariants>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.ads.variants.performance.get": {
    input: { variantId?: string | undefined; batchId?: string | undefined; videoId?: string | undefined; startDate: string; endDate: string; };
    output: { id: "variant_performance"; startDate: string; endDate: string; platforms: Array<{ status: ("read") | ("not_published") | ("unavailable"); code: (string) | (null); message: (string) | (null); recovery: ({ operation: string; args: Record<string, string>; requiredFields: Array<string>; }) | (null); platform: ("meta_ads") | ("tiktok_ads"); adCount: number; hookViewDefinition: string; }>; attribution: { status: ("read") | ("not_published") | ("unavailable"); code: (string) | (null); message: (string) | (null); recovery: ({ operation: string; args: Record<string, string>; requiredFields: Array<string>; }) | (null); complete: (boolean) | (null); }; variants: Array<{ variantId: string; batchId: string; videoId: string; hook: string; presenterId: (string) | (null); formatId: (("myth_vs_fact") | ("problem_solution") | ("testimonial_style") | ("objection_handling") | ("three_things")) | (null); language: (("de") | ("en")) | (null); trackingTag: string; ads: Array<{ publication: { id: string; variantId: string; videoId: string; exportId: string; placement: ("vertical") | ("feed") | ("square"); platform: ("meta_ads") | ("tiktok_ads"); providerAccountId: (string) | (null); adId: string; creativeId: (string) | (null); createdAt: string; updatedAt: string; }; metrics: ({ impressions: number; clicks: number; spendCents: number; currency: (string) | (null); hookViews: (number) | (null); platformLeads: (number) | (null); }) | (null); }>; metrics: { impressions: number; clicks: number; spendCents: number; currency: (string) | (null); ctr: (number) | (null); hookViews: (number) | (null); hookRate: (number) | (null); platformLeads: (number) | (null); leads: number; dealsCreated: number; dealsWon: number; wonValue: Array<{ currency: string; amountCents: number; }>; cplCents: (number) | (null); costPerWonDealCents: (number) | (null); }; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_AD_VARIANT_NOT_FOUND")>;
  };
  "studio.ads.variants.publications.create": {
    input: { variantId: string; exportId: string; platform: ("meta_ads") | ("tiktok_ads"); adId: string; creativeId?: string | undefined; providerAccountId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; variantId: string; videoId: string; exportId: string; placement: ("vertical") | ("feed") | ("square"); platform: ("meta_ads") | ("tiktok_ads"); providerAccountId: (string) | (null); adId: string; creativeId: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_AD_VARIANT_NOT_FOUND") | ("STUDIO_EXPORT_NOT_FOUND") | ("STUDIO_AD_EXPORT_NOT_OF_VARIANT") | ("STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM") | ("STUDIO_AD_QC_NOT_PASSED")>;
  };
  "studio.ads.variants.publications.creative.get": {
    input: { platform: ("meta_ads") | ("tiktok_ads"); adId: string; };
    output: { id: string; publication: { id: string; variantId: string; videoId: string; exportId: string; placement: ("vertical") | ("feed") | ("square"); platform: ("meta_ads") | ("tiktok_ads"); providerAccountId: (string) | (null); adId: string; creativeId: (string) | (null); createdAt: string; updatedAt: string; }; variantId: string; hook: string; transcript: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.ads.variants.publications.list": {
    input: { variantId?: string | undefined; batchId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; variantId: string; videoId: string; exportId: string; placement: ("vertical") | ("feed") | ("square"); platform: ("meta_ads") | ("tiktok_ads"); providerAccountId: (string) | (null); adId: string; creativeId: (string) | (null); createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.ads.variants.winners.list": {
    input: { batchId?: string | undefined; videoId?: string | undefined; startDate: string; endDate: string; rankBy?: ("deals_won") | ("leads") | ("cpl") | ("hook_rate") | ("ctr") | undefined; minImpressions?: number | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ variantId: string; hook: string; formatId: (("myth_vs_fact") | ("problem_solution") | ("testimonial_style") | ("objection_handling") | ("three_things")) | (null); presenterId: (string) | (null); language: (("de") | ("en")) | (null); metrics: { impressions: number; spendCents: number; currency: (string) | (null); ctr: (number) | (null); hookRate: (number) | (null); cplCents: (number) | (null); leads: number; dealsWon: number; }; incompleteSources: Array<("meta_ads") | ("tiktok_ads") | ("crm")>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.characters.archive": {
    input: { characterId: string; } & { confirm?: true | undefined; };
    output: StudioCharactersArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_CHARACTER_NAME_TAKEN")>;
  };
  "studio.characters.capturePlan.get": {
    input: { characterId: string; language: ("de") | ("en"); };
    output: { id: string; slots: Array<{ kind: ("photo_front") | ("photo_three_quarter") | ("photo_profile") | ("clip"); progress: { index: number; total: number; }; status: ("missing") | ("good") | ("usable") | ("poor"); attachable: boolean; reference: ({ referenceId: string; quality: ("good") | ("usable") | ("poor"); issues: Array<("low_resolution") | ("underexposed") | ("overexposed") | ("low_contrast") | ("blurry") | ("no_face") | ("multiple_people") | ("face_too_small") | ("face_obscured") | ("too_short") | ("too_long") | ("no_audio") | ("no_speech") | ("face_not_visible_throughout")>; }) | (null); issueGuidance: Array<{ issue: ("low_resolution") | ("underexposed") | ("overexposed") | ("low_contrast") | ("blurry") | ("no_face") | ("multiple_people") | ("face_too_small") | ("face_obscured") | ("too_short") | ("too_long") | ("no_audio") | ("no_speech") | ("face_not_visible_throughout"); instructions: Array<("face_camera_straight") | ("turn_head_45") | ("turn_head_90") | ("eyes_at_lens_height") | ("arms_length_distance") | ("even_front_light") | ("neutral_background") | ("remove_glasses_hat") | ("neutral_expression") | ("no_other_people") | ("hold_still") | ("phone_upright") | ("read_script_aloud") | ("keep_face_in_frame") | ("quiet_room") | ("speak_normal_pace")>; }>; instructions: Array<("face_camera_straight") | ("turn_head_45") | ("turn_head_90") | ("eyes_at_lens_height") | ("arms_length_distance") | ("even_front_light") | ("neutral_background") | ("remove_glasses_hat") | ("neutral_expression") | ("no_other_people") | ("hold_still") | ("phone_upright") | ("read_script_aloud") | ("keep_face_in_frame") | ("quiet_room") | ("speak_normal_pace")>; target: { minSeconds: (number) | (null); maxSeconds: (number) | (null); maxBytes: number; contentTypes: Array<string>; }; }>; readinessScore: number; nextAction: ({ operation: ("studio.characters.references.create") | ("studio.characters.lookProfile.generations.create") | ("studio.characters.likeness.start"); args: Record<string, string>; reason: string; }) | (null); requiredConsentVersion: "creator_face_clip_consent_v1"; script: { version: "creator_capture_script_v1"; language: ("de") | ("en"); lines: Array<{ id: string; text: string; }>; }; capabilities: { canCapturePhoto: boolean; canCaptureClip: boolean; canGenerateLookProfile: boolean; canVerifyLikeness: boolean; minimumEdgePixels: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_CHARACTER_NOT_FOUND")>;
  };
  "studio.characters.create": {
    input: { name: string; description?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: StudioCharactersArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_CHARACTER_NAME_TAKEN")>;
  };
  "studio.characters.delete": {
    input: { characterId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_LIKENESS_ERASURE_PENDING")>;
  };
  "studio.characters.get": {
    input: { characterId: string; };
    output: StudioCharactersArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_CHARACTER_NOT_FOUND")>;
  };
  "studio.characters.list": {
    input: { status?: ("active") | ("archived") | undefined; projectId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioCharactersArchiveOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.characters.lookProfile.generations.create": {
    input: { characterId: string; } & { confirm?: true | undefined; };
    output: StudioCharactersArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PROVIDER_NOT_CONFIGURED") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_CHARACTER_ARCHIVED") | ("STUDIO_REFERENCES_REQUIRED") | ("AI_QUOTA_EXCEEDED")>;
  };
  "studio.characters.references.delete": {
    input: { characterId: string; referenceId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED")>;
  };
  "studio.characters.references.update": {
    input: { characterId: string; referenceId: string; primary?: true | undefined; pose?: ("front") | ("three_quarter") | ("profile") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; storageObjectId: string; kind: ("photo") | ("clip"); pose: (("front") | ("three_quarter") | ("profile")) | (null); quality: ("good") | ("usable") | ("poor"); primary: boolean; consentVersion: (string) | (null); createdAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED")>;
  };
  "studio.characters.unarchive": {
    input: { characterId: string; } & { confirm?: true | undefined; };
    output: StudioCharactersArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_CHARACTER_NAME_TAKEN")>;
  };
  "studio.characters.update": {
    input: { characterId: string; name?: string | undefined; description?: (string) | (null) | undefined; lookProfile?: ({ physicalDescription: string; wardrobe: string; background: string; lighting: string; framing: string; colourGrade: string; energyPace: string; }) | (null) | undefined; } & { confirm?: true | undefined; };
    output: StudioCharactersArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_CHARACTER_NAME_TAKEN")>;
  };
  "studio.exports.cancel": {
    input: { exportId: string; } & { confirm?: true | undefined; };
    output: StudioAdsDeliveryGetOutputExport;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.exports.downloadUrl.get": {
    input: { exportId: string; };
    output: { id: string; url: string; expiresAt: string; fileName: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_AD_QC_NOT_PASSED")>;
  };
  "studio.exports.get": {
    input: { exportId: string; };
    output: StudioAdsDeliveryGetOutputExport;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_EXPORT_NOT_FOUND")>;
  };
  "studio.exports.list": {
    input: { videoId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioAdsDeliveryGetOutputExport>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.exports.start": {
    input: { videoId: string; versionId?: string | undefined; sceneId?: string | undefined; placement?: ("vertical") | ("feed") | ("square") | undefined; } & { confirm?: true | undefined; };
    output: StudioAdsDeliveryGetOutputExport;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "studio.generations.cancel": {
    input: { generationId: string; } & { confirm?: true | undefined; };
    output: StudioGenerationsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.generations.estimate": {
    input: { videoId: string; versionId?: string | undefined; quality?: ("standard") | ("pro") | ("custom") | undefined; videoModel?: string | undefined; resolution?: ("480p") | ("720p") | ("1080p") | undefined; };
    output: { versionId: string; scenes: Array<{ sceneId: string; reused: boolean; estimatedCents: number; currency: "EUR"; model: string; narrationOnly: boolean; continuesFromSceneId: (string) | (null); renderInput: (("keyframe") | ("references") | ("likeness") | ("prompt")) | (null); }>; narration: ({ reused: boolean; estimatedCents: number; currency: "EUR"; model: string; }) | (null); totalCents: number; keyframes: ({ totalCents: number; currency: "EUR"; scenes: Array<{ sceneId: string; state: ("none") | ("current") | ("stale"); estimatedCents: number; currency: "EUR"; }>; }) | (null); currency: "EUR"; pricingVersion: string; autoStartEligible: boolean; limitCents: number; confirmationRequired: boolean; qualitySwitch: ({ quality: ("standard") | ("pro") | ("custom"); videoModel: (string) | (null); resolution: ("480p") | ("720p") | ("1080p"); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_MODEL_UNAVAILABLE")>;
  };
  "studio.generations.get": {
    input: { generationId: string; };
    output: StudioGenerationsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_GENERATION_NOT_FOUND")>;
  };
  "studio.generations.list": {
    input: { videoId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioGenerationsCancelOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.generations.start": {
    input: { videoId: string; versionId: string; expectedTotalCents: number; currency?: "EUR" | undefined; confirmed?: boolean | undefined; } & { confirm?: true | undefined; };
    output: StudioGenerationsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "studio.ideas.generate": {
    input: { researchId: string; count?: number | undefined; steering?: string | undefined; } & { confirm?: true | undefined; };
    output: StudioIdeasGenerateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_RESEARCH_NOT_COMPLETE") | ("AI_QUOTA_EXCEEDED") | ("INVALID_STATE") | ("STUDIO_PROJECT_ARCHIVED") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_PROVIDER_NOT_CONFIGURED") | ("STUDIO_RESEARCH_LIMIT_REACHED") | ("STUDIO_RESEARCH_NOT_FOUND")>;
  };
  "studio.ideas.get": {
    input: { ideaId: string; };
    output: StudioIdeasGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_IDEA_NOT_FOUND")>;
  };
  "studio.ideas.list": {
    input: { projectId: string; researchId?: string | undefined; status?: ("new") | ("saved") | ("dismissed") | ("used") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioIdeasGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PROJECT_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "studio.ideas.update": {
    input: { ideaId: string; status?: ("saved") | ("dismissed") | undefined; feedback?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: StudioIdeasGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_IDEA_STATUS_INVALID") | ("STUDIO_IDEA_NOT_FOUND")>;
  };
  "studio.ideation.ideas.create": {
    input: { sessionId: string; briefKeys?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; session: StudioIdeationIdeasCreateOutputSession; committed: Array<{ briefKey: string; ideaId: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_IDEATION_NOT_FOUND") | ("STUDIO_IDEATION_PLAN_EMPTY") | ("STUDIO_IDEATION_BRIEF_NOT_FOUND") | ("STUDIO_IDEATION_CONFLICT") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_PROJECT_ARCHIVED")>;
  };
  "studio.ideation.messages.create": {
    input: { sessionId: string; message: string; } & { confirm?: true | undefined; };
    output: StudioIdeationIdeasCreateOutputSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE") | ("STUDIO_IDEATION_NOT_FOUND") | ("STUDIO_IDEATION_TURN_LIMIT") | ("STUDIO_IDEATION_CONFLICT") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_PROJECT_ARCHIVED")>;
  };
  "studio.ideation.sessions.create": {
    input: { projectId: string; message: string; language?: ("de") | ("en") | undefined; } & { confirm?: true | undefined; };
    output: StudioIdeationIdeasCreateOutputSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_PROJECT_ARCHIVED")>;
  };
  "studio.ideation.sessions.get": {
    input: { sessionId: string; };
    output: StudioIdeationIdeasCreateOutputSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_IDEATION_NOT_FOUND")>;
  };
  "studio.ideation.sessions.list": {
    input: { projectId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; projectId: string; title: string; briefCount: number; turnCount: number; createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PROJECT_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "studio.posts.cancel": {
    input: { postId: string; } & { confirm?: true | undefined; };
    output: StudioPostsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_POST_NOT_CANCELLABLE")>;
  };
  "studio.posts.create": {
    input: { exportId: string; socialAccountId: string; caption: string; platformOptions?: ({ platform: "tiktok"; privacyLevel?: ("public_to_everyone") | ("mutual_follow_friends") | ("follower_of_creator") | ("self_only") | undefined; brandContent?: boolean | undefined; aigc?: true | undefined; }) | ({ platform: "youtube"; title?: string | undefined; privacy?: ("public") | ("unlisted") | ("private") | undefined; }) | ({ platform: "instagram"; shareToFeed?: boolean | undefined; }) | ({ platform: "linkedin"; }) | undefined; } & { confirm?: true | undefined; };
    output: StudioPostsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PLATFORM_OPTIONS_INVALID")>;
  };
  "studio.posts.delete": {
    input: { postId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_POST_NOT_EDITABLE") | ("STUDIO_POST_NOT_FOUND")>;
  };
  "studio.posts.get": {
    input: { postId: string; };
    output: { id: string; projectId: string; videoId: string; exportId: string; socialAccountId: string; platform: ("instagram") | ("tiktok") | ("youtube") | ("linkedin"); caption: string; platformOptions: ({ platform: "tiktok"; privacyLevel: ("public_to_everyone") | ("mutual_follow_friends") | ("follower_of_creator") | ("self_only"); brandContent: boolean; aigc: true; }) | ({ platform: "youtube"; title: string; privacy: ("public") | ("unlisted") | ("private"); }) | ({ platform: "instagram"; shareToFeed: boolean; }) | ({ platform: "linkedin"; }); status: ("draft") | ("scheduled") | ("publishing") | ("published") | ("failed") | ("cancelled") | ("approval_invalidated"); scheduledAt: (string) | (null); publishedAt: (string) | (null); externalId: (string) | (null); publicationUrl: (string) | (null); failureCode: (string) | (null); attemptCount: number; canManage: boolean; createdAt: string; updatedAt: string; latestMetric: (StudioPostsGetOutputLatestMetric) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.posts.list": {
    input: { projectId?: string | undefined; videoId?: string | undefined; status?: ("draft") | ("scheduled") | ("publishing") | ("published") | ("failed") | ("cancelled") | ("approval_invalidated") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioPostsCancelOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.posts.metrics.list": {
    input: { postId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioPostsGetOutputLatestMetric>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.posts.publish": {
    input: { postId: string; } & { confirm?: true | undefined; };
    output: StudioPostsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_POST_NOT_PUBLISHABLE") | ("STUDIO_PUBLISH_FAILED") | ("STUDIO_PROVIDER_NOT_CONFIGURED")>;
  };
  "studio.posts.readiness.get": {
    input: { exportId: string; socialAccountId: string; };
    output: { id: string; ready: boolean; platform: ("instagram") | ("tiktok") | ("youtube") | ("linkedin"); checks: Array<{ code: string; ok: boolean; message: string; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); }) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.posts.schedule": {
    input: { postId: string; scheduledAt: string; } & { confirm?: true | undefined; };
    output: StudioPostsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_POST_NOT_PUBLISHABLE") | ("STUDIO_PUBLISH_FAILED") | ("STUDIO_SCHEDULE_INVALID") | ("STUDIO_PROVIDER_NOT_CONFIGURED")>;
  };
  "studio.posts.update": {
    input: { postId: string; caption?: string | undefined; platformOptions?: ({ platform: "tiktok"; privacyLevel?: ("public_to_everyone") | ("mutual_follow_friends") | ("follower_of_creator") | ("self_only") | undefined; brandContent?: boolean | undefined; aigc?: true | undefined; }) | ({ platform: "youtube"; title?: string | undefined; privacy?: ("public") | ("unlisted") | ("private") | undefined; }) | ({ platform: "instagram"; shareToFeed?: boolean | undefined; }) | ({ platform: "linkedin"; }) | undefined; } & { confirm?: true | undefined; };
    output: StudioPostsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_POST_NOT_EDITABLE") | ("STUDIO_PLATFORM_OPTIONS_INVALID")>;
  };
  "studio.presenters.get": {
    input: { presenterId: string; };
    output: StudioPresentersGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PRESENTER_NOT_FOUND")>;
  };
  "studio.presenters.list": {
    input: { language?: ("de") | ("en") | undefined; includeRetired?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioPresentersGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.projects.archive": {
    input: { projectId: string; } & { confirm?: true | undefined; };
    output: StudioProjectsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PROJECT_HAS_SCHEDULED_POSTS") | ("STUDIO_PROJECT_NOT_FOUND")>;
  };
  "studio.projects.brief.propose": {
    input: { projectId?: string | undefined; websiteUrl: string; language: ("de") | ("en"); };
    output: { brief: { audience: string; offer: string; niche: (string) | (null); websiteUrl: string; language: ("de") | ("en"); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE") | ("STUDIO_WEBSITE_UNREACHABLE") | ("STUDIO_PROJECT_NOT_FOUND")>;
  };
  "studio.projects.create": {
    input: { name: string; brief?: { audience?: (string) | (null) | undefined; offer?: (string) | (null) | undefined; niche?: (string) | (null) | undefined; websiteUrl?: (string) | (null) | undefined; language?: (("de") | ("en")) | (null) | undefined; } | undefined; brand?: { logoAssetId?: (string) | (null) | undefined; primaryColor?: (string) | (null) | undefined; } | undefined; formats?: Array<("instagram_reel") | ("tiktok") | ("youtube_short") | ("linkedin_video")> | undefined; defaults?: { aspectRatio?: ("9:16") | ("1:1") | ("16:9") | undefined; quality?: ("standard") | ("pro") | ("custom") | undefined; videoModel?: string | undefined; durationSeconds?: number | undefined; } | undefined; characterIds?: Array<string> | undefined; socialAccountIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: StudioProjectsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_MODEL_UNAVAILABLE") | ("STUDIO_ASSET_NOT_FOUND") | ("STUDIO_PROJECT_LIMIT_REACHED") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_SOCIAL_ACCOUNT_NOT_FOUND")>;
  };
  "studio.projects.delete": {
    input: { projectId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PROJECT_NOT_ARCHIVED") | ("STUDIO_PROJECT_NOT_FOUND")>;
  };
  "studio.projects.get": {
    input: { projectId: string; };
    output: StudioProjectsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PROJECT_NOT_FOUND")>;
  };
  "studio.projects.list": {
    input: { status?: ("active") | ("archived") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioProjectsGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.projects.unarchive": {
    input: { projectId: string; } & { confirm?: true | undefined; };
    output: StudioProjectsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PROJECT_LIMIT_REACHED") | ("STUDIO_PROJECT_NOT_FOUND")>;
  };
  "studio.projects.update": {
    input: { projectId: string; name?: string | undefined; brief?: { audience?: (string) | (null) | undefined; offer?: (string) | (null) | undefined; niche?: (string) | (null) | undefined; websiteUrl?: (string) | (null) | undefined; language?: (("de") | ("en")) | (null) | undefined; } | undefined; brand?: { logoAssetId?: (string) | (null) | undefined; primaryColor?: (string) | (null) | undefined; } | undefined; formats?: Array<("instagram_reel") | ("tiktok") | ("youtube_short") | ("linkedin_video")> | undefined; defaults?: { aspectRatio?: ("9:16") | ("1:1") | ("16:9") | undefined; quality?: ("standard") | ("pro") | ("custom") | undefined; videoModel?: string | undefined; durationSeconds?: number | undefined; } | undefined; characterIds?: Array<string> | undefined; socialAccountIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: StudioProjectsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_MODEL_UNAVAILABLE") | ("STUDIO_ASSET_NOT_FOUND") | ("STUDIO_PROJECT_ARCHIVED") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_SOCIAL_ACCOUNT_NOT_FOUND")>;
  };
  "studio.research.cancel": {
    input: { researchId: string; } & { confirm?: true | undefined; };
    output: StudioIdeasGenerateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_RESEARCH_NOT_CANCELLABLE") | ("STUDIO_RESEARCH_NOT_FOUND")>;
  };
  "studio.research.get": {
    input: { researchId: string; };
    output: StudioIdeasGenerateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_RESEARCH_NOT_FOUND")>;
  };
  "studio.research.list": {
    input: { projectId: string; status?: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioIdeasGenerateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_PROJECT_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "studio.research.start": {
    input: { projectId: string; source: ({ kind: "profile"; socialAccountId?: string | undefined; profileUrl?: string | undefined; }) | ({ kind: "references"; urls: Array<string>; }) | ({ kind: "prompt"; prompt: string; }); } & { confirm?: true | undefined; };
    output: StudioIdeasGenerateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_RESEARCH_SOURCE_INVALID") | ("AI_QUOTA_EXCEEDED") | ("INVALID_STATE") | ("STUDIO_PROJECT_ARCHIVED") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_PROVIDER_NOT_CONFIGURED") | ("STUDIO_RESEARCH_LIMIT_REACHED")>;
  };
  "studio.settings.get": {
    input: Record<string, never>;
    output: StudioSettingsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.settings.update": {
    input: { repromptAutoStartLimitCents?: number | undefined; currency?: "EUR" | undefined; syntheticDisclosureEnabled?: boolean | undefined; } & { confirm?: true | undefined; };
    output: StudioSettingsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_SETTINGS_LIMIT_INVALID")>;
  };
  "studio.socialAccounts.list": {
    input: { platform?: ("instagram") | ("tiktok") | ("youtube") | ("linkedin") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; platform: ("instagram") | ("tiktok") | ("youtube") | ("linkedin"); handle: string; status: ("connected") | ("scopes_missing") | ("revoked"); canPublish: boolean; canReadMetrics: boolean; connectedAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.templates.get": {
    input: { templateId: ("product_close_up") | ("talking_head_tip") | ("customer_testimonial") | ("before_after") | ("behind_the_scenes") | ("offer_announcement"); };
    output: StudioTemplatesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_TEMPLATE_NOT_FOUND")>;
  };
  "studio.templates.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioTemplatesGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.videos.brief.propose": {
    input: { projectId: string; prompt?: string | undefined; ideaId?: string | undefined; templateId?: ("product_close_up") | ("talking_head_tip") | ("customer_testimonial") | ("before_after") | ("behind_the_scenes") | ("offer_announcement") | undefined; slots?: Record<string, (string) | (Array<string>)> | undefined; referenceImageIds?: Array<string> | undefined; characterIds?: Array<string> | undefined; language?: ("de") | ("en") | undefined; };
    output: { brief: { goal: string; audience: string; coreMessage: string; callToAction: string; mustShow: Array<string>; avoid: Array<string>; mood: string; targetSeconds: (number) | (null); platform: (("instagram_reel") | ("tiktok") | ("youtube_short") | ("linkedin_video")) | (null); cast: Array<string>; spoken: ({ hook: string; points: Array<string>; userScript: string; verbatim: boolean; }) | (null); }; assumptions: Array<{ field: ("goal") | ("audience") | ("coreMessage") | ("callToAction") | ("mustShow") | ("avoid") | ("mood") | ("targetSeconds") | ("platform") | ("cast"); value: string; source: ("project_brief") | ("company_context") | ("default") | ("prompt"); }>; missingFields: Array<("goal") | ("audience") | ("coreMessage") | ("callToAction") | ("mustShow") | ("avoid") | ("mood") | ("targetSeconds") | ("platform") | ("cast")>; questions: Array<{ question: string; choices: Array<string>; multiSelect: boolean; }>; readiness: ("ready") | ("needs_answers"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE") | ("STUDIO_PROJECT_ARCHIVED") | ("STUDIO_CHARACTER_MENTION_UNRESOLVED") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_IDEA_NOT_FOUND") | ("STUDIO_PROMPT_REQUIRED") | ("STUDIO_PROJECT_NOT_FOUND")>;
  };
  "studio.videos.changes.propose": {
    input: { videoId: string; instruction?: string | undefined; sceneIds?: Array<string> | undefined; audioMode?: ("voice_over") | ("dialog") | ("none") | undefined; autoStart?: boolean | undefined; } & { confirm?: true | undefined; };
    output: StudioVideosChangesProposeOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("STUDIO_AUDIO_MODE_UNCHANGED") | ("STUDIO_GENERATION_UNAVAILABLE") | ("STUDIO_SCENE_NOT_FOUND") | ("STUDIO_VERSION_NOT_FOUND") | ("STUDIO_VIDEO_DRAFTING")>;
  };
  "studio.videos.create": {
    input: { prompt?: string | undefined; ideaId?: string | undefined; templateId?: ("product_close_up") | ("talking_head_tip") | ("customer_testimonial") | ("before_after") | ("behind_the_scenes") | ("offer_announcement") | undefined; slots?: Record<string, (string) | (Array<string>)> | undefined; ad?: { brief: StudioAdsBriefsProposeOutputBrief; script: StudioAdsScriptsGenerateOutputScript; presenterId?: (string) | (null) | undefined; } | undefined; projectId?: string | undefined; shape?: ("clip") | ("story") | undefined; aspectRatio?: ("9:16") | ("1:1") | ("16:9") | undefined; durationSeconds?: number | undefined; quality?: ("standard") | ("pro") | ("custom") | undefined; videoModel?: string | undefined; resolution?: ("480p") | ("720p") | ("1080p") | undefined; language?: ("de") | ("en") | undefined; characterIds?: Array<string> | undefined; referenceImageIds?: Array<string> | undefined; brief?: { goal: string; audience: string; coreMessage: string; callToAction: string; mustShow: Array<string>; avoid: Array<string>; mood: string; targetSeconds: (number) | (null); platform: (("instagram_reel") | ("tiktok") | ("youtube_short") | ("linkedin_video")) | (null); cast: Array<string>; spoken?: { hook: string; points: Array<string>; userScript: string; verbatim: boolean; } | undefined; } | undefined; audioMode?: ("voice_over") | ("dialog") | ("none") | undefined; audioSource?: ("native") | ("elevenlabs") | undefined; } & { confirm?: true | undefined; };
    output: StudioVideosCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_MODEL_UNAVAILABLE") | ("STUDIO_VIDEO_MODEL_CONFLICT") | ("STUDIO_CHARACTER_MENTION_UNRESOLVED") | ("STUDIO_CHARACTER_NOT_FOUND") | ("STUDIO_IDEA_NOT_FOUND") | ("STUDIO_PROJECT_ARCHIVED") | ("STUDIO_PROMPT_REQUIRED") | ("INVALID_STATE") | ("STUDIO_ASPECT_RATIO_UNSUPPORTED") | ("STUDIO_GENERATION_UNAVAILABLE") | ("STUDIO_PROJECT_LIMIT_REACHED") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_RESOLUTION_UNSUPPORTED")>;
  };
  "studio.videos.delete": {
    input: { videoId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_GENERATION_ACTIVE") | ("STUDIO_VIDEO_HAS_SCHEDULED_POSTS") | ("STUDIO_VIDEO_NOT_FOUND")>;
  };
  "studio.videos.dialogue.update": {
    input: { videoId: string; source?: ("native") | ("elevenlabs") | undefined; voices?: Array<{ speaker: string; voice: ("sarah") | ("matilda") | ("george") | ("daniel"); }> | undefined; } & { confirm?: true | undefined; };
    output: StudioVideosChangesProposeOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_NOT_FOUND") | ("STUDIO_DIALOGUE_NOT_AVAILABLE") | ("STUDIO_ELEVENLABS_UNAVAILABLE") | ("STUDIO_DIALOGUE_SPEAKER_NOT_FOUND") | ("STUDIO_DIALOGUE_UNCHANGED") | ("STUDIO_GENERATION_ACTIVE") | ("STUDIO_VIDEO_DRAFTING") | ("STUDIO_VERSION_NOT_FOUND")>;
  };
  "studio.videos.duplicate": {
    input: { videoId: string; aspectRatio?: ("9:16") | ("1:1") | ("16:9") | undefined; quality?: ("standard") | ("pro") | ("custom") | undefined; videoModel?: string | undefined; resolution?: ("480p") | ("720p") | ("1080p") | undefined; title?: string | undefined; } & { confirm?: true | undefined; };
    output: StudioVideosCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_MODEL_UNAVAILABLE") | ("STUDIO_VIDEO_MODEL_CONFLICT") | ("STUDIO_NOTHING_TO_DUPLICATE") | ("STUDIO_VIDEO_DRAFTING") | ("STUDIO_PROJECT_ARCHIVED") | ("STUDIO_ASPECT_RATIO_UNSUPPORTED") | ("STUDIO_PROJECT_NOT_FOUND") | ("STUDIO_RESOLUTION_UNSUPPORTED")>;
  };
  "studio.videos.get": {
    input: { videoId: string; };
    output: { id: string; projectId: string; ideaId: (string) | (null); title: string; prompt: (string) | (null); referenceImageIds: Array<string>; brief: (StudioVideosCreateOutputBrief) | (null); shape: ("clip") | ("story"); suggestedShape: (("clip") | ("story")) | (null); language: ("de") | ("en"); aspectRatio: ("9:16") | ("1:1") | ("16:9"); quality: ("standard") | ("pro") | ("custom"); videoModel: (string) | (null); resolution: ("480p") | ("720p") | ("1080p"); resolutions: Array<("480p") | ("720p") | ("1080p")>; status: ("drafting") | ("draft") | ("generating") | ("ready") | ("failed"); currentVersionId: (string) | (null); latestVersionId: (string) | (null); activeGenerationId: (string) | (null); latestExportId: (string) | (null); capabilities: { canManage: boolean; canSwitchShape: boolean; canChangeLength: boolean; }; createdBy: string; createdAt: string; updatedAt: string; lengthBounds: { minSeconds: number; maxSeconds: number; }; currentVersion: (StudioVideosGetOutputCurrentVersion) | (null); currentVersionIsAd: boolean; activeGeneration: ({ id: string; versionId: string; trigger: ("initial") | ("change") | ("editor"); status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); confirmedBy: ("user") | ("auto_limit"); estimatedCents: number; currency: "EUR"; startedAt: (string) | (null); }) | (null); latestExport: ({ id: string; versionId: string; scope: ("video") | ("scene"); status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); assetId: (string) | (null); durationSeconds: (number) | (null); completedAt: (string) | (null); }) | (null); failureCode: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.videos.keyframes.approve": {
    input: { videoId: string; versionId: string; sceneId: string; } & { confirm?: true | undefined; };
    output: { id: string; versionId: string; keyframes: Array<StudioVideosKeyframesApproveOutputKeyframes>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.videos.keyframes.create": {
    input: { videoId: string; versionId: string; sceneIds?: Array<string> | undefined; regenerateSceneIds?: Array<string> | undefined; expectedTotalCents: number; currency?: "EUR" | undefined; } & { confirm?: true | undefined; };
    output: { id: string; versionId: string; keyframes: Array<StudioVideosKeyframesApproveOutputKeyframes>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.videos.list": {
    input: { projectId?: string | undefined; status?: (("drafting") | ("draft") | ("generating") | ("ready") | ("failed")) | (Array<("drafting") | ("draft") | ("generating") | ("ready") | ("failed")>) | undefined; query?: string | undefined; orderBy?: ("updatedAt desc") | ("createdAt desc") | ("title asc") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; projectId: string; ideaId: (string) | (null); title: string; prompt: (string) | (null); referenceImageIds: Array<string>; brief: (StudioVideosCreateOutputBrief) | (null); shape: ("clip") | ("story"); suggestedShape: (("clip") | ("story")) | (null); language: ("de") | ("en"); aspectRatio: ("9:16") | ("1:1") | ("16:9"); quality: ("standard") | ("pro") | ("custom"); videoModel: (string) | (null); resolution: ("480p") | ("720p") | ("1080p"); resolutions: Array<("480p") | ("720p") | ("1080p")>; status: ("drafting") | ("draft") | ("generating") | ("ready") | ("failed"); currentVersionId: (string) | (null); latestVersionId: (string) | (null); activeGenerationId: (string) | (null); latestExportId: (string) | (null); capabilities: { canManage: boolean; canSwitchShape: boolean; }; createdBy: string; createdAt: string; updatedAt: string; posterAssetId: (string) | (null); durationSeconds: (number) | (null); failureCode: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.videos.narration.get": {
    input: { videoId: string; versionId?: string | undefined; };
    output: { id: string; versionId: string; narration: ({ voice: ("kore") | ("charon") | ("sulafat") | ("sarah") | ("matilda") | ("george") | ("daniel"); stylePreset: ("calm") | ("energetic") | ("factual"); trackId: (string) | (null); }) | (null); track: ({ id: string; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); durationSeconds: (number) | (null); failureCode: (string) | (null); }) | (null); fit: (({ kind: "fits"; tempo: number; }) | ({ kind: "does_not_fit"; scenes: Array<{ sceneId: string; neededSeconds: number; estimatedCents: number; currency: "EUR"; }>; recovery: { operation: "studio.videos.scenes.retry"; args: { videoId: string; sceneId: string; }; }; })) | (null); voices: Array<("kore") | ("charon") | ("sulafat") | ("sarah") | ("matilda") | ("george") | ("daniel")>; stylePresets: Array<("calm") | ("energetic") | ("factual")>; previews: Array<{ voice: ("kore") | ("charon") | ("sulafat") | ("sarah") | ("matilda") | ("george") | ("daniel"); stylePreset: ("calm") | ("energetic") | ("factual"); path: string; }>; script: ({ text: string; adaptation: ({ kind: ("shortened") | ("reworded"); budgetSeconds: (number) | (null); droppedPoints: Array<string>; }) | (null); original: ({ text: string; neededSeconds: number; }) | (null); }) | (null); capabilities: { canManage: boolean; canEditScript: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_NOT_FOUND") | ("STUDIO_VERSION_NOT_FOUND")>;
  };
  "studio.videos.narration.script.update": {
    input: { videoId: string; script: string; } & { confirm?: true | undefined; };
    output: StudioVideosChangesProposeOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_NOT_FOUND") | ("STUDIO_VIDEO_DRAFTING") | ("STUDIO_NARRATION_SCRIPT_LOCKED") | ("STUDIO_VERSION_NOT_FOUND") | ("STUDIO_NARRATION_NOT_AVAILABLE") | ("STUDIO_NARRATION_SCRIPT_UNCHANGED") | ("STUDIO_NARRATION_SCRIPT_TOO_LONG") | ("STUDIO_VERSION_CONFLICT") | ("STUDIO_GENERATION_UNAVAILABLE") | ("INVALID_STATE")>;
  };
  "studio.videos.narration.update": {
    input: { videoId: string; voice?: ("kore") | ("charon") | ("sulafat") | ("sarah") | ("matilda") | ("george") | ("daniel") | undefined; stylePreset?: ("calm") | ("energetic") | ("factual") | undefined; } & { confirm?: true | undefined; };
    output: StudioVideosChangesProposeOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_NOT_FOUND") | ("STUDIO_NARRATION_NOT_AVAILABLE") | ("STUDIO_NARRATION_VOICE_UNAVAILABLE") | ("STUDIO_NARRATION_UNCHANGED") | ("STUDIO_GENERATION_ACTIVE") | ("STUDIO_VIDEO_DRAFTING") | ("STUDIO_NARRATION_DOES_NOT_FIT") | ("STUDIO_NARRATION_ASSET_DOES_NOT_FIT") | ("STUDIO_VERSION_NOT_FOUND")>;
  };
  "studio.videos.scenes.narration.retry": {
    input: { videoId: string; sceneId: string; } & { confirm?: true | undefined; };
    output: StudioVideosChangesProposeOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_SCENE_NOT_FOUND") | ("STUDIO_SCENE_NARRATION_NOT_MISSING") | ("STUDIO_GENERATION_ACTIVE") | ("STUDIO_VIDEO_DRAFTING")>;
  };
  "studio.videos.scenes.retry": {
    input: { videoId: string; sceneId: string; } & { confirm?: true | undefined; };
    output: StudioVideosChangesProposeOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_SCENE_NOT_FOUND") | ("STUDIO_SCENE_NOT_GENERATED") | ("STUDIO_GENERATION_ACTIVE") | ("STUDIO_VIDEO_DRAFTING")>;
  };
  "studio.videos.takes.delete": {
    input: { videoId: string; takeId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_TAKE_IN_USE") | ("STUDIO_TAKE_NOT_FOUND")>;
  };
  "studio.videos.takes.list": {
    input: { videoId: string; sceneId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; videoId: string; sceneId: string; fingerprint: string; generationId: string; status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled"); assetId: (string) | (null); audioAssetId: (string) | (null); captionTrack: ({ language: ("de") | ("en"); source: ("narration") | ("transcript") | ("manual"); cues: Array<{ startSeconds: number; endSeconds: number; text: string; }>; }) | (null); durationSeconds: (number) | (null); chargedCents: number; currency: "EUR"; failureCode: (string) | (null); failureRecovery: ({ operation: string; args: { videoId: string; sceneId: (string) | (null); }; requiredFields: Array<string>; }) | (null); createdAt: string; outcome: ({ outcome: ("kept") | ("retried") | ("restored_away") | ("rejected"); reason: (("wrong_motion") | ("looks_off") | ("not_what_i_meant") | ("character_off") | ("text_or_logo") | ("other")) | (null); updatedAt: string; }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.videos.takes.outcome.update": {
    input: { videoId: string; takeId: string; outcome: ("kept") | ("retried") | ("restored_away") | ("rejected"); reason?: ("wrong_motion") | ("looks_off") | ("not_what_i_meant") | ("character_off") | ("text_or_logo") | ("other") | undefined; note?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; takeId: string; videoId: string; sceneId: string; outcome: ("kept") | ("retried") | ("restored_away") | ("rejected"); reason: (("wrong_motion") | ("looks_off") | ("not_what_i_meant") | ("character_off") | ("text_or_logo") | ("other")) | (null); note: (string) | (null); source: ("user") | ("server"); updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_TAKE_NOT_FOUND") | ("STUDIO_TAKE_NOT_SUCCEEDED")>;
  };
  "studio.videos.takes.restore": {
    input: { videoId: string; takeId: string; } & { confirm?: true | undefined; };
    output: StudioVideosChangesProposeOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_TAKE_NOT_FOUND") | ("STUDIO_TAKE_NOT_RESTORABLE") | ("STUDIO_VIDEO_DRAFTING")>;
  };
  "studio.videos.update": {
    input: { videoId: string; title?: string | undefined; shape?: ("clip") | ("story") | undefined; aspectRatio?: ("9:16") | ("1:1") | ("16:9") | undefined; durationSeconds?: number | undefined; quality?: ("standard") | ("pro") | ("custom") | undefined; videoModel?: string | undefined; resolution?: ("480p") | ("720p") | ("1080p") | undefined; } & { confirm?: true | undefined; };
    output: StudioVideosCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_MODEL_UNAVAILABLE") | ("STUDIO_VIDEO_MODEL_CONFLICT") | ("STUDIO_SHAPE_LOCKED") | ("INVALID_STATE")>;
  };
  "studio.videos.versions.create": {
    input: { videoId: string; baseVersionId: string; document: { version: 1; shape: ("clip") | ("story"); language: ("de") | ("en"); quality: ("standard") | ("pro") | ("custom"); videoModel?: string | undefined; output: { aspectRatio: ("9:16") | ("1:1") | ("16:9"); resolution: ("480p") | ("720p") | ("1080p"); fps: 30; }; scenes: Array<{ id: string; title: string; visualPrompt: string; shot?: { subject: string; beats: Array<{ startSeconds: number; endSeconds: number; action: string; }>; setting: string; camera: string; light: string; style: string; sound: string; constraints: Array<string>; } | undefined; summary?: string | undefined; spokenText: string; lines?: Array<{ speaker: string; text: string; }> | undefined; durationSeconds: number; source: ("generated_video") | ("generated_image") | ("asset"); assetId?: string | undefined; characterIds: Array<string>; presenterId?: string | undefined; audio: ("native") | ("narration") | ("none"); variant?: string | undefined; fingerprint: string; takeId: (string) | (null); keyframe?: { assetId: string; promptFingerprint: string; approved: boolean; createdAt: string; stillVariant?: string | undefined; upstreamFingerprint?: string | undefined; } | undefined; continuesPrevious?: true | undefined; }>; timeline: ({ version: 2; output?: { aspectRatio?: ("9:16") | ("1:1") | ("16:9") | undefined; resolution?: ("480p") | ("720p") | ("1080p") | undefined; fps?: 30 | undefined; } | undefined; scenes: Array<{ id: string; title?: string | undefined; }>; clips: Array<{ id: string; sceneId: string; assetId: string; sourceStartSeconds?: number | undefined; sourceEndSeconds: number; volume?: number | undefined; fit?: ("contain") | ("cover") | undefined; position?: { x?: number | undefined; y?: number | undefined; } | undefined; transition?: { kind?: ("cut") | ("fade") | undefined; durationSeconds?: number | undefined; } | undefined; }>; audio?: Array<{ id: string; assetId: string; kind: ("narration") | ("music"); sourceStartSeconds?: number | undefined; sourceEndSeconds: number; startSeconds?: number | undefined; volume?: number | undefined; fadeInSeconds?: number | undefined; fadeOutSeconds?: number | undefined; playbackRate?: number | undefined; }> | undefined; captions?: Array<{ id: string; startSeconds: number; endSeconds: number; text: string; }> | undefined; overlays?: Array<{ id: string; kind: ("text") | ("image") | ("logo"); text?: string | undefined; assetId?: string | undefined; startSeconds: number; endSeconds: number; x?: number | undefined; y?: number | undefined; width?: number | undefined; fontSize?: number | undefined; color?: string | undefined; }> | undefined; narrationId?: string | undefined; brandSnapshotId?: string | undefined; brandSnapshot?: { sourceVersion: string; logoAssetId?: (string) | (null) | undefined; primaryColor?: (string) | (null) | undefined; secondaryColor?: (string) | (null) | undefined; fontFamily?: (string) | (null) | undefined; overlayStyle?: ("none") | ("minimal") | ("strong") | undefined; disclosure?: (string) | (null) | undefined; } | undefined; endCard?: { seconds: number; backgroundColor: string; logoAssetId?: (string) | (null) | undefined; } | undefined; }) | (null); draftPromptVersion?: string | undefined; look?: { setting: string; palette: string; light: string; wardrobe: string; camera: string; person?: string | undefined; } | undefined; endCard?: { enabled: boolean; seconds?: number | undefined; } | undefined; ad?: { hook: string; hookSeconds?: number | undefined; offer: string; cta: string; endCardSeconds?: number | undefined; } | undefined; narration?: ({ voice: ("kore") | ("charon") | ("sulafat") | ("sarah") | ("matilda") | ("george") | ("daniel"); stylePreset: ("calm") | ("energetic") | ("factual"); trackId: (string) | (null); }) | (null) | undefined; dialogue?: ({ source: "elevenlabs"; voices: Array<{ speaker: string; voice: ("sarah") | ("matilda") | ("george") | ("daniel"); }>; }) | (null) | undefined; scriptAdaptation?: { kind: ("shortened") | ("reworded"); budgetSeconds: (number) | (null); droppedPoints: Array<string>; } | undefined; }; } & { confirm?: true | undefined; };
    output: StudioVideosChangesProposeOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VIDEO_MODEL_UNAVAILABLE") | ("STUDIO_VERSION_CONFLICT") | ("STUDIO_VIDEO_DRAFTING")>;
  };
  "studio.videos.versions.get": {
    input: { videoId: string; versionId: string; };
    output: { id: string; videoId: string; number: number; parentVersionId: (string) | (null); origin: ("initial") | ("shape_switch") | ("change") | ("editor") | ("take_restore"); editKind: (("quality_switch") | ("retake")) | (null); instruction: (string) | (null); changedSceneIds: Array<string>; status: ("drafting") | ("draft") | ("failed"); autoStart: ("not_requested") | ("started") | ("confirmation_required") | ("skipped_no_cost"); complete: boolean; createdBy: (string) | (null); createdAt: string; document: (StudioVideosChangesProposeOutputDocument) | (null); audioMode: (("voice_over") | ("dialog") | ("none")) | (null); findings: Array<{ code: string; severity: ("warning") | ("info"); sceneId: string; message: string; why: string; recovery: { operation: "studio.videos.changes.propose"; args: { videoId: string; sceneIds: Array<string>; instruction: string; autoStart: false; }; }; }>; keyframes: Array<{ sceneId: string; state: ("none") | ("current") | ("stale"); upstreamSceneId: (string) | (null); staleCause: (({ kind: "scene"; }) | ({ kind: "upstream"; sceneId: string; })) | (null); estimatedCents: (number) | (null); regenerateCents: (number) | (null); currency: "EUR"; approved: boolean; assetId: (string) | (null); renderInput: ("keyframe") | ("references") | ("likeness") | ("prompt"); continuesFromSceneId: (string) | (null); firstFrame: { usable: boolean; refusal: ({ code: string; message: string; recovery: ({ operation: ("studio.videos.keyframes.create") | ("studio.videos.keyframes.approve") | ("studio.videos.scenes.retry"); args: { videoId: string; versionId: (string) | (null); sceneIds: (Array<string>) | (null); sceneId: (string) | (null); }; }) | (null); }) | (null); }; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "studio.videos.versions.list": {
    input: { videoId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<StudioVideosGetOutputCurrentVersion>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "studio.videos.versions.rollback": {
    input: { videoId: string; versionId: string; } & { confirm?: true | undefined; };
    output: StudioVideosCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STUDIO_VERSION_INCOMPLETE") | ("STUDIO_VIDEO_NOT_FOUND")>;
  };
};

export type StudioOperationId = keyof StudioContractMap;

export const studioOperationIds = [
  "studio.ads.briefs.propose",
  "studio.ads.delivery.get",
  "studio.ads.formats.get",
  "studio.ads.formats.list",
  "studio.ads.hooks.propose",
  "studio.ads.qc.get",
  "studio.ads.qc.list",
  "studio.ads.scripts.generate",
  "studio.ads.variants.create",
  "studio.ads.variants.creativePlan.get",
  "studio.ads.variants.estimate",
  "studio.ads.variants.get",
  "studio.ads.variants.launches.create",
  "studio.ads.variants.list",
  "studio.ads.variants.performance.get",
  "studio.ads.variants.publications.create",
  "studio.ads.variants.publications.creative.get",
  "studio.ads.variants.publications.list",
  "studio.ads.variants.winners.list",
  "studio.characters.archive",
  "studio.characters.capturePlan.get",
  "studio.characters.create",
  "studio.characters.delete",
  "studio.characters.get",
  "studio.characters.list",
  "studio.characters.lookProfile.generations.create",
  "studio.characters.references.delete",
  "studio.characters.references.update",
  "studio.characters.unarchive",
  "studio.characters.update",
  "studio.exports.cancel",
  "studio.exports.downloadUrl.get",
  "studio.exports.get",
  "studio.exports.list",
  "studio.exports.start",
  "studio.generations.cancel",
  "studio.generations.estimate",
  "studio.generations.get",
  "studio.generations.list",
  "studio.generations.start",
  "studio.ideas.generate",
  "studio.ideas.get",
  "studio.ideas.list",
  "studio.ideas.update",
  "studio.ideation.ideas.create",
  "studio.ideation.messages.create",
  "studio.ideation.sessions.create",
  "studio.ideation.sessions.get",
  "studio.ideation.sessions.list",
  "studio.posts.cancel",
  "studio.posts.create",
  "studio.posts.delete",
  "studio.posts.get",
  "studio.posts.list",
  "studio.posts.metrics.list",
  "studio.posts.publish",
  "studio.posts.readiness.get",
  "studio.posts.schedule",
  "studio.posts.update",
  "studio.presenters.get",
  "studio.presenters.list",
  "studio.projects.archive",
  "studio.projects.brief.propose",
  "studio.projects.create",
  "studio.projects.delete",
  "studio.projects.get",
  "studio.projects.list",
  "studio.projects.unarchive",
  "studio.projects.update",
  "studio.research.cancel",
  "studio.research.get",
  "studio.research.list",
  "studio.research.start",
  "studio.settings.get",
  "studio.settings.update",
  "studio.socialAccounts.list",
  "studio.templates.get",
  "studio.templates.list",
  "studio.videos.brief.propose",
  "studio.videos.changes.propose",
  "studio.videos.create",
  "studio.videos.delete",
  "studio.videos.dialogue.update",
  "studio.videos.duplicate",
  "studio.videos.get",
  "studio.videos.keyframes.approve",
  "studio.videos.keyframes.create",
  "studio.videos.list",
  "studio.videos.narration.get",
  "studio.videos.narration.script.update",
  "studio.videos.narration.update",
  "studio.videos.scenes.narration.retry",
  "studio.videos.scenes.retry",
  "studio.videos.takes.delete",
  "studio.videos.takes.list",
  "studio.videos.takes.outcome.update",
  "studio.videos.takes.restore",
  "studio.videos.update",
  "studio.videos.versions.create",
  "studio.videos.versions.get",
  "studio.videos.versions.list",
  "studio.videos.versions.rollback",
] as const satisfies readonly StudioOperationId[];

export const studioOperationMetadata: Readonly<Record<StudioOperationId, PublicApiOperationMetadata>> = {
  "studio.ads.briefs.propose": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioAdsBriefsPropose",
    contractUri: "moreflow://operations/studio.ads.briefs.propose/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.briefs.propose/output-schema",
    get errors() {
      return declaredErrors("studio.ads.briefs.propose", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1929,1930,1931,1932]);
    }
  },
  "studio.ads.delivery.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioAdsDeliveryGet",
    contractUri: "moreflow://operations/studio.ads.delivery.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.delivery.get/output-schema",
    get errors() {
      return declaredErrors("studio.ads.delivery.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "studio.ads.formats.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioAdsFormatsGet",
    contractUri: "moreflow://operations/studio.ads.formats.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.formats.get/output-schema",
    get errors() {
      return declaredErrors("studio.ads.formats.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "studio.ads.formats.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioAdsFormatsList",
    contractUri: "moreflow://operations/studio.ads.formats.list/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.formats.list/output-schema",
    get errors() {
      return declaredErrors("studio.ads.formats.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.ads.hooks.propose": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioAdsHooksPropose",
    contractUri: "moreflow://operations/studio.ads.hooks.propose/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.hooks.propose/output-schema",
    get errors() {
      return declaredErrors("studio.ads.hooks.propose", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1933,1934,1935]);
    }
  },
  "studio.ads.qc.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioAdsQcGet",
    contractUri: "moreflow://operations/studio.ads.qc.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.qc.get/output-schema",
    get errors() {
      return declaredErrors("studio.ads.qc.get", [22,25,16,0,2,3,4,7,8,9,10,11,1936,1937]);
    }
  },
  "studio.ads.qc.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioAdsQcList",
    contractUri: "moreflow://operations/studio.ads.qc.list/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.qc.list/output-schema",
    get errors() {
      return declaredErrors("studio.ads.qc.list", [22,25,16,0,2,3,4,7,8,9,10,11,1938]);
    }
  },
  "studio.ads.scripts.generate": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioAdsScriptsGenerate",
    contractUri: "moreflow://operations/studio.ads.scripts.generate/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.scripts.generate/output-schema",
    get errors() {
      return declaredErrors("studio.ads.scripts.generate", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1939,1940,1941,1942]);
    }
  },
  "studio.ads.variants.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioAdsVariantsCreate",
    contractUri: "moreflow://operations/studio.ads.variants.create/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.create/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1943,1944,1935,1945,1946,1947,1948]);
    }
  },
  "studio.ads.variants.creativePlan.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioAdsVariantsCreativePlanGet",
    contractUri: "moreflow://operations/studio.ads.variants.creativePlan.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.creativePlan.get/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.creativePlan.get", [22,25,16,0,2,3,4,7,8,9,10,11,1949]);
    }
  },
  "studio.ads.variants.estimate": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioAdsVariantsEstimate",
    contractUri: "moreflow://operations/studio.ads.variants.estimate/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.estimate/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.estimate", [22,25,16,0,2,3,4,7,8,9,10,11,1935,1945,1946,1950]);
    }
  },
  "studio.ads.variants.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioAdsVariantsGet",
    contractUri: "moreflow://operations/studio.ads.variants.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.get/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.get", [22,25,16,0,2,3,4,7,8,9,10,11,1949]);
    }
  },
  "studio.ads.variants.launches.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioAdsVariantsLaunchesCreate",
    contractUri: "moreflow://operations/studio.ads.variants.launches.create/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.launches.create/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.launches.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1949,1951,1952,1953,1954,1955,1956]);
    }
  },
  "studio.ads.variants.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioAdsVariantsList",
    contractUri: "moreflow://operations/studio.ads.variants.list/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.list/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.ads.variants.performance.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioAdsVariantsPerformanceGet",
    contractUri: "moreflow://operations/studio.ads.variants.performance.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.performance.get/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.performance.get", [22,25,16,0,2,3,4,7,8,9,10,11,1957]);
    }
  },
  "studio.ads.variants.publications.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioAdsVariantsPublicationsCreate",
    contractUri: "moreflow://operations/studio.ads.variants.publications.create/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.publications.create/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.publications.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1949,1958,1959,1960,1961]);
    }
  },
  "studio.ads.variants.publications.creative.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioAdsVariantsPublicationsCreativeGet",
    contractUri: "moreflow://operations/studio.ads.variants.publications.creative.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.publications.creative.get/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.publications.creative.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "studio.ads.variants.publications.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioAdsVariantsPublicationsList",
    contractUri: "moreflow://operations/studio.ads.variants.publications.list/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.publications.list/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.publications.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.ads.variants.winners.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioAdsVariantsWinnersList",
    contractUri: "moreflow://operations/studio.ads.variants.winners.list/contract",
    outputSchemaUri: "moreflow://operations/studio.ads.variants.winners.list/output-schema",
    get errors() {
      return declaredErrors("studio.ads.variants.winners.list", [22,25,16,0,2,3,4,7,8,9,10,11,879]);
    }
  },
  "studio.characters.archive": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioCharactersArchive",
    contractUri: "moreflow://operations/studio.characters.archive/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.archive/output-schema",
    get errors() {
      return declaredErrors("studio.characters.archive", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1962,1963]);
    }
  },
  "studio.characters.capturePlan.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioCharactersCapturePlanGet",
    contractUri: "moreflow://operations/studio.characters.capturePlan.get/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.capturePlan.get/output-schema",
    get errors() {
      return declaredErrors("studio.characters.capturePlan.get", [22,25,16,0,2,3,4,7,8,9,10,11,1964]);
    }
  },
  "studio.characters.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioCharactersCreate",
    contractUri: "moreflow://operations/studio.characters.create/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.create/output-schema",
    get errors() {
      return declaredErrors("studio.characters.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1963]);
    }
  },
  "studio.characters.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioCharactersDelete",
    contractUri: "moreflow://operations/studio.characters.delete/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.delete/output-schema",
    get errors() {
      return declaredErrors("studio.characters.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1962,1965]);
    }
  },
  "studio.characters.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioCharactersGet",
    contractUri: "moreflow://operations/studio.characters.get/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.get/output-schema",
    get errors() {
      return declaredErrors("studio.characters.get", [22,25,16,0,2,3,4,7,8,9,10,11,1962]);
    }
  },
  "studio.characters.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioCharactersList",
    contractUri: "moreflow://operations/studio.characters.list/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.list/output-schema",
    get errors() {
      return declaredErrors("studio.characters.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.characters.lookProfile.generations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioCharactersLookProfileGenerationsCreate",
    contractUri: "moreflow://operations/studio.characters.lookProfile.generations.create/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.lookProfile.generations.create/output-schema",
    get errors() {
      return declaredErrors("studio.characters.lookProfile.generations.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1966,1964,1967,1968,1969]);
    }
  },
  "studio.characters.references.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioCharactersReferencesDelete",
    contractUri: "moreflow://operations/studio.characters.references.delete/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.references.delete/output-schema",
    get errors() {
      return declaredErrors("studio.characters.references.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1970]);
    }
  },
  "studio.characters.references.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioCharactersReferencesUpdate",
    contractUri: "moreflow://operations/studio.characters.references.update/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.references.update/output-schema",
    get errors() {
      return declaredErrors("studio.characters.references.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1970]);
    }
  },
  "studio.characters.unarchive": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioCharactersUnarchive",
    contractUri: "moreflow://operations/studio.characters.unarchive/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.unarchive/output-schema",
    get errors() {
      return declaredErrors("studio.characters.unarchive", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1962,1963]);
    }
  },
  "studio.characters.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioCharactersUpdate",
    contractUri: "moreflow://operations/studio.characters.update/contract",
    outputSchemaUri: "moreflow://operations/studio.characters.update/output-schema",
    get errors() {
      return declaredErrors("studio.characters.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1962,1963]);
    }
  },
  "studio.exports.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioExportsCancel",
    contractUri: "moreflow://operations/studio.exports.cancel/contract",
    outputSchemaUri: "moreflow://operations/studio.exports.cancel/output-schema",
    get errors() {
      return declaredErrors("studio.exports.cancel", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "studio.exports.downloadUrl.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioExportsDownloadUrlGet",
    contractUri: "moreflow://operations/studio.exports.downloadUrl.get/contract",
    outputSchemaUri: "moreflow://operations/studio.exports.downloadUrl.get/output-schema",
    get errors() {
      return declaredErrors("studio.exports.downloadUrl.get", [22,25,16,0,2,3,4,7,8,9,10,11,1971]);
    }
  },
  "studio.exports.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioExportsGet",
    contractUri: "moreflow://operations/studio.exports.get/contract",
    outputSchemaUri: "moreflow://operations/studio.exports.get/output-schema",
    get errors() {
      return declaredErrors("studio.exports.get", [22,25,16,0,2,3,4,7,8,9,10,11,1972]);
    }
  },
  "studio.exports.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioExportsList",
    contractUri: "moreflow://operations/studio.exports.list/contract",
    outputSchemaUri: "moreflow://operations/studio.exports.list/output-schema",
    get errors() {
      return declaredErrors("studio.exports.list", [22,25,16,0,2,3,4,7,8,9,10,11,1938]);
    }
  },
  "studio.exports.start": {
    kind: "job",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioExportsStart",
    contractUri: "moreflow://operations/studio.exports.start/contract",
    outputSchemaUri: "moreflow://operations/studio.exports.start/output-schema",
    get errors() {
      return declaredErrors("studio.exports.start", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1973]);
    }
  },
  "studio.generations.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioGenerationsCancel",
    contractUri: "moreflow://operations/studio.generations.cancel/contract",
    outputSchemaUri: "moreflow://operations/studio.generations.cancel/output-schema",
    get errors() {
      return declaredErrors("studio.generations.cancel", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "studio.generations.estimate": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioGenerationsEstimate",
    contractUri: "moreflow://operations/studio.generations.estimate/contract",
    outputSchemaUri: "moreflow://operations/studio.generations.estimate/output-schema",
    get errors() {
      return declaredErrors("studio.generations.estimate", [22,25,16,0,2,3,4,7,8,9,10,11,1974]);
    }
  },
  "studio.generations.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioGenerationsGet",
    contractUri: "moreflow://operations/studio.generations.get/contract",
    outputSchemaUri: "moreflow://operations/studio.generations.get/output-schema",
    get errors() {
      return declaredErrors("studio.generations.get", [22,25,16,0,2,3,4,7,8,9,10,11,1975]);
    }
  },
  "studio.generations.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioGenerationsList",
    contractUri: "moreflow://operations/studio.generations.list/contract",
    outputSchemaUri: "moreflow://operations/studio.generations.list/output-schema",
    get errors() {
      return declaredErrors("studio.generations.list", [22,25,16,0,2,3,4,7,8,9,10,11,1938]);
    }
  },
  "studio.generations.start": {
    kind: "job",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioGenerationsStart",
    contractUri: "moreflow://operations/studio.generations.start/contract",
    outputSchemaUri: "moreflow://operations/studio.generations.start/output-schema",
    get errors() {
      return declaredErrors("studio.generations.start", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1973]);
    }
  },
  "studio.ideas.generate": {
    kind: "job",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioIdeasGenerate",
    contractUri: "moreflow://operations/studio.ideas.generate/contract",
    outputSchemaUri: "moreflow://operations/studio.ideas.generate/output-schema",
    get errors() {
      return declaredErrors("studio.ideas.generate", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1976,1977,1973,1978,1931,1979,1980,1981]);
    }
  },
  "studio.ideas.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioIdeasGet",
    contractUri: "moreflow://operations/studio.ideas.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ideas.get/output-schema",
    get errors() {
      return declaredErrors("studio.ideas.get", [22,25,16,0,2,3,4,7,8,9,10,11,1982]);
    }
  },
  "studio.ideas.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioIdeasList",
    contractUri: "moreflow://operations/studio.ideas.list/contract",
    outputSchemaUri: "moreflow://operations/studio.ideas.list/output-schema",
    get errors() {
      return declaredErrors("studio.ideas.list", [22,25,16,0,2,3,4,7,8,9,10,11,1931,1983]);
    }
  },
  "studio.ideas.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioIdeasUpdate",
    contractUri: "moreflow://operations/studio.ideas.update/contract",
    outputSchemaUri: "moreflow://operations/studio.ideas.update/output-schema",
    get errors() {
      return declaredErrors("studio.ideas.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1984,1982]);
    }
  },
  "studio.ideation.ideas.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioIdeationIdeasCreate",
    contractUri: "moreflow://operations/studio.ideation.ideas.create/contract",
    outputSchemaUri: "moreflow://operations/studio.ideation.ideas.create/output-schema",
    get errors() {
      return declaredErrors("studio.ideation.ideas.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1985,1986,1987,1988,1989,1990]);
    }
  },
  "studio.ideation.messages.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioIdeationMessagesCreate",
    contractUri: "moreflow://operations/studio.ideation.messages.create/contract",
    outputSchemaUri: "moreflow://operations/studio.ideation.messages.create/output-schema",
    get errors() {
      return declaredErrors("studio.ideation.messages.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1991,1992,1985,1993,1994,1989,1995]);
    }
  },
  "studio.ideation.sessions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioIdeationSessionsCreate",
    contractUri: "moreflow://operations/studio.ideation.sessions.create/contract",
    outputSchemaUri: "moreflow://operations/studio.ideation.sessions.create/output-schema",
    get errors() {
      return declaredErrors("studio.ideation.sessions.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1991,1992,1989,1996]);
    }
  },
  "studio.ideation.sessions.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioIdeationSessionsGet",
    contractUri: "moreflow://operations/studio.ideation.sessions.get/contract",
    outputSchemaUri: "moreflow://operations/studio.ideation.sessions.get/output-schema",
    get errors() {
      return declaredErrors("studio.ideation.sessions.get", [22,25,16,0,2,3,4,7,8,9,10,11,1985]);
    }
  },
  "studio.ideation.sessions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioIdeationSessionsList",
    contractUri: "moreflow://operations/studio.ideation.sessions.list/contract",
    outputSchemaUri: "moreflow://operations/studio.ideation.sessions.list/output-schema",
    get errors() {
      return declaredErrors("studio.ideation.sessions.list", [22,25,16,0,2,3,4,7,8,9,10,11,1989,1983]);
    }
  },
  "studio.posts.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioPostsCancel",
    contractUri: "moreflow://operations/studio.posts.cancel/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.cancel/output-schema",
    get errors() {
      return declaredErrors("studio.posts.cancel", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1997]);
    }
  },
  "studio.posts.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioPostsCreate",
    contractUri: "moreflow://operations/studio.posts.create/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.create/output-schema",
    get errors() {
      return declaredErrors("studio.posts.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1998]);
    }
  },
  "studio.posts.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioPostsDelete",
    contractUri: "moreflow://operations/studio.posts.delete/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.delete/output-schema",
    get errors() {
      return declaredErrors("studio.posts.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1999,2000]);
    }
  },
  "studio.posts.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioPostsGet",
    contractUri: "moreflow://operations/studio.posts.get/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.get/output-schema",
    get errors() {
      return declaredErrors("studio.posts.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "studio.posts.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioPostsList",
    contractUri: "moreflow://operations/studio.posts.list/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.list/output-schema",
    get errors() {
      return declaredErrors("studio.posts.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.posts.metrics.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioPostsMetricsList",
    contractUri: "moreflow://operations/studio.posts.metrics.list/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.metrics.list/output-schema",
    get errors() {
      return declaredErrors("studio.posts.metrics.list", [22,25,16,0,2,3,4,7,8,9,10,11,2001]);
    }
  },
  "studio.posts.publish": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioPostsPublish",
    contractUri: "moreflow://operations/studio.posts.publish/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.publish/output-schema",
    get errors() {
      return declaredErrors("studio.posts.publish", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2002,2003,2004]);
    }
  },
  "studio.posts.readiness.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioPostsReadinessGet",
    contractUri: "moreflow://operations/studio.posts.readiness.get/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.readiness.get/output-schema",
    get errors() {
      return declaredErrors("studio.posts.readiness.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "studio.posts.schedule": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioPostsSchedule",
    contractUri: "moreflow://operations/studio.posts.schedule/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.schedule/output-schema",
    get errors() {
      return declaredErrors("studio.posts.schedule", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2002,2005,2006,2007]);
    }
  },
  "studio.posts.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioPostsUpdate",
    contractUri: "moreflow://operations/studio.posts.update/contract",
    outputSchemaUri: "moreflow://operations/studio.posts.update/output-schema",
    get errors() {
      return declaredErrors("studio.posts.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1999,1998]);
    }
  },
  "studio.presenters.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioPresentersGet",
    contractUri: "moreflow://operations/studio.presenters.get/contract",
    outputSchemaUri: "moreflow://operations/studio.presenters.get/output-schema",
    get errors() {
      return declaredErrors("studio.presenters.get", [22,25,16,0,2,3,4,7,8,9,10,11,2008]);
    }
  },
  "studio.presenters.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioPresentersList",
    contractUri: "moreflow://operations/studio.presenters.list/contract",
    outputSchemaUri: "moreflow://operations/studio.presenters.list/output-schema",
    get errors() {
      return declaredErrors("studio.presenters.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.projects.archive": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioProjectsArchive",
    contractUri: "moreflow://operations/studio.projects.archive/contract",
    outputSchemaUri: "moreflow://operations/studio.projects.archive/output-schema",
    get errors() {
      return declaredErrors("studio.projects.archive", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2009,1931]);
    }
  },
  "studio.projects.brief.propose": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioProjectsBriefPropose",
    contractUri: "moreflow://operations/studio.projects.brief.propose/contract",
    outputSchemaUri: "moreflow://operations/studio.projects.brief.propose/output-schema",
    get errors() {
      return declaredErrors("studio.projects.brief.propose", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,2010,2011,2012,1931]);
    }
  },
  "studio.projects.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioProjectsCreate",
    contractUri: "moreflow://operations/studio.projects.create/contract",
    outputSchemaUri: "moreflow://operations/studio.projects.create/output-schema",
    get errors() {
      return declaredErrors("studio.projects.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1974,2013,2014,2015,2016]);
    }
  },
  "studio.projects.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioProjectsDelete",
    contractUri: "moreflow://operations/studio.projects.delete/contract",
    outputSchemaUri: "moreflow://operations/studio.projects.delete/output-schema",
    get errors() {
      return declaredErrors("studio.projects.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2017,1931]);
    }
  },
  "studio.projects.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioProjectsGet",
    contractUri: "moreflow://operations/studio.projects.get/contract",
    outputSchemaUri: "moreflow://operations/studio.projects.get/output-schema",
    get errors() {
      return declaredErrors("studio.projects.get", [22,25,16,0,2,3,4,7,8,9,10,11,1931]);
    }
  },
  "studio.projects.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioProjectsList",
    contractUri: "moreflow://operations/studio.projects.list/contract",
    outputSchemaUri: "moreflow://operations/studio.projects.list/output-schema",
    get errors() {
      return declaredErrors("studio.projects.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.projects.unarchive": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioProjectsUnarchive",
    contractUri: "moreflow://operations/studio.projects.unarchive/contract",
    outputSchemaUri: "moreflow://operations/studio.projects.unarchive/output-schema",
    get errors() {
      return declaredErrors("studio.projects.unarchive", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2014,1931]);
    }
  },
  "studio.projects.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioProjectsUpdate",
    contractUri: "moreflow://operations/studio.projects.update/contract",
    outputSchemaUri: "moreflow://operations/studio.projects.update/output-schema",
    get errors() {
      return declaredErrors("studio.projects.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1974,2013,2018,2015,1931,2016]);
    }
  },
  "studio.research.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioResearchCancel",
    contractUri: "moreflow://operations/studio.research.cancel/contract",
    outputSchemaUri: "moreflow://operations/studio.research.cancel/output-schema",
    get errors() {
      return declaredErrors("studio.research.cancel", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2019,1981]);
    }
  },
  "studio.research.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioResearchGet",
    contractUri: "moreflow://operations/studio.research.get/contract",
    outputSchemaUri: "moreflow://operations/studio.research.get/output-schema",
    get errors() {
      return declaredErrors("studio.research.get", [22,25,16,0,2,3,4,7,8,9,10,11,1981]);
    }
  },
  "studio.research.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioResearchList",
    contractUri: "moreflow://operations/studio.research.list/contract",
    outputSchemaUri: "moreflow://operations/studio.research.list/output-schema",
    get errors() {
      return declaredErrors("studio.research.list", [22,25,16,0,2,3,4,7,8,9,10,11,1931,1983]);
    }
  },
  "studio.research.start": {
    kind: "job",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioResearchStart",
    contractUri: "moreflow://operations/studio.research.start/contract",
    outputSchemaUri: "moreflow://operations/studio.research.start/output-schema",
    get errors() {
      return declaredErrors("studio.research.start", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,2020,1977,1973,1978,1931,1979,1980]);
    }
  },
  "studio.settings.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioSettingsGet",
    contractUri: "moreflow://operations/studio.settings.get/contract",
    outputSchemaUri: "moreflow://operations/studio.settings.get/output-schema",
    get errors() {
      return declaredErrors("studio.settings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "studio.settings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "studioSettingsUpdate",
    contractUri: "moreflow://operations/studio.settings.update/contract",
    outputSchemaUri: "moreflow://operations/studio.settings.update/output-schema",
    get errors() {
      return declaredErrors("studio.settings.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2021]);
    }
  },
  "studio.socialAccounts.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioSocialAccountsList",
    contractUri: "moreflow://operations/studio.socialAccounts.list/contract",
    outputSchemaUri: "moreflow://operations/studio.socialAccounts.list/output-schema",
    get errors() {
      return declaredErrors("studio.socialAccounts.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.templates.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioTemplatesGet",
    contractUri: "moreflow://operations/studio.templates.get/contract",
    outputSchemaUri: "moreflow://operations/studio.templates.get/output-schema",
    get errors() {
      return declaredErrors("studio.templates.get", [22,25,16,0,2,3,4,7,8,9,10,11,2022]);
    }
  },
  "studio.templates.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioTemplatesList",
    contractUri: "moreflow://operations/studio.templates.list/contract",
    outputSchemaUri: "moreflow://operations/studio.templates.list/output-schema",
    get errors() {
      return declaredErrors("studio.templates.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.videos.brief.propose": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosBriefPropose",
    contractUri: "moreflow://operations/studio.videos.brief.propose/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.brief.propose/output-schema",
    get errors() {
      return declaredErrors("studio.videos.brief.propose", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,2023,2024,2025,2026,1962,1982,2027,1931]);
    }
  },
  "studio.videos.changes.propose": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosChangesPropose",
    contractUri: "moreflow://operations/studio.videos.changes.propose/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.changes.propose/output-schema",
    get errors() {
      return declaredErrors("studio.videos.changes.propose", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1973,2028,2029,2030,2031,2032]);
    }
  },
  "studio.videos.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosCreate",
    contractUri: "moreflow://operations/studio.videos.create/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.create/output-schema",
    get errors() {
      return declaredErrors("studio.videos.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1974,2033,2026,1962,1982,2018,2034,1973,2035,2029,2036,1931,2037]);
    }
  },
  "studio.videos.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosDelete",
    contractUri: "moreflow://operations/studio.videos.delete/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.delete/output-schema",
    get errors() {
      return declaredErrors("studio.videos.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2038,2039,2040]);
    }
  },
  "studio.videos.dialogue.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosDialogueUpdate",
    contractUri: "moreflow://operations/studio.videos.dialogue.update/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.dialogue.update/output-schema",
    get errors() {
      return declaredErrors("studio.videos.dialogue.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2041,2042,2043,2044,2045,2046,2047,2031]);
    }
  },
  "studio.videos.duplicate": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosDuplicate",
    contractUri: "moreflow://operations/studio.videos.duplicate/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.duplicate/output-schema",
    get errors() {
      return declaredErrors("studio.videos.duplicate", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1974,2048,2049,2050,2051,2035,1931,2037]);
    }
  },
  "studio.videos.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioVideosGet",
    contractUri: "moreflow://operations/studio.videos.get/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.get/output-schema",
    get errors() {
      return declaredErrors("studio.videos.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "studio.videos.keyframes.approve": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosKeyframesApprove",
    contractUri: "moreflow://operations/studio.videos.keyframes.approve/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.keyframes.approve/output-schema",
    get errors() {
      return declaredErrors("studio.videos.keyframes.approve", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "studio.videos.keyframes.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosKeyframesCreate",
    contractUri: "moreflow://operations/studio.videos.keyframes.create/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.keyframes.create/output-schema",
    get errors() {
      return declaredErrors("studio.videos.keyframes.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "studio.videos.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioVideosList",
    contractUri: "moreflow://operations/studio.videos.list/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.list/output-schema",
    get errors() {
      return declaredErrors("studio.videos.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "studio.videos.narration.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioVideosNarrationGet",
    contractUri: "moreflow://operations/studio.videos.narration.get/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.narration.get/output-schema",
    get errors() {
      return declaredErrors("studio.videos.narration.get", [22,25,16,0,2,3,4,7,8,9,10,11,2041,2052]);
    }
  },
  "studio.videos.narration.script.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosNarrationScriptUpdate",
    contractUri: "moreflow://operations/studio.videos.narration.script.update/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.narration.script.update/output-schema",
    get errors() {
      return declaredErrors("studio.videos.narration.script.update", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,2041,2047,2053,2054,2055,2056,2057,2058,2059,1973]);
    }
  },
  "studio.videos.narration.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosNarrationUpdate",
    contractUri: "moreflow://operations/studio.videos.narration.update/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.narration.update/output-schema",
    get errors() {
      return declaredErrors("studio.videos.narration.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2041,2060,2061,2062,2046,2047,2063,2064,2031]);
    }
  },
  "studio.videos.scenes.narration.retry": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosScenesNarrationRetry",
    contractUri: "moreflow://operations/studio.videos.scenes.narration.retry/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.scenes.narration.retry/output-schema",
    get errors() {
      return declaredErrors("studio.videos.scenes.narration.retry", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2065,2066,2046,2047]);
    }
  },
  "studio.videos.scenes.retry": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosScenesRetry",
    contractUri: "moreflow://operations/studio.videos.scenes.retry/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.scenes.retry/output-schema",
    get errors() {
      return declaredErrors("studio.videos.scenes.retry", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2065,2067,2046,2047]);
    }
  },
  "studio.videos.takes.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosTakesDelete",
    contractUri: "moreflow://operations/studio.videos.takes.delete/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.takes.delete/output-schema",
    get errors() {
      return declaredErrors("studio.videos.takes.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2068,2069]);
    }
  },
  "studio.videos.takes.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioVideosTakesList",
    contractUri: "moreflow://operations/studio.videos.takes.list/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.takes.list/output-schema",
    get errors() {
      return declaredErrors("studio.videos.takes.list", [22,25,16,0,2,3,4,7,8,9,10,11,1938]);
    }
  },
  "studio.videos.takes.outcome.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosTakesOutcomeUpdate",
    contractUri: "moreflow://operations/studio.videos.takes.outcome.update/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.takes.outcome.update/output-schema",
    get errors() {
      return declaredErrors("studio.videos.takes.outcome.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2070,2071]);
    }
  },
  "studio.videos.takes.restore": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosTakesRestore",
    contractUri: "moreflow://operations/studio.videos.takes.restore/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.takes.restore/output-schema",
    get errors() {
      return declaredErrors("studio.videos.takes.restore", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2069,2072,2032]);
    }
  },
  "studio.videos.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosUpdate",
    contractUri: "moreflow://operations/studio.videos.update/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.update/output-schema",
    get errors() {
      return declaredErrors("studio.videos.update", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,1974,2073,2074,1973]);
    }
  },
  "studio.videos.versions.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosVersionsCreate",
    contractUri: "moreflow://operations/studio.videos.versions.create/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.versions.create/output-schema",
    get errors() {
      return declaredErrors("studio.videos.versions.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1974,2075,2032]);
    }
  },
  "studio.videos.versions.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "studioVideosVersionsGet",
    contractUri: "moreflow://operations/studio.videos.versions.get/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.versions.get/output-schema",
    get errors() {
      return declaredErrors("studio.videos.versions.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "studio.videos.versions.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "studioVideosVersionsList",
    contractUri: "moreflow://operations/studio.videos.versions.list/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.versions.list/output-schema",
    get errors() {
      return declaredErrors("studio.videos.versions.list", [22,25,16,0,2,3,4,7,8,9,10,11,1938]);
    }
  },
  "studio.videos.versions.rollback": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "studioVideosVersionsRollback",
    contractUri: "moreflow://operations/studio.videos.versions.rollback/contract",
    outputSchemaUri: "moreflow://operations/studio.videos.versions.rollback/output-schema",
    get errors() {
      return declaredErrors("studio.videos.versions.rollback", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,2076,2040]);
    }
  },
};

/** `client.studio` and `createStudioClient()`: methods named without the `studio` prefix. */
export interface StudioModuleClient {
  /**
   * Propose a Studio ad brief.
   *
   * Returns { brief, missingFields, removedClaims } without saving anything. brief.proof is always
   * empty and brief.offer.priceText always null: the user supplies proof (testimonials, numbers,
   * results) and price, and missingFields lists them with any field left empty. Sentences whose
   * numbers, prices or results the website, offerHint, project or company context do not state are
   * dropped and listed in removedClaims. The landing URL is the website as fetched; the brand kit is
   * the project brand. Edit the brief, then write a script with studio.ads.scripts.generate {
   * formatId, brief }. Fails with STUDIO_WEBSITE_UNREACHABLE (recovery: offerHint),
   * AI_QUOTA_EXCEEDED or AI_UNAVAILABLE.
   *
   * Operation `studio.ads.briefs.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for drafting an ad brief. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The AI drafting service is temporarily unavailable; retry later or write the
   *   brief yourself. Recovery: `operations.discovery.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_WEBSITE_UNREACHABLE`: The website could not be read; describe the offer in offerHint
   *   instead. Recovery: `studio.ads.briefs.propose`.
   *
   * @example Brief from a website
   * ```ts
   * await moreflow.studio.adsBriefsPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   websiteUrl: "https://example.com",
   *   language: "de"
   * });
   * ```
   *
   * @example Brief from an offer description
   * ```ts
   * await moreflow.studio.adsBriefsPropose({
   *   offerHint: "MPU-Infoabend: free evening on how the MPU works",
   *   language: "en"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsBriefsPropose(
    input?: StudioContractMap["studio.ads.briefs.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.briefs.propose"]['output']>;

  /**
   * Read an ad's placements.
   *
   * Returns { id, videoId, versionId, placements }. Each placement has its status, its newest
   * export, the QC verdict of that export and capabilities: canShow, canDownload and canPublish are
   * true only once the QC run passed (studio.posts.create refuses an ad export that has not passed
   * with STUDIO_AD_QC_NOT_PASSED); canExport means studio.exports.start { placement } renders it.
   * recovery names the next step for a placement that failed. A version without an ad layout has no
   * placements. Fails with STUDIO_VIDEO_NOT_FOUND or STUDIO_VERSION_NOT_FOUND.
   *
   * Operation `studio.ads.delivery.get` (query, stable, contract v1).
   *
   * @example Placements of the current version
   * ```ts
   * await moreflow.studio.adsDeliveryGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsDeliveryGet(
    input: StudioContractMap["studio.ads.delivery.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.delivery.get"]['output']>;

  /**
   * Read a Studio ad format.
   *
   * Returns one entry of studio.ads.formats.list. testimonial_style requires testimonial proof in
   * the brief and shows a disclosure label, because a synthetic presenter retells the customer's
   * words.
   *
   * Operation `studio.ads.formats.get` (query, stable, contract v1).
   *
   * @example Myth vs fact
   * ```ts
   * await moreflow.studio.adsFormatsGet({
   *   formatId: "myth_vs_fact"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsFormatsGet(
    input: StudioContractMap["studio.ads.formats.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.formats.get"]['output']>;

  /**
   * List Studio ad formats.
   *
   * Returns { items, nextCursor } with one entry per format: id, name { de, en }, purpose { de, en
   * }, durationSeconds, aspectRatio, requiresProof (the proof kind the brief must hold, or null),
   * disclosure (the label a dramatised format shows, or null) and beats [{ role, startSeconds,
   * endSeconds, maxWords, guidance }] in the fixed order hook (0–2 s, at most 6 words), problem,
   * proof, offer, cta. Write an ad in a format with studio.ads.scripts.generate { formatId, brief }.
   *
   * Operation `studio.ads.formats.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.formats.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.formats.list`.
   *
   * @example All ad formats
   * ```ts
   * await moreflow.studio.adsFormatsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsFormatsList(
    input?: StudioContractMap["studio.ads.formats.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.formats.list"]['output']>;

  /**
   * Propose ad hooks.
   *
   * Returns { videoId, language, formatId, hooks [{ hook, wordCount }], rejected [{ hook, reason,
   * message }] } without saving anything. hooks holds up to count (default 6) distinct hooks, each
   * checked like a script hook against the ad brief (at most 6 words, every number, price, result or
   * quote backed by the brief), none the ad, an earlier variant of it or exclude already says.
   * rejected lists model proposals the rules refused. The model sees the brief, the format, the
   * project's latest research hooks and winningHooks (pass the top variants of earlier batches with
   * their metrics). Quote the chosen hooks with studio.ads.variants.estimate { videoId, hooks }.
   * Fails with STUDIO_AD_BASE_NOT_AN_AD, AI_QUOTA_EXCEEDED or AI_UNAVAILABLE (also when no hook
   * passed; details.rejected).
   *
   * Operation `studio.ads.hooks.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for proposing hooks. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The hook proposer is unavailable, or none of its hooks passed the rules
   *   (details.rejected); retry later or write the hooks yourself. Recovery:
   *   `studio.ads.hooks.propose`.
   * - `STUDIO_AD_BASE_NOT_AN_AD`: The video was not created from an ad. Recovery:
   *   `studio.videos.create`.
   *
   * @example Six hooks for an ad
   * ```ts
   * await moreflow.studio.adsHooksPropose({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @example Hooks after a tested batch
   * ```ts
   * await moreflow.studio.adsHooksPropose({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   count: 6,
   *   exclude: [
   *     "Angst vor der MPU?"
   *   ],
   *   winningHooks: [
   *     {
   *       variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *       hook: "MPU nicht bestanden?",
   *       formatId: "myth_vs_fact",
   *       presenterId: "presenter_anna",
   *       language: "de",
   *       metrics: {
   *         impressions: 12000,
   *         spendCents: 18000,
   *         currency: "EUR",
   *         ctr: 0.018,
   *         hookRate: 0.41,
   *         cplCents: 1500,
   *         leads: 12,
   *         dealsWon: 2
   *       }
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsHooksPropose(
    input: StudioContractMap["studio.ads.hooks.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.hooks.propose"]['output']>;

  /**
   * Read an ad QC verdict.
   *
   * Every ad export (studio.exports.start with a version that has an ad layout) is checked after it
   * renders. Show the variant only when status is passed. A failing scene is generated again once
   * automatically (status regenerating, then the new ad export is checked); recovery says what to do
   * when it still fails. Fails with STUDIO_EXPORT_NOT_FOUND (recovery studio.exports.list) and
   * STUDIO_AD_QC_NOT_FOUND for an export without a run (recovery studio.exports.get).
   *
   * Operation `studio.ads.qc.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_EXPORT_NOT_FOUND`: The export does not exist on this account. Recovery:
   *   `studio.exports.list`.
   * - `STUDIO_AD_QC_NOT_FOUND`: The export has no QC run: it is not an ad export, or it is still
   *   rendering. Recovery: `studio.exports.get`.
   *
   * @example Read the verdict of an ad export
   * ```ts
   * await moreflow.studio.adsQcGet({
   *   exportId: "3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsQcGet(
    input: StudioContractMap["studio.ads.qc.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.qc.get"]['output']>;

  /**
   * List ad QC verdicts.
   *
   * Returns { items, nextCursor }, newest first. Each item is the verdict of one ad export (one
   * placement of one version), as studio.ads.qc.get returns it.
   *
   * Operation `studio.ads.qc.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.qc.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.qc.list`.
   *
   * @example Verdicts of a video
   * ```ts
   * await moreflow.studio.adsQcList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsQcList(
    input: StudioContractMap["studio.ads.qc.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.qc.list"]['output']>;

  /**
   * Write a Studio ad script.
   *
   * Returns { script }: formatId, language, hook (the headline, at most 6 words, said as the first
   * beat within 2 s), beats [{ role, startSeconds, endSeconds, spokenText }] in the format's order
   * and timing, offer { name, priceText }, callToAction and landingUrl from the brief, setting (the
   * one place the ad is filmed in, English), disclosure (the label of a dramatised format, else
   * null) and durationSeconds. A draft that breaks a rule is redrafted once; one that still does
   * fails with STUDIO_AD_SCRIPT_INVALID and details.issues [{ kind, beat, text, message }] (kinds
   * include unsupported_claim, hook_too_long, cta_missing_offer). testimonial_style without
   * testimonial proof fails with STUDIO_AD_PROOF_REQUIRED. Pass hook to keep a fixed hook (a hook
   * variant). Create the ad video with studio.videos.create { ad: { brief, script } }.
   *
   * Operation `studio.ads.scripts.generate` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for writing an ad script. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The script writer is temporarily unavailable; retry later. Recovery:
   *   `operations.discovery.get`.
   * - `STUDIO_AD_PROOF_REQUIRED`: The format needs proof the brief does not hold (testimonial_style
   *   needs a testimonial in brief.proof). Recovery: `studio.ads.scripts.generate`.
   * - `STUDIO_AD_SCRIPT_INVALID`: The script breaks a rule after a redraft, or the fixed hook does:
   *   details.issues names each (a claim the brief does not back, a hook over 6 words, a call to
   *   action without the offer). Recovery: `studio.ads.scripts.generate`.
   *
   * @example Myth vs fact ad
   * ```ts
   * await moreflow.studio.adsScriptsGenerate({
   *   formatId: "myth_vs_fact",
   *   brief: {
   *     language: "de",
   *     offer: {
   *       name: "MPU-Infoabend",
   *       description: "Ein kostenloser Abend, an dem du erfährst, wie die MPU abläuft und wie du dich vorbereitest.",
   *       priceText: null
   *     },
   *     audience: "Autofahrer, die ihren Führerschein verloren haben und vor der MPU stehen.",
   *     mainPain: "Angst, bei der MPU durchzufallen.",
   *     objections: [
   *       "Eine Vorbereitung ist zu teuer."
   *     ],
   *     proof: [
   *       {
   *         kind: "testimonial",
   *         text: "Nach dem Infoabend wusste ich endlich, was mich erwartet.",
   *         source: "Jonas"
   *       }
   *     ],
   *     callToAction: "Jetzt Platz sichern",
   *     landingUrl: "https://example.com/infoabend",
   *     brandKit: {
   *       logoAssetId: null,
   *       primaryColor: "#0055ff",
   *       secondaryColor: null
   *     }
   *   }
   * });
   * ```
   *
   * @example Ad with a fixed hook
   * ```ts
   * await moreflow.studio.adsScriptsGenerate({
   *   formatId: "problem_solution",
   *   brief: {
   *     language: "de",
   *     offer: {
   *       name: "MPU-Infoabend",
   *       description: "Ein kostenloser Abend, an dem du erfährst, wie die MPU abläuft und wie du dich vorbereitest.",
   *       priceText: null
   *     },
   *     audience: "Autofahrer, die ihren Führerschein verloren haben und vor der MPU stehen.",
   *     mainPain: "Angst, bei der MPU durchzufallen.",
   *     objections: [
   *       "Eine Vorbereitung ist zu teuer."
   *     ],
   *     proof: [
   *       {
   *         kind: "testimonial",
   *         text: "Nach dem Infoabend wusste ich endlich, was mich erwartet.",
   *         source: "Jonas"
   *       }
   *     ],
   *     callToAction: "Jetzt Platz sichern",
   *     landingUrl: "https://example.com/infoabend",
   *     brandKit: {
   *       logoAssetId: null,
   *       primaryColor: "#0055ff",
   *       secondaryColor: null
   *     }
   *   },
   *   hook: "Angst vor der MPU?"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsScriptsGenerate(
    input: StudioContractMap["studio.ads.scripts.generate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.scripts.generate"]['output']>;

  /**
   * Create ad hook variants.
   *
   * Returns { batchId, baseVideoId, totalCents, currency, variants }. variants starts with the
   * control: the base ad itself (control: true, position 0, videoId = baseVideoId), registered with
   * its own variant id by the first batch made from it, which every export of the base carries as
   * adVariantId from then on, so it is published and attributed like the hook variants. Each variant
   * has a stable id (the key for publishing and performance attribution; every export of its video
   * carries it as adVariantId), its own ad video (videoId) and its start: started (generationId),
   * waiting_for_body (a variant of another presenter starts once that presenter's first variant
   * generated the body) or refused (code, recovery studio.generations.estimate on its video).
   * Generated variants export the vertical placement and run the ad QC gate on their own; read them
   * with studio.ads.variants.get and show or publish a placement only once its QC passed. Fails with
   * STUDIO_COST_CONFIRMATION_REQUIRED without confirmed: true (recovery: the same call confirmed),
   * STUDIO_ESTIMATE_CHANGED when the batch costs more than expectedTotalCents (recovery
   * studio.ads.variants.estimate), and the quote's failures, among them STUDIO_AD_QC_NOT_PASSED for
   * a base whose ad QC has not passed.
   *
   * Operation `studio.ads.variants.create` (mutation, stable, contract v1).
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
   * - `STUDIO_COST_CONFIRMATION_REQUIRED`: confirmed is not true. Recovery:
   *   `studio.ads.variants.create`.
   * - `STUDIO_ESTIMATE_CHANGED`: The batch now costs more than expectedTotalCents. Recovery:
   *   `studio.ads.variants.estimate`.
   * - `STUDIO_AD_BASE_NOT_AN_AD`: The video was not created from an ad. Recovery:
   *   `studio.videos.create`.
   * - `STUDIO_AD_BASE_NOT_GENERATED`: The ad has no generated current version whose body the variants
   *   could reuse. Recovery: `studio.generations.estimate`.
   * - `STUDIO_AD_QC_NOT_PASSED`: The newest ad QC run of the base ad's current version has not passed:
   *   every variant would reuse its body. recovery names the step: retake the failing scene
   *   (studio.videos.scenes.retry), wait for the check or regeneration, or export the version.
   *   Recovery: `studio.ads.delivery.get`.
   * - `STUDIO_AD_SCRIPT_INVALID`: A hook breaks a script rule; details.issues names each with its
   *   hookIndex. Recovery: `studio.ads.variants.estimate`.
   * - `STUDIO_PROJECT_ARCHIVED`: The ad's project is archived. Recovery: `studio.projects.unarchive`.
   *
   * @example Create six hook variants
   * ```ts
   * await moreflow.studio.adsVariantsCreate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   hooks: [
   *     "Angst vor der MPU?",
   *     "MPU nicht bestanden?",
   *     "So klappt deine MPU.",
   *     "Was die MPU wirklich prüft",
   *     "Dein Führerschein zurück",
   *     "MPU ohne Panik"
   *   ],
   *   expectedTotalCents: 900,
   *   confirmed: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsCreate(
    input: StudioContractMap["studio.ads.variants.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.create"]['output']>;

  /**
   * Map an ad variant to platform creatives.
   *
   * Returns { variantId, videoId, platform, hook, aiDisclosure, trackingTag, landingPageUrl,
   * creatives }. Each creative is one placement the platform takes (meta_ads: vertical 9:16 for
   * Reels and Stories, feed 4:5, square 1:1 optional; tiktok_ads: vertical 9:16 only) with its
   * export, cover still, positions for the ad set or ad group, name, headline and text, and steps:
   * upload the export, upload the cover, create the creative and the paused ad (marketing.metaAds.*
   * or marketing.tiktokAds.*), then record the ad with studio.ads.variants.publications.create. Only
   * a placement whose ad QC passed is publishable (steps empty and recovery set otherwise).
   * aiDisclosure says how the AI label reaches the viewer: TikTok aigcDisclosure true, Meta a line
   * in the primary text (Meta has no API field for third-party AI media). The landing URL carries
   * utm_content trackingTag, which attributes website leads to the variant. Fails with
   * STUDIO_AD_VARIANT_NOT_FOUND.
   *
   * Operation `studio.ads.variants.creativePlan.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this id on the account. Recovery:
   *   `studio.ads.variants.list`.
   *
   * @example Publish a variant on Meta
   * ```ts
   * await moreflow.studio.adsVariantsCreativePlanGet({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *   platform: "meta_ads"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsCreativePlanGet(
    input: StudioContractMap["studio.ads.variants.creativePlan.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.creativePlan.get"]['output']>;

  /**
   * Quote ad hook variants.
   *
   * Stateless: studio.ads.variants.create recomputes it. Returns { videoId, versionId, control,
   * variants, totalCents, fullGenerationCents, withoutReuseCents, currency, pricingVersion,
   * confirmationRequired: true }. control is the base ad itself, the variant at position 0 the hook
   * variants are measured against (registered at no cost by create; its own hook given again makes
   * no new variant). Each variant (every hook with every presenter, the base ad's presenter first,
   * positions from 1) lists its scenes: the hook scene (hook and problem beats) is generated, the
   * body scenes reuse the base ad's takes at no cost. A presenter other than the base's generates
   * its body once, in its first variant (body own); its other variants reuse that (body variant).
   * Prices follow the ad's quality and video model as studio.generations.estimate would. Fails with
   * STUDIO_AD_BASE_NOT_AN_AD, STUDIO_AD_BASE_NOT_GENERATED (recovery studio.generations.estimate),
   * STUDIO_AD_QC_NOT_PASSED when the newest ad QC run of the base's current version has not passed
   * (recovery: retake the failing scene with studio.videos.scenes.retry, wait for the check, or
   * export the version), STUDIO_AD_SCRIPT_INVALID for a hook that breaks a script rule,
   * VALIDATION_ERROR for a repeated hook or a presenter who cannot speak the ad (recovery
   * studio.presenters.list).
   *
   * Operation `studio.ads.variants.estimate` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_BASE_NOT_AN_AD`: The video was not created from an ad. Recovery:
   *   `studio.videos.create`.
   * - `STUDIO_AD_BASE_NOT_GENERATED`: The ad has no generated current version whose body the variants
   *   could reuse. Recovery: `studio.generations.estimate`.
   * - `STUDIO_AD_QC_NOT_PASSED`: The newest ad QC run of the base ad's current version has not passed:
   *   every variant would reuse its body. recovery names the step: retake the failing scene
   *   (studio.videos.scenes.retry), wait for the check or regeneration, or export the version.
   *   Recovery: `studio.ads.delivery.get`.
   * - `STUDIO_AD_SCRIPT_INVALID`: A hook breaks a script rule (over 6 words, a claim the brief does
   *   not back); details.issues names each with its hookIndex. Recovery:
   *   `studio.ads.variants.estimate`.
   *
   * @example Quote six hooks
   * ```ts
   * await moreflow.studio.adsVariantsEstimate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   hooks: [
   *     "Angst vor der MPU?",
   *     "MPU nicht bestanden?",
   *     "So klappt deine MPU.",
   *     "Was die MPU wirklich prüft",
   *     "Dein Führerschein zurück",
   *     "MPU ohne Panik"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsEstimate(
    input: StudioContractMap["studio.ads.variants.estimate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.estimate"]['output']>;

  /**
   * Read an ad variant.
   *
   * Returns the variant as studio.ads.variants.list does, plus placements: the placements of its
   * video's current version, as studio.ads.delivery.get returns them (empty before its first
   * generation). Only a placement whose QC passed may be shown, downloaded or published. Fails with
   * STUDIO_AD_VARIANT_NOT_FOUND (recovery studio.ads.variants.list).
   *
   * Operation `studio.ads.variants.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this id on the account. Recovery:
   *   `studio.ads.variants.list`.
   *
   * @example Read a variant
   * ```ts
   * await moreflow.studio.adsVariantsGet({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsGet(
    input: StudioContractMap["studio.ads.variants.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.get"]['output']>;

  /**
   * Run an ad variant as a paused ad.
   *
   * Runs the steps studio.ads.variants.creativePlan.get lists for the placement, in order: Meta
   * uploads the export and its cover, creates the creative with the AI label in the primary text and
   * the tagged landing URL (pageId), and creates the PAUSED ad (adSetId); TikTok uploads both and
   * creates the DISABLE ad with aigcDisclosure (adGroupId, identityType, identityId). Then records
   * the ad on the variant (studio.ads.variants.publications.create). Returns { publication,
   * adStatus, activation }: nothing delivers or spends until activation runs, which is a separate
   * approval. Only a placement whose ad QC passed runs (STUDIO_AD_QC_NOT_PASSED). A failed step
   * returns that error unchanged; an asset or creative it already made stays unused in the ad
   * account. Fails with STUDIO_AD_VARIANT_NOT_FOUND, STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM,
   * STUDIO_AD_LANDING_URL_REQUIRED, STUDIO_AD_COVER_MISSING or ad-platform errors (e.g. not
   * connected).
   *
   * Operation `studio.ads.variants.launches.create` (mutation, beta, contract v1).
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
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this id on the account. Recovery:
   *   `studio.ads.variants.list`.
   * - `STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM`: The platform does not take the placement (TikTok takes
   *   9:16 only). Recovery: `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_QC_NOT_PASSED`: The placement's export has not passed its ad QC run. Recovery:
   *   `studio.ads.variants.get`.
   * - `STUDIO_AD_LANDING_URL_REQUIRED`: Neither the input nor the ad brief has a landing URL.
   *   Recovery: `studio.ads.variants.launches.create`.
   * - `STUDIO_AD_COVER_MISSING`: The variant has no hook still to upload as the video cover. Recovery:
   *   `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_PUBLISH_STEP_INCOMPLETE`: A publishing step did not return the id the next one needs.
   *   Recovery: `studio.ads.variants.creativePlan.get`.
   * - `OPERATION_UNAVAILABLE`: A required publishing step operation is not registered in this runtime.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Run the 9:16 placement on Meta
   * ```ts
   * await moreflow.studio.adsVariantsLaunchesCreate({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *   platform: "meta_ads",
   *   placement: "vertical",
   *   adSetId: "120210987654321098",
   *   pageId: "109876543210987"
   * });
   * ```
   *
   * @example Run it on TikTok
   * ```ts
   * await moreflow.studio.adsVariantsLaunchesCreate({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *   platform: "tiktok_ads",
   *   placement: "vertical",
   *   adGroupId: "1798765432109876543",
   *   identityType: "TT_USER",
   *   identityId: "7312345678901234567"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsLaunchesCreate(
    input: StudioContractMap["studio.ads.variants.launches.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.launches.create"]['output']>;

  /**
   * List ad variants.
   *
   * Give exactly one of batchId (every variant of the batch by position, its control first, one
   * page) or videoId (the variants made from that base ad, newest first, paged with cursor, with the
   * base ad's own control among them). Returns { items, nextCursor }; control: true marks the base
   * ad. Read a variant's placements and QC verdicts with studio.ads.variants.get.
   *
   * Operation `studio.ads.variants.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.variants.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.variants.list`.
   *
   * @example Variants of a batch
   * ```ts
   * await moreflow.studio.adsVariantsList({
   *   batchId: "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f"
   * });
   * ```
   *
   * @example Variants of an ad
   * ```ts
   * await moreflow.studio.adsVariantsList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsList(
    input?: StudioContractMap["studio.ads.variants.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.list"]['output']>;

  /**
   * Read ad variant performance.
   *
   * Give exactly one of variantId, batchId or videoId (the base ad), and the window (at most 365
   * days). Returns { startDate, endDate, platforms, attribution, variants }. Each variant lists its
   * recorded ads (studio.ads.variants.publications.create) with their provider metrics and the
   * summed metrics: impressions, clicks, spendCents, ctr, hookViews and hookRate (Meta reports
   * 3-second video plays; TikTok has no 3-second count and reports 2-second views), platformLeads
   * (Meta lead actions; TikTok reports none), and from the CRM: leads (distinct clients whose touch
   * in the window came from the variant's ad ids or its utm_content tag), dealsCreated and dealsWon
   * (deals credited to those touches, won to date), wonValue per currency, cplCents and
   * costPerWonDealCents. A platform that is not connected is reported unavailable with its recovery;
   * its ads have null metrics. Fails with STUDIO_AD_VARIANT_NOT_FOUND.
   *
   * Operation `studio.ads.variants.performance.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this variantId on the account. Recovery:
   *   `studio.ads.variants.list`.
   *
   * @example A batch in October
   * ```ts
   * await moreflow.studio.adsVariantsPerformanceGet({
   *   batchId: "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsPerformanceGet(
    input: StudioContractMap["studio.ads.variants.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.performance.get"]['output']>;

  /**
   * Record a published ad of a variant.
   *
   * The last step of studio.ads.variants.creativePlan.get: pass the variant, the export the creative
   * was made from, the platform, and the ad id returned when creating the ad in the moreflow web app
   * (Meta: also the creative id). Returns the publication. One provider ad shows one variant:
   * recording an ad again replaces its link. The export must be a placement export of the variant
   * that passed ad QC (STUDIO_AD_QC_NOT_PASSED otherwise) and a placement the platform takes
   * (STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM: TikTok takes 9:16 only). Fails with
   * STUDIO_AD_VARIANT_NOT_FOUND, STUDIO_EXPORT_NOT_FOUND or STUDIO_AD_EXPORT_NOT_OF_VARIANT.
   *
   * Operation `studio.ads.variants.publications.create` (mutation, stable, contract v1).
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
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this id on the account. Recovery:
   *   `studio.ads.variants.list`.
   * - `STUDIO_EXPORT_NOT_FOUND`: The export does not exist on this account. Recovery:
   *   `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_EXPORT_NOT_OF_VARIANT`: The export is not a placement export of the variant's video.
   *   Recovery: `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM`: The platform does not take the export's placement (TikTok
   *   takes 9:16 only). Recovery: `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_QC_NOT_PASSED`: The export has not passed its ad QC run. Recovery:
   *   `studio.ads.delivery.get`.
   *
   * @example Record a paused Meta ad
   * ```ts
   * await moreflow.studio.adsVariantsPublicationsCreate({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *   exportId: "2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e",
   *   platform: "meta_ads",
   *   adId: "120210000000001",
   *   creativeId: "120210000000002",
   *   providerAccountId: "act_123456789"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsPublicationsCreate(
    input: StudioContractMap["studio.ads.variants.publications.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.publications.create"]['output']>;

  /**
   * Read the spoken content of a published ad.
   *
   * Looks up the publication Studio recorded for the platform and ad id and returns it with the
   * variant's hook and the spoken text of the exported video version. NOT_FOUND when Studio did not
   * publish that ad (it was made elsewhere).
   *
   * Operation `studio.ads.variants.publications.creative.get` (query, beta, contract v1).
   *
   * @example A TikTok ad's hook
   * ```ts
   * await moreflow.studio.adsVariantsPublicationsCreativeGet({
   *   platform: "tiktok_ads",
   *   adId: "1798765432109876543"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsPublicationsCreativeGet(
    input: StudioContractMap["studio.ads.variants.publications.creative.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.publications.creative.get"]['output']>;

  /**
   * List the published ads of variants.
   *
   * Give exactly one of variantId or batchId. Returns { items, nextCursor } oldest first: each a
   * provider ad (platform, adId, Meta creativeId) with the variant, export and placement it shows.
   * Read their performance with studio.ads.variants.performance.get.
   *
   * Operation `studio.ads.variants.publications.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.variants.publications.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.variants.publications.list`.
   *
   * @example Ads of a variant
   * ```ts
   * await moreflow.studio.adsVariantsPublicationsList({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsPublicationsList(
    input?: StudioContractMap["studio.ads.variants.publications.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.publications.list"]['output']>;

  /**
   * List winning ad variants.
   *
   * Give batchId or videoId (the base ad), or neither for the account's most recently published
   * variants (up to 50). Measures them as studio.ads.variants.performance.get does over the window,
   * leaves out variants under minImpressions, and ranks by rankBy (default leads; ties by deals won,
   * leads, CPL, hook rate, CTR). Returns { items, nextCursor }: each item is { variantId, hook,
   * formatId, presenterId, language, metrics: { impressions, spendCents, currency, ctr, hookRate,
   * cplCents, leads, dealsWon }, incompleteSources }: pass items unchanged as winningHooks to
   * studio.ads.hooks.propose for the next batch's hooks.
   *
   * Operation `studio.ads.variants.winners.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.variants.winners.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.variants.winners.list`.
   *
   * @example Winners of an ad
   * ```ts
   * await moreflow.studio.adsVariantsWinnersList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31"
   * });
   * ```
   *
   * @example Account-wide by hook rate
   * ```ts
   * await moreflow.studio.adsVariantsWinnersList({
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   rankBy: "hook_rate",
   *   limit: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsVariantsWinnersList(
    input: StudioContractMap["studio.ads.variants.winners.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.winners.list"]['output']>;

  /**
   * Archive a Studio character.
   *
   * Archiving an archived character returns it unchanged. Unarchive it with
   * studio.characters.unarchive.
   *
   * Operation `studio.characters.archive` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_CHARACTER_NAME_TAKEN`: Another active character already uses this name; choose a
   *   different name or unarchive is blocked. Recovery: `studio.characters.list`.
   *
   * @example Archive a character
   * ```ts
   * await moreflow.studio.charactersArchive({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersArchive(
    input: StudioContractMap["studio.characters.archive"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.archive"]['output']>;

  /**
   * Read a character capture plan.
   *
   * Slots: photo_front (30 points), photo_three_quarter (15), photo_profile (15), and clip (20); a
   * good reference earns the full weight, a usable one half. A reviewed or proposed look profile
   * adds 10 and a verified likeness 10. nextAction names the operation and arguments of the next
   * capture step.
   *
   * Operation `studio.characters.capturePlan.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_CHARACTER_NOT_FOUND`: The Studio character does not exist on this account. Recovery:
   *   `studio.characters.list`.
   *
   * @example Capture plan in German
   * ```ts
   * await moreflow.studio.charactersCapturePlanGet({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8",
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersCapturePlanGet(
    input: StudioContractMap["studio.characters.capturePlan.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.capturePlan.get"]['output']>;

  /**
   * Create a Studio character.
   *
   * Creates an active character shared by every project of the account. A name an active character
   * already uses fails with STUDIO_CHARACTER_NAME_TAKEN (recovery studio.characters.update on the
   * holder). Add references and verify the likeness afterwards.
   *
   * Operation `studio.characters.create` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NAME_TAKEN`: Another active character already uses this name; choose a
   *   different name or unarchive is blocked. Recovery: `studio.characters.list`.
   *
   * @example Create the founder character
   * ```ts
   * await moreflow.studio.charactersCreate({
   *   name: "Mia",
   *   description: "Founder of the bakery, early thirties, warm and direct."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersCreate(
    input: StudioContractMap["studio.characters.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.create"]['output']>;

  /**
   * Delete a Studio character.
   *
   * Erases the provider likeness first. While the provider erasure is still running it fails with
   * STUDIO_LIKENESS_ERASURE_PENDING (retryable). Then deletes the character with its references,
   * likeness record, project links and reference files.
   *
   * Operation `studio.characters.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_LIKENESS_ERASURE_PENDING`: The verified likeness is still being erased with the
   *   provider; retry the delete shortly. Recovery: `studio.characters.get`.
   *
   * @example Delete a character
   * ```ts
   * await moreflow.studio.charactersDelete({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersDelete(
    input: StudioContractMap["studio.characters.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.delete"]['output']>;

  /**
   * Read a Studio character.
   *
   * Returns the character with its look profile, references and public likeness status. Fails with
   * STUDIO_CHARACTER_NOT_FOUND (recovery studio.characters.list).
   *
   * Operation `studio.characters.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   *
   * @example Read a character
   * ```ts
   * await moreflow.studio.charactersGet({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersGet(
    input: StudioContractMap["studio.characters.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.get"]['output']>;

  /**
   * List Studio characters.
   *
   * Returns { items, nextCursor }, newest first. Characters are shared across projects; projectId
   * keeps only those linked to that project. Each item has its look profile, reference photos and
   * clip, the public likeness status and canManage.
   *
   * Operation `studio.characters.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.characters.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.characters.list`.
   *
   * @example List active characters
   * ```ts
   * await moreflow.studio.charactersList({
   *   status: "active",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersList(
    input?: StudioContractMap["studio.characters.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.list"]['output']>;

  /**
   * Generate a character look profile.
   *
   * Stores the proposal with reviewed: false and the next version; saving it through
   * studio.characters.update marks it reviewed. Without a usable photo it fails with
   * STUDIO_REFERENCES_REQUIRED (check studio.characters.capturePlan.get or upload reference photos
   * in the moreflow app).
   *
   * Operation `studio.characters.lookProfile.generations.create` (mutation, beta, contract v1).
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
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: The Studio AI provider is not configured in this runtime.
   *   Recovery: `operations.discovery.get`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: The Studio character does not exist on this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_CHARACTER_ARCHIVED`: The Studio character is archived and cannot generate a look
   *   profile. Recovery: `studio.characters.get`.
   * - `STUDIO_REFERENCES_REQUIRED`: The character has no usable reference photos to derive a look
   *   profile from. Recovery: `studio.characters.capturePlan.get`.
   * - `AI_QUOTA_EXCEEDED`: The account has insufficient AI credits to generate a look profile.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Generate a look profile
   * ```ts
   * await moreflow.studio.charactersLookProfileGenerationsCreate({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersLookProfileGenerationsCreate(
    input: StudioContractMap["studio.characters.lookProfile.generations.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.lookProfile.generations.create"]['output']>;

  /**
   * Delete a character reference.
   *
   * A removed primary hands the primary flag to the oldest remaining reference. Any provider
   * likeness photo made from it stays until deleted separately in the moreflow app.
   *
   * Operation `studio.characters.references.delete` (mutation, beta, contract v1).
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
   * - `AI_QUOTA_EXCEEDED`: The account has insufficient AI credits to complete the operation.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Delete a reference
   * ```ts
   * await moreflow.studio.charactersReferencesDelete({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8",
   *   referenceId: "7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersReferencesDelete(
    input: StudioContractMap["studio.characters.references.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.references.delete"]['output']>;

  /**
   * Update a character reference.
   *
   * Generation leads with the primary reference. Fails with STUDIO_REFERENCE_NOT_FOUND (recovery
   * studio.characters.get).
   *
   * Operation `studio.characters.references.update` (mutation, beta, contract v1).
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
   * - `AI_QUOTA_EXCEEDED`: The account has insufficient AI credits to complete the operation.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Make a reference primary
   * ```ts
   * await moreflow.studio.charactersReferencesUpdate({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8",
   *   referenceId: "7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   primary: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersReferencesUpdate(
    input: StudioContractMap["studio.characters.references.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.references.update"]['output']>;

  /**
   * Unarchive a Studio character.
   *
   * Unarchiving an active character returns it unchanged. When an active character already has the
   * same name it fails with STUDIO_CHARACTER_NAME_TAKEN (recovery studio.characters.update).
   *
   * Operation `studio.characters.unarchive` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_CHARACTER_NAME_TAKEN`: Another active character already uses this name; choose a
   *   different name or unarchive is blocked. Recovery: `studio.characters.list`.
   *
   * @example Unarchive a character
   * ```ts
   * await moreflow.studio.charactersUnarchive({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersUnarchive(
    input: StudioContractMap["studio.characters.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.unarchive"]['output']>;

  /**
   * Update a Studio character.
   *
   * Only the given fields change. A saved lookProfile becomes reviewed with the next version; null
   * clears it. A name another active character uses fails with STUDIO_CHARACTER_NAME_TAKEN.
   *
   * Operation `studio.characters.update` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_CHARACTER_NAME_TAKEN`: Another active character already uses this name; choose a
   *   different name or unarchive is blocked. Recovery: `studio.characters.list`.
   *
   * @example Rename a character
   * ```ts
   * await moreflow.studio.charactersUpdate({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8",
   *   name: "Mia Baker"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  charactersUpdate(
    input: StudioContractMap["studio.characters.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.update"]['output']>;

  /**
   * Cancel an export.
   *
   * Returns the export as cancelled. Fails with STUDIO_EXPORT_NOT_CANCELLABLE once it ended
   * (recovery studio.exports.get).
   *
   * Operation `studio.exports.cancel` (mutation, stable, contract v1).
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
   * @example Cancel an export
   * ```ts
   * await moreflow.studio.exportsCancel({
   *   exportId: "3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  exportsCancel(
    input: StudioContractMap["studio.exports.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.cancel"]['output']>;

  /**
   * Download an export.
   *
   * Returns { url, expiresAt, fileName }; the URL is valid for about one hour and downloads the MP4
   * under fileName. Fails with STUDIO_EXPORT_NOT_READY until the export succeeded (recovery
   * studio.exports.get), and with STUDIO_AD_QC_NOT_PASSED for an ad export (one with a placement)
   * whose QC run has not passed, with the run's recovery (studio.ads.qc.get while it is checked,
   * studio.videos.scenes.retry for a failed scene); studio.ads.delivery.get reports this as
   * canDownload.
   *
   * Operation `studio.exports.downloadUrl.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_QC_NOT_PASSED`: The video is an ad whose newest QC run has not passed, so its export
   *   cannot be downloaded yet. Recovery: `studio.ads.delivery.get`.
   *
   * @example Download an export
   * ```ts
   * await moreflow.studio.exportsDownloadUrlGet({
   *   exportId: "3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  exportsDownloadUrlGet(
    input: StudioContractMap["studio.exports.downloadUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.downloadUrl.get"]['output']>;

  /**
   * Read an export.
   *
   * Poll while queued or running. syntheticDisclosureApplied says whether the AI-generated label is
   * burned in (account setting, see studio.settings.get). Fails with STUDIO_EXPORT_NOT_FOUND
   * (recovery studio.exports.list).
   *
   * Operation `studio.exports.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_EXPORT_NOT_FOUND`: The export does not exist in this account. Recovery:
   *   `studio.exports.list`.
   *
   * @example Read an export
   * ```ts
   * await moreflow.studio.exportsGet({
   *   exportId: "3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  exportsGet(
    input: StudioContractMap["studio.exports.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.get"]['output']>;

  /**
   * List exports.
   *
   * Returns { items, nextCursor }, newest first: automatic exports of current versions and exports
   * users started.
   *
   * Operation `studio.exports.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.exports.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.exports.list`.
   *
   * @example Exports of a video
   * ```ts
   * await moreflow.studio.exportsList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  exportsList(
    input: StudioContractMap["studio.exports.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.list"]['output']>;

  /**
   * Export a video.
   *
   * Returns the export (queued), or the identical export that is already queued or running. Poll
   * studio.exports.get, then fetch studio.exports.downloadUrl.get. A version with an ad layout
   * (document.ad) renders as an ad at 1080p for the placement: hook headline, captions inside the
   * platform safe area, logo and the end card with offer and call to action. Fails with
   * STUDIO_VERSION_INCOMPLETE when a scene has no take (recovery studio.generations.estimate),
   * STUDIO_SCENE_NOT_GENERATED for a scene export without a take (recovery
   * studio.videos.takes.list), STUDIO_EXPORT_NOT_AN_AD for a placement on a version without an ad
   * layout (recovery studio.videos.versions.create) and STUDIO_EXPORT_PLACEMENT_INVALID for a
   * placement with a sceneId.
   *
   * Operation `studio.exports.start` (job, stable, contract v1).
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
   * @example Export the current version
   * ```ts
   * await moreflow.studio.exportsStart({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @example Export one clip
   * ```ts
   * await moreflow.studio.exportsStart({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   sceneId: "s2"
   * });
   * ```
   *
   * @example Export an ad for the 4:5 feed
   * ```ts
   * await moreflow.studio.exportsStart({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   placement: "feed"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  exportsStart(
    input: StudioContractMap["studio.exports.start"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.start"]['output']>;

  /**
   * Cancel a generation.
   *
   * Returns the generation as cancelled with its settled charge. Fails with
   * STUDIO_GENERATION_NOT_CANCELLABLE once it ended (recovery studio.generations.estimate for the
   * video); a video still shown as generating for that ended generation is re-derived first, so it
   * can be generated again.
   *
   * Operation `studio.generations.cancel` (mutation, stable, contract v1).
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
   * @example Cancel a generation
   * ```ts
   * await moreflow.studio.generationsCancel({
   *   generationId: "2f3a4b5c-6d7e-4f8a-9b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  generationsCancel(
    input: StudioContractMap["studio.generations.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.cancel"]['output']>;

  /**
   * Estimate a generation.
   *
   * Stateless: studio.generations.start recomputes it. Returns per-scene estimatedCents (0 for
   * reused takes), totalCents, the auto-start limit and whether a start needs confirmed: true. With
   * quality, videoModel or resolution it prices the version in that quality without switching it
   * (qualitySwitch names what was priced): compare qualities this way, then apply the chosen one
   * with studio.videos.update and start the new version. Fails with STUDIO_VIDEO_DRAFTING while
   * drafting (recovery studio.videos.get), STUDIO_NOTHING_TO_GENERATE when every scene has a take
   * (recovery studio.exports.start, or studio.videos.update for a quoted quality, which switches at
   * no cost), STUDIO_VIDEO_MODEL_CONFLICT for videoModel with standard or pro and
   * STUDIO_RESOLUTION_UNSUPPORTED for a resolution the quality does not render
   * (context.resolutions).
   *
   * Operation `studio.generations.estimate` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   *
   * @example Estimate the newest version
   * ```ts
   * await moreflow.studio.generationsEstimate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @example Price the newest version in Pro
   * ```ts
   * await moreflow.studio.generationsEstimate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   quality: "pro"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  generationsEstimate(
    input: StudioContractMap["studio.generations.estimate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.estimate"]['output']>;

  /**
   * Read a generation.
   *
   * Poll while the status is queued or running. settledCents is set once every scene settled:
   * succeeded takes are charged their actual cost (at most their share of the hold), failed and
   * cancelled ones nothing. Fails with STUDIO_GENERATION_NOT_FOUND (recovery
   * studio.generations.list).
   *
   * Operation `studio.generations.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_GENERATION_NOT_FOUND`: The generation does not exist in this account. Recovery:
   *   `studio.videos.list`.
   *
   * @example Read a generation
   * ```ts
   * await moreflow.studio.generationsGet({
   *   generationId: "2f3a4b5c-6d7e-4f8a-9b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  generationsGet(
    input: StudioContractMap["studio.generations.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.get"]['output']>;

  /**
   * List generations.
   *
   * Returns { items, nextCursor }, newest first, with each generation’s scenes and charges.
   *
   * Operation `studio.generations.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.generations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.generations.list`.
   *
   * @example Generations of a video
   * ```ts
   * await moreflow.studio.generationsList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  generationsList(
    input: StudioContractMap["studio.generations.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.list"]['output']>;

  /**
   * Start a generation.
   *
   * Returns the generation (queued); poll studio.generations.get or studio.videos.get. The first
   * generation of a video always needs confirmed: true; a later version starts without it when the
   * total is at or under the auto-start limit. Fails with STUDIO_COST_CONFIRMATION_REQUIRED
   * (recovery: the same call with confirmed: true), STUDIO_ESTIMATE_CHANGED when the recomputed
   * total exceeds expectedTotalCents (recovery studio.generations.estimate),
   * STUDIO_GENERATION_ACTIVE (recovery studio.generations.get), AI_QUOTA_EXCEEDED when the credits
   * do not cover the hold, STUDIO_TAKE_LIMIT_REACHED (recovery studio.videos.takes.delete) and
   * STUDIO_GENERATION_UNAVAILABLE when the Studio worker or its video provider is not ready (nothing
   * reserved; recovery studio.settings.get).
   *
   * Operation `studio.generations.start` (job, stable, contract v1).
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
   * @example Start a confirmed generation
   * ```ts
   * await moreflow.studio.generationsStart({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "1e2f3a4b-5c6d-4e7f-8a9b-0c1d2e3f4a5b",
   *   expectedTotalCents: 180,
   *   confirmed: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  generationsStart(
    input: StudioContractMap["studio.generations.start"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.start"]['output']>;

  /**
   * Generate more Studio ideas.
   *
   * Moves the run to generating_ideas and returns it; poll studio.research.get, then list the new
   * ideas with studio.ideas.list { researchId }. New ideas never repeat an existing title of the
   * project. Fails with STUDIO_RESEARCH_NOT_COMPLETE (recovery studio.research.get),
   * STUDIO_RESEARCH_LIMIT_REACHED, AI_QUOTA_EXCEEDED or STUDIO_PROJECT_ARCHIVED.
   *
   * Operation `studio.ideas.generate` (job, stable, contract v1).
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
   * - `STUDIO_RESEARCH_NOT_COMPLETE`: The research run has not completed, so ideas cannot be generated
   *   from it yet. Recovery: `studio.research.get`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for this run. Recovery:
   *   `billing.entitlements.get`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it first. Recovery:
   *   `studio.projects.unarchive`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: Studio research is not available in this environment; only the
   *   server operator can configure it. Recovery: `operations.discovery.get`.
   * - `STUDIO_RESEARCH_LIMIT_REACHED`: The account already runs its maximum number of research runs at
   *   once; wait for one to finish or cancel it. Recovery: `studio.research.list`.
   * - `STUDIO_RESEARCH_NOT_FOUND`: The research run does not exist in this account. Recovery:
   *   `studio.research.list`.
   *
   * @example Five more ideas about pricing
   * ```ts
   * await moreflow.studio.ideasGenerate({
   *   researchId: "0d9e8f7a-6b5c-4d3e-8f2a-1b0c9d8e7f6a",
   *   count: 5,
   *   steering: "Focus on pricing questions"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideasGenerate(
    input: StudioContractMap["studio.ideas.generate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideas.generate"]['output']>;

  /**
   * Read a Studio idea.
   *
   * Returns the idea with videoIds of the videos created from it. Fails with STUDIO_IDEA_NOT_FOUND
   * (recovery studio.ideas.list).
   *
   * Operation `studio.ideas.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_IDEA_NOT_FOUND`: The idea does not exist in this account. Recovery: `studio.ideas.list`.
   *
   * @example Read an idea
   * ```ts
   * await moreflow.studio.ideasGet({
   *   ideaId: "9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideasGet(
    input: StudioContractMap["studio.ideas.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideas.get"]['output']>;

  /**
   * List Studio ideas.
   *
   * Returns { items, nextCursor }, newest first. Filter by researchId or status (new, saved,
   * dismissed, used). Turn an idea into a video with studio.videos.create { ideaId }.
   *
   * Operation `studio.ideas.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ideas.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ideas.list`.
   *
   * @example List saved ideas
   * ```ts
   * await moreflow.studio.ideasList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   status: "saved",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideasList(
    input: StudioContractMap["studio.ideas.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideas.list"]['output']>;

  /**
   * Update a Studio idea.
   *
   * Merge patch: status moves new to saved or dismissed and between saved and dismissed; feedback
   * null clears the note. A used idea keeps its status and fails with STUDIO_IDEA_STATUS_INVALID
   * (recovery studio.ideas.get).
   *
   * Operation `studio.ideas.update` (mutation, stable, contract v1).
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
   * - `STUDIO_IDEA_STATUS_INVALID`: The idea status cannot move to the requested value from its
   *   current status. Recovery: `studio.ideas.get`.
   * - `STUDIO_IDEA_NOT_FOUND`: The idea does not exist in this account. Recovery: `studio.ideas.list`.
   *
   * @example Save an idea with a note
   * ```ts
   * await moreflow.studio.ideasUpdate({
   *   ideaId: "9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d",
   *   status: "saved",
   *   feedback: "Film this in the bakery at 6am."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideasUpdate(
    input: StudioContractMap["studio.ideas.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideas.update"]['output']>;

  /**
   * Save a Studio video plan as ideas.
   *
   * Saves each requested brief without an idea as a saved idea (studio.ideas.list shows it) and
   * links it to the brief; committing again returns the same ideas. Create each video with
   * studio.videos.create { ideaId, aspectRatio, durationSeconds, shape } from the brief. Fails with
   * STUDIO_IDEATION_PLAN_EMPTY (recovery studio.ideation.messages.create),
   * STUDIO_IDEATION_BRIEF_NOT_FOUND (recovery studio.ideation.sessions.get),
   * STUDIO_IDEATION_CONFLICT, STUDIO_IDEATION_NOT_FOUND or STUDIO_PROJECT_ARCHIVED.
   *
   * Operation `studio.ideation.ideas.create` (mutation, beta, contract v1).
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
   * - `STUDIO_IDEATION_NOT_FOUND`: The ideation session does not exist on this account. Recovery:
   *   `studio.ideation.sessions.list`.
   * - `STUDIO_IDEATION_PLAN_EMPTY`: The plan has no briefs yet; describe the video first. Recovery:
   *   `studio.ideation.messages.create`.
   * - `STUDIO_IDEATION_BRIEF_NOT_FOUND`: A requested brief key is not in the current plan. Recovery:
   *   `studio.ideation.sessions.get`.
   * - `STUDIO_IDEATION_CONFLICT`: The conversation changed while the plan was saved; read it again and
   *   commit again. Recovery: `studio.ideation.sessions.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The Studio project does not exist on this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived, so no ideas can be saved to it. Recovery:
   *   `studio.projects.unarchive`.
   *
   * @example Save the whole plan
   * ```ts
   * await moreflow.studio.ideationIdeasCreate({
   *   sessionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @example Save two briefs
   * ```ts
   * await moreflow.studio.ideationIdeasCreate({
   *   sessionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   briefKeys: [
   *     "b1",
   *     "b3"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideationIdeasCreate(
    input: StudioContractMap["studio.ideation.ideas.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.ideas.create"]['output']>;

  /**
   * Reply in a Studio video planning conversation.
   *
   * Appends the message and the reply, and returns the session with the updated plan. A brief keeps
   * its key while it is refined; changing its content clears its ideaId. Fails with
   * STUDIO_IDEATION_TURN_LIMIT after 40 messages (recovery studio.ideation.ideas.create),
   * STUDIO_IDEATION_CONFLICT when two messages race (recovery studio.ideation.sessions.get),
   * STUDIO_IDEATION_NOT_FOUND, STUDIO_PROJECT_ARCHIVED, AI_QUOTA_EXCEEDED or AI_UNAVAILABLE.
   *
   * Operation `studio.ideation.messages.create` (mutation, beta, contract v1).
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
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for the conversation turn. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The creative model is temporarily unavailable; send the message again later,
   *   or create the video from a prompt. Recovery: `operations.discovery.get`.
   * - `STUDIO_IDEATION_NOT_FOUND`: The ideation session does not exist on this account. Recovery:
   *   `studio.ideation.sessions.list`.
   * - `STUDIO_IDEATION_TURN_LIMIT`: The conversation is full; commit the plan or start a new
   *   conversation. Recovery: `studio.ideation.ideas.create`.
   * - `STUDIO_IDEATION_CONFLICT`: Another message changed the conversation at the same time; read it
   *   again and resend. Recovery: `studio.ideation.sessions.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The Studio project does not exist on this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project was archived, so the plan cannot change. Recovery:
   *   `studio.projects.unarchive`.
   *
   * @example Answer a question
   * ```ts
   * await moreflow.studio.ideationMessagesCreate({
   *   sessionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   message: "Website and Reels"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideationMessagesCreate(
    input: StudioContractMap["studio.ideation.messages.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.messages.create"]['output']>;

  /**
   * Start a Studio video planning conversation.
   *
   * Returns the session with turns, the plan (briefs) and the open question. Continue with
   * studio.ideation.messages.create; when the plan fits, save it with studio.ideation.ideas.create
   * and create each video with studio.videos.create { ideaId, aspectRatio, durationSeconds, shape }.
   * Fails with STUDIO_PROJECT_ARCHIVED (recovery studio.projects.unarchive), AI_QUOTA_EXCEEDED or
   * AI_UNAVAILABLE.
   *
   * Operation `studio.ideation.sessions.create` (mutation, beta, contract v1).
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
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for the conversation turn. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The creative model is temporarily unavailable; send the message again later,
   *   or create the video from a prompt. Recovery: `operations.discovery.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The Studio project does not exist on this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived, so no new videos can be planned in it.
   *   Recovery: `studio.projects.unarchive`.
   *
   * @example Start from a vague idea
   * ```ts
   * await moreflow.studio.ideationSessionsCreate({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   message: "Something for our new sourdough, for the website and Instagram. Maybe funny?"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideationSessionsCreate(
    input: StudioContractMap["studio.ideation.sessions.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.sessions.create"]['output']>;

  /**
   * Read a Studio video planning conversation.
   *
   * Returns the session with turns, briefs and the open question. Fails with
   * STUDIO_IDEATION_NOT_FOUND (recovery studio.ideation.sessions.list).
   *
   * Operation `studio.ideation.sessions.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_IDEATION_NOT_FOUND`: The ideation session does not exist on this account. Recovery:
   *   `studio.ideation.sessions.list`.
   *
   * @example Read a conversation
   * ```ts
   * await moreflow.studio.ideationSessionsGet({
   *   sessionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideationSessionsGet(
    input: StudioContractMap["studio.ideation.sessions.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.sessions.get"]['output']>;

  /**
   * List Studio video planning conversations.
   *
   * Returns { items, nextCursor } of session summaries (title, brief and message counts), most
   * recently updated first. Read one with studio.ideation.sessions.get.
   *
   * Operation `studio.ideation.sessions.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("studio.ideation.sessions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PROJECT_NOT_FOUND`: The Studio project does not exist on this account. Recovery:
   *   `studio.projects.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ideation.sessions.list`.
   *
   * @example Recent conversations
   * ```ts
   * await moreflow.studio.ideationSessionsList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ideationSessionsList(
    input: StudioContractMap["studio.ideation.sessions.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.sessions.list"]['output']>;

  /**
   * Cancel a Studio post.
   *
   * Returns the post as cancelled and stops a scheduled dispatch. A post that is already publishing,
   * published or failed fails with STUDIO_POST_NOT_CANCELLABLE (recovery studio.posts.get).
   *
   * Operation `studio.posts.cancel` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_CANCELLABLE`: Only scheduled or draft posts can be cancelled; this post is
   *   already publishing or finished. Recovery: `studio.posts.get`.
   *
   * @example Cancel a scheduled post
   * ```ts
   * await moreflow.studio.postsCancel({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsCancel(
    input: StudioContractMap["studio.posts.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.cancel"]['output']>;

  /**
   * Create a Studio post.
   *
   * Runs the studio.posts.readiness.get checks and fails with the first failing code:
   * STUDIO_EXPORT_REQUIRED (studio.exports.start), STUDIO_AD_QC_NOT_PASSED for an ad export whose QC
   * run has not passed (the recovery of the run, e.g. studio.videos.scenes.retry),
   * STUDIO_EXPORT_INCOMPATIBLE (studio.videos.update { aspectRatio }),
   * STUDIO_SOCIAL_ACCOUNT_NOT_CONNECTED or STUDIO_SOCIAL_ACCOUNT_SCOPES_MISSING (reconnect the
   * social account in the moreflow web app) or STUDIO_SOCIAL_ACCOUNT_NOT_LINKED
   * (studio.projects.update { socialAccountIds }). Omitted platform options default to public posts;
   * TikTok always carries the AI-generated label.
   *
   * Operation `studio.posts.create` (mutation, stable, contract v1).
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
   * - `STUDIO_PLATFORM_OPTIONS_INVALID`: The platform options belong to a different platform than the
   *   post. Recovery: `operations.discovery.get`.
   *
   * @example Draft a TikTok post
   * ```ts
   * await moreflow.studio.postsCreate({
   *   exportId: "9d8c7b6a-5f4e-4d3c-8b2a-1f0e9d8c7b6a",
   *   socialAccountId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   caption: "Three moves before coffee #fitness",
   *   platformOptions: {
   *     platform: "tiktok",
   *     privacyLevel: "public_to_everyone"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsCreate(
    input: StudioContractMap["studio.posts.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.create"]['output']>;

  /**
   * Delete a Studio post.
   *
   * Deletes a draft, cancelled, failed or approval_invalidated post. A scheduled post fails with
   * STUDIO_POST_NOT_EDITABLE (recovery studio.posts.cancel); published and publishing posts are
   * kept.
   *
   * Operation `studio.posts.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_EDITABLE`: Only draft, cancelled or failed posts can be changed or deleted.
   *   Recovery: `studio.posts.get`.
   * - `STUDIO_POST_NOT_FOUND`: The post does not exist in this account. Recovery: `studio.posts.list`.
   *
   * @example Delete a draft
   * ```ts
   * await moreflow.studio.postsDelete({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsDelete(
    input: StudioContractMap["studio.posts.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.delete"]['output']>;

  /**
   * Read a Studio post.
   *
   * Poll this after studio.posts.publish: publishing becomes published (with publicationUrl) or
   * failed (with failureCode). latestMetric is the newest metric checkpoint. Fails with
   * STUDIO_POST_NOT_FOUND (recovery studio.posts.list).
   *
   * Operation `studio.posts.get` (query, stable, contract v1).
   *
   * @example Read a post
   * ```ts
   * await moreflow.studio.postsGet({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsGet(
    input: StudioContractMap["studio.posts.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.get"]['output']>;

  /**
   * List Studio posts.
   *
   * Returns { items, nextCursor }, newest first. Filter by projectId, videoId or status (draft,
   * scheduled, publishing, published, failed, cancelled, approval_invalidated). Each post carries
   * canManage.
   *
   * Operation `studio.posts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.posts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.posts.list`.
   *
   * @example List scheduled posts
   * ```ts
   * await moreflow.studio.postsList({
   *   status: "scheduled",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsList(
    input?: StudioContractMap["studio.posts.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.list"]['output']>;

  /**
   * List post metrics.
   *
   * Returns { items, nextCursor }, newest observation first, one row per checkpoint (h1, h24, h72,
   * d7, d28). available is false with unavailableReason provider_unsupported (TikTok),
   * token_revoked, not_found or provider_error when the platform reported nothing.
   *
   * Operation `studio.posts.metrics.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.posts.metrics.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.posts.metrics.list`.
   *
   * @example List metrics of a post
   * ```ts
   * await moreflow.studio.postsMetricsList({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsMetricsList(
    input: StudioContractMap["studio.posts.metrics.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.metrics.list"]['output']>;

  /**
   * Publish a Studio post.
   *
   * Returns the post as publishing; poll studio.posts.get until it is published (publicationUrl) or
   * failed (failureCode). A failed post is retried by calling this again. Runs the readiness checks
   * of studio.posts.create first. Under a standing approval the rule must cover { provider, social
   * account, studio_post, projectId }, otherwise CONFIRMATION_REQUIRED. STUDIO_PUBLISH_FAILED
   * (retryable) means the dispatch could not start; nothing was posted.
   *
   * Operation `studio.posts.publish` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_PUBLISHABLE`: The post is not ready to publish: its export, account link or
   *   readiness checks failed. Recovery: `studio.posts.get`.
   * - `STUDIO_PUBLISH_FAILED`: The platform rejected the post or could not complete the publish; the
   *   failure is retryable. Recovery: `studio.posts.publish`.
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: The Studio publishing worker is not configured on this server,
   *   so nothing was posted. Only the server operator can configure it; no caller recovery exists.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Publish a post
   * ```ts
   * await moreflow.studio.postsPublish({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsPublish(
    input: StudioContractMap["studio.posts.publish"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.publish"]['output']>;

  /**
   * Check post readiness.
   *
   * Returns { ready, platform, checks: [{ code, ok, message, recovery }] }. Each failing check names
   * the STUDIO_* code studio.posts.create would fail with and the remediation (studio.exports.start,
   * studio.videos.scenes.retry, studio.videos.update, reconnecting the social account in the
   * moreflow web app, or studio.projects.update). An ad export (one with a placement) also needs a
   * passed QC run (STUDIO_AD_QC_NOT_PASSED; see studio.ads.delivery.get). Unknown ids fail with
   * STUDIO_EXPORT_NOT_FOUND or STUDIO_SOCIAL_ACCOUNT_NOT_FOUND.
   *
   * Operation `studio.posts.readiness.get` (query, stable, contract v1).
   *
   * @example Check an export for Instagram
   * ```ts
   * await moreflow.studio.postsReadinessGet({
   *   exportId: "9d8c7b6a-5f4e-4d3c-8b2a-1f0e9d8c7b6a",
   *   socialAccountId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsReadinessGet(
    input: StudioContractMap["studio.posts.readiness.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.readiness.get"]['output']>;

  /**
   * Schedule a Studio post.
   *
   * Returns the post as scheduled. Rescheduling a scheduled post replaces its time. At the scheduled
   * time the post is published; if it was scheduled under a standing approval that no longer covers
   * it, it becomes approval_invalidated instead. Fails with STUDIO_SCHEDULE_INVALID outside 5
   * minutes to 90 days ahead, the readiness codes of studio.posts.create, or CONFIRMATION_REQUIRED.
   *
   * Operation `studio.posts.schedule` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_PUBLISHABLE`: The post is not ready to publish: its export, account link or
   *   readiness checks failed. Recovery: `studio.posts.get`.
   * - `STUDIO_PUBLISH_FAILED`: The platform rejected the post or could not complete the publish; the
   *   failure is retryable. Recovery: `studio.posts.publish`.
   * - `STUDIO_SCHEDULE_INVALID`: The scheduled time must be at least 5 minutes ahead and no more than
   *   90 days away. Recovery: `studio.posts.schedule`.
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: The Studio publishing worker is not configured on this server,
   *   so nothing is scheduled. Only the server operator can configure it; no caller recovery exists.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Schedule for Monday morning
   * ```ts
   * await moreflow.studio.postsSchedule({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   scheduledAt: "2026-11-02T08:00:00+01:00"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsSchedule(
    input: StudioContractMap["studio.posts.schedule"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.schedule"]['output']>;

  /**
   * Update a Studio post.
   *
   * Only the given fields change; platform options merge field by field and must match the post
   * platform (STUDIO_PLATFORM_OPTIONS_INVALID). Editing a scheduled post cancels its dispatch and
   * returns it to draft, because the approval covered the earlier text; schedule it again. Other
   * statuses fail with STUDIO_POST_NOT_EDITABLE (recovery studio.posts.get).
   *
   * Operation `studio.posts.update` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_EDITABLE`: Only draft, cancelled or failed posts can be changed or deleted.
   *   Recovery: `studio.posts.get`.
   * - `STUDIO_PLATFORM_OPTIONS_INVALID`: The platform options belong to a different platform than the
   *   post. Recovery: `operations.discovery.get`.
   *
   * @example Change the caption
   * ```ts
   * await moreflow.studio.postsUpdate({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   caption: "Three moves before coffee, day two #fitness"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  postsUpdate(
    input: StudioContractMap["studio.posts.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.update"]['output']>;

  /**
   * Read a Studio stock presenter.
   *
   * Returns one entry of studio.presenters.list, retired presenters included. Fails with
   * STUDIO_PRESENTER_NOT_FOUND for an unknown id (recovery studio.presenters.list).
   *
   * Operation `studio.presenters.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PRESENTER_NOT_FOUND`: The id is not a stock presenter. Recovery:
   *   `studio.presenters.list`.
   *
   * @example Anna
   * ```ts
   * await moreflow.studio.presentersGet({
   *   presenterId: "presenter_anna"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  presentersGet(
    input: StudioContractMap["studio.presenters.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.presenters.get"]['output']>;

  /**
   * List Studio stock presenters.
   *
   * Returns { items, nextCursor }, active presenters in library order (retired ones only with
   * includeRetired). Each item: id, name, appearance, summary { de, en }, languages, voices [{
   * language, provider, voice }], rendering { provider, reference }, provenance, status and
   * previewUrl (a small public portrait JPEG for a picker; absent without a configured web origin).
   * Pick one for an ad with studio.videos.create { ad: { brief, script, presenterId } }; every scene
   * of that ad shows the presenter's face and speaks in its voice for the ad language, and its
   * exports are flagged for the AI-generated label.
   *
   * Operation `studio.presenters.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.presenters.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.presenters.list`.
   *
   * @example Presenters for a German ad
   * ```ts
   * await moreflow.studio.presentersList({
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  presentersList(
    input?: StudioContractMap["studio.presenters.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.presenters.list"]['output']>;

  /**
   * Archive a Studio project.
   *
   * Archiving an archived project returns it unchanged. A project with scheduled posts fails with
   * STUDIO_PROJECT_HAS_SCHEDULED_POSTS (recovery studio.posts.cancel for one of them).
   *
   * Operation `studio.projects.archive` (mutation, stable, contract v1).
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
   * - `STUDIO_PROJECT_HAS_SCHEDULED_POSTS`: The project has scheduled posts; cancel them before
   *   archiving the project. Recovery: `studio.posts.list`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Archive a project
   * ```ts
   * await moreflow.studio.projectsArchive({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  projectsArchive(
    input: StudioContractMap["studio.projects.archive"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.archive"]['output']>;

  /**
   * Propose a Studio project brief.
   *
   * Returns { brief } without saving it; edit it and save it with studio.projects.update { brief }.
   * A website that cannot be read fails with STUDIO_WEBSITE_UNREACHABLE (recovery
   * studio.projects.update to type the brief).
   *
   * Operation `studio.projects.brief.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for drafting a brief. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The AI drafting service is temporarily unavailable; retry later. Recovery:
   *   `operations.discovery.get`.
   * - `STUDIO_WEBSITE_UNREACHABLE`: The website could not be read; the brief cannot be drafted from
   *   it. Recovery: `studio.projects.update`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Draft a brief from a website
   * ```ts
   * await moreflow.studio.projectsBriefPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   websiteUrl: "https://example.com",
   *   language: "en"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  projectsBriefPropose(
    input: StudioContractMap["studio.projects.brief.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.brief.propose"]['output']>;

  /**
   * Create a Studio project.
   *
   * Creates an active project. Omitted defaults are 9:16, standard quality (HeyGen Video 1) and 15
   * seconds. Fails with STUDIO_PROJECT_LIMIT_REACHED at 20 active projects (recovery
   * studio.projects.archive), STUDIO_CHARACTER_NOT_FOUND (recovery studio.characters.list) or
   * STUDIO_SOCIAL_ACCOUNT_NOT_FOUND (recovery studio.socialAccounts.list) for ids outside the
   * account.
   *
   * Operation `studio.projects.create` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_ASSET_NOT_FOUND`: A referenced media asset does not exist in this account. Recovery:
   *   `media.assets.list`.
   * - `STUDIO_PROJECT_LIMIT_REACHED`: The account has reached its active project limit; archive a
   *   project to make room. Recovery: `studio.projects.list`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: A characterId does not name a character of this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_SOCIAL_ACCOUNT_NOT_FOUND`: A socialAccountId does not name a social account connected to
   *   this account. Recovery: `studio.socialAccounts.list`.
   *
   * @example Create a project for a bakery
   * ```ts
   * await moreflow.studio.projectsCreate({
   *   name: "Spring bakery reels",
   *   brief: {
   *     audience: "Local families",
   *     offer: "Fresh sourdough every morning",
   *     language: "en"
   *   },
   *   formats: [
   *     "instagram_reel",
   *     "tiktok"
   *   ],
   *   characterIds: [
   *     "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  projectsCreate(
    input: StudioContractMap["studio.projects.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.create"]['output']>;

  /**
   * Delete a Studio project.
   *
   * Deletes the project and every child row (research, ideas, videos, versions, takes, generations,
   * exports, posts). Only archived projects can be deleted; an active one fails with
   * STUDIO_PROJECT_NOT_ARCHIVED (recovery studio.projects.archive).
   *
   * Operation `studio.projects.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_PROJECT_NOT_ARCHIVED`: Only archived projects can be deleted. Recovery:
   *   `studio.projects.archive`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Delete an archived project
   * ```ts
   * await moreflow.studio.projectsDelete({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  projectsDelete(
    input: StudioContractMap["studio.projects.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.delete"]['output']>;

  /**
   * Read a Studio project.
   *
   * Returns the project with its brief, brand, formats, video defaults, characterIds,
   * socialAccountIds, canManage and videoCounts exact per stage (total, inProgress, draft, ready,
   * failed). Fails with STUDIO_PROJECT_NOT_FOUND (recovery studio.projects.list).
   *
   * Operation `studio.projects.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Read a project
   * ```ts
   * await moreflow.studio.projectsGet({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  projectsGet(
    input: StudioContractMap["studio.projects.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.get"]['output']>;

  /**
   * List Studio projects.
   *
   * Returns { items, nextCursor } ordered by last update. Pass status to see only active or archived
   * projects and nextCursor to page. Each project carries canManage and videoCounts (total,
   * inProgress, draft, ready, failed).
   *
   * Operation `studio.projects.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.projects.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.projects.list`.
   *
   * @example List active projects
   * ```ts
   * await moreflow.studio.projectsList({
   *   status: "active",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  projectsList(
    input?: StudioContractMap["studio.projects.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.list"]['output']>;

  /**
   * Unarchive a Studio project.
   *
   * Unarchiving an active project returns it unchanged. Fails with STUDIO_PROJECT_LIMIT_REACHED when
   * 20 projects are already active (recovery studio.projects.archive).
   *
   * Operation `studio.projects.unarchive` (mutation, stable, contract v1).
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
   * - `STUDIO_PROJECT_LIMIT_REACHED`: The account has reached its active project limit; archive a
   *   project to make room. Recovery: `studio.projects.list`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Unarchive a project
   * ```ts
   * await moreflow.studio.projectsUnarchive({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  projectsUnarchive(
    input: StudioContractMap["studio.projects.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.unarchive"]['output']>;

  /**
   * Update a Studio project.
   *
   * Only the given fields change; null clears a brief or brand field; arrays replace. An archived
   * project fails with STUDIO_PROJECT_ARCHIVED (recovery studio.projects.unarchive). Unknown
   * characters or social accounts fail as in studio.projects.create.
   *
   * Operation `studio.projects.update` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_ASSET_NOT_FOUND`: A referenced media asset does not exist in this account. Recovery:
   *   `media.assets.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it before changing it or creating
   *   videos in it. Recovery: `studio.projects.unarchive`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: A characterId does not name a character of this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_SOCIAL_ACCOUNT_NOT_FOUND`: A socialAccountId does not name a social account connected to
   *   this account. Recovery: `studio.socialAccounts.list`.
   *
   * @example Rename and recolour a project
   * ```ts
   * await moreflow.studio.projectsUpdate({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   name: "Summer bakery reels",
   *   brand: {
   *     primaryColor: "#c2410c"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  projectsUpdate(
    input: StudioContractMap["studio.projects.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.update"]['output']>;

  /**
   * Cancel Studio research.
   *
   * Moves a queued or running run (any phase) to cancelled and stops its workflow; copied media is
   * deleted and ideas already written stay. A finished run fails with
   * STUDIO_RESEARCH_NOT_CANCELLABLE (recovery studio.research.get).
   *
   * Operation `studio.research.cancel` (mutation, stable, contract v1).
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
   * - `STUDIO_RESEARCH_NOT_CANCELLABLE`: The research run already finished and cannot be cancelled.
   *   Recovery: `studio.research.get`.
   * - `STUDIO_RESEARCH_NOT_FOUND`: The research run does not exist in this account. Recovery:
   *   `studio.research.list`.
   *
   * @example Cancel a run
   * ```ts
   * await moreflow.studio.researchCancel({
   *   researchId: "0d9e8f7a-6b5c-4d3e-8f2a-1b0c9d8e7f6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  researchCancel(
    input: StudioContractMap["studio.research.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.research.cancel"]['output']>;

  /**
   * Read Studio research.
   *
   * Poll after studio.research.start or studio.ideas.generate until status is succeeded, failed or
   * cancelled; then list its ideas with studio.ideas.list { projectId, researchId }. Fails with
   * STUDIO_RESEARCH_NOT_FOUND (recovery studio.research.list).
   *
   * Operation `studio.research.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_RESEARCH_NOT_FOUND`: The research run does not exist in this account. Recovery:
   *   `studio.research.list`.
   *
   * @example Read a research run
   * ```ts
   * await moreflow.studio.researchGet({
   *   researchId: "0d9e8f7a-6b5c-4d3e-8f2a-1b0c9d8e7f6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  researchGet(
    input: StudioContractMap["studio.research.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.research.get"]['output']>;

  /**
   * List Studio research.
   *
   * Returns { items, nextCursor }, newest first; filter by status. An unknown project fails with
   * STUDIO_PROJECT_NOT_FOUND (recovery studio.projects.list).
   *
   * Operation `studio.research.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.research.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.research.list`.
   *
   * @example List finished research
   * ```ts
   * await moreflow.studio.researchList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   status: "succeeded",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  researchList(
    input: StudioContractMap["studio.research.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.research.list"]['output']>;

  /**
   * Start Studio research.
   *
   * Returns the run as queued; poll studio.research.get. Profile and reference runs fetch public
   * Instagram, TikTok or YouTube items, extract media evidence, summarise hooks, formats and topics,
   * then write 10 ideas; prompt runs only write ideas. Reserves AI credits for the run and settles
   * the measured cost. Fails with STUDIO_RESEARCH_SOURCE_INVALID (details.fieldViolations; retry
   * with a corrected source), STUDIO_RESEARCH_LIMIT_REACHED at 2 active runs (recovery
   * studio.research.get), AI_QUOTA_EXCEEDED, STUDIO_PROJECT_ARCHIVED (recovery
   * studio.projects.unarchive) or STUDIO_PROJECT_NOT_FOUND.
   *
   * Operation `studio.research.start` (job, stable, contract v1).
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
   * - `STUDIO_RESEARCH_SOURCE_INVALID`: The research source is invalid; the field path names the value
   *   to correct. Recovery: `studio.research.start`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for this run. Recovery:
   *   `billing.entitlements.get`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it first. Recovery:
   *   `studio.projects.unarchive`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: Studio research is not available in this environment; only the
   *   server operator can configure it. Recovery: `operations.discovery.get`.
   * - `STUDIO_RESEARCH_LIMIT_REACHED`: The account already runs its maximum number of research runs at
   *   once; wait for one to finish or cancel it. Recovery: `studio.research.list`.
   *
   * @example Analyse an Instagram profile
   * ```ts
   * await moreflow.studio.researchStart({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   source: {
   *     kind: "profile",
   *     profileUrl: "https://www.instagram.com/examplebakery/"
   *   }
   * });
   * ```
   *
   * @example Ideas from a prompt
   * ```ts
   * await moreflow.studio.researchStart({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   source: {
   *     kind: "prompt",
   *     prompt: "Behind the scenes of a sourdough bakery"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  researchStart(
    input: StudioContractMap["studio.research.start"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.research.start"]['output']>;

  /**
   * Read Studio settings.
   *
   * Returns repromptAutoStartLimitCents (default 200; a change whose regeneration costs at most this
   * starts without confirmation, 0 always asks), syntheticDisclosureEnabled (default false; when
   * true every export burns an AI-generated label over generated clips), the currency, the
   * capabilities canManage, canVerifyLikeness, canGenerateVideo and canPublish, videoModels (the
   * models a custom quality may name, with availability, their resolutions, the aspect ratios they
   * render and whether likeness scenes fall back to the pro model), defaultVideoModel (the custom
   * model taken when none is named), tierModels (the model standard and pro run now, id and label),
   * and qualityResolutions (the resolutions of standard and pro). Clients show actions only when the
   * capability is true; every mutation re-checks. This read never changes data.
   *
   * Operation `studio.settings.get` (query, stable, contract v1).
   *
   * @example Read Studio settings
   * ```ts
   * await moreflow.studio.settingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  settingsGet(
    input?: StudioContractMap["studio.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.settings.get"]['output']>;

  /**
   * Update Studio settings.
   *
   * Owners and administrators set repromptAutoStartLimitCents (0–10000) and
   * syntheticDisclosureEnabled; omitted fields keep their value. A change whose regeneration
   * estimate is at or under the limit starts automatically; anything above asks for a one-tap cost
   * confirmation. syntheticDisclosureEnabled applies to exports rendered afterwards; existing
   * exports keep what they were rendered with. Returns the same shape as studio.settings.get.
   *
   * Operation `studio.settings.update` (mutation, beta, contract v2).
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
   * - `STUDIO_SETTINGS_LIMIT_INVALID`: repromptAutoStartLimitCents is outside the allowed 0–10000 EUR
   *   cents range. Recovery: `studio.settings.update`.
   *
   * @example Allow up to 5 EUR without confirmation
   * ```ts
   * await moreflow.studio.settingsUpdate({
   *   repromptAutoStartLimitCents: 500
   * });
   * ```
   *
   * @example Label exports as AI-generated
   * ```ts
   * await moreflow.studio.settingsUpdate({
   *   syntheticDisclosureEnabled: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  settingsUpdate(
    input?: StudioContractMap["studio.settings.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.settings.update"]['output']>;

  /**
   * List social accounts.
   *
   * Returns { items, nextCursor }, newest connection first. status is connected, scopes_missing
   * (reconnect in the moreflow web app to grant publishing) or revoked. canPublish and
   * canReadMetrics are server capabilities; TikTok never reports metrics. Link an account to a
   * project with studio.projects.update { socialAccountIds }.
   *
   * Operation `studio.socialAccounts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.socialAccounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.socialAccounts.list`.
   *
   * @example List Instagram accounts
   * ```ts
   * await moreflow.studio.socialAccountsList({
   *   platform: "instagram",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  socialAccountsList(
    input?: StudioContractMap["studio.socialAccounts.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.socialAccounts.list"]['output']>;

  /**
   * Read a Studio starter template.
   *
   * Returns one entry of studio.templates.list. Fill the required slots and create the video with
   * studio.videos.create { templateId, slots }; a slot value that is missing or invalid fails with
   * VALIDATION_ERROR naming the slot (recovery studio.templates.get).
   *
   * Operation `studio.templates.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_TEMPLATE_NOT_FOUND`: The template id is not a starter template. Recovery:
   *   `studio.templates.list`.
   *
   * @example Product close-up
   * ```ts
   * await moreflow.studio.templatesGet({
   *   templateId: "product_close_up"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesGet(
    input: StudioContractMap["studio.templates.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.templates.get"]['output']>;

  /**
   * List Studio starter templates.
   *
   * Returns { items, nextCursor } with one entry per template : id, name { de, en }, purpose { de,
   * en }, exampleClip (null until one is produced), shape, aspectRatio, durationSeconds and slots.
   * Create a video from one with studio.videos.create { templateId, slots }.
   *
   * Operation `studio.templates.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.templates.list`.
   *
   * @example All formats
   * ```ts
   * await moreflow.studio.templatesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesList(
    input?: StudioContractMap["studio.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.templates.list"]['output']>;

  /**
   * Propose a Studio video brief.
   *
   * With templateId and slots the brief is rendered from the template in the video language
   * (language, else the project language, else the default) without any AI call (no credits):
   * readiness is ready, assumptions and questions are empty, and missingFields lists the empty
   * fields. Slot errors fail like studio.videos.create (VALIDATION_ERROR naming the slot). Returns {
   * brief, assumptions, missingFields, questions, readiness } without saving anything. readiness is
   * needs_answers only when the request names no concrete subject or action to film; then questions
   * holds one or two questions with 2–6 choices. Otherwise it is ready and every value the request
   * did not state is listed in assumptions with its source (project_brief, company_context, default,
   * prompt). A shot-level request (timed beats, camera, light) is always ready. Confirm or edit the
   * brief, then create the video with studio.videos.create { prompt, ideaId or templateId with
   * slots, projectId, brief }. Fails with STUDIO_PROJECT_ARCHIVED (recovery
   * studio.projects.unarchive), AI_QUOTA_EXCEEDED or AI_UNAVAILABLE (recovery studio.videos.create
   * without a brief).
   *
   * Operation `studio.videos.brief.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for assessing a video request. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The assessment model is temporarily unavailable; create the video from the
   *   prompt directly. Recovery: `studio.videos.create`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it before planning videos in it.
   *   Recovery: `studio.projects.unarchive`.
   * - `STUDIO_CHARACTER_MENTION_UNRESOLVED`: A @mention in the prompt does not match an active
   *   character of this account. Recovery: `studio.characters.list`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_IDEA_NOT_FOUND`: The idea does not exist in this account. Recovery: `studio.ideas.list`.
   * - `STUDIO_PROMPT_REQUIRED`: Provide exactly one of a prompt or an ideaId. Recovery:
   *   `operations.discovery.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Assess a vague request
   * ```ts
   * await moreflow.studio.videosBriefPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   prompt: "Something cool for Instagram",
   *   language: "en"
   * });
   * ```
   *
   * @example Assess a request with a mascot
   * ```ts
   * await moreflow.studio.videosBriefPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   prompt: "@Flow types fast and sends off a stack of letters as paper airplanes"
   * });
   * ```
   *
   * @example Brief from a starter template
   * ```ts
   * await moreflow.studio.videosBriefPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   templateId: "product_close_up",
   *   slots: {
   *     product: "the ceramic pour-over kettle",
   *     message: "It pours evenly and keeps its heat"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosBriefPropose(
    input: StudioContractMap["studio.videos.brief.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.brief.propose"]['output']>;

  /**
   * Change a video.
   *
   * Returns the change version in status drafting; poll studio.videos.get. When drafted: cost 0
   * makes it current (autoStart skipped_no_cost); with autoStart and a cost at or under the limit
   * the generation starts (started); otherwise autoStart is confirmation_required and
   * studio.generations.start { confirmed: true } starts it. With audioMode the draft switches the
   * whole video to that audio mode (voice_over, dialog or none); the version's audioMode reports it.
   * Fails with STUDIO_GENERATION_ACTIVE (recovery studio.generations.get), STUDIO_VIDEO_DRAFTING
   * (recovery studio.videos.get), STUDIO_SCENE_NOT_FOUND (recovery studio.videos.versions.get) or
   * STUDIO_AUDIO_MODE_UNCHANGED (the video already uses that audio mode).
   *
   * Operation `studio.videos.changes.propose` (mutation, stable, contract v1).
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
   * - `STUDIO_AUDIO_MODE_UNCHANGED`: The video already uses the requested audio mode; pick another
   *   one. Recovery: `operations.discovery.get`.
   * - `STUDIO_GENERATION_UNAVAILABLE`: The Studio worker that drafts videos cannot be reached; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `STUDIO_SCENE_NOT_FOUND`: A sceneId does not exist in the version being changed. Recovery:
   *   `studio.videos.versions.list`.
   * - `STUDIO_VERSION_NOT_FOUND`: The video has no drafted version, or no version with this versionId.
   *   Recovery: `studio.videos.versions.list`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still being drafted; poll the video until
   *   drafting completes. Recovery: `studio.videos.get`.
   *
   * @example Brighter opening
   * ```ts
   * await moreflow.studio.videosChangesPropose({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   instruction: "Make the first scene brighter and end on the logo.",
   *   autoStart: false
   * });
   * ```
   *
   * @example Dialog instead of a voice-over
   * ```ts
   * await moreflow.studio.videosChangesPropose({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   audioMode: "dialog",
   *   autoStart: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosChangesPropose(
    input: StudioContractMap["studio.videos.changes.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.changes.propose"]['output']>;

  /**
   * Create a Studio video.
   *
   * Returns the video in status drafting; suggestedShape is set when drafting completes. Exactly one
   * of prompt, ideaId, templateId or ad (STUDIO_PROMPT_REQUIRED). An ad { brief, script }
   * (studio.ads.scripts.generate) is checked again (VALIDATION_ERROR with details.issues, e.g. an
   * unsupported claim; recovery studio.ads.scripts.generate), drafts one presenter speaking every
   * beat to the camera in one setting as a 9:16 story, and is recorded on the video (brief.ad: hook,
   * beats, offer, callToAction, brandKit); it takes no slots, brief or audioMode. A templateId with
   * its slots (studio.templates.get) fills the brief and the shot structure of the drafted scenes,
   * takes the template shape and aspect ratio unless given, and records the template on the video
   * (brief.template); a missing or invalid slot fails with VALIDATION_ERROR naming it (recovery
   * studio.templates.get). With templateId an optional brief (the template brief from
   * studio.videos.brief.propose, edited as needed) replaces the rendered brief fields and keeps the
   * template reference; without it the rendered brief is used. An optional brief is stored on the
   * video and every draft follows it; its cast must be characters of the account
   * (STUDIO_CHARACTER_NOT_FOUND). referenceImageIds are finished private uploads
   * (storage.uploads.start with purpose studio_video_reference) that every scene is generated
   * against; an unusable one fails with VALIDATION_ERROR naming it (recovery storage.uploads.start).
   * \@Name mentions must match active characters (STUDIO_CHARACTER_MENTION_UNRESOLVED, recovery
   * studio.characters.list). An archived project fails with STUDIO_PROJECT_ARCHIVED (recovery
   * studio.projects.unarchive); auto-creating a project at the 20-project limit fails with
   * STUDIO_PROJECT_LIMIT_REACHED (recovery studio.projects.archive).
   *
   * Operation `studio.videos.create` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_VIDEO_MODEL_CONFLICT`: videoModel was sent with the standard or pro quality; only the
   *   custom quality runs a named model. Recovery: `studio.videos.create`.
   * - `STUDIO_CHARACTER_MENTION_UNRESOLVED`: A @mention in the prompt does not match an active
   *   character of this account. Recovery: `studio.characters.list`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_IDEA_NOT_FOUND`: The idea does not exist in this account. Recovery: `studio.ideas.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it before changing it or creating
   *   videos in it. Recovery: `studio.projects.unarchive`.
   * - `STUDIO_PROMPT_REQUIRED`: Provide exactly one of a prompt, an ideaId, a templateId or an ad.
   *   Recovery: `operations.discovery.get`.
   * - `STUDIO_ASPECT_RATIO_UNSUPPORTED`: The selected quality or model does not render the requested
   *   aspect ratio; the message lists the supported ones. Recovery: `operations.discovery.get`.
   * - `STUDIO_GENERATION_UNAVAILABLE`: The Studio worker that drafts videos cannot be reached; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `STUDIO_PROJECT_LIMIT_REACHED`: No projectId was given, so a project would be created, but the
   *   account already has its maximum number of active projects; archive one or pass a projectId.
   *   Recovery: `studio.projects.list`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_RESOLUTION_UNSUPPORTED`: The selected quality or model does not render the requested
   *   resolution; the message lists the supported ones. Recovery: `operations.discovery.get`.
   *
   * @example Video from a prompt
   * ```ts
   * await moreflow.studio.videosCreate({
   *   prompt: "@Mia shows how our sourdough is baked at 5 am",
   *   aspectRatio: "9:16"
   * });
   * ```
   *
   * @example Video from an idea
   * ```ts
   * await moreflow.studio.videosCreate({
   *   ideaId: "7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d"
   * });
   * ```
   *
   * @example Video from a starter template
   * ```ts
   * await moreflow.studio.videosCreate({
   *   templateId: "product_close_up",
   *   slots: {
   *     product: "the ceramic pour-over kettle",
   *     message: "It pours evenly and keeps its heat"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosCreate(
    input?: StudioContractMap["studio.videos.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.create"]['output']>;

  /**
   * Delete a Studio video.
   *
   * Deletes the video and every child row. Fails with STUDIO_GENERATION_ACTIVE while a generation
   * runs (recovery studio.generations.cancel) and STUDIO_VIDEO_HAS_SCHEDULED_POSTS while posts are
   * scheduled (recovery studio.posts.cancel).
   *
   * Operation `studio.videos.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_GENERATION_ACTIVE`: A generation is running for this video; cancel it before deleting
   *   the video. Recovery: `studio.generations.list`.
   * - `STUDIO_VIDEO_HAS_SCHEDULED_POSTS`: Scheduled posts use this video; cancel them before deleting
   *   the video. Recovery: `studio.posts.list`.
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist in this account. Recovery:
   *   `studio.videos.list`.
   *
   * @example Delete a video
   * ```ts
   * await moreflow.studio.videosDelete({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosDelete(
    input: StudioContractMap["studio.videos.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.delete"]['output']>;

  /**
   * Change the dialog voices.
   *
   * Returns the new editor version (incomplete when a dialog scene must be regenerated). The
   * version's document.dialogue lists every speaker with its voice. Fails with
   * STUDIO_DIALOGUE_NOT_AVAILABLE for a video that is not a dialog (recovery
   * studio.videos.changes.propose audioMode dialog), STUDIO_ELEVENLABS_UNAVAILABLE where ElevenLabs
   * is not configured, STUDIO_DIALOGUE_SPEAKER_NOT_FOUND for an unknown speaker,
   * STUDIO_DIALOGUE_UNCHANGED, STUDIO_GENERATION_ACTIVE and STUDIO_VIDEO_DRAFTING.
   *
   * Operation `studio.videos.dialogue.update` (mutation, beta, contract v2).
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
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist on this account. Recovery:
   *   `studio.videos.list`.
   * - `STUDIO_DIALOGUE_NOT_AVAILABLE`: The version is not a dialog, so it has no speaker voices.
   *   Recovery: `studio.videos.changes.propose`.
   * - `STUDIO_ELEVENLABS_UNAVAILABLE`: ElevenLabs is not configured in this deployment. Recovery:
   *   `studio.videos.dialogue.update`.
   * - `STUDIO_DIALOGUE_SPEAKER_NOT_FOUND`: A voice names a speaker no dialog line has, or voices were
   *   sent for a dialog the video model voices alone. Recovery: `studio.videos.versions.get`.
   * - `STUDIO_DIALOGUE_UNCHANGED`: The dialog already has this source and these voices. Recovery:
   *   `studio.videos.versions.get`.
   * - `STUDIO_GENERATION_ACTIVE`: A generation of the video is running. Recovery:
   *   `studio.generations.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_VERSION_NOT_FOUND`: The video has no drafted version, or no version with this versionId.
   *   Recovery: `studio.videos.versions.list`.
   *
   * @example Give the grandmother another voice
   * ```ts
   * await moreflow.studio.videosDialogueUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   voices: [
   *     {
   *       speaker: "the grandmother",
   *       voice: "matilda"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosDialogueUpdate(
    input: StudioContractMap["studio.videos.dialogue.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.dialogue.update"]['output']>;

  /**
   * Duplicate a video.
   *
   * Returns the new video in draft review (status draft, no current version). Its scenes are the
   * source's current scenes with recomputed fingerprints; the copy keeps the source's prompt,
   * reference images and confirmed brief; takes and editor timelines are not copied, so quote and
   * start the copy with studio.generations.estimate and studio.generations.start. Use it when
   * studio.videos.update fails with STUDIO_SHAPE_LOCKED for a new aspect ratio. Fails with
   * STUDIO_NOTHING_TO_DUPLICATE when the source has no drafted scenes (recovery studio.videos.update
   * with its shape), STUDIO_VIDEO_DRAFTING while the source drafts (recovery studio.videos.get),
   * STUDIO_PROJECT_ARCHIVED (recovery studio.projects.unarchive) and STUDIO_CHARACTER_NOT_FOUND or
   * STUDIO_ASSET_NOT_FOUND when a scene references something deleted since.
   *
   * Operation `studio.videos.duplicate` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_VIDEO_MODEL_CONFLICT`: videoModel was sent with the standard or pro quality; only the
   *   custom quality runs a named model. Recovery: `studio.videos.duplicate`.
   * - `STUDIO_NOTHING_TO_DUPLICATE`: The source video has no drafted scenes yet (its first draft
   *   failed). Recovery: `studio.videos.update`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the source video is still drafting. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_PROJECT_ARCHIVED`: The source video's project is archived. Recovery:
   *   `studio.projects.unarchive`.
   * - `STUDIO_ASPECT_RATIO_UNSUPPORTED`: The selected quality or model does not render the requested
   *   aspect ratio; the message lists the supported ones. Recovery: `operations.discovery.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_RESOLUTION_UNSUPPORTED`: The selected quality or model does not render the requested
   *   resolution; the message lists the supported ones. Recovery: `operations.discovery.get`.
   *
   * @example Copy a video into 16:9
   * ```ts
   * await moreflow.studio.videosDuplicate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   aspectRatio: "16:9"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosDuplicate(
    input: StudioContractMap["studio.videos.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.duplicate"]['output']>;

  /**
   * Read a Studio video.
   *
   * Clients poll this while the status is drafting or generating. lengthBounds gives the lengths
   * studio.videos.update durationSeconds accepts: 4–180 s before the first generation (the shape
   * follows the length), the locked shape's bounds after it (a clip 4–15 s, a story 8–180 s);
   * capabilities.canChangeLength says whether a length can be set now. Fails with
   * STUDIO_VIDEO_NOT_FOUND (recovery studio.videos.list).
   *
   * Operation `studio.videos.get` (query, stable, contract v1).
   *
   * @example Read a video
   * ```ts
   * await moreflow.studio.videosGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosGet(
    input: StudioContractMap["studio.videos.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.get"]['output']>;

  /**
   * Approve a scene keyframe.
   *
   * Charges nothing. Fails with STUDIO_KEYFRAME_NOT_FOUND (recovery studio.videos.keyframes.create)
   * when the scene has no keyframe and STUDIO_KEYFRAME_STALE (recovery
   * studio.videos.keyframes.create) when the scene changed after the keyframe was made.
   *
   * Operation `studio.videos.keyframes.approve` (mutation, stable, contract v1).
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
   * @example Approve a scene keyframe
   * ```ts
   * await moreflow.studio.videosKeyframesApprove({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   sceneId: "scene-1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosKeyframesApprove(
    input: StudioContractMap["studio.videos.keyframes.approve"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.keyframes.approve"]['output']>;

  /**
   * Make scene keyframes.
   *
   * Returns each scene's keyframe in document order (state current, approved, upstreamSceneId,
   * chargedCents). Quote it first: each scene's keyframes[].estimatedCents on
   * studio.videos.versions.get (or keyframes.totalCents of studio.generations.estimate), and pass
   * the total as expectedTotalCents. Approve one with studio.videos.keyframes.approve; an approved,
   * current keyframe becomes the first frame of the next take when the video model accepts one with
   * the scene's inputs (versions.get firstFrame says whether). Fails with STUDIO_ESTIMATE_CHANGED
   * (recovery studio.videos.versions.get, which carries each scene's estimatedCents) when the cost
   * rose, STUDIO_KEYFRAME_UPSTREAM_STALE when a chained scene's previous still is not current and
   * not made in the same call (recovery create with the chain from that scene),
   * STUDIO_KEYFRAME_REGENERATE_NOT_REQUESTED when regenerateSceneIds names a scene outside sceneIds,
   * STUDIO_KEYFRAME_UNAVAILABLE without the still image model or storage,
   * STUDIO_KEYFRAME_NOT_APPLICABLE for an image or asset scene, STUDIO_SCENE_NOT_FOUND,
   * STUDIO_KEYFRAME_FAILED (retryable; completedSceneIds names the stills already kept), and
   * AI_QUOTA_EXCEEDED when the credits do not cover the still.
   *
   * Operation `studio.videos.keyframes.create` (mutation, stable, contract v1).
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
   * @example Storyboard the whole video
   * ```ts
   * await moreflow.studio.videosKeyframesCreate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   expectedTotalCents: 12
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosKeyframesCreate(
    input: StudioContractMap["studio.videos.keyframes.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.keyframes.create"]['output']>;

  /**
   * List Studio videos.
   *
   * Returns { items, nextCursor } ordered by last update. Filter by projectId, by status (one of
   * drafting, draft, generating, ready, failed, or an array of them; the UI "in progress" filter is
   * ["drafting", "generating"]) and by query (case-insensitive title substring over all videos).
   * orderBy is updatedAt desc (default), createdAt desc or title asc. Each video carries
   * capabilities { canManage, canSwitchShape }, posterAssetId (latest export asset or null),
   * durationSeconds (current version running time or null) and failureCode (why a failed video
   * failed, or null).
   *
   * Operation `studio.videos.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.videos.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.videos.list`.
   *
   * @example Videos of a project
   * ```ts
   * await moreflow.studio.videosList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   limit: 20
   * });
   * ```
   *
   * @example Videos matching a title, A to Z
   * ```ts
   * await moreflow.studio.videosList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   query: "bread",
   *   orderBy: "title asc",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosList(
    input?: StudioContractMap["studio.videos.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.list"]['output']>;

  /**
   * Read the voice-over.
   *
   * Without versionId, reads the newest drafted version, else the current one. track is the
   * version's own track, else the newest track of its generations, so a running or failed synthesis
   * shows its status and failureCode. fit is set only for a succeeded track of the version's
   * narration inputs: { kind: fits, tempo } or { kind: does_not_fit, scenes, recovery } naming the
   * clips to retake. An uploaded video too short for its slice fails with
   * STUDIO_NARRATION_ASSET_DOES_NOT_FIT instead, since a retake cannot fix it. voices and
   * stylePresets list the closed server vocabularies studio.videos.narration.update accepts;
   * previews names one sample clip per voice and style in the video language (a path on the web
   * origin). script is the whole voice-over script with adaptation (how the draft changed the user's
   * words: shortened to fit budgetSeconds leaving out droppedPoints, or reworded to sound spoken;
   * null when it did not, or the script was edited since) and original (the user's own wording and
   * the seconds it needs, when the script says something else); capabilities.canEditScript says
   * whether studio.videos.narration.script.update can set it now.
   *
   * Operation `studio.videos.narration.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist on this account. Recovery:
   *   `studio.videos.list`.
   * - `STUDIO_VERSION_NOT_FOUND`: The version does not exist on this video. Recovery:
   *   `studio.videos.versions.list`.
   *
   * @example Read the voice-over of the newest version
   * ```ts
   * await moreflow.studio.videosNarrationGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @example Read one version
   * ```ts
   * await moreflow.studio.videosNarrationGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosNarrationGet(
    input: StudioContractMap["studio.videos.narration.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.narration.get"]['output']>;

  /**
   * Set the voice-over script.
   *
   * Returns the new version (origin change) in status drafting; poll studio.videos.versions.get
   * until it is draft. The redraft keeps the script word for word with no script-writer call,
   * re-plans the scenes and lets the length follow the script (a clip whose script runs past one
   * clip becomes a story); the voice, style and title stay. The new version records no script
   * adaptation, so studio.videos.narration.get no longer reports the script as shortened or
   * reworded. After the first generation the shape is locked: the version is a change within it that
   * waits for its quoted start (studio.generations.estimate, studio.generations.start), and it fails
   * with STUDIO_NARRATION_SCRIPT_LOCKED while a generation runs (context.reason generation_active,
   * recovery studio.generations.get) or for a script the shape cannot hold (context.reason
   * length_outside_shape with seconds and maxSeconds, recovery studio.videos.duplicate). Fails with
   * STUDIO_VIDEO_DRAFTING (recovery studio.videos.get), STUDIO_NARRATION_NOT_AVAILABLE for a video
   * without a voice-over (recovery studio.videos.changes.propose audioMode voice_over),
   * STUDIO_NARRATION_SCRIPT_UNCHANGED when the voice-over already says the script,
   * STUDIO_NARRATION_SCRIPT_TOO_LONG when it needs more than 180 seconds (context neededSeconds),
   * STUDIO_VERSION_CONFLICT and STUDIO_GENERATION_UNAVAILABLE.
   *
   * Operation `studio.videos.narration.script.update` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist on this account. Recovery:
   *   `studio.videos.list`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_NARRATION_SCRIPT_LOCKED`: After the first generation: a generation is running
   *   (context.reason generation_active; recovery studio.generations.get), or the script needs more
   *   seconds than the locked shape holds, a clip 15 (context.reason length_outside_shape with seconds
   *   and maxSeconds; recovery studio.videos.duplicate). Recovery: `studio.videos.duplicate`.
   * - `STUDIO_VERSION_NOT_FOUND`: The video has no drafted version whose script could be set.
   *   Recovery: `studio.videos.versions.list`.
   * - `STUDIO_NARRATION_NOT_AVAILABLE`: The drafted version has no video-level voice-over, so it has
   *   no script to set. Recovery: `studio.videos.changes.propose`.
   * - `STUDIO_NARRATION_SCRIPT_UNCHANGED`: The voice-over already says exactly this script. Recovery:
   *   `studio.videos.narration.get`.
   * - `STUDIO_NARRATION_SCRIPT_TOO_LONG`: The script needs more seconds to speak than a video may last
   *   (180). Context gives neededSeconds. Recovery: `studio.videos.narration.script.update`.
   * - `STUDIO_VERSION_CONFLICT`: A newer version was appended while the script was set. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_GENERATION_UNAVAILABLE`: The Studio worker that drafts videos cannot be reached.
   *   Recovery: `studio.videos.get`.
   *
   * @example Use the original wording
   * ```ts
   * await moreflow.studio.videosNarrationScriptUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   script: "Wie lange dauert eine MPU-Vorbereitung? Das Internet sagt: drei Monate. Zwei Jahre. Danke für nichts. Melde dich jetzt zum kostenlosen Infoabend an."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosNarrationScriptUpdate(
    input: StudioContractMap["studio.videos.narration.script.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.narration.script.update"]['output']>;

  /**
   * Change the voice-over voice or style.
   *
   * Returns the new version (origin editor, incomplete; quote and start it). Its scenes keep their
   * takes, so the generation only synthesizes the new narration track: studio.generations.estimate
   * shows only the narration cost and every scene reused. A switch back to a voice and style already
   * synthesized for this script reuses that track at once, and the version is complete when its
   * takes are. Before the first generation of a drafted voice-over this is how to choose the voice
   * and style: the version is appended on the drafted version, charges nothing, and
   * studio.generations.estimate then quotes it, so the first track uses the chosen voice. The
   * version is incomplete, so the video stays draft and its first-draft review is unchanged. Fails
   * with STUDIO_NARRATION_NOT_AVAILABLE for a video without a voice-over (recovery
   * studio.videos.changes.propose audioMode voice_over), STUDIO_NARRATION_VOICE_UNAVAILABLE for an
   * ElevenLabs voice where ElevenLabs is not configured (recovery studio.videos.narration.get),
   * STUDIO_NARRATION_UNCHANGED when the voice and style are the same (recovery
   * studio.videos.narration.get), STUDIO_GENERATION_ACTIVE while a generation runs (recovery
   * studio.generations.get), STUDIO_VIDEO_DRAFTING while a version drafts (recovery
   * studio.videos.get) and STUDIO_NARRATION_DOES_NOT_FIT when a reused track does not fit its
   * generated clips (recovery studio.videos.scenes.retry for the first named scene), and
   * STUDIO_NARRATION_ASSET_DOES_NOT_FIT when an uploaded video is too short for its slice (recovery
   * studio.videos.versions.create: replace the video or shorten the narration).
   *
   * Operation `studio.videos.narration.update` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist on this account. Recovery:
   *   `studio.videos.list`.
   * - `STUDIO_NARRATION_NOT_AVAILABLE`: The version has no video-level voice-over, so it has no voice
   *   or style to change. Recovery: `studio.videos.changes.propose`.
   * - `STUDIO_NARRATION_VOICE_UNAVAILABLE`: The voice is spoken by ElevenLabs, which this deployment
   *   has not configured. Recovery: `studio.videos.narration.get`.
   * - `STUDIO_NARRATION_UNCHANGED`: The requested voice and style are the ones the voice-over already
   *   has. Recovery: `studio.videos.narration.get`.
   * - `STUDIO_GENERATION_ACTIVE`: A generation of the video is running. Recovery:
   *   `studio.generations.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_NARRATION_DOES_NOT_FIT`: A succeeded track of the new voice and style exists (a switch
   *   back) and its speech does not fit the generated clips within the speed limit. Context names the
   *   scenes and what each retake costs. Recovery: `studio.videos.scenes.retry`.
   * - `STUDIO_NARRATION_ASSET_DOES_NOT_FIT`: A succeeded track of the new voice and style exists (a
   *   switch back) and an uploaded video of a voice-over scene is shorter than its slice even at the
   *   speed limit. A retake cannot change an upload. Context names the asset scenes (assetSceneIds).
   *   Recovery: `studio.videos.versions.create`.
   * - `STUDIO_VERSION_NOT_FOUND`: The video has no drafted version, or no version with this versionId.
   *   Recovery: `studio.videos.versions.list`.
   *
   * @example Calm delivery in the same voice
   * ```ts
   * await moreflow.studio.videosNarrationUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   stylePreset: "calm"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosNarrationUpdate(
    input: StudioContractMap["studio.videos.narration.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.narration.update"]['output']>;

  /**
   * Add a missing scene voice-over.
   *
   * Returns an editor version (incomplete) in which the scene waits for a narration-only take: quote
   * it with studio.generations.estimate (the scene is narrationOnly and costs only the speech) and
   * start it with studio.generations.start. No video provider runs; the stored clip is copied to the
   * new take. It builds on the newest drafted version, so a pending change or quality switch keeps
   * its settings. Fails with STUDIO_SCENE_NOT_FOUND for a scene that version lacks (recovery
   * studio.videos.versions.get), STUDIO_SCENE_NARRATION_NOT_MISSING when the scene's take is not
   * flagged SCENE_NARRATION_FAILED (recovery studio.videos.takes.list), STUDIO_GENERATION_ACTIVE
   * while a generation runs (recovery studio.generations.get) and STUDIO_VIDEO_DRAFTING while a
   * version drafts (recovery studio.videos.get).
   *
   * Operation `studio.videos.scenes.narration.retry` (mutation, stable, contract v1).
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
   * - `STUDIO_SCENE_NOT_FOUND`: The newest drafted version has no scene with this sceneId. Recovery:
   *   `studio.videos.versions.get`.
   * - `STUDIO_SCENE_NARRATION_NOT_MISSING`: The take the scene plays is not a succeeded take flagged
   *   SCENE_NARRATION_FAILED, or the scene is not narrated on its own take. Recovery:
   *   `studio.videos.takes.list`.
   * - `STUDIO_GENERATION_ACTIVE`: A generation of the video is running. Recovery:
   *   `studio.generations.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   *
   * @example Add the missing voice-over of the second scene
   * ```ts
   * await moreflow.studio.videosScenesNarrationRetry({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   sceneId: "s2"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosScenesNarrationRetry(
    input: StudioContractMap["studio.videos.scenes.narration.retry"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.scenes.narration.retry"]['output']>;

  /**
   * Retry a scene.
   *
   * Returns the retake version (origin editor, editKind retake, incomplete): quote it with
   * studio.generations.estimate and start it with studio.generations.start, which generates only
   * that scene. The scene keeps its prompt and its earlier takes stay restorable for free with
   * studio.videos.takes.restore. It builds on the newest drafted version, so a pending quality
   * switch or change keeps its settings. Fails with STUDIO_SCENE_NOT_FOUND for a scene that version
   * lacks (recovery studio.videos.versions.get), STUDIO_SCENE_NOT_GENERATED before the first
   * generation or for an uploaded-asset scene (recovery studio.generations.estimate),
   * STUDIO_GENERATION_ACTIVE while a generation runs (recovery studio.generations.get) and
   * STUDIO_VIDEO_DRAFTING while a version drafts (recovery studio.videos.get).
   *
   * Operation `studio.videos.scenes.retry` (mutation, stable, contract v1).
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
   * - `STUDIO_SCENE_NOT_FOUND`: The newest drafted version has no scene with this sceneId. Recovery:
   *   `studio.videos.versions.get`.
   * - `STUDIO_SCENE_NOT_GENERATED`: The video has not been generated yet, or the scene plays an
   *   uploaded asset. Recovery: `studio.generations.estimate`.
   * - `STUDIO_GENERATION_ACTIVE`: A generation of the video is running. Recovery:
   *   `studio.generations.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   *
   * @example Retake the second scene
   * ```ts
   * await moreflow.studio.videosScenesRetry({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   sceneId: "s2"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosScenesRetry(
    input: StudioContractMap["studio.videos.scenes.retry"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.scenes.retry"]['output']>;

  /**
   * Delete a take.
   *
   * Frees a slot of the 20 takes per scene. A take the current version plays fails with
   * STUDIO_TAKE_IN_USE (recovery studio.videos.takes.restore with another take of the scene).
   *
   * Operation `studio.videos.takes.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_TAKE_IN_USE`: The take is still being generated. Recovery: `studio.videos.takes.list`.
   * - `STUDIO_TAKE_NOT_FOUND`: The video has no take with this takeId. Recovery:
   *   `studio.videos.takes.list`.
   *
   * @example Delete a take
   * ```ts
   * await moreflow.studio.videosTakesDelete({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   takeId: "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosTakesDelete(
    input: StudioContractMap["studio.videos.takes.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.takes.delete"]['output']>;

  /**
   * List scene takes.
   *
   * Returns { items, nextCursor }, newest first. Every generated take is kept (up to 20 per scene)
   * and a succeeded one can be restored for free with studio.videos.takes.restore.
   *
   * Operation `studio.videos.takes.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.videos.takes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.videos.takes.list`.
   *
   * @example Takes of the first scene
   * ```ts
   * await moreflow.studio.videosTakesList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   sceneId: "s1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosTakesList(
    input: StudioContractMap["studio.videos.takes.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.takes.list"]['output']>;

  /**
   * Record a take outcome.
   *
   * Stores one outcome per take (source user), replacing any earlier one, including the outcome the
   * server infers: studio.videos.scenes.retry marks the scene's take retried and
   * studio.videos.takes.restore marks the replaced take restored_away. Fails with
   * STUDIO_TAKE_NOT_FOUND (recovery studio.videos.takes.list) and STUDIO_TAKE_NOT_SUCCEEDED for a
   * take that did not succeed.
   *
   * Operation `studio.videos.takes.outcome.update` (mutation, stable, contract v1).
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
   * - `STUDIO_TAKE_NOT_FOUND`: The video has no take with this takeId on this account. Recovery:
   *   `studio.videos.takes.list`.
   * - `STUDIO_TAKE_NOT_SUCCEEDED`: The take is queued, running, failed or cancelled. Recovery:
   *   `studio.videos.takes.list`.
   *
   * @example Reject a take
   * ```ts
   * await moreflow.studio.videosTakesOutcomeUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   takeId: "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b",
   *   outcome: "rejected",
   *   reason: "wrong_motion"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosTakesOutcomeUpdate(
    input: StudioContractMap["studio.videos.takes.outcome.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.takes.outcome.update"]['output']>;

  /**
   * Restore a take.
   *
   * Creates a take_restore version from the current version. Fails with STUDIO_TAKE_NOT_RESTORABLE
   * for a take that did not succeed (recovery studio.videos.takes.list) and STUDIO_GENERATION_ACTIVE
   * while a generation runs (recovery studio.generations.get).
   *
   * Operation `studio.videos.takes.restore` (mutation, stable, contract v1).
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
   * - `STUDIO_TAKE_NOT_FOUND`: The video has no take with this takeId. Recovery:
   *   `studio.videos.takes.list`.
   * - `STUDIO_TAKE_NOT_RESTORABLE`: Only a succeeded take can be restored. Recovery:
   *   `studio.videos.takes.list`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still being drafted; poll the video until
   *   drafting completes. Recovery: `studio.videos.get`.
   *
   * @example Restore a take
   * ```ts
   * await moreflow.studio.videosTakesRestore({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   takeId: "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosTakesRestore(
    input: StudioContractMap["studio.videos.takes.restore"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.takes.restore"]['output']>;

  /**
   * Update a Studio video.
   *
   * A new shape or aspect ratio re-drafts into a shape_switch version (status drafting; poll
   * studio.videos.get). After a generation has started it fails with STUDIO_SHAPE_LOCKED (recovery
   * studio.videos.create for a new video; studio.videos.duplicate copies the scenes into a video
   * with another aspect ratio). While a version drafts it fails with STUDIO_VIDEO_DRAFTING (recovery
   * studio.videos.get). A quality change (quality, or videoModel for the custom quality) appends an
   * editor version with editKind quality_switch (standard and pro pick a Seedance tier, custom runs
   * videoModel; videoModel with standard or pro fails with STUDIO_VIDEO_MODEL_CONFLICT): quote and
   * start it with studio.generations.estimate and studio.generations.start; it fails with
   * STUDIO_GENERATION_ACTIVE while a generation runs (recovery studio.generations.get).
   * durationSeconds before the first generation re-drafts into a shape_switch version at that length
   * whose shape follows it (a clip up to 15 s, a story above); with shape it must fit that shape.
   * After the first generation it appends a change version (origin change, status drafting) at that
   * length within the locked shape that waits for its quoted start (studio.generations.estimate,
   * studio.generations.start); outside the shape (studio.videos.get lengthBounds) it fails with
   * STUDIO_SHAPE_LOCKED (context.reason length_outside_shape, minSeconds, maxSeconds; recovery
   * studio.videos.duplicate, whose copy takes any length); a length outside a stated shape before it
   * fails with VALIDATION_ERROR, with STUDIO_GENERATION_ACTIVE while a generation runs, and with
   * VALIDATION_ERROR together with a quality change. A length the base version already has appends
   * nothing.
   *
   * Operation `studio.videos.update` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_VIDEO_MODEL_CONFLICT`: videoModel was sent with the standard or pro quality; only the
   *   custom quality runs a named model. Recovery: `studio.videos.update`.
   * - `STUDIO_SHAPE_LOCKED`: The video shape is locked once it has a generated take; create a new
   *   video for a different shape. A durationSeconds outside the locked shape (a clip 4–15 s, a story
   *   8–180 s) fails with it too, with context.reason length_outside_shape, minSeconds and maxSeconds,
   *   and recovery studio.videos.duplicate. Recovery: `studio.videos.create`.
   *
   * @example Switch to a story
   * ```ts
   * await moreflow.studio.videosUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   shape: "story"
   * });
   * ```
   *
   * @example Make the video 30 seconds long
   * ```ts
   * await moreflow.studio.videosUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   durationSeconds: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosUpdate(
    input: StudioContractMap["studio.videos.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.update"]['output']>;

  /**
   * Save a video edit.
   *
   * Fails with STUDIO_VERSION_CONFLICT when baseVersionId is no longer the latest version (recovery
   * studio.videos.get), STUDIO_DOCUMENT_INVALID when shape, language, quality or aspect ratio differ
   * from the video (fieldViolations), STUDIO_ASSET_NOT_FOUND for an unknown scene asset (recovery
   * media.assets.list) and STUDIO_VIDEO_DRAFTING while a version drafts.
   *
   * Operation `studio.videos.versions.create` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_VERSION_CONFLICT`: The video has a newer version than the edit was based on; reload it
   *   and apply the edit again. Recovery: `studio.videos.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still being drafted; poll the video until
   *   drafting completes. Recovery: `studio.videos.get`.
   *
   * @example Shorten a clip
   * ```ts
   * await moreflow.studio.videosVersionsCreate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   baseVersionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   document: {
   *     version: 1,
   *     shape: "clip",
   *     language: "en",
   *     quality: "standard",
   *     output: {
   *       aspectRatio: "9:16",
   *       resolution: "720p",
   *       fps: 30
   *     },
   *     scenes: [
   *       {
   *         id: "s1",
   *         title: "Morning bake",
   *         visualPrompt: "A baker slides sourdough loaves into a stone oven at dawn.",
   *         spokenText: "Every loaf starts at 5 am.",
   *         durationSeconds: 6,
   *         source: "generated_video",
   *         characterIds: [],
   *         audio: "native",
   *         fingerprint: "recomputed-by-server",
   *         takeId: null
   *       }
   *     ],
   *     timeline: null
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosVersionsCreate(
    input: StudioContractMap["studio.videos.versions.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.versions.create"]['output']>;

  /**
   * Read a video version.
   *
   * The document lists the scenes (prompt or structured shot, display summary, spoken text,
   * duration, characters, take) and the editor timeline. It is null while the version drafts.
   * findings lists known video-model failure patterns per scene (negations, text or screen content,
   * logos, too many actions, fast hand motion, interacting characters, contradicting camera); each
   * carries a stable code and a ready studio.videos.changes.propose recovery. Findings are advisory
   * and never block a generation. Fails with STUDIO_VERSION_NOT_FOUND (recovery
   * studio.videos.versions.list).
   *
   * Operation `studio.videos.versions.get` (query, stable, contract v1).
   *
   * @example Read a version
   * ```ts
   * await moreflow.studio.videosVersionsGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosVersionsGet(
    input: StudioContractMap["studio.videos.versions.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.versions.get"]['output']>;

  /**
   * List video versions.
   *
   * Returns { items, nextCursor }, newest first. Each version has its origin (initial, shape_switch,
   * change, editor, take_restore), status, autoStart outcome and completeness. Read one with
   * studio.videos.versions.get.
   *
   * Operation `studio.videos.versions.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.videos.versions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.videos.versions.list`.
   *
   * @example Version history
   * ```ts
   * await moreflow.studio.videosVersionsList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosVersionsList(
    input: StudioContractMap["studio.videos.versions.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.versions.list"]['output']>;

  /**
   * Restore a video version.
   *
   * Charges nothing and starts the automatic export. A version with ungenerated scenes fails with
   * STUDIO_VERSION_INCOMPLETE (recovery studio.generations.estimate).
   *
   * Operation `studio.videos.versions.rollback` (mutation, stable, contract v1).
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
   * - `STUDIO_VERSION_INCOMPLETE`: Only a version whose scenes are all generated can become current;
   *   estimate and generate it first. Recovery: `studio.videos.versions.list`.
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist in this account. Recovery:
   *   `studio.videos.list`.
   *
   * @example Restore version
   * ```ts
   * await moreflow.studio.videosVersionsRollback({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosVersionsRollback(
    input: StudioContractMap["studio.videos.versions.rollback"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.versions.rollback"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface StudioFlatMethods {
  /**
   * Propose a Studio ad brief.
   *
   * Returns { brief, missingFields, removedClaims } without saving anything. brief.proof is always
   * empty and brief.offer.priceText always null: the user supplies proof (testimonials, numbers,
   * results) and price, and missingFields lists them with any field left empty. Sentences whose
   * numbers, prices or results the website, offerHint, project or company context do not state are
   * dropped and listed in removedClaims. The landing URL is the website as fetched; the brand kit is
   * the project brand. Edit the brief, then write a script with studio.ads.scripts.generate {
   * formatId, brief }. Fails with STUDIO_WEBSITE_UNREACHABLE (recovery: offerHint),
   * AI_QUOTA_EXCEEDED or AI_UNAVAILABLE.
   *
   * Operation `studio.ads.briefs.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for drafting an ad brief. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The AI drafting service is temporarily unavailable; retry later or write the
   *   brief yourself. Recovery: `operations.discovery.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_WEBSITE_UNREACHABLE`: The website could not be read; describe the offer in offerHint
   *   instead. Recovery: `studio.ads.briefs.propose`.
   *
   * @example Brief from a website
   * ```ts
   * await moreflow.studioAdsBriefsPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   websiteUrl: "https://example.com",
   *   language: "de"
   * });
   * ```
   *
   * @example Brief from an offer description
   * ```ts
   * await moreflow.studioAdsBriefsPropose({
   *   offerHint: "MPU-Infoabend: free evening on how the MPU works",
   *   language: "en"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsBriefsPropose(
    input?: StudioContractMap["studio.ads.briefs.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.briefs.propose"]['output']>;

  /**
   * Read an ad's placements.
   *
   * Returns { id, videoId, versionId, placements }. Each placement has its status, its newest
   * export, the QC verdict of that export and capabilities: canShow, canDownload and canPublish are
   * true only once the QC run passed (studio.posts.create refuses an ad export that has not passed
   * with STUDIO_AD_QC_NOT_PASSED); canExport means studio.exports.start { placement } renders it.
   * recovery names the next step for a placement that failed. A version without an ad layout has no
   * placements. Fails with STUDIO_VIDEO_NOT_FOUND or STUDIO_VERSION_NOT_FOUND.
   *
   * Operation `studio.ads.delivery.get` (query, stable, contract v1).
   *
   * @example Placements of the current version
   * ```ts
   * await moreflow.studioAdsDeliveryGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsDeliveryGet(
    input: StudioContractMap["studio.ads.delivery.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.delivery.get"]['output']>;

  /**
   * Read a Studio ad format.
   *
   * Returns one entry of studio.ads.formats.list. testimonial_style requires testimonial proof in
   * the brief and shows a disclosure label, because a synthetic presenter retells the customer's
   * words.
   *
   * Operation `studio.ads.formats.get` (query, stable, contract v1).
   *
   * @example Myth vs fact
   * ```ts
   * await moreflow.studioAdsFormatsGet({
   *   formatId: "myth_vs_fact"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsFormatsGet(
    input: StudioContractMap["studio.ads.formats.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.formats.get"]['output']>;

  /**
   * List Studio ad formats.
   *
   * Returns { items, nextCursor } with one entry per format: id, name { de, en }, purpose { de, en
   * }, durationSeconds, aspectRatio, requiresProof (the proof kind the brief must hold, or null),
   * disclosure (the label a dramatised format shows, or null) and beats [{ role, startSeconds,
   * endSeconds, maxWords, guidance }] in the fixed order hook (0–2 s, at most 6 words), problem,
   * proof, offer, cta. Write an ad in a format with studio.ads.scripts.generate { formatId, brief }.
   *
   * Operation `studio.ads.formats.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.formats.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.formats.list`.
   *
   * @example All ad formats
   * ```ts
   * await moreflow.studioAdsFormatsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsFormatsList(
    input?: StudioContractMap["studio.ads.formats.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.formats.list"]['output']>;

  /**
   * Propose ad hooks.
   *
   * Returns { videoId, language, formatId, hooks [{ hook, wordCount }], rejected [{ hook, reason,
   * message }] } without saving anything. hooks holds up to count (default 6) distinct hooks, each
   * checked like a script hook against the ad brief (at most 6 words, every number, price, result or
   * quote backed by the brief), none the ad, an earlier variant of it or exclude already says.
   * rejected lists model proposals the rules refused. The model sees the brief, the format, the
   * project's latest research hooks and winningHooks (pass the top variants of earlier batches with
   * their metrics). Quote the chosen hooks with studio.ads.variants.estimate { videoId, hooks }.
   * Fails with STUDIO_AD_BASE_NOT_AN_AD, AI_QUOTA_EXCEEDED or AI_UNAVAILABLE (also when no hook
   * passed; details.rejected).
   *
   * Operation `studio.ads.hooks.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for proposing hooks. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The hook proposer is unavailable, or none of its hooks passed the rules
   *   (details.rejected); retry later or write the hooks yourself. Recovery:
   *   `studio.ads.hooks.propose`.
   * - `STUDIO_AD_BASE_NOT_AN_AD`: The video was not created from an ad. Recovery:
   *   `studio.videos.create`.
   *
   * @example Six hooks for an ad
   * ```ts
   * await moreflow.studioAdsHooksPropose({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @example Hooks after a tested batch
   * ```ts
   * await moreflow.studioAdsHooksPropose({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   count: 6,
   *   exclude: [
   *     "Angst vor der MPU?"
   *   ],
   *   winningHooks: [
   *     {
   *       variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *       hook: "MPU nicht bestanden?",
   *       formatId: "myth_vs_fact",
   *       presenterId: "presenter_anna",
   *       language: "de",
   *       metrics: {
   *         impressions: 12000,
   *         spendCents: 18000,
   *         currency: "EUR",
   *         ctr: 0.018,
   *         hookRate: 0.41,
   *         cplCents: 1500,
   *         leads: 12,
   *         dealsWon: 2
   *       }
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsHooksPropose(
    input: StudioContractMap["studio.ads.hooks.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.hooks.propose"]['output']>;

  /**
   * Read an ad QC verdict.
   *
   * Every ad export (studio.exports.start with a version that has an ad layout) is checked after it
   * renders. Show the variant only when status is passed. A failing scene is generated again once
   * automatically (status regenerating, then the new ad export is checked); recovery says what to do
   * when it still fails. Fails with STUDIO_EXPORT_NOT_FOUND (recovery studio.exports.list) and
   * STUDIO_AD_QC_NOT_FOUND for an export without a run (recovery studio.exports.get).
   *
   * Operation `studio.ads.qc.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_EXPORT_NOT_FOUND`: The export does not exist on this account. Recovery:
   *   `studio.exports.list`.
   * - `STUDIO_AD_QC_NOT_FOUND`: The export has no QC run: it is not an ad export, or it is still
   *   rendering. Recovery: `studio.exports.get`.
   *
   * @example Read the verdict of an ad export
   * ```ts
   * await moreflow.studioAdsQcGet({
   *   exportId: "3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsQcGet(
    input: StudioContractMap["studio.ads.qc.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.qc.get"]['output']>;

  /**
   * List ad QC verdicts.
   *
   * Returns { items, nextCursor }, newest first. Each item is the verdict of one ad export (one
   * placement of one version), as studio.ads.qc.get returns it.
   *
   * Operation `studio.ads.qc.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.qc.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.qc.list`.
   *
   * @example Verdicts of a video
   * ```ts
   * await moreflow.studioAdsQcList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsQcList(
    input: StudioContractMap["studio.ads.qc.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.qc.list"]['output']>;

  /**
   * Write a Studio ad script.
   *
   * Returns { script }: formatId, language, hook (the headline, at most 6 words, said as the first
   * beat within 2 s), beats [{ role, startSeconds, endSeconds, spokenText }] in the format's order
   * and timing, offer { name, priceText }, callToAction and landingUrl from the brief, setting (the
   * one place the ad is filmed in, English), disclosure (the label of a dramatised format, else
   * null) and durationSeconds. A draft that breaks a rule is redrafted once; one that still does
   * fails with STUDIO_AD_SCRIPT_INVALID and details.issues [{ kind, beat, text, message }] (kinds
   * include unsupported_claim, hook_too_long, cta_missing_offer). testimonial_style without
   * testimonial proof fails with STUDIO_AD_PROOF_REQUIRED. Pass hook to keep a fixed hook (a hook
   * variant). Create the ad video with studio.videos.create { ad: { brief, script } }.
   *
   * Operation `studio.ads.scripts.generate` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for writing an ad script. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The script writer is temporarily unavailable; retry later. Recovery:
   *   `operations.discovery.get`.
   * - `STUDIO_AD_PROOF_REQUIRED`: The format needs proof the brief does not hold (testimonial_style
   *   needs a testimonial in brief.proof). Recovery: `studio.ads.scripts.generate`.
   * - `STUDIO_AD_SCRIPT_INVALID`: The script breaks a rule after a redraft, or the fixed hook does:
   *   details.issues names each (a claim the brief does not back, a hook over 6 words, a call to
   *   action without the offer). Recovery: `studio.ads.scripts.generate`.
   *
   * @example Myth vs fact ad
   * ```ts
   * await moreflow.studioAdsScriptsGenerate({
   *   formatId: "myth_vs_fact",
   *   brief: {
   *     language: "de",
   *     offer: {
   *       name: "MPU-Infoabend",
   *       description: "Ein kostenloser Abend, an dem du erfährst, wie die MPU abläuft und wie du dich vorbereitest.",
   *       priceText: null
   *     },
   *     audience: "Autofahrer, die ihren Führerschein verloren haben und vor der MPU stehen.",
   *     mainPain: "Angst, bei der MPU durchzufallen.",
   *     objections: [
   *       "Eine Vorbereitung ist zu teuer."
   *     ],
   *     proof: [
   *       {
   *         kind: "testimonial",
   *         text: "Nach dem Infoabend wusste ich endlich, was mich erwartet.",
   *         source: "Jonas"
   *       }
   *     ],
   *     callToAction: "Jetzt Platz sichern",
   *     landingUrl: "https://example.com/infoabend",
   *     brandKit: {
   *       logoAssetId: null,
   *       primaryColor: "#0055ff",
   *       secondaryColor: null
   *     }
   *   }
   * });
   * ```
   *
   * @example Ad with a fixed hook
   * ```ts
   * await moreflow.studioAdsScriptsGenerate({
   *   formatId: "problem_solution",
   *   brief: {
   *     language: "de",
   *     offer: {
   *       name: "MPU-Infoabend",
   *       description: "Ein kostenloser Abend, an dem du erfährst, wie die MPU abläuft und wie du dich vorbereitest.",
   *       priceText: null
   *     },
   *     audience: "Autofahrer, die ihren Führerschein verloren haben und vor der MPU stehen.",
   *     mainPain: "Angst, bei der MPU durchzufallen.",
   *     objections: [
   *       "Eine Vorbereitung ist zu teuer."
   *     ],
   *     proof: [
   *       {
   *         kind: "testimonial",
   *         text: "Nach dem Infoabend wusste ich endlich, was mich erwartet.",
   *         source: "Jonas"
   *       }
   *     ],
   *     callToAction: "Jetzt Platz sichern",
   *     landingUrl: "https://example.com/infoabend",
   *     brandKit: {
   *       logoAssetId: null,
   *       primaryColor: "#0055ff",
   *       secondaryColor: null
   *     }
   *   },
   *   hook: "Angst vor der MPU?"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsScriptsGenerate(
    input: StudioContractMap["studio.ads.scripts.generate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.scripts.generate"]['output']>;

  /**
   * Create ad hook variants.
   *
   * Returns { batchId, baseVideoId, totalCents, currency, variants }. variants starts with the
   * control: the base ad itself (control: true, position 0, videoId = baseVideoId), registered with
   * its own variant id by the first batch made from it, which every export of the base carries as
   * adVariantId from then on, so it is published and attributed like the hook variants. Each variant
   * has a stable id (the key for publishing and performance attribution; every export of its video
   * carries it as adVariantId), its own ad video (videoId) and its start: started (generationId),
   * waiting_for_body (a variant of another presenter starts once that presenter's first variant
   * generated the body) or refused (code, recovery studio.generations.estimate on its video).
   * Generated variants export the vertical placement and run the ad QC gate on their own; read them
   * with studio.ads.variants.get and show or publish a placement only once its QC passed. Fails with
   * STUDIO_COST_CONFIRMATION_REQUIRED without confirmed: true (recovery: the same call confirmed),
   * STUDIO_ESTIMATE_CHANGED when the batch costs more than expectedTotalCents (recovery
   * studio.ads.variants.estimate), and the quote's failures, among them STUDIO_AD_QC_NOT_PASSED for
   * a base whose ad QC has not passed.
   *
   * Operation `studio.ads.variants.create` (mutation, stable, contract v1).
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
   * - `STUDIO_COST_CONFIRMATION_REQUIRED`: confirmed is not true. Recovery:
   *   `studio.ads.variants.create`.
   * - `STUDIO_ESTIMATE_CHANGED`: The batch now costs more than expectedTotalCents. Recovery:
   *   `studio.ads.variants.estimate`.
   * - `STUDIO_AD_BASE_NOT_AN_AD`: The video was not created from an ad. Recovery:
   *   `studio.videos.create`.
   * - `STUDIO_AD_BASE_NOT_GENERATED`: The ad has no generated current version whose body the variants
   *   could reuse. Recovery: `studio.generations.estimate`.
   * - `STUDIO_AD_QC_NOT_PASSED`: The newest ad QC run of the base ad's current version has not passed:
   *   every variant would reuse its body. recovery names the step: retake the failing scene
   *   (studio.videos.scenes.retry), wait for the check or regeneration, or export the version.
   *   Recovery: `studio.ads.delivery.get`.
   * - `STUDIO_AD_SCRIPT_INVALID`: A hook breaks a script rule; details.issues names each with its
   *   hookIndex. Recovery: `studio.ads.variants.estimate`.
   * - `STUDIO_PROJECT_ARCHIVED`: The ad's project is archived. Recovery: `studio.projects.unarchive`.
   *
   * @example Create six hook variants
   * ```ts
   * await moreflow.studioAdsVariantsCreate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   hooks: [
   *     "Angst vor der MPU?",
   *     "MPU nicht bestanden?",
   *     "So klappt deine MPU.",
   *     "Was die MPU wirklich prüft",
   *     "Dein Führerschein zurück",
   *     "MPU ohne Panik"
   *   ],
   *   expectedTotalCents: 900,
   *   confirmed: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsCreate(
    input: StudioContractMap["studio.ads.variants.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.create"]['output']>;

  /**
   * Map an ad variant to platform creatives.
   *
   * Returns { variantId, videoId, platform, hook, aiDisclosure, trackingTag, landingPageUrl,
   * creatives }. Each creative is one placement the platform takes (meta_ads: vertical 9:16 for
   * Reels and Stories, feed 4:5, square 1:1 optional; tiktok_ads: vertical 9:16 only) with its
   * export, cover still, positions for the ad set or ad group, name, headline and text, and steps:
   * upload the export, upload the cover, create the creative and the paused ad (marketing.metaAds.*
   * or marketing.tiktokAds.*), then record the ad with studio.ads.variants.publications.create. Only
   * a placement whose ad QC passed is publishable (steps empty and recovery set otherwise).
   * aiDisclosure says how the AI label reaches the viewer: TikTok aigcDisclosure true, Meta a line
   * in the primary text (Meta has no API field for third-party AI media). The landing URL carries
   * utm_content trackingTag, which attributes website leads to the variant. Fails with
   * STUDIO_AD_VARIANT_NOT_FOUND.
   *
   * Operation `studio.ads.variants.creativePlan.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this id on the account. Recovery:
   *   `studio.ads.variants.list`.
   *
   * @example Publish a variant on Meta
   * ```ts
   * await moreflow.studioAdsVariantsCreativePlanGet({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *   platform: "meta_ads"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsCreativePlanGet(
    input: StudioContractMap["studio.ads.variants.creativePlan.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.creativePlan.get"]['output']>;

  /**
   * Quote ad hook variants.
   *
   * Stateless: studio.ads.variants.create recomputes it. Returns { videoId, versionId, control,
   * variants, totalCents, fullGenerationCents, withoutReuseCents, currency, pricingVersion,
   * confirmationRequired: true }. control is the base ad itself, the variant at position 0 the hook
   * variants are measured against (registered at no cost by create; its own hook given again makes
   * no new variant). Each variant (every hook with every presenter, the base ad's presenter first,
   * positions from 1) lists its scenes: the hook scene (hook and problem beats) is generated, the
   * body scenes reuse the base ad's takes at no cost. A presenter other than the base's generates
   * its body once, in its first variant (body own); its other variants reuse that (body variant).
   * Prices follow the ad's quality and video model as studio.generations.estimate would. Fails with
   * STUDIO_AD_BASE_NOT_AN_AD, STUDIO_AD_BASE_NOT_GENERATED (recovery studio.generations.estimate),
   * STUDIO_AD_QC_NOT_PASSED when the newest ad QC run of the base's current version has not passed
   * (recovery: retake the failing scene with studio.videos.scenes.retry, wait for the check, or
   * export the version), STUDIO_AD_SCRIPT_INVALID for a hook that breaks a script rule,
   * VALIDATION_ERROR for a repeated hook or a presenter who cannot speak the ad (recovery
   * studio.presenters.list).
   *
   * Operation `studio.ads.variants.estimate` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_BASE_NOT_AN_AD`: The video was not created from an ad. Recovery:
   *   `studio.videos.create`.
   * - `STUDIO_AD_BASE_NOT_GENERATED`: The ad has no generated current version whose body the variants
   *   could reuse. Recovery: `studio.generations.estimate`.
   * - `STUDIO_AD_QC_NOT_PASSED`: The newest ad QC run of the base ad's current version has not passed:
   *   every variant would reuse its body. recovery names the step: retake the failing scene
   *   (studio.videos.scenes.retry), wait for the check or regeneration, or export the version.
   *   Recovery: `studio.ads.delivery.get`.
   * - `STUDIO_AD_SCRIPT_INVALID`: A hook breaks a script rule (over 6 words, a claim the brief does
   *   not back); details.issues names each with its hookIndex. Recovery:
   *   `studio.ads.variants.estimate`.
   *
   * @example Quote six hooks
   * ```ts
   * await moreflow.studioAdsVariantsEstimate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   hooks: [
   *     "Angst vor der MPU?",
   *     "MPU nicht bestanden?",
   *     "So klappt deine MPU.",
   *     "Was die MPU wirklich prüft",
   *     "Dein Führerschein zurück",
   *     "MPU ohne Panik"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsEstimate(
    input: StudioContractMap["studio.ads.variants.estimate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.estimate"]['output']>;

  /**
   * Read an ad variant.
   *
   * Returns the variant as studio.ads.variants.list does, plus placements: the placements of its
   * video's current version, as studio.ads.delivery.get returns them (empty before its first
   * generation). Only a placement whose QC passed may be shown, downloaded or published. Fails with
   * STUDIO_AD_VARIANT_NOT_FOUND (recovery studio.ads.variants.list).
   *
   * Operation `studio.ads.variants.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this id on the account. Recovery:
   *   `studio.ads.variants.list`.
   *
   * @example Read a variant
   * ```ts
   * await moreflow.studioAdsVariantsGet({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsGet(
    input: StudioContractMap["studio.ads.variants.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.get"]['output']>;

  /**
   * Run an ad variant as a paused ad.
   *
   * Runs the steps studio.ads.variants.creativePlan.get lists for the placement, in order: Meta
   * uploads the export and its cover, creates the creative with the AI label in the primary text and
   * the tagged landing URL (pageId), and creates the PAUSED ad (adSetId); TikTok uploads both and
   * creates the DISABLE ad with aigcDisclosure (adGroupId, identityType, identityId). Then records
   * the ad on the variant (studio.ads.variants.publications.create). Returns { publication,
   * adStatus, activation }: nothing delivers or spends until activation runs, which is a separate
   * approval. Only a placement whose ad QC passed runs (STUDIO_AD_QC_NOT_PASSED). A failed step
   * returns that error unchanged; an asset or creative it already made stays unused in the ad
   * account. Fails with STUDIO_AD_VARIANT_NOT_FOUND, STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM,
   * STUDIO_AD_LANDING_URL_REQUIRED, STUDIO_AD_COVER_MISSING or ad-platform errors (e.g. not
   * connected).
   *
   * Operation `studio.ads.variants.launches.create` (mutation, beta, contract v1).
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
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this id on the account. Recovery:
   *   `studio.ads.variants.list`.
   * - `STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM`: The platform does not take the placement (TikTok takes
   *   9:16 only). Recovery: `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_QC_NOT_PASSED`: The placement's export has not passed its ad QC run. Recovery:
   *   `studio.ads.variants.get`.
   * - `STUDIO_AD_LANDING_URL_REQUIRED`: Neither the input nor the ad brief has a landing URL.
   *   Recovery: `studio.ads.variants.launches.create`.
   * - `STUDIO_AD_COVER_MISSING`: The variant has no hook still to upload as the video cover. Recovery:
   *   `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_PUBLISH_STEP_INCOMPLETE`: A publishing step did not return the id the next one needs.
   *   Recovery: `studio.ads.variants.creativePlan.get`.
   * - `OPERATION_UNAVAILABLE`: A required publishing step operation is not registered in this runtime.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Run the 9:16 placement on Meta
   * ```ts
   * await moreflow.studioAdsVariantsLaunchesCreate({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *   platform: "meta_ads",
   *   placement: "vertical",
   *   adSetId: "120210987654321098",
   *   pageId: "109876543210987"
   * });
   * ```
   *
   * @example Run it on TikTok
   * ```ts
   * await moreflow.studioAdsVariantsLaunchesCreate({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *   platform: "tiktok_ads",
   *   placement: "vertical",
   *   adGroupId: "1798765432109876543",
   *   identityType: "TT_USER",
   *   identityId: "7312345678901234567"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsLaunchesCreate(
    input: StudioContractMap["studio.ads.variants.launches.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.launches.create"]['output']>;

  /**
   * List ad variants.
   *
   * Give exactly one of batchId (every variant of the batch by position, its control first, one
   * page) or videoId (the variants made from that base ad, newest first, paged with cursor, with the
   * base ad's own control among them). Returns { items, nextCursor }; control: true marks the base
   * ad. Read a variant's placements and QC verdicts with studio.ads.variants.get.
   *
   * Operation `studio.ads.variants.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.variants.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.variants.list`.
   *
   * @example Variants of a batch
   * ```ts
   * await moreflow.studioAdsVariantsList({
   *   batchId: "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f"
   * });
   * ```
   *
   * @example Variants of an ad
   * ```ts
   * await moreflow.studioAdsVariantsList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsList(
    input?: StudioContractMap["studio.ads.variants.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.list"]['output']>;

  /**
   * Read ad variant performance.
   *
   * Give exactly one of variantId, batchId or videoId (the base ad), and the window (at most 365
   * days). Returns { startDate, endDate, platforms, attribution, variants }. Each variant lists its
   * recorded ads (studio.ads.variants.publications.create) with their provider metrics and the
   * summed metrics: impressions, clicks, spendCents, ctr, hookViews and hookRate (Meta reports
   * 3-second video plays; TikTok has no 3-second count and reports 2-second views), platformLeads
   * (Meta lead actions; TikTok reports none), and from the CRM: leads (distinct clients whose touch
   * in the window came from the variant's ad ids or its utm_content tag), dealsCreated and dealsWon
   * (deals credited to those touches, won to date), wonValue per currency, cplCents and
   * costPerWonDealCents. A platform that is not connected is reported unavailable with its recovery;
   * its ads have null metrics. Fails with STUDIO_AD_VARIANT_NOT_FOUND.
   *
   * Operation `studio.ads.variants.performance.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this variantId on the account. Recovery:
   *   `studio.ads.variants.list`.
   *
   * @example A batch in October
   * ```ts
   * await moreflow.studioAdsVariantsPerformanceGet({
   *   batchId: "7c8d9e0f-1a2b-4c3d-8e4f-5a6b7c8d9e0f",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsPerformanceGet(
    input: StudioContractMap["studio.ads.variants.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.performance.get"]['output']>;

  /**
   * Record a published ad of a variant.
   *
   * The last step of studio.ads.variants.creativePlan.get: pass the variant, the export the creative
   * was made from, the platform, and the ad id returned when creating the ad in the moreflow web app
   * (Meta: also the creative id). Returns the publication. One provider ad shows one variant:
   * recording an ad again replaces its link. The export must be a placement export of the variant
   * that passed ad QC (STUDIO_AD_QC_NOT_PASSED otherwise) and a placement the platform takes
   * (STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM: TikTok takes 9:16 only). Fails with
   * STUDIO_AD_VARIANT_NOT_FOUND, STUDIO_EXPORT_NOT_FOUND or STUDIO_AD_EXPORT_NOT_OF_VARIANT.
   *
   * Operation `studio.ads.variants.publications.create` (mutation, stable, contract v1).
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
   * - `STUDIO_AD_VARIANT_NOT_FOUND`: No variant with this id on the account. Recovery:
   *   `studio.ads.variants.list`.
   * - `STUDIO_EXPORT_NOT_FOUND`: The export does not exist on this account. Recovery:
   *   `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_EXPORT_NOT_OF_VARIANT`: The export is not a placement export of the variant's video.
   *   Recovery: `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_PLACEMENT_NOT_ON_PLATFORM`: The platform does not take the export's placement (TikTok
   *   takes 9:16 only). Recovery: `studio.ads.variants.creativePlan.get`.
   * - `STUDIO_AD_QC_NOT_PASSED`: The export has not passed its ad QC run. Recovery:
   *   `studio.ads.delivery.get`.
   *
   * @example Record a paused Meta ad
   * ```ts
   * await moreflow.studioAdsVariantsPublicationsCreate({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d",
   *   exportId: "2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e",
   *   platform: "meta_ads",
   *   adId: "120210000000001",
   *   creativeId: "120210000000002",
   *   providerAccountId: "act_123456789"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsPublicationsCreate(
    input: StudioContractMap["studio.ads.variants.publications.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.publications.create"]['output']>;

  /**
   * Read the spoken content of a published ad.
   *
   * Looks up the publication Studio recorded for the platform and ad id and returns it with the
   * variant's hook and the spoken text of the exported video version. NOT_FOUND when Studio did not
   * publish that ad (it was made elsewhere).
   *
   * Operation `studio.ads.variants.publications.creative.get` (query, beta, contract v1).
   *
   * @example A TikTok ad's hook
   * ```ts
   * await moreflow.studioAdsVariantsPublicationsCreativeGet({
   *   platform: "tiktok_ads",
   *   adId: "1798765432109876543"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsPublicationsCreativeGet(
    input: StudioContractMap["studio.ads.variants.publications.creative.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.publications.creative.get"]['output']>;

  /**
   * List the published ads of variants.
   *
   * Give exactly one of variantId or batchId. Returns { items, nextCursor } oldest first: each a
   * provider ad (platform, adId, Meta creativeId) with the variant, export and placement it shows.
   * Read their performance with studio.ads.variants.performance.get.
   *
   * Operation `studio.ads.variants.publications.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.variants.publications.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.variants.publications.list`.
   *
   * @example Ads of a variant
   * ```ts
   * await moreflow.studioAdsVariantsPublicationsList({
   *   variantId: "5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsPublicationsList(
    input?: StudioContractMap["studio.ads.variants.publications.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.publications.list"]['output']>;

  /**
   * List winning ad variants.
   *
   * Give batchId or videoId (the base ad), or neither for the account's most recently published
   * variants (up to 50). Measures them as studio.ads.variants.performance.get does over the window,
   * leaves out variants under minImpressions, and ranks by rankBy (default leads; ties by deals won,
   * leads, CPL, hook rate, CTR). Returns { items, nextCursor }: each item is { variantId, hook,
   * formatId, presenterId, language, metrics: { impressions, spendCents, currency, ctr, hookRate,
   * cplCents, leads, dealsWon }, incompleteSources }: pass items unchanged as winningHooks to
   * studio.ads.hooks.propose for the next batch's hooks.
   *
   * Operation `studio.ads.variants.winners.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ads.variants.winners.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ads.variants.winners.list`.
   *
   * @example Winners of an ad
   * ```ts
   * await moreflow.studioAdsVariantsWinnersList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31"
   * });
   * ```
   *
   * @example Account-wide by hook rate
   * ```ts
   * await moreflow.studioAdsVariantsWinnersList({
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   rankBy: "hook_rate",
   *   limit: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioAdsVariantsWinnersList(
    input: StudioContractMap["studio.ads.variants.winners.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ads.variants.winners.list"]['output']>;

  /**
   * Archive a Studio character.
   *
   * Archiving an archived character returns it unchanged. Unarchive it with
   * studio.characters.unarchive.
   *
   * Operation `studio.characters.archive` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_CHARACTER_NAME_TAKEN`: Another active character already uses this name; choose a
   *   different name or unarchive is blocked. Recovery: `studio.characters.list`.
   *
   * @example Archive a character
   * ```ts
   * await moreflow.studioCharactersArchive({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersArchive(
    input: StudioContractMap["studio.characters.archive"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.archive"]['output']>;

  /**
   * Read a character capture plan.
   *
   * Slots: photo_front (30 points), photo_three_quarter (15), photo_profile (15), and clip (20); a
   * good reference earns the full weight, a usable one half. A reviewed or proposed look profile
   * adds 10 and a verified likeness 10. nextAction names the operation and arguments of the next
   * capture step.
   *
   * Operation `studio.characters.capturePlan.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_CHARACTER_NOT_FOUND`: The Studio character does not exist on this account. Recovery:
   *   `studio.characters.list`.
   *
   * @example Capture plan in German
   * ```ts
   * await moreflow.studioCharactersCapturePlanGet({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8",
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersCapturePlanGet(
    input: StudioContractMap["studio.characters.capturePlan.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.capturePlan.get"]['output']>;

  /**
   * Create a Studio character.
   *
   * Creates an active character shared by every project of the account. A name an active character
   * already uses fails with STUDIO_CHARACTER_NAME_TAKEN (recovery studio.characters.update on the
   * holder). Add references and verify the likeness afterwards.
   *
   * Operation `studio.characters.create` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NAME_TAKEN`: Another active character already uses this name; choose a
   *   different name or unarchive is blocked. Recovery: `studio.characters.list`.
   *
   * @example Create the founder character
   * ```ts
   * await moreflow.studioCharactersCreate({
   *   name: "Mia",
   *   description: "Founder of the bakery, early thirties, warm and direct."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersCreate(
    input: StudioContractMap["studio.characters.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.create"]['output']>;

  /**
   * Delete a Studio character.
   *
   * Erases the provider likeness first. While the provider erasure is still running it fails with
   * STUDIO_LIKENESS_ERASURE_PENDING (retryable). Then deletes the character with its references,
   * likeness record, project links and reference files.
   *
   * Operation `studio.characters.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_LIKENESS_ERASURE_PENDING`: The verified likeness is still being erased with the
   *   provider; retry the delete shortly. Recovery: `studio.characters.get`.
   *
   * @example Delete a character
   * ```ts
   * await moreflow.studioCharactersDelete({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersDelete(
    input: StudioContractMap["studio.characters.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.delete"]['output']>;

  /**
   * Read a Studio character.
   *
   * Returns the character with its look profile, references and public likeness status. Fails with
   * STUDIO_CHARACTER_NOT_FOUND (recovery studio.characters.list).
   *
   * Operation `studio.characters.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   *
   * @example Read a character
   * ```ts
   * await moreflow.studioCharactersGet({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersGet(
    input: StudioContractMap["studio.characters.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.get"]['output']>;

  /**
   * List Studio characters.
   *
   * Returns { items, nextCursor }, newest first. Characters are shared across projects; projectId
   * keeps only those linked to that project. Each item has its look profile, reference photos and
   * clip, the public likeness status and canManage.
   *
   * Operation `studio.characters.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.characters.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.characters.list`.
   *
   * @example List active characters
   * ```ts
   * await moreflow.studioCharactersList({
   *   status: "active",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersList(
    input?: StudioContractMap["studio.characters.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.list"]['output']>;

  /**
   * Generate a character look profile.
   *
   * Stores the proposal with reviewed: false and the next version; saving it through
   * studio.characters.update marks it reviewed. Without a usable photo it fails with
   * STUDIO_REFERENCES_REQUIRED (check studio.characters.capturePlan.get or upload reference photos
   * in the moreflow app).
   *
   * Operation `studio.characters.lookProfile.generations.create` (mutation, beta, contract v1).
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
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: The Studio AI provider is not configured in this runtime.
   *   Recovery: `operations.discovery.get`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: The Studio character does not exist on this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_CHARACTER_ARCHIVED`: The Studio character is archived and cannot generate a look
   *   profile. Recovery: `studio.characters.get`.
   * - `STUDIO_REFERENCES_REQUIRED`: The character has no usable reference photos to derive a look
   *   profile from. Recovery: `studio.characters.capturePlan.get`.
   * - `AI_QUOTA_EXCEEDED`: The account has insufficient AI credits to generate a look profile.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Generate a look profile
   * ```ts
   * await moreflow.studioCharactersLookProfileGenerationsCreate({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersLookProfileGenerationsCreate(
    input: StudioContractMap["studio.characters.lookProfile.generations.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.lookProfile.generations.create"]['output']>;

  /**
   * Delete a character reference.
   *
   * A removed primary hands the primary flag to the oldest remaining reference. Any provider
   * likeness photo made from it stays until deleted separately in the moreflow app.
   *
   * Operation `studio.characters.references.delete` (mutation, beta, contract v1).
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
   * - `AI_QUOTA_EXCEEDED`: The account has insufficient AI credits to complete the operation.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Delete a reference
   * ```ts
   * await moreflow.studioCharactersReferencesDelete({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8",
   *   referenceId: "7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersReferencesDelete(
    input: StudioContractMap["studio.characters.references.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.references.delete"]['output']>;

  /**
   * Update a character reference.
   *
   * Generation leads with the primary reference. Fails with STUDIO_REFERENCE_NOT_FOUND (recovery
   * studio.characters.get).
   *
   * Operation `studio.characters.references.update` (mutation, beta, contract v1).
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
   * - `AI_QUOTA_EXCEEDED`: The account has insufficient AI credits to complete the operation.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Make a reference primary
   * ```ts
   * await moreflow.studioCharactersReferencesUpdate({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8",
   *   referenceId: "7c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   primary: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersReferencesUpdate(
    input: StudioContractMap["studio.characters.references.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.references.update"]['output']>;

  /**
   * Unarchive a Studio character.
   *
   * Unarchiving an active character returns it unchanged. When an active character already has the
   * same name it fails with STUDIO_CHARACTER_NAME_TAKEN (recovery studio.characters.update).
   *
   * Operation `studio.characters.unarchive` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_CHARACTER_NAME_TAKEN`: Another active character already uses this name; choose a
   *   different name or unarchive is blocked. Recovery: `studio.characters.list`.
   *
   * @example Unarchive a character
   * ```ts
   * await moreflow.studioCharactersUnarchive({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersUnarchive(
    input: StudioContractMap["studio.characters.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.unarchive"]['output']>;

  /**
   * Update a Studio character.
   *
   * Only the given fields change. A saved lookProfile becomes reviewed with the next version; null
   * clears it. A name another active character uses fails with STUDIO_CHARACTER_NAME_TAKEN.
   *
   * Operation `studio.characters.update` (mutation, stable, contract v1).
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
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_CHARACTER_NAME_TAKEN`: Another active character already uses this name; choose a
   *   different name or unarchive is blocked. Recovery: `studio.characters.list`.
   *
   * @example Rename a character
   * ```ts
   * await moreflow.studioCharactersUpdate({
   *   characterId: "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8",
   *   name: "Mia Baker"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioCharactersUpdate(
    input: StudioContractMap["studio.characters.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.characters.update"]['output']>;

  /**
   * Cancel an export.
   *
   * Returns the export as cancelled. Fails with STUDIO_EXPORT_NOT_CANCELLABLE once it ended
   * (recovery studio.exports.get).
   *
   * Operation `studio.exports.cancel` (mutation, stable, contract v1).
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
   * @example Cancel an export
   * ```ts
   * await moreflow.studioExportsCancel({
   *   exportId: "3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioExportsCancel(
    input: StudioContractMap["studio.exports.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.cancel"]['output']>;

  /**
   * Download an export.
   *
   * Returns { url, expiresAt, fileName }; the URL is valid for about one hour and downloads the MP4
   * under fileName. Fails with STUDIO_EXPORT_NOT_READY until the export succeeded (recovery
   * studio.exports.get), and with STUDIO_AD_QC_NOT_PASSED for an ad export (one with a placement)
   * whose QC run has not passed, with the run's recovery (studio.ads.qc.get while it is checked,
   * studio.videos.scenes.retry for a failed scene); studio.ads.delivery.get reports this as
   * canDownload.
   *
   * Operation `studio.exports.downloadUrl.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_AD_QC_NOT_PASSED`: The video is an ad whose newest QC run has not passed, so its export
   *   cannot be downloaded yet. Recovery: `studio.ads.delivery.get`.
   *
   * @example Download an export
   * ```ts
   * await moreflow.studioExportsDownloadUrlGet({
   *   exportId: "3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioExportsDownloadUrlGet(
    input: StudioContractMap["studio.exports.downloadUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.downloadUrl.get"]['output']>;

  /**
   * Read an export.
   *
   * Poll while queued or running. syntheticDisclosureApplied says whether the AI-generated label is
   * burned in (account setting, see studio.settings.get). Fails with STUDIO_EXPORT_NOT_FOUND
   * (recovery studio.exports.list).
   *
   * Operation `studio.exports.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_EXPORT_NOT_FOUND`: The export does not exist in this account. Recovery:
   *   `studio.exports.list`.
   *
   * @example Read an export
   * ```ts
   * await moreflow.studioExportsGet({
   *   exportId: "3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioExportsGet(
    input: StudioContractMap["studio.exports.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.get"]['output']>;

  /**
   * List exports.
   *
   * Returns { items, nextCursor }, newest first: automatic exports of current versions and exports
   * users started.
   *
   * Operation `studio.exports.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.exports.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.exports.list`.
   *
   * @example Exports of a video
   * ```ts
   * await moreflow.studioExportsList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioExportsList(
    input: StudioContractMap["studio.exports.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.list"]['output']>;

  /**
   * Export a video.
   *
   * Returns the export (queued), or the identical export that is already queued or running. Poll
   * studio.exports.get, then fetch studio.exports.downloadUrl.get. A version with an ad layout
   * (document.ad) renders as an ad at 1080p for the placement: hook headline, captions inside the
   * platform safe area, logo and the end card with offer and call to action. Fails with
   * STUDIO_VERSION_INCOMPLETE when a scene has no take (recovery studio.generations.estimate),
   * STUDIO_SCENE_NOT_GENERATED for a scene export without a take (recovery
   * studio.videos.takes.list), STUDIO_EXPORT_NOT_AN_AD for a placement on a version without an ad
   * layout (recovery studio.videos.versions.create) and STUDIO_EXPORT_PLACEMENT_INVALID for a
   * placement with a sceneId.
   *
   * Operation `studio.exports.start` (job, stable, contract v1).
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
   * @example Export the current version
   * ```ts
   * await moreflow.studioExportsStart({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @example Export one clip
   * ```ts
   * await moreflow.studioExportsStart({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   sceneId: "s2"
   * });
   * ```
   *
   * @example Export an ad for the 4:5 feed
   * ```ts
   * await moreflow.studioExportsStart({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   placement: "feed"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioExportsStart(
    input: StudioContractMap["studio.exports.start"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.exports.start"]['output']>;

  /**
   * Cancel a generation.
   *
   * Returns the generation as cancelled with its settled charge. Fails with
   * STUDIO_GENERATION_NOT_CANCELLABLE once it ended (recovery studio.generations.estimate for the
   * video); a video still shown as generating for that ended generation is re-derived first, so it
   * can be generated again.
   *
   * Operation `studio.generations.cancel` (mutation, stable, contract v1).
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
   * @example Cancel a generation
   * ```ts
   * await moreflow.studioGenerationsCancel({
   *   generationId: "2f3a4b5c-6d7e-4f8a-9b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioGenerationsCancel(
    input: StudioContractMap["studio.generations.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.cancel"]['output']>;

  /**
   * Estimate a generation.
   *
   * Stateless: studio.generations.start recomputes it. Returns per-scene estimatedCents (0 for
   * reused takes), totalCents, the auto-start limit and whether a start needs confirmed: true. With
   * quality, videoModel or resolution it prices the version in that quality without switching it
   * (qualitySwitch names what was priced): compare qualities this way, then apply the chosen one
   * with studio.videos.update and start the new version. Fails with STUDIO_VIDEO_DRAFTING while
   * drafting (recovery studio.videos.get), STUDIO_NOTHING_TO_GENERATE when every scene has a take
   * (recovery studio.exports.start, or studio.videos.update for a quoted quality, which switches at
   * no cost), STUDIO_VIDEO_MODEL_CONFLICT for videoModel with standard or pro and
   * STUDIO_RESOLUTION_UNSUPPORTED for a resolution the quality does not render
   * (context.resolutions).
   *
   * Operation `studio.generations.estimate` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   *
   * @example Estimate the newest version
   * ```ts
   * await moreflow.studioGenerationsEstimate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @example Price the newest version in Pro
   * ```ts
   * await moreflow.studioGenerationsEstimate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   quality: "pro"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioGenerationsEstimate(
    input: StudioContractMap["studio.generations.estimate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.estimate"]['output']>;

  /**
   * Read a generation.
   *
   * Poll while the status is queued or running. settledCents is set once every scene settled:
   * succeeded takes are charged their actual cost (at most their share of the hold), failed and
   * cancelled ones nothing. Fails with STUDIO_GENERATION_NOT_FOUND (recovery
   * studio.generations.list).
   *
   * Operation `studio.generations.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_GENERATION_NOT_FOUND`: The generation does not exist in this account. Recovery:
   *   `studio.videos.list`.
   *
   * @example Read a generation
   * ```ts
   * await moreflow.studioGenerationsGet({
   *   generationId: "2f3a4b5c-6d7e-4f8a-9b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioGenerationsGet(
    input: StudioContractMap["studio.generations.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.get"]['output']>;

  /**
   * List generations.
   *
   * Returns { items, nextCursor }, newest first, with each generation’s scenes and charges.
   *
   * Operation `studio.generations.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.generations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.generations.list`.
   *
   * @example Generations of a video
   * ```ts
   * await moreflow.studioGenerationsList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioGenerationsList(
    input: StudioContractMap["studio.generations.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.list"]['output']>;

  /**
   * Start a generation.
   *
   * Returns the generation (queued); poll studio.generations.get or studio.videos.get. The first
   * generation of a video always needs confirmed: true; a later version starts without it when the
   * total is at or under the auto-start limit. Fails with STUDIO_COST_CONFIRMATION_REQUIRED
   * (recovery: the same call with confirmed: true), STUDIO_ESTIMATE_CHANGED when the recomputed
   * total exceeds expectedTotalCents (recovery studio.generations.estimate),
   * STUDIO_GENERATION_ACTIVE (recovery studio.generations.get), AI_QUOTA_EXCEEDED when the credits
   * do not cover the hold, STUDIO_TAKE_LIMIT_REACHED (recovery studio.videos.takes.delete) and
   * STUDIO_GENERATION_UNAVAILABLE when the Studio worker or its video provider is not ready (nothing
   * reserved; recovery studio.settings.get).
   *
   * Operation `studio.generations.start` (job, stable, contract v1).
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
   * @example Start a confirmed generation
   * ```ts
   * await moreflow.studioGenerationsStart({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "1e2f3a4b-5c6d-4e7f-8a9b-0c1d2e3f4a5b",
   *   expectedTotalCents: 180,
   *   confirmed: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioGenerationsStart(
    input: StudioContractMap["studio.generations.start"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.generations.start"]['output']>;

  /**
   * Generate more Studio ideas.
   *
   * Moves the run to generating_ideas and returns it; poll studio.research.get, then list the new
   * ideas with studio.ideas.list { researchId }. New ideas never repeat an existing title of the
   * project. Fails with STUDIO_RESEARCH_NOT_COMPLETE (recovery studio.research.get),
   * STUDIO_RESEARCH_LIMIT_REACHED, AI_QUOTA_EXCEEDED or STUDIO_PROJECT_ARCHIVED.
   *
   * Operation `studio.ideas.generate` (job, stable, contract v1).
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
   * - `STUDIO_RESEARCH_NOT_COMPLETE`: The research run has not completed, so ideas cannot be generated
   *   from it yet. Recovery: `studio.research.get`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for this run. Recovery:
   *   `billing.entitlements.get`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it first. Recovery:
   *   `studio.projects.unarchive`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: Studio research is not available in this environment; only the
   *   server operator can configure it. Recovery: `operations.discovery.get`.
   * - `STUDIO_RESEARCH_LIMIT_REACHED`: The account already runs its maximum number of research runs at
   *   once; wait for one to finish or cancel it. Recovery: `studio.research.list`.
   * - `STUDIO_RESEARCH_NOT_FOUND`: The research run does not exist in this account. Recovery:
   *   `studio.research.list`.
   *
   * @example Five more ideas about pricing
   * ```ts
   * await moreflow.studioIdeasGenerate({
   *   researchId: "0d9e8f7a-6b5c-4d3e-8f2a-1b0c9d8e7f6a",
   *   count: 5,
   *   steering: "Focus on pricing questions"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeasGenerate(
    input: StudioContractMap["studio.ideas.generate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideas.generate"]['output']>;

  /**
   * Read a Studio idea.
   *
   * Returns the idea with videoIds of the videos created from it. Fails with STUDIO_IDEA_NOT_FOUND
   * (recovery studio.ideas.list).
   *
   * Operation `studio.ideas.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_IDEA_NOT_FOUND`: The idea does not exist in this account. Recovery: `studio.ideas.list`.
   *
   * @example Read an idea
   * ```ts
   * await moreflow.studioIdeasGet({
   *   ideaId: "9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeasGet(
    input: StudioContractMap["studio.ideas.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideas.get"]['output']>;

  /**
   * List Studio ideas.
   *
   * Returns { items, nextCursor }, newest first. Filter by researchId or status (new, saved,
   * dismissed, used). Turn an idea into a video with studio.videos.create { ideaId }.
   *
   * Operation `studio.ideas.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.ideas.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ideas.list`.
   *
   * @example List saved ideas
   * ```ts
   * await moreflow.studioIdeasList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   status: "saved",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeasList(
    input: StudioContractMap["studio.ideas.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideas.list"]['output']>;

  /**
   * Update a Studio idea.
   *
   * Merge patch: status moves new to saved or dismissed and between saved and dismissed; feedback
   * null clears the note. A used idea keeps its status and fails with STUDIO_IDEA_STATUS_INVALID
   * (recovery studio.ideas.get).
   *
   * Operation `studio.ideas.update` (mutation, stable, contract v1).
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
   * - `STUDIO_IDEA_STATUS_INVALID`: The idea status cannot move to the requested value from its
   *   current status. Recovery: `studio.ideas.get`.
   * - `STUDIO_IDEA_NOT_FOUND`: The idea does not exist in this account. Recovery: `studio.ideas.list`.
   *
   * @example Save an idea with a note
   * ```ts
   * await moreflow.studioIdeasUpdate({
   *   ideaId: "9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d",
   *   status: "saved",
   *   feedback: "Film this in the bakery at 6am."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeasUpdate(
    input: StudioContractMap["studio.ideas.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideas.update"]['output']>;

  /**
   * Save a Studio video plan as ideas.
   *
   * Saves each requested brief without an idea as a saved idea (studio.ideas.list shows it) and
   * links it to the brief; committing again returns the same ideas. Create each video with
   * studio.videos.create { ideaId, aspectRatio, durationSeconds, shape } from the brief. Fails with
   * STUDIO_IDEATION_PLAN_EMPTY (recovery studio.ideation.messages.create),
   * STUDIO_IDEATION_BRIEF_NOT_FOUND (recovery studio.ideation.sessions.get),
   * STUDIO_IDEATION_CONFLICT, STUDIO_IDEATION_NOT_FOUND or STUDIO_PROJECT_ARCHIVED.
   *
   * Operation `studio.ideation.ideas.create` (mutation, beta, contract v1).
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
   * - `STUDIO_IDEATION_NOT_FOUND`: The ideation session does not exist on this account. Recovery:
   *   `studio.ideation.sessions.list`.
   * - `STUDIO_IDEATION_PLAN_EMPTY`: The plan has no briefs yet; describe the video first. Recovery:
   *   `studio.ideation.messages.create`.
   * - `STUDIO_IDEATION_BRIEF_NOT_FOUND`: A requested brief key is not in the current plan. Recovery:
   *   `studio.ideation.sessions.get`.
   * - `STUDIO_IDEATION_CONFLICT`: The conversation changed while the plan was saved; read it again and
   *   commit again. Recovery: `studio.ideation.sessions.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The Studio project does not exist on this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived, so no ideas can be saved to it. Recovery:
   *   `studio.projects.unarchive`.
   *
   * @example Save the whole plan
   * ```ts
   * await moreflow.studioIdeationIdeasCreate({
   *   sessionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @example Save two briefs
   * ```ts
   * await moreflow.studioIdeationIdeasCreate({
   *   sessionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   briefKeys: [
   *     "b1",
   *     "b3"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeationIdeasCreate(
    input: StudioContractMap["studio.ideation.ideas.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.ideas.create"]['output']>;

  /**
   * Reply in a Studio video planning conversation.
   *
   * Appends the message and the reply, and returns the session with the updated plan. A brief keeps
   * its key while it is refined; changing its content clears its ideaId. Fails with
   * STUDIO_IDEATION_TURN_LIMIT after 40 messages (recovery studio.ideation.ideas.create),
   * STUDIO_IDEATION_CONFLICT when two messages race (recovery studio.ideation.sessions.get),
   * STUDIO_IDEATION_NOT_FOUND, STUDIO_PROJECT_ARCHIVED, AI_QUOTA_EXCEEDED or AI_UNAVAILABLE.
   *
   * Operation `studio.ideation.messages.create` (mutation, beta, contract v1).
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
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for the conversation turn. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The creative model is temporarily unavailable; send the message again later,
   *   or create the video from a prompt. Recovery: `operations.discovery.get`.
   * - `STUDIO_IDEATION_NOT_FOUND`: The ideation session does not exist on this account. Recovery:
   *   `studio.ideation.sessions.list`.
   * - `STUDIO_IDEATION_TURN_LIMIT`: The conversation is full; commit the plan or start a new
   *   conversation. Recovery: `studio.ideation.ideas.create`.
   * - `STUDIO_IDEATION_CONFLICT`: Another message changed the conversation at the same time; read it
   *   again and resend. Recovery: `studio.ideation.sessions.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The Studio project does not exist on this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project was archived, so the plan cannot change. Recovery:
   *   `studio.projects.unarchive`.
   *
   * @example Answer a question
   * ```ts
   * await moreflow.studioIdeationMessagesCreate({
   *   sessionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   message: "Website and Reels"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeationMessagesCreate(
    input: StudioContractMap["studio.ideation.messages.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.messages.create"]['output']>;

  /**
   * Start a Studio video planning conversation.
   *
   * Returns the session with turns, the plan (briefs) and the open question. Continue with
   * studio.ideation.messages.create; when the plan fits, save it with studio.ideation.ideas.create
   * and create each video with studio.videos.create { ideaId, aspectRatio, durationSeconds, shape }.
   * Fails with STUDIO_PROJECT_ARCHIVED (recovery studio.projects.unarchive), AI_QUOTA_EXCEEDED or
   * AI_UNAVAILABLE.
   *
   * Operation `studio.ideation.sessions.create` (mutation, beta, contract v1).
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
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for the conversation turn. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The creative model is temporarily unavailable; send the message again later,
   *   or create the video from a prompt. Recovery: `operations.discovery.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The Studio project does not exist on this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived, so no new videos can be planned in it.
   *   Recovery: `studio.projects.unarchive`.
   *
   * @example Start from a vague idea
   * ```ts
   * await moreflow.studioIdeationSessionsCreate({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   message: "Something for our new sourdough, for the website and Instagram. Maybe funny?"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeationSessionsCreate(
    input: StudioContractMap["studio.ideation.sessions.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.sessions.create"]['output']>;

  /**
   * Read a Studio video planning conversation.
   *
   * Returns the session with turns, briefs and the open question. Fails with
   * STUDIO_IDEATION_NOT_FOUND (recovery studio.ideation.sessions.list).
   *
   * Operation `studio.ideation.sessions.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_IDEATION_NOT_FOUND`: The ideation session does not exist on this account. Recovery:
   *   `studio.ideation.sessions.list`.
   *
   * @example Read a conversation
   * ```ts
   * await moreflow.studioIdeationSessionsGet({
   *   sessionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeationSessionsGet(
    input: StudioContractMap["studio.ideation.sessions.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.sessions.get"]['output']>;

  /**
   * List Studio video planning conversations.
   *
   * Returns { items, nextCursor } of session summaries (title, brief and message counts), most
   * recently updated first. Read one with studio.ideation.sessions.get.
   *
   * Operation `studio.ideation.sessions.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("studio.ideation.sessions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PROJECT_NOT_FOUND`: The Studio project does not exist on this account. Recovery:
   *   `studio.projects.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.ideation.sessions.list`.
   *
   * @example Recent conversations
   * ```ts
   * await moreflow.studioIdeationSessionsList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioIdeationSessionsList(
    input: StudioContractMap["studio.ideation.sessions.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.ideation.sessions.list"]['output']>;

  /**
   * Cancel a Studio post.
   *
   * Returns the post as cancelled and stops a scheduled dispatch. A post that is already publishing,
   * published or failed fails with STUDIO_POST_NOT_CANCELLABLE (recovery studio.posts.get).
   *
   * Operation `studio.posts.cancel` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_CANCELLABLE`: Only scheduled or draft posts can be cancelled; this post is
   *   already publishing or finished. Recovery: `studio.posts.get`.
   *
   * @example Cancel a scheduled post
   * ```ts
   * await moreflow.studioPostsCancel({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsCancel(
    input: StudioContractMap["studio.posts.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.cancel"]['output']>;

  /**
   * Create a Studio post.
   *
   * Runs the studio.posts.readiness.get checks and fails with the first failing code:
   * STUDIO_EXPORT_REQUIRED (studio.exports.start), STUDIO_AD_QC_NOT_PASSED for an ad export whose QC
   * run has not passed (the recovery of the run, e.g. studio.videos.scenes.retry),
   * STUDIO_EXPORT_INCOMPATIBLE (studio.videos.update { aspectRatio }),
   * STUDIO_SOCIAL_ACCOUNT_NOT_CONNECTED or STUDIO_SOCIAL_ACCOUNT_SCOPES_MISSING (reconnect the
   * social account in the moreflow web app) or STUDIO_SOCIAL_ACCOUNT_NOT_LINKED
   * (studio.projects.update { socialAccountIds }). Omitted platform options default to public posts;
   * TikTok always carries the AI-generated label.
   *
   * Operation `studio.posts.create` (mutation, stable, contract v1).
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
   * - `STUDIO_PLATFORM_OPTIONS_INVALID`: The platform options belong to a different platform than the
   *   post. Recovery: `operations.discovery.get`.
   *
   * @example Draft a TikTok post
   * ```ts
   * await moreflow.studioPostsCreate({
   *   exportId: "9d8c7b6a-5f4e-4d3c-8b2a-1f0e9d8c7b6a",
   *   socialAccountId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   caption: "Three moves before coffee #fitness",
   *   platformOptions: {
   *     platform: "tiktok",
   *     privacyLevel: "public_to_everyone"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsCreate(
    input: StudioContractMap["studio.posts.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.create"]['output']>;

  /**
   * Delete a Studio post.
   *
   * Deletes a draft, cancelled, failed or approval_invalidated post. A scheduled post fails with
   * STUDIO_POST_NOT_EDITABLE (recovery studio.posts.cancel); published and publishing posts are
   * kept.
   *
   * Operation `studio.posts.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_EDITABLE`: Only draft, cancelled or failed posts can be changed or deleted.
   *   Recovery: `studio.posts.get`.
   * - `STUDIO_POST_NOT_FOUND`: The post does not exist in this account. Recovery: `studio.posts.list`.
   *
   * @example Delete a draft
   * ```ts
   * await moreflow.studioPostsDelete({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsDelete(
    input: StudioContractMap["studio.posts.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.delete"]['output']>;

  /**
   * Read a Studio post.
   *
   * Poll this after studio.posts.publish: publishing becomes published (with publicationUrl) or
   * failed (with failureCode). latestMetric is the newest metric checkpoint. Fails with
   * STUDIO_POST_NOT_FOUND (recovery studio.posts.list).
   *
   * Operation `studio.posts.get` (query, stable, contract v1).
   *
   * @example Read a post
   * ```ts
   * await moreflow.studioPostsGet({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsGet(
    input: StudioContractMap["studio.posts.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.get"]['output']>;

  /**
   * List Studio posts.
   *
   * Returns { items, nextCursor }, newest first. Filter by projectId, videoId or status (draft,
   * scheduled, publishing, published, failed, cancelled, approval_invalidated). Each post carries
   * canManage.
   *
   * Operation `studio.posts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.posts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.posts.list`.
   *
   * @example List scheduled posts
   * ```ts
   * await moreflow.studioPostsList({
   *   status: "scheduled",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsList(
    input?: StudioContractMap["studio.posts.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.list"]['output']>;

  /**
   * List post metrics.
   *
   * Returns { items, nextCursor }, newest observation first, one row per checkpoint (h1, h24, h72,
   * d7, d28). available is false with unavailableReason provider_unsupported (TikTok),
   * token_revoked, not_found or provider_error when the platform reported nothing.
   *
   * Operation `studio.posts.metrics.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.posts.metrics.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.posts.metrics.list`.
   *
   * @example List metrics of a post
   * ```ts
   * await moreflow.studioPostsMetricsList({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsMetricsList(
    input: StudioContractMap["studio.posts.metrics.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.metrics.list"]['output']>;

  /**
   * Publish a Studio post.
   *
   * Returns the post as publishing; poll studio.posts.get until it is published (publicationUrl) or
   * failed (failureCode). A failed post is retried by calling this again. Runs the readiness checks
   * of studio.posts.create first. Under a standing approval the rule must cover { provider, social
   * account, studio_post, projectId }, otherwise CONFIRMATION_REQUIRED. STUDIO_PUBLISH_FAILED
   * (retryable) means the dispatch could not start; nothing was posted.
   *
   * Operation `studio.posts.publish` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_PUBLISHABLE`: The post is not ready to publish: its export, account link or
   *   readiness checks failed. Recovery: `studio.posts.get`.
   * - `STUDIO_PUBLISH_FAILED`: The platform rejected the post or could not complete the publish; the
   *   failure is retryable. Recovery: `studio.posts.publish`.
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: The Studio publishing worker is not configured on this server,
   *   so nothing was posted. Only the server operator can configure it; no caller recovery exists.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Publish a post
   * ```ts
   * await moreflow.studioPostsPublish({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsPublish(
    input: StudioContractMap["studio.posts.publish"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.publish"]['output']>;

  /**
   * Check post readiness.
   *
   * Returns { ready, platform, checks: [{ code, ok, message, recovery }] }. Each failing check names
   * the STUDIO_* code studio.posts.create would fail with and the remediation (studio.exports.start,
   * studio.videos.scenes.retry, studio.videos.update, reconnecting the social account in the
   * moreflow web app, or studio.projects.update). An ad export (one with a placement) also needs a
   * passed QC run (STUDIO_AD_QC_NOT_PASSED; see studio.ads.delivery.get). Unknown ids fail with
   * STUDIO_EXPORT_NOT_FOUND or STUDIO_SOCIAL_ACCOUNT_NOT_FOUND.
   *
   * Operation `studio.posts.readiness.get` (query, stable, contract v1).
   *
   * @example Check an export for Instagram
   * ```ts
   * await moreflow.studioPostsReadinessGet({
   *   exportId: "9d8c7b6a-5f4e-4d3c-8b2a-1f0e9d8c7b6a",
   *   socialAccountId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsReadinessGet(
    input: StudioContractMap["studio.posts.readiness.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.readiness.get"]['output']>;

  /**
   * Schedule a Studio post.
   *
   * Returns the post as scheduled. Rescheduling a scheduled post replaces its time. At the scheduled
   * time the post is published; if it was scheduled under a standing approval that no longer covers
   * it, it becomes approval_invalidated instead. Fails with STUDIO_SCHEDULE_INVALID outside 5
   * minutes to 90 days ahead, the readiness codes of studio.posts.create, or CONFIRMATION_REQUIRED.
   *
   * Operation `studio.posts.schedule` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_PUBLISHABLE`: The post is not ready to publish: its export, account link or
   *   readiness checks failed. Recovery: `studio.posts.get`.
   * - `STUDIO_PUBLISH_FAILED`: The platform rejected the post or could not complete the publish; the
   *   failure is retryable. Recovery: `studio.posts.publish`.
   * - `STUDIO_SCHEDULE_INVALID`: The scheduled time must be at least 5 minutes ahead and no more than
   *   90 days away. Recovery: `studio.posts.schedule`.
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: The Studio publishing worker is not configured on this server,
   *   so nothing is scheduled. Only the server operator can configure it; no caller recovery exists.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Schedule for Monday morning
   * ```ts
   * await moreflow.studioPostsSchedule({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   scheduledAt: "2026-11-02T08:00:00+01:00"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsSchedule(
    input: StudioContractMap["studio.posts.schedule"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.schedule"]['output']>;

  /**
   * Update a Studio post.
   *
   * Only the given fields change; platform options merge field by field and must match the post
   * platform (STUDIO_PLATFORM_OPTIONS_INVALID). Editing a scheduled post cancels its dispatch and
   * returns it to draft, because the approval covered the earlier text; schedule it again. Other
   * statuses fail with STUDIO_POST_NOT_EDITABLE (recovery studio.posts.get).
   *
   * Operation `studio.posts.update` (mutation, stable, contract v1).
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
   * - `STUDIO_POST_NOT_EDITABLE`: Only draft, cancelled or failed posts can be changed or deleted.
   *   Recovery: `studio.posts.get`.
   * - `STUDIO_PLATFORM_OPTIONS_INVALID`: The platform options belong to a different platform than the
   *   post. Recovery: `operations.discovery.get`.
   *
   * @example Change the caption
   * ```ts
   * await moreflow.studioPostsUpdate({
   *   postId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   caption: "Three moves before coffee, day two #fitness"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPostsUpdate(
    input: StudioContractMap["studio.posts.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.posts.update"]['output']>;

  /**
   * Read a Studio stock presenter.
   *
   * Returns one entry of studio.presenters.list, retired presenters included. Fails with
   * STUDIO_PRESENTER_NOT_FOUND for an unknown id (recovery studio.presenters.list).
   *
   * Operation `studio.presenters.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PRESENTER_NOT_FOUND`: The id is not a stock presenter. Recovery:
   *   `studio.presenters.list`.
   *
   * @example Anna
   * ```ts
   * await moreflow.studioPresentersGet({
   *   presenterId: "presenter_anna"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPresentersGet(
    input: StudioContractMap["studio.presenters.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.presenters.get"]['output']>;

  /**
   * List Studio stock presenters.
   *
   * Returns { items, nextCursor }, active presenters in library order (retired ones only with
   * includeRetired). Each item: id, name, appearance, summary { de, en }, languages, voices [{
   * language, provider, voice }], rendering { provider, reference }, provenance, status and
   * previewUrl (a small public portrait JPEG for a picker; absent without a configured web origin).
   * Pick one for an ad with studio.videos.create { ad: { brief, script, presenterId } }; every scene
   * of that ad shows the presenter's face and speaks in its voice for the ad language, and its
   * exports are flagged for the AI-generated label.
   *
   * Operation `studio.presenters.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.presenters.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.presenters.list`.
   *
   * @example Presenters for a German ad
   * ```ts
   * await moreflow.studioPresentersList({
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioPresentersList(
    input?: StudioContractMap["studio.presenters.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.presenters.list"]['output']>;

  /**
   * Archive a Studio project.
   *
   * Archiving an archived project returns it unchanged. A project with scheduled posts fails with
   * STUDIO_PROJECT_HAS_SCHEDULED_POSTS (recovery studio.posts.cancel for one of them).
   *
   * Operation `studio.projects.archive` (mutation, stable, contract v1).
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
   * - `STUDIO_PROJECT_HAS_SCHEDULED_POSTS`: The project has scheduled posts; cancel them before
   *   archiving the project. Recovery: `studio.posts.list`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Archive a project
   * ```ts
   * await moreflow.studioProjectsArchive({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioProjectsArchive(
    input: StudioContractMap["studio.projects.archive"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.archive"]['output']>;

  /**
   * Propose a Studio project brief.
   *
   * Returns { brief } without saving it; edit it and save it with studio.projects.update { brief }.
   * A website that cannot be read fails with STUDIO_WEBSITE_UNREACHABLE (recovery
   * studio.projects.update to type the brief).
   *
   * Operation `studio.projects.brief.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for drafting a brief. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The AI drafting service is temporarily unavailable; retry later. Recovery:
   *   `operations.discovery.get`.
   * - `STUDIO_WEBSITE_UNREACHABLE`: The website could not be read; the brief cannot be drafted from
   *   it. Recovery: `studio.projects.update`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Draft a brief from a website
   * ```ts
   * await moreflow.studioProjectsBriefPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   websiteUrl: "https://example.com",
   *   language: "en"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioProjectsBriefPropose(
    input: StudioContractMap["studio.projects.brief.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.brief.propose"]['output']>;

  /**
   * Create a Studio project.
   *
   * Creates an active project. Omitted defaults are 9:16, standard quality (HeyGen Video 1) and 15
   * seconds. Fails with STUDIO_PROJECT_LIMIT_REACHED at 20 active projects (recovery
   * studio.projects.archive), STUDIO_CHARACTER_NOT_FOUND (recovery studio.characters.list) or
   * STUDIO_SOCIAL_ACCOUNT_NOT_FOUND (recovery studio.socialAccounts.list) for ids outside the
   * account.
   *
   * Operation `studio.projects.create` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_ASSET_NOT_FOUND`: A referenced media asset does not exist in this account. Recovery:
   *   `media.assets.list`.
   * - `STUDIO_PROJECT_LIMIT_REACHED`: The account has reached its active project limit; archive a
   *   project to make room. Recovery: `studio.projects.list`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: A characterId does not name a character of this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_SOCIAL_ACCOUNT_NOT_FOUND`: A socialAccountId does not name a social account connected to
   *   this account. Recovery: `studio.socialAccounts.list`.
   *
   * @example Create a project for a bakery
   * ```ts
   * await moreflow.studioProjectsCreate({
   *   name: "Spring bakery reels",
   *   brief: {
   *     audience: "Local families",
   *     offer: "Fresh sourdough every morning",
   *     language: "en"
   *   },
   *   formats: [
   *     "instagram_reel",
   *     "tiktok"
   *   ],
   *   characterIds: [
   *     "2b7e1c4d-9f3a-4e8b-a1c2-d3e4f5a6b7c8"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioProjectsCreate(
    input: StudioContractMap["studio.projects.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.create"]['output']>;

  /**
   * Delete a Studio project.
   *
   * Deletes the project and every child row (research, ideas, videos, versions, takes, generations,
   * exports, posts). Only archived projects can be deleted; an active one fails with
   * STUDIO_PROJECT_NOT_ARCHIVED (recovery studio.projects.archive).
   *
   * Operation `studio.projects.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_PROJECT_NOT_ARCHIVED`: Only archived projects can be deleted. Recovery:
   *   `studio.projects.archive`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Delete an archived project
   * ```ts
   * await moreflow.studioProjectsDelete({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioProjectsDelete(
    input: StudioContractMap["studio.projects.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.delete"]['output']>;

  /**
   * Read a Studio project.
   *
   * Returns the project with its brief, brand, formats, video defaults, characterIds,
   * socialAccountIds, canManage and videoCounts exact per stage (total, inProgress, draft, ready,
   * failed). Fails with STUDIO_PROJECT_NOT_FOUND (recovery studio.projects.list).
   *
   * Operation `studio.projects.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Read a project
   * ```ts
   * await moreflow.studioProjectsGet({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioProjectsGet(
    input: StudioContractMap["studio.projects.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.get"]['output']>;

  /**
   * List Studio projects.
   *
   * Returns { items, nextCursor } ordered by last update. Pass status to see only active or archived
   * projects and nextCursor to page. Each project carries canManage and videoCounts (total,
   * inProgress, draft, ready, failed).
   *
   * Operation `studio.projects.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.projects.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.projects.list`.
   *
   * @example List active projects
   * ```ts
   * await moreflow.studioProjectsList({
   *   status: "active",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioProjectsList(
    input?: StudioContractMap["studio.projects.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.list"]['output']>;

  /**
   * Unarchive a Studio project.
   *
   * Unarchiving an active project returns it unchanged. Fails with STUDIO_PROJECT_LIMIT_REACHED when
   * 20 projects are already active (recovery studio.projects.archive).
   *
   * Operation `studio.projects.unarchive` (mutation, stable, contract v1).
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
   * - `STUDIO_PROJECT_LIMIT_REACHED`: The account has reached its active project limit; archive a
   *   project to make room. Recovery: `studio.projects.list`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Unarchive a project
   * ```ts
   * await moreflow.studioProjectsUnarchive({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioProjectsUnarchive(
    input: StudioContractMap["studio.projects.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.unarchive"]['output']>;

  /**
   * Update a Studio project.
   *
   * Only the given fields change; null clears a brief or brand field; arrays replace. An archived
   * project fails with STUDIO_PROJECT_ARCHIVED (recovery studio.projects.unarchive). Unknown
   * characters or social accounts fail as in studio.projects.create.
   *
   * Operation `studio.projects.update` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_ASSET_NOT_FOUND`: A referenced media asset does not exist in this account. Recovery:
   *   `media.assets.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it before changing it or creating
   *   videos in it. Recovery: `studio.projects.unarchive`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: A characterId does not name a character of this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_SOCIAL_ACCOUNT_NOT_FOUND`: A socialAccountId does not name a social account connected to
   *   this account. Recovery: `studio.socialAccounts.list`.
   *
   * @example Rename and recolour a project
   * ```ts
   * await moreflow.studioProjectsUpdate({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   name: "Summer bakery reels",
   *   brand: {
   *     primaryColor: "#c2410c"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioProjectsUpdate(
    input: StudioContractMap["studio.projects.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.projects.update"]['output']>;

  /**
   * Cancel Studio research.
   *
   * Moves a queued or running run (any phase) to cancelled and stops its workflow; copied media is
   * deleted and ideas already written stay. A finished run fails with
   * STUDIO_RESEARCH_NOT_CANCELLABLE (recovery studio.research.get).
   *
   * Operation `studio.research.cancel` (mutation, stable, contract v1).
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
   * - `STUDIO_RESEARCH_NOT_CANCELLABLE`: The research run already finished and cannot be cancelled.
   *   Recovery: `studio.research.get`.
   * - `STUDIO_RESEARCH_NOT_FOUND`: The research run does not exist in this account. Recovery:
   *   `studio.research.list`.
   *
   * @example Cancel a run
   * ```ts
   * await moreflow.studioResearchCancel({
   *   researchId: "0d9e8f7a-6b5c-4d3e-8f2a-1b0c9d8e7f6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioResearchCancel(
    input: StudioContractMap["studio.research.cancel"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.research.cancel"]['output']>;

  /**
   * Read Studio research.
   *
   * Poll after studio.research.start or studio.ideas.generate until status is succeeded, failed or
   * cancelled; then list its ideas with studio.ideas.list { projectId, researchId }. Fails with
   * STUDIO_RESEARCH_NOT_FOUND (recovery studio.research.list).
   *
   * Operation `studio.research.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_RESEARCH_NOT_FOUND`: The research run does not exist in this account. Recovery:
   *   `studio.research.list`.
   *
   * @example Read a research run
   * ```ts
   * await moreflow.studioResearchGet({
   *   researchId: "0d9e8f7a-6b5c-4d3e-8f2a-1b0c9d8e7f6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioResearchGet(
    input: StudioContractMap["studio.research.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.research.get"]['output']>;

  /**
   * List Studio research.
   *
   * Returns { items, nextCursor }, newest first; filter by status. An unknown project fails with
   * STUDIO_PROJECT_NOT_FOUND (recovery studio.projects.list).
   *
   * Operation `studio.research.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.research.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.research.list`.
   *
   * @example List finished research
   * ```ts
   * await moreflow.studioResearchList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   status: "succeeded",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioResearchList(
    input: StudioContractMap["studio.research.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.research.list"]['output']>;

  /**
   * Start Studio research.
   *
   * Returns the run as queued; poll studio.research.get. Profile and reference runs fetch public
   * Instagram, TikTok or YouTube items, extract media evidence, summarise hooks, formats and topics,
   * then write 10 ideas; prompt runs only write ideas. Reserves AI credits for the run and settles
   * the measured cost. Fails with STUDIO_RESEARCH_SOURCE_INVALID (details.fieldViolations; retry
   * with a corrected source), STUDIO_RESEARCH_LIMIT_REACHED at 2 active runs (recovery
   * studio.research.get), AI_QUOTA_EXCEEDED, STUDIO_PROJECT_ARCHIVED (recovery
   * studio.projects.unarchive) or STUDIO_PROJECT_NOT_FOUND.
   *
   * Operation `studio.research.start` (job, stable, contract v1).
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
   * - `STUDIO_RESEARCH_SOURCE_INVALID`: The research source is invalid; the field path names the value
   *   to correct. Recovery: `studio.research.start`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for this run. Recovery:
   *   `billing.entitlements.get`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it first. Recovery:
   *   `studio.projects.unarchive`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_PROVIDER_NOT_CONFIGURED`: Studio research is not available in this environment; only the
   *   server operator can configure it. Recovery: `operations.discovery.get`.
   * - `STUDIO_RESEARCH_LIMIT_REACHED`: The account already runs its maximum number of research runs at
   *   once; wait for one to finish or cancel it. Recovery: `studio.research.list`.
   *
   * @example Analyse an Instagram profile
   * ```ts
   * await moreflow.studioResearchStart({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   source: {
   *     kind: "profile",
   *     profileUrl: "https://www.instagram.com/examplebakery/"
   *   }
   * });
   * ```
   *
   * @example Ideas from a prompt
   * ```ts
   * await moreflow.studioResearchStart({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   source: {
   *     kind: "prompt",
   *     prompt: "Behind the scenes of a sourdough bakery"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioResearchStart(
    input: StudioContractMap["studio.research.start"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.research.start"]['output']>;

  /**
   * Read Studio settings.
   *
   * Returns repromptAutoStartLimitCents (default 200; a change whose regeneration costs at most this
   * starts without confirmation, 0 always asks), syntheticDisclosureEnabled (default false; when
   * true every export burns an AI-generated label over generated clips), the currency, the
   * capabilities canManage, canVerifyLikeness, canGenerateVideo and canPublish, videoModels (the
   * models a custom quality may name, with availability, their resolutions, the aspect ratios they
   * render and whether likeness scenes fall back to the pro model), defaultVideoModel (the custom
   * model taken when none is named), tierModels (the model standard and pro run now, id and label),
   * and qualityResolutions (the resolutions of standard and pro). Clients show actions only when the
   * capability is true; every mutation re-checks. This read never changes data.
   *
   * Operation `studio.settings.get` (query, stable, contract v1).
   *
   * @example Read Studio settings
   * ```ts
   * await moreflow.studioSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioSettingsGet(
    input?: StudioContractMap["studio.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.settings.get"]['output']>;

  /**
   * Update Studio settings.
   *
   * Owners and administrators set repromptAutoStartLimitCents (0–10000) and
   * syntheticDisclosureEnabled; omitted fields keep their value. A change whose regeneration
   * estimate is at or under the limit starts automatically; anything above asks for a one-tap cost
   * confirmation. syntheticDisclosureEnabled applies to exports rendered afterwards; existing
   * exports keep what they were rendered with. Returns the same shape as studio.settings.get.
   *
   * Operation `studio.settings.update` (mutation, beta, contract v2).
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
   * - `STUDIO_SETTINGS_LIMIT_INVALID`: repromptAutoStartLimitCents is outside the allowed 0–10000 EUR
   *   cents range. Recovery: `studio.settings.update`.
   *
   * @example Allow up to 5 EUR without confirmation
   * ```ts
   * await moreflow.studioSettingsUpdate({
   *   repromptAutoStartLimitCents: 500
   * });
   * ```
   *
   * @example Label exports as AI-generated
   * ```ts
   * await moreflow.studioSettingsUpdate({
   *   syntheticDisclosureEnabled: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioSettingsUpdate(
    input?: StudioContractMap["studio.settings.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.settings.update"]['output']>;

  /**
   * List social accounts.
   *
   * Returns { items, nextCursor }, newest connection first. status is connected, scopes_missing
   * (reconnect in the moreflow web app to grant publishing) or revoked. canPublish and
   * canReadMetrics are server capabilities; TikTok never reports metrics. Link an account to a
   * project with studio.projects.update { socialAccountIds }.
   *
   * Operation `studio.socialAccounts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.socialAccounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.socialAccounts.list`.
   *
   * @example List Instagram accounts
   * ```ts
   * await moreflow.studioSocialAccountsList({
   *   platform: "instagram",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioSocialAccountsList(
    input?: StudioContractMap["studio.socialAccounts.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.socialAccounts.list"]['output']>;

  /**
   * Read a Studio starter template.
   *
   * Returns one entry of studio.templates.list. Fill the required slots and create the video with
   * studio.videos.create { templateId, slots }; a slot value that is missing or invalid fails with
   * VALIDATION_ERROR naming the slot (recovery studio.templates.get).
   *
   * Operation `studio.templates.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_TEMPLATE_NOT_FOUND`: The template id is not a starter template. Recovery:
   *   `studio.templates.list`.
   *
   * @example Product close-up
   * ```ts
   * await moreflow.studioTemplatesGet({
   *   templateId: "product_close_up"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioTemplatesGet(
    input: StudioContractMap["studio.templates.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.templates.get"]['output']>;

  /**
   * List Studio starter templates.
   *
   * Returns { items, nextCursor } with one entry per template : id, name { de, en }, purpose { de,
   * en }, exampleClip (null until one is produced), shape, aspectRatio, durationSeconds and slots.
   * Create a video from one with studio.videos.create { templateId, slots }.
   *
   * Operation `studio.templates.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.templates.list`.
   *
   * @example All formats
   * ```ts
   * await moreflow.studioTemplatesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioTemplatesList(
    input?: StudioContractMap["studio.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.templates.list"]['output']>;

  /**
   * Propose a Studio video brief.
   *
   * With templateId and slots the brief is rendered from the template in the video language
   * (language, else the project language, else the default) without any AI call (no credits):
   * readiness is ready, assumptions and questions are empty, and missingFields lists the empty
   * fields. Slot errors fail like studio.videos.create (VALIDATION_ERROR naming the slot). Returns {
   * brief, assumptions, missingFields, questions, readiness } without saving anything. readiness is
   * needs_answers only when the request names no concrete subject or action to film; then questions
   * holds one or two questions with 2–6 choices. Otherwise it is ready and every value the request
   * did not state is listed in assumptions with its source (project_brief, company_context, default,
   * prompt). A shot-level request (timed beats, camera, light) is always ready. Confirm or edit the
   * brief, then create the video with studio.videos.create { prompt, ideaId or templateId with
   * slots, projectId, brief }. Fails with STUDIO_PROJECT_ARCHIVED (recovery
   * studio.projects.unarchive), AI_QUOTA_EXCEEDED or AI_UNAVAILABLE (recovery studio.videos.create
   * without a brief).
   *
   * Operation `studio.videos.brief.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left for assessing a video request. Recovery:
   *   `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The assessment model is temporarily unavailable; create the video from the
   *   prompt directly. Recovery: `studio.videos.create`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it before planning videos in it.
   *   Recovery: `studio.projects.unarchive`.
   * - `STUDIO_CHARACTER_MENTION_UNRESOLVED`: A @mention in the prompt does not match an active
   *   character of this account. Recovery: `studio.characters.list`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_IDEA_NOT_FOUND`: The idea does not exist in this account. Recovery: `studio.ideas.list`.
   * - `STUDIO_PROMPT_REQUIRED`: Provide exactly one of a prompt or an ideaId. Recovery:
   *   `operations.discovery.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   *
   * @example Assess a vague request
   * ```ts
   * await moreflow.studioVideosBriefPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   prompt: "Something cool for Instagram",
   *   language: "en"
   * });
   * ```
   *
   * @example Assess a request with a mascot
   * ```ts
   * await moreflow.studioVideosBriefPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   prompt: "@Flow types fast and sends off a stack of letters as paper airplanes"
   * });
   * ```
   *
   * @example Brief from a starter template
   * ```ts
   * await moreflow.studioVideosBriefPropose({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   templateId: "product_close_up",
   *   slots: {
   *     product: "the ceramic pour-over kettle",
   *     message: "It pours evenly and keeps its heat"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosBriefPropose(
    input: StudioContractMap["studio.videos.brief.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.brief.propose"]['output']>;

  /**
   * Change a video.
   *
   * Returns the change version in status drafting; poll studio.videos.get. When drafted: cost 0
   * makes it current (autoStart skipped_no_cost); with autoStart and a cost at or under the limit
   * the generation starts (started); otherwise autoStart is confirmation_required and
   * studio.generations.start { confirmed: true } starts it. With audioMode the draft switches the
   * whole video to that audio mode (voice_over, dialog or none); the version's audioMode reports it.
   * Fails with STUDIO_GENERATION_ACTIVE (recovery studio.generations.get), STUDIO_VIDEO_DRAFTING
   * (recovery studio.videos.get), STUDIO_SCENE_NOT_FOUND (recovery studio.videos.versions.get) or
   * STUDIO_AUDIO_MODE_UNCHANGED (the video already uses that audio mode).
   *
   * Operation `studio.videos.changes.propose` (mutation, stable, contract v1).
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
   * - `STUDIO_AUDIO_MODE_UNCHANGED`: The video already uses the requested audio mode; pick another
   *   one. Recovery: `operations.discovery.get`.
   * - `STUDIO_GENERATION_UNAVAILABLE`: The Studio worker that drafts videos cannot be reached; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `STUDIO_SCENE_NOT_FOUND`: A sceneId does not exist in the version being changed. Recovery:
   *   `studio.videos.versions.list`.
   * - `STUDIO_VERSION_NOT_FOUND`: The video has no drafted version, or no version with this versionId.
   *   Recovery: `studio.videos.versions.list`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still being drafted; poll the video until
   *   drafting completes. Recovery: `studio.videos.get`.
   *
   * @example Brighter opening
   * ```ts
   * await moreflow.studioVideosChangesPropose({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   instruction: "Make the first scene brighter and end on the logo.",
   *   autoStart: false
   * });
   * ```
   *
   * @example Dialog instead of a voice-over
   * ```ts
   * await moreflow.studioVideosChangesPropose({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   audioMode: "dialog",
   *   autoStart: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosChangesPropose(
    input: StudioContractMap["studio.videos.changes.propose"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.changes.propose"]['output']>;

  /**
   * Create a Studio video.
   *
   * Returns the video in status drafting; suggestedShape is set when drafting completes. Exactly one
   * of prompt, ideaId, templateId or ad (STUDIO_PROMPT_REQUIRED). An ad { brief, script }
   * (studio.ads.scripts.generate) is checked again (VALIDATION_ERROR with details.issues, e.g. an
   * unsupported claim; recovery studio.ads.scripts.generate), drafts one presenter speaking every
   * beat to the camera in one setting as a 9:16 story, and is recorded on the video (brief.ad: hook,
   * beats, offer, callToAction, brandKit); it takes no slots, brief or audioMode. A templateId with
   * its slots (studio.templates.get) fills the brief and the shot structure of the drafted scenes,
   * takes the template shape and aspect ratio unless given, and records the template on the video
   * (brief.template); a missing or invalid slot fails with VALIDATION_ERROR naming it (recovery
   * studio.templates.get). With templateId an optional brief (the template brief from
   * studio.videos.brief.propose, edited as needed) replaces the rendered brief fields and keeps the
   * template reference; without it the rendered brief is used. An optional brief is stored on the
   * video and every draft follows it; its cast must be characters of the account
   * (STUDIO_CHARACTER_NOT_FOUND). referenceImageIds are finished private uploads
   * (storage.uploads.start with purpose studio_video_reference) that every scene is generated
   * against; an unusable one fails with VALIDATION_ERROR naming it (recovery storage.uploads.start).
   * \@Name mentions must match active characters (STUDIO_CHARACTER_MENTION_UNRESOLVED, recovery
   * studio.characters.list). An archived project fails with STUDIO_PROJECT_ARCHIVED (recovery
   * studio.projects.unarchive); auto-creating a project at the 20-project limit fails with
   * STUDIO_PROJECT_LIMIT_REACHED (recovery studio.projects.archive).
   *
   * Operation `studio.videos.create` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_VIDEO_MODEL_CONFLICT`: videoModel was sent with the standard or pro quality; only the
   *   custom quality runs a named model. Recovery: `studio.videos.create`.
   * - `STUDIO_CHARACTER_MENTION_UNRESOLVED`: A @mention in the prompt does not match an active
   *   character of this account. Recovery: `studio.characters.list`.
   * - `STUDIO_CHARACTER_NOT_FOUND`: The character does not exist in this account. Recovery:
   *   `studio.characters.list`.
   * - `STUDIO_IDEA_NOT_FOUND`: The idea does not exist in this account. Recovery: `studio.ideas.list`.
   * - `STUDIO_PROJECT_ARCHIVED`: The project is archived; unarchive it before changing it or creating
   *   videos in it. Recovery: `studio.projects.unarchive`.
   * - `STUDIO_PROMPT_REQUIRED`: Provide exactly one of a prompt, an ideaId, a templateId or an ad.
   *   Recovery: `operations.discovery.get`.
   * - `STUDIO_ASPECT_RATIO_UNSUPPORTED`: The selected quality or model does not render the requested
   *   aspect ratio; the message lists the supported ones. Recovery: `operations.discovery.get`.
   * - `STUDIO_GENERATION_UNAVAILABLE`: The Studio worker that drafts videos cannot be reached; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `STUDIO_PROJECT_LIMIT_REACHED`: No projectId was given, so a project would be created, but the
   *   account already has its maximum number of active projects; archive one or pass a projectId.
   *   Recovery: `studio.projects.list`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_RESOLUTION_UNSUPPORTED`: The selected quality or model does not render the requested
   *   resolution; the message lists the supported ones. Recovery: `operations.discovery.get`.
   *
   * @example Video from a prompt
   * ```ts
   * await moreflow.studioVideosCreate({
   *   prompt: "@Mia shows how our sourdough is baked at 5 am",
   *   aspectRatio: "9:16"
   * });
   * ```
   *
   * @example Video from an idea
   * ```ts
   * await moreflow.studioVideosCreate({
   *   ideaId: "7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d"
   * });
   * ```
   *
   * @example Video from a starter template
   * ```ts
   * await moreflow.studioVideosCreate({
   *   templateId: "product_close_up",
   *   slots: {
   *     product: "the ceramic pour-over kettle",
   *     message: "It pours evenly and keeps its heat"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosCreate(
    input?: StudioContractMap["studio.videos.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.create"]['output']>;

  /**
   * Delete a Studio video.
   *
   * Deletes the video and every child row. Fails with STUDIO_GENERATION_ACTIVE while a generation
   * runs (recovery studio.generations.cancel) and STUDIO_VIDEO_HAS_SCHEDULED_POSTS while posts are
   * scheduled (recovery studio.posts.cancel).
   *
   * Operation `studio.videos.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_GENERATION_ACTIVE`: A generation is running for this video; cancel it before deleting
   *   the video. Recovery: `studio.generations.list`.
   * - `STUDIO_VIDEO_HAS_SCHEDULED_POSTS`: Scheduled posts use this video; cancel them before deleting
   *   the video. Recovery: `studio.posts.list`.
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist in this account. Recovery:
   *   `studio.videos.list`.
   *
   * @example Delete a video
   * ```ts
   * await moreflow.studioVideosDelete({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosDelete(
    input: StudioContractMap["studio.videos.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.delete"]['output']>;

  /**
   * Change the dialog voices.
   *
   * Returns the new editor version (incomplete when a dialog scene must be regenerated). The
   * version's document.dialogue lists every speaker with its voice. Fails with
   * STUDIO_DIALOGUE_NOT_AVAILABLE for a video that is not a dialog (recovery
   * studio.videos.changes.propose audioMode dialog), STUDIO_ELEVENLABS_UNAVAILABLE where ElevenLabs
   * is not configured, STUDIO_DIALOGUE_SPEAKER_NOT_FOUND for an unknown speaker,
   * STUDIO_DIALOGUE_UNCHANGED, STUDIO_GENERATION_ACTIVE and STUDIO_VIDEO_DRAFTING.
   *
   * Operation `studio.videos.dialogue.update` (mutation, beta, contract v2).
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
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist on this account. Recovery:
   *   `studio.videos.list`.
   * - `STUDIO_DIALOGUE_NOT_AVAILABLE`: The version is not a dialog, so it has no speaker voices.
   *   Recovery: `studio.videos.changes.propose`.
   * - `STUDIO_ELEVENLABS_UNAVAILABLE`: ElevenLabs is not configured in this deployment. Recovery:
   *   `studio.videos.dialogue.update`.
   * - `STUDIO_DIALOGUE_SPEAKER_NOT_FOUND`: A voice names a speaker no dialog line has, or voices were
   *   sent for a dialog the video model voices alone. Recovery: `studio.videos.versions.get`.
   * - `STUDIO_DIALOGUE_UNCHANGED`: The dialog already has this source and these voices. Recovery:
   *   `studio.videos.versions.get`.
   * - `STUDIO_GENERATION_ACTIVE`: A generation of the video is running. Recovery:
   *   `studio.generations.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_VERSION_NOT_FOUND`: The video has no drafted version, or no version with this versionId.
   *   Recovery: `studio.videos.versions.list`.
   *
   * @example Give the grandmother another voice
   * ```ts
   * await moreflow.studioVideosDialogueUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   voices: [
   *     {
   *       speaker: "the grandmother",
   *       voice: "matilda"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosDialogueUpdate(
    input: StudioContractMap["studio.videos.dialogue.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.dialogue.update"]['output']>;

  /**
   * Duplicate a video.
   *
   * Returns the new video in draft review (status draft, no current version). Its scenes are the
   * source's current scenes with recomputed fingerprints; the copy keeps the source's prompt,
   * reference images and confirmed brief; takes and editor timelines are not copied, so quote and
   * start the copy with studio.generations.estimate and studio.generations.start. Use it when
   * studio.videos.update fails with STUDIO_SHAPE_LOCKED for a new aspect ratio. Fails with
   * STUDIO_NOTHING_TO_DUPLICATE when the source has no drafted scenes (recovery studio.videos.update
   * with its shape), STUDIO_VIDEO_DRAFTING while the source drafts (recovery studio.videos.get),
   * STUDIO_PROJECT_ARCHIVED (recovery studio.projects.unarchive) and STUDIO_CHARACTER_NOT_FOUND or
   * STUDIO_ASSET_NOT_FOUND when a scene references something deleted since.
   *
   * Operation `studio.videos.duplicate` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_VIDEO_MODEL_CONFLICT`: videoModel was sent with the standard or pro quality; only the
   *   custom quality runs a named model. Recovery: `studio.videos.duplicate`.
   * - `STUDIO_NOTHING_TO_DUPLICATE`: The source video has no drafted scenes yet (its first draft
   *   failed). Recovery: `studio.videos.update`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the source video is still drafting. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_PROJECT_ARCHIVED`: The source video's project is archived. Recovery:
   *   `studio.projects.unarchive`.
   * - `STUDIO_ASPECT_RATIO_UNSUPPORTED`: The selected quality or model does not render the requested
   *   aspect ratio; the message lists the supported ones. Recovery: `operations.discovery.get`.
   * - `STUDIO_PROJECT_NOT_FOUND`: The project does not exist in this account. Recovery:
   *   `studio.projects.list`.
   * - `STUDIO_RESOLUTION_UNSUPPORTED`: The selected quality or model does not render the requested
   *   resolution; the message lists the supported ones. Recovery: `operations.discovery.get`.
   *
   * @example Copy a video into 16:9
   * ```ts
   * await moreflow.studioVideosDuplicate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   aspectRatio: "16:9"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosDuplicate(
    input: StudioContractMap["studio.videos.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.duplicate"]['output']>;

  /**
   * Read a Studio video.
   *
   * Clients poll this while the status is drafting or generating. lengthBounds gives the lengths
   * studio.videos.update durationSeconds accepts: 4–180 s before the first generation (the shape
   * follows the length), the locked shape's bounds after it (a clip 4–15 s, a story 8–180 s);
   * capabilities.canChangeLength says whether a length can be set now. Fails with
   * STUDIO_VIDEO_NOT_FOUND (recovery studio.videos.list).
   *
   * Operation `studio.videos.get` (query, stable, contract v1).
   *
   * @example Read a video
   * ```ts
   * await moreflow.studioVideosGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosGet(
    input: StudioContractMap["studio.videos.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.get"]['output']>;

  /**
   * Approve a scene keyframe.
   *
   * Charges nothing. Fails with STUDIO_KEYFRAME_NOT_FOUND (recovery studio.videos.keyframes.create)
   * when the scene has no keyframe and STUDIO_KEYFRAME_STALE (recovery
   * studio.videos.keyframes.create) when the scene changed after the keyframe was made.
   *
   * Operation `studio.videos.keyframes.approve` (mutation, stable, contract v1).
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
   * @example Approve a scene keyframe
   * ```ts
   * await moreflow.studioVideosKeyframesApprove({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   sceneId: "scene-1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosKeyframesApprove(
    input: StudioContractMap["studio.videos.keyframes.approve"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.keyframes.approve"]['output']>;

  /**
   * Make scene keyframes.
   *
   * Returns each scene's keyframe in document order (state current, approved, upstreamSceneId,
   * chargedCents). Quote it first: each scene's keyframes[].estimatedCents on
   * studio.videos.versions.get (or keyframes.totalCents of studio.generations.estimate), and pass
   * the total as expectedTotalCents. Approve one with studio.videos.keyframes.approve; an approved,
   * current keyframe becomes the first frame of the next take when the video model accepts one with
   * the scene's inputs (versions.get firstFrame says whether). Fails with STUDIO_ESTIMATE_CHANGED
   * (recovery studio.videos.versions.get, which carries each scene's estimatedCents) when the cost
   * rose, STUDIO_KEYFRAME_UPSTREAM_STALE when a chained scene's previous still is not current and
   * not made in the same call (recovery create with the chain from that scene),
   * STUDIO_KEYFRAME_REGENERATE_NOT_REQUESTED when regenerateSceneIds names a scene outside sceneIds,
   * STUDIO_KEYFRAME_UNAVAILABLE without the still image model or storage,
   * STUDIO_KEYFRAME_NOT_APPLICABLE for an image or asset scene, STUDIO_SCENE_NOT_FOUND,
   * STUDIO_KEYFRAME_FAILED (retryable; completedSceneIds names the stills already kept), and
   * AI_QUOTA_EXCEEDED when the credits do not cover the still.
   *
   * Operation `studio.videos.keyframes.create` (mutation, stable, contract v1).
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
   * @example Storyboard the whole video
   * ```ts
   * await moreflow.studioVideosKeyframesCreate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   expectedTotalCents: 12
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosKeyframesCreate(
    input: StudioContractMap["studio.videos.keyframes.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.keyframes.create"]['output']>;

  /**
   * List Studio videos.
   *
   * Returns { items, nextCursor } ordered by last update. Filter by projectId, by status (one of
   * drafting, draft, generating, ready, failed, or an array of them; the UI "in progress" filter is
   * ["drafting", "generating"]) and by query (case-insensitive title substring over all videos).
   * orderBy is updatedAt desc (default), createdAt desc or title asc. Each video carries
   * capabilities { canManage, canSwitchShape }, posterAssetId (latest export asset or null),
   * durationSeconds (current version running time or null) and failureCode (why a failed video
   * failed, or null).
   *
   * Operation `studio.videos.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.videos.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.videos.list`.
   *
   * @example Videos of a project
   * ```ts
   * await moreflow.studioVideosList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   limit: 20
   * });
   * ```
   *
   * @example Videos matching a title, A to Z
   * ```ts
   * await moreflow.studioVideosList({
   *   projectId: "6f1c2d3e-4a5b-4c6d-8e7f-9a0b1c2d3e4f",
   *   query: "bread",
   *   orderBy: "title asc",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosList(
    input?: StudioContractMap["studio.videos.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.list"]['output']>;

  /**
   * Read the voice-over.
   *
   * Without versionId, reads the newest drafted version, else the current one. track is the
   * version's own track, else the newest track of its generations, so a running or failed synthesis
   * shows its status and failureCode. fit is set only for a succeeded track of the version's
   * narration inputs: { kind: fits, tempo } or { kind: does_not_fit, scenes, recovery } naming the
   * clips to retake. An uploaded video too short for its slice fails with
   * STUDIO_NARRATION_ASSET_DOES_NOT_FIT instead, since a retake cannot fix it. voices and
   * stylePresets list the closed server vocabularies studio.videos.narration.update accepts;
   * previews names one sample clip per voice and style in the video language (a path on the web
   * origin). script is the whole voice-over script with adaptation (how the draft changed the user's
   * words: shortened to fit budgetSeconds leaving out droppedPoints, or reworded to sound spoken;
   * null when it did not, or the script was edited since) and original (the user's own wording and
   * the seconds it needs, when the script says something else); capabilities.canEditScript says
   * whether studio.videos.narration.script.update can set it now.
   *
   * Operation `studio.videos.narration.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist on this account. Recovery:
   *   `studio.videos.list`.
   * - `STUDIO_VERSION_NOT_FOUND`: The version does not exist on this video. Recovery:
   *   `studio.videos.versions.list`.
   *
   * @example Read the voice-over of the newest version
   * ```ts
   * await moreflow.studioVideosNarrationGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a"
   * });
   * ```
   *
   * @example Read one version
   * ```ts
   * await moreflow.studioVideosNarrationGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosNarrationGet(
    input: StudioContractMap["studio.videos.narration.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.narration.get"]['output']>;

  /**
   * Set the voice-over script.
   *
   * Returns the new version (origin change) in status drafting; poll studio.videos.versions.get
   * until it is draft. The redraft keeps the script word for word with no script-writer call,
   * re-plans the scenes and lets the length follow the script (a clip whose script runs past one
   * clip becomes a story); the voice, style and title stay. The new version records no script
   * adaptation, so studio.videos.narration.get no longer reports the script as shortened or
   * reworded. After the first generation the shape is locked: the version is a change within it that
   * waits for its quoted start (studio.generations.estimate, studio.generations.start), and it fails
   * with STUDIO_NARRATION_SCRIPT_LOCKED while a generation runs (context.reason generation_active,
   * recovery studio.generations.get) or for a script the shape cannot hold (context.reason
   * length_outside_shape with seconds and maxSeconds, recovery studio.videos.duplicate). Fails with
   * STUDIO_VIDEO_DRAFTING (recovery studio.videos.get), STUDIO_NARRATION_NOT_AVAILABLE for a video
   * without a voice-over (recovery studio.videos.changes.propose audioMode voice_over),
   * STUDIO_NARRATION_SCRIPT_UNCHANGED when the voice-over already says the script,
   * STUDIO_NARRATION_SCRIPT_TOO_LONG when it needs more than 180 seconds (context neededSeconds),
   * STUDIO_VERSION_CONFLICT and STUDIO_GENERATION_UNAVAILABLE.
   *
   * Operation `studio.videos.narration.script.update` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist on this account. Recovery:
   *   `studio.videos.list`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_NARRATION_SCRIPT_LOCKED`: After the first generation: a generation is running
   *   (context.reason generation_active; recovery studio.generations.get), or the script needs more
   *   seconds than the locked shape holds, a clip 15 (context.reason length_outside_shape with seconds
   *   and maxSeconds; recovery studio.videos.duplicate). Recovery: `studio.videos.duplicate`.
   * - `STUDIO_VERSION_NOT_FOUND`: The video has no drafted version whose script could be set.
   *   Recovery: `studio.videos.versions.list`.
   * - `STUDIO_NARRATION_NOT_AVAILABLE`: The drafted version has no video-level voice-over, so it has
   *   no script to set. Recovery: `studio.videos.changes.propose`.
   * - `STUDIO_NARRATION_SCRIPT_UNCHANGED`: The voice-over already says exactly this script. Recovery:
   *   `studio.videos.narration.get`.
   * - `STUDIO_NARRATION_SCRIPT_TOO_LONG`: The script needs more seconds to speak than a video may last
   *   (180). Context gives neededSeconds. Recovery: `studio.videos.narration.script.update`.
   * - `STUDIO_VERSION_CONFLICT`: A newer version was appended while the script was set. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_GENERATION_UNAVAILABLE`: The Studio worker that drafts videos cannot be reached.
   *   Recovery: `studio.videos.get`.
   *
   * @example Use the original wording
   * ```ts
   * await moreflow.studioVideosNarrationScriptUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   script: "Wie lange dauert eine MPU-Vorbereitung? Das Internet sagt: drei Monate. Zwei Jahre. Danke für nichts. Melde dich jetzt zum kostenlosen Infoabend an."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosNarrationScriptUpdate(
    input: StudioContractMap["studio.videos.narration.script.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.narration.script.update"]['output']>;

  /**
   * Change the voice-over voice or style.
   *
   * Returns the new version (origin editor, incomplete; quote and start it). Its scenes keep their
   * takes, so the generation only synthesizes the new narration track: studio.generations.estimate
   * shows only the narration cost and every scene reused. A switch back to a voice and style already
   * synthesized for this script reuses that track at once, and the version is complete when its
   * takes are. Before the first generation of a drafted voice-over this is how to choose the voice
   * and style: the version is appended on the drafted version, charges nothing, and
   * studio.generations.estimate then quotes it, so the first track uses the chosen voice. The
   * version is incomplete, so the video stays draft and its first-draft review is unchanged. Fails
   * with STUDIO_NARRATION_NOT_AVAILABLE for a video without a voice-over (recovery
   * studio.videos.changes.propose audioMode voice_over), STUDIO_NARRATION_VOICE_UNAVAILABLE for an
   * ElevenLabs voice where ElevenLabs is not configured (recovery studio.videos.narration.get),
   * STUDIO_NARRATION_UNCHANGED when the voice and style are the same (recovery
   * studio.videos.narration.get), STUDIO_GENERATION_ACTIVE while a generation runs (recovery
   * studio.generations.get), STUDIO_VIDEO_DRAFTING while a version drafts (recovery
   * studio.videos.get) and STUDIO_NARRATION_DOES_NOT_FIT when a reused track does not fit its
   * generated clips (recovery studio.videos.scenes.retry for the first named scene), and
   * STUDIO_NARRATION_ASSET_DOES_NOT_FIT when an uploaded video is too short for its slice (recovery
   * studio.videos.versions.create: replace the video or shorten the narration).
   *
   * Operation `studio.videos.narration.update` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist on this account. Recovery:
   *   `studio.videos.list`.
   * - `STUDIO_NARRATION_NOT_AVAILABLE`: The version has no video-level voice-over, so it has no voice
   *   or style to change. Recovery: `studio.videos.changes.propose`.
   * - `STUDIO_NARRATION_VOICE_UNAVAILABLE`: The voice is spoken by ElevenLabs, which this deployment
   *   has not configured. Recovery: `studio.videos.narration.get`.
   * - `STUDIO_NARRATION_UNCHANGED`: The requested voice and style are the ones the voice-over already
   *   has. Recovery: `studio.videos.narration.get`.
   * - `STUDIO_GENERATION_ACTIVE`: A generation of the video is running. Recovery:
   *   `studio.generations.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   * - `STUDIO_NARRATION_DOES_NOT_FIT`: A succeeded track of the new voice and style exists (a switch
   *   back) and its speech does not fit the generated clips within the speed limit. Context names the
   *   scenes and what each retake costs. Recovery: `studio.videos.scenes.retry`.
   * - `STUDIO_NARRATION_ASSET_DOES_NOT_FIT`: A succeeded track of the new voice and style exists (a
   *   switch back) and an uploaded video of a voice-over scene is shorter than its slice even at the
   *   speed limit. A retake cannot change an upload. Context names the asset scenes (assetSceneIds).
   *   Recovery: `studio.videos.versions.create`.
   * - `STUDIO_VERSION_NOT_FOUND`: The video has no drafted version, or no version with this versionId.
   *   Recovery: `studio.videos.versions.list`.
   *
   * @example Calm delivery in the same voice
   * ```ts
   * await moreflow.studioVideosNarrationUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   stylePreset: "calm"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosNarrationUpdate(
    input: StudioContractMap["studio.videos.narration.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.narration.update"]['output']>;

  /**
   * Add a missing scene voice-over.
   *
   * Returns an editor version (incomplete) in which the scene waits for a narration-only take: quote
   * it with studio.generations.estimate (the scene is narrationOnly and costs only the speech) and
   * start it with studio.generations.start. No video provider runs; the stored clip is copied to the
   * new take. It builds on the newest drafted version, so a pending change or quality switch keeps
   * its settings. Fails with STUDIO_SCENE_NOT_FOUND for a scene that version lacks (recovery
   * studio.videos.versions.get), STUDIO_SCENE_NARRATION_NOT_MISSING when the scene's take is not
   * flagged SCENE_NARRATION_FAILED (recovery studio.videos.takes.list), STUDIO_GENERATION_ACTIVE
   * while a generation runs (recovery studio.generations.get) and STUDIO_VIDEO_DRAFTING while a
   * version drafts (recovery studio.videos.get).
   *
   * Operation `studio.videos.scenes.narration.retry` (mutation, stable, contract v1).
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
   * - `STUDIO_SCENE_NOT_FOUND`: The newest drafted version has no scene with this sceneId. Recovery:
   *   `studio.videos.versions.get`.
   * - `STUDIO_SCENE_NARRATION_NOT_MISSING`: The take the scene plays is not a succeeded take flagged
   *   SCENE_NARRATION_FAILED, or the scene is not narrated on its own take. Recovery:
   *   `studio.videos.takes.list`.
   * - `STUDIO_GENERATION_ACTIVE`: A generation of the video is running. Recovery:
   *   `studio.generations.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   *
   * @example Add the missing voice-over of the second scene
   * ```ts
   * await moreflow.studioVideosScenesNarrationRetry({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   sceneId: "s2"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosScenesNarrationRetry(
    input: StudioContractMap["studio.videos.scenes.narration.retry"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.scenes.narration.retry"]['output']>;

  /**
   * Retry a scene.
   *
   * Returns the retake version (origin editor, editKind retake, incomplete): quote it with
   * studio.generations.estimate and start it with studio.generations.start, which generates only
   * that scene. The scene keeps its prompt and its earlier takes stay restorable for free with
   * studio.videos.takes.restore. It builds on the newest drafted version, so a pending quality
   * switch or change keeps its settings. Fails with STUDIO_SCENE_NOT_FOUND for a scene that version
   * lacks (recovery studio.videos.versions.get), STUDIO_SCENE_NOT_GENERATED before the first
   * generation or for an uploaded-asset scene (recovery studio.generations.estimate),
   * STUDIO_GENERATION_ACTIVE while a generation runs (recovery studio.generations.get) and
   * STUDIO_VIDEO_DRAFTING while a version drafts (recovery studio.videos.get).
   *
   * Operation `studio.videos.scenes.retry` (mutation, stable, contract v1).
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
   * - `STUDIO_SCENE_NOT_FOUND`: The newest drafted version has no scene with this sceneId. Recovery:
   *   `studio.videos.versions.get`.
   * - `STUDIO_SCENE_NOT_GENERATED`: The video has not been generated yet, or the scene plays an
   *   uploaded asset. Recovery: `studio.generations.estimate`.
   * - `STUDIO_GENERATION_ACTIVE`: A generation of the video is running. Recovery:
   *   `studio.generations.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still drafting. Recovery:
   *   `studio.videos.get`.
   *
   * @example Retake the second scene
   * ```ts
   * await moreflow.studioVideosScenesRetry({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   sceneId: "s2"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosScenesRetry(
    input: StudioContractMap["studio.videos.scenes.retry"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.scenes.retry"]['output']>;

  /**
   * Delete a take.
   *
   * Frees a slot of the 20 takes per scene. A take the current version plays fails with
   * STUDIO_TAKE_IN_USE (recovery studio.videos.takes.restore with another take of the scene).
   *
   * Operation `studio.videos.takes.delete` (mutation, stable, contract v1).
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
   * - `STUDIO_TAKE_IN_USE`: The take is still being generated. Recovery: `studio.videos.takes.list`.
   * - `STUDIO_TAKE_NOT_FOUND`: The video has no take with this takeId. Recovery:
   *   `studio.videos.takes.list`.
   *
   * @example Delete a take
   * ```ts
   * await moreflow.studioVideosTakesDelete({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   takeId: "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosTakesDelete(
    input: StudioContractMap["studio.videos.takes.delete"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.takes.delete"]['output']>;

  /**
   * List scene takes.
   *
   * Returns { items, nextCursor }, newest first. Every generated take is kept (up to 20 per scene)
   * and a succeeded one can be restored for free with studio.videos.takes.restore.
   *
   * Operation `studio.videos.takes.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.videos.takes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.videos.takes.list`.
   *
   * @example Takes of the first scene
   * ```ts
   * await moreflow.studioVideosTakesList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   sceneId: "s1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosTakesList(
    input: StudioContractMap["studio.videos.takes.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.takes.list"]['output']>;

  /**
   * Record a take outcome.
   *
   * Stores one outcome per take (source user), replacing any earlier one, including the outcome the
   * server infers: studio.videos.scenes.retry marks the scene's take retried and
   * studio.videos.takes.restore marks the replaced take restored_away. Fails with
   * STUDIO_TAKE_NOT_FOUND (recovery studio.videos.takes.list) and STUDIO_TAKE_NOT_SUCCEEDED for a
   * take that did not succeed.
   *
   * Operation `studio.videos.takes.outcome.update` (mutation, stable, contract v1).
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
   * - `STUDIO_TAKE_NOT_FOUND`: The video has no take with this takeId on this account. Recovery:
   *   `studio.videos.takes.list`.
   * - `STUDIO_TAKE_NOT_SUCCEEDED`: The take is queued, running, failed or cancelled. Recovery:
   *   `studio.videos.takes.list`.
   *
   * @example Reject a take
   * ```ts
   * await moreflow.studioVideosTakesOutcomeUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   takeId: "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b",
   *   outcome: "rejected",
   *   reason: "wrong_motion"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosTakesOutcomeUpdate(
    input: StudioContractMap["studio.videos.takes.outcome.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.takes.outcome.update"]['output']>;

  /**
   * Restore a take.
   *
   * Creates a take_restore version from the current version. Fails with STUDIO_TAKE_NOT_RESTORABLE
   * for a take that did not succeed (recovery studio.videos.takes.list) and STUDIO_GENERATION_ACTIVE
   * while a generation runs (recovery studio.generations.get).
   *
   * Operation `studio.videos.takes.restore` (mutation, stable, contract v1).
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
   * - `STUDIO_TAKE_NOT_FOUND`: The video has no take with this takeId. Recovery:
   *   `studio.videos.takes.list`.
   * - `STUDIO_TAKE_NOT_RESTORABLE`: Only a succeeded take can be restored. Recovery:
   *   `studio.videos.takes.list`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still being drafted; poll the video until
   *   drafting completes. Recovery: `studio.videos.get`.
   *
   * @example Restore a take
   * ```ts
   * await moreflow.studioVideosTakesRestore({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   takeId: "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosTakesRestore(
    input: StudioContractMap["studio.videos.takes.restore"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.takes.restore"]['output']>;

  /**
   * Update a Studio video.
   *
   * A new shape or aspect ratio re-drafts into a shape_switch version (status drafting; poll
   * studio.videos.get). After a generation has started it fails with STUDIO_SHAPE_LOCKED (recovery
   * studio.videos.create for a new video; studio.videos.duplicate copies the scenes into a video
   * with another aspect ratio). While a version drafts it fails with STUDIO_VIDEO_DRAFTING (recovery
   * studio.videos.get). A quality change (quality, or videoModel for the custom quality) appends an
   * editor version with editKind quality_switch (standard and pro pick a Seedance tier, custom runs
   * videoModel; videoModel with standard or pro fails with STUDIO_VIDEO_MODEL_CONFLICT): quote and
   * start it with studio.generations.estimate and studio.generations.start; it fails with
   * STUDIO_GENERATION_ACTIVE while a generation runs (recovery studio.generations.get).
   * durationSeconds before the first generation re-drafts into a shape_switch version at that length
   * whose shape follows it (a clip up to 15 s, a story above); with shape it must fit that shape.
   * After the first generation it appends a change version (origin change, status drafting) at that
   * length within the locked shape that waits for its quoted start (studio.generations.estimate,
   * studio.generations.start); outside the shape (studio.videos.get lengthBounds) it fails with
   * STUDIO_SHAPE_LOCKED (context.reason length_outside_shape, minSeconds, maxSeconds; recovery
   * studio.videos.duplicate, whose copy takes any length); a length outside a stated shape before it
   * fails with VALIDATION_ERROR, with STUDIO_GENERATION_ACTIVE while a generation runs, and with
   * VALIDATION_ERROR together with a quality change. A length the base version already has appends
   * nothing.
   *
   * Operation `studio.videos.update` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_VIDEO_MODEL_CONFLICT`: videoModel was sent with the standard or pro quality; only the
   *   custom quality runs a named model. Recovery: `studio.videos.update`.
   * - `STUDIO_SHAPE_LOCKED`: The video shape is locked once it has a generated take; create a new
   *   video for a different shape. A durationSeconds outside the locked shape (a clip 4–15 s, a story
   *   8–180 s) fails with it too, with context.reason length_outside_shape, minSeconds and maxSeconds,
   *   and recovery studio.videos.duplicate. Recovery: `studio.videos.create`.
   *
   * @example Switch to a story
   * ```ts
   * await moreflow.studioVideosUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   shape: "story"
   * });
   * ```
   *
   * @example Make the video 30 seconds long
   * ```ts
   * await moreflow.studioVideosUpdate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   durationSeconds: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosUpdate(
    input: StudioContractMap["studio.videos.update"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.update"]['output']>;

  /**
   * Save a video edit.
   *
   * Fails with STUDIO_VERSION_CONFLICT when baseVersionId is no longer the latest version (recovery
   * studio.videos.get), STUDIO_DOCUMENT_INVALID when shape, language, quality or aspect ratio differ
   * from the video (fieldViolations), STUDIO_ASSET_NOT_FOUND for an unknown scene asset (recovery
   * media.assets.list) and STUDIO_VIDEO_DRAFTING while a version drafts.
   *
   * Operation `studio.videos.versions.create` (mutation, stable, contract v1).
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
   * - `STUDIO_VIDEO_MODEL_UNAVAILABLE`: videoModel (or a project default or document videoModel) is
   *   not a Studio video model: an id studio.settings.get does not list in videoModels. Recovery:
   *   `studio.settings.get`.
   * - `STUDIO_VERSION_CONFLICT`: The video has a newer version than the edit was based on; reload it
   *   and apply the edit again. Recovery: `studio.videos.get`.
   * - `STUDIO_VIDEO_DRAFTING`: A version of the video is still being drafted; poll the video until
   *   drafting completes. Recovery: `studio.videos.get`.
   *
   * @example Shorten a clip
   * ```ts
   * await moreflow.studioVideosVersionsCreate({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   baseVersionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
   *   document: {
   *     version: 1,
   *     shape: "clip",
   *     language: "en",
   *     quality: "standard",
   *     output: {
   *       aspectRatio: "9:16",
   *       resolution: "720p",
   *       fps: 30
   *     },
   *     scenes: [
   *       {
   *         id: "s1",
   *         title: "Morning bake",
   *         visualPrompt: "A baker slides sourdough loaves into a stone oven at dawn.",
   *         spokenText: "Every loaf starts at 5 am.",
   *         durationSeconds: 6,
   *         source: "generated_video",
   *         characterIds: [],
   *         audio: "native",
   *         fingerprint: "recomputed-by-server",
   *         takeId: null
   *       }
   *     ],
   *     timeline: null
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosVersionsCreate(
    input: StudioContractMap["studio.videos.versions.create"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.versions.create"]['output']>;

  /**
   * Read a video version.
   *
   * The document lists the scenes (prompt or structured shot, display summary, spoken text,
   * duration, characters, take) and the editor timeline. It is null while the version drafts.
   * findings lists known video-model failure patterns per scene (negations, text or screen content,
   * logos, too many actions, fast hand motion, interacting characters, contradicting camera); each
   * carries a stable code and a ready studio.videos.changes.propose recovery. Findings are advisory
   * and never block a generation. Fails with STUDIO_VERSION_NOT_FOUND (recovery
   * studio.videos.versions.list).
   *
   * Operation `studio.videos.versions.get` (query, stable, contract v1).
   *
   * @example Read a version
   * ```ts
   * await moreflow.studioVideosVersionsGet({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosVersionsGet(
    input: StudioContractMap["studio.videos.versions.get"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.versions.get"]['output']>;

  /**
   * List video versions.
   *
   * Returns { items, nextCursor }, newest first. Each version has its origin (initial, shape_switch,
   * change, editor, take_restore), status, autoStart outcome and completeness. Read one with
   * studio.videos.versions.get.
   *
   * Operation `studio.videos.versions.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("studio.videos.versions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `studio.videos.versions.list`.
   *
   * @example Version history
   * ```ts
   * await moreflow.studioVideosVersionsList({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosVersionsList(
    input: StudioContractMap["studio.videos.versions.list"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.versions.list"]['output']>;

  /**
   * Restore a video version.
   *
   * Charges nothing and starts the automatic export. A version with ungenerated scenes fails with
   * STUDIO_VERSION_INCOMPLETE (recovery studio.generations.estimate).
   *
   * Operation `studio.videos.versions.rollback` (mutation, stable, contract v1).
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
   * - `STUDIO_VERSION_INCOMPLETE`: Only a version whose scenes are all generated can become current;
   *   estimate and generate it first. Recovery: `studio.videos.versions.list`.
   * - `STUDIO_VIDEO_NOT_FOUND`: The video does not exist in this account. Recovery:
   *   `studio.videos.list`.
   *
   * @example Restore version
   * ```ts
   * await moreflow.studioVideosVersionsRollback({
   *   videoId: "0d1e2f3a-4b5c-4d6e-8f7a-9b0c1d2e3f4a",
   *   versionId: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  studioVideosVersionsRollback(
    input: StudioContractMap["studio.videos.versions.rollback"]['input'],
    options?: RequestOptions
  ): Promise<StudioContractMap["studio.videos.versions.rollback"]['output']>;
}

export const studioMethodEntries: ReadonlyArray<readonly [method: string, operationId: StudioOperationId]> = [
  ["studioAdsBriefsPropose", "studio.ads.briefs.propose"],
  ["studioAdsDeliveryGet", "studio.ads.delivery.get"],
  ["studioAdsFormatsGet", "studio.ads.formats.get"],
  ["studioAdsFormatsList", "studio.ads.formats.list"],
  ["studioAdsHooksPropose", "studio.ads.hooks.propose"],
  ["studioAdsQcGet", "studio.ads.qc.get"],
  ["studioAdsQcList", "studio.ads.qc.list"],
  ["studioAdsScriptsGenerate", "studio.ads.scripts.generate"],
  ["studioAdsVariantsCreate", "studio.ads.variants.create"],
  ["studioAdsVariantsCreativePlanGet", "studio.ads.variants.creativePlan.get"],
  ["studioAdsVariantsEstimate", "studio.ads.variants.estimate"],
  ["studioAdsVariantsGet", "studio.ads.variants.get"],
  ["studioAdsVariantsLaunchesCreate", "studio.ads.variants.launches.create"],
  ["studioAdsVariantsList", "studio.ads.variants.list"],
  ["studioAdsVariantsPerformanceGet", "studio.ads.variants.performance.get"],
  ["studioAdsVariantsPublicationsCreate", "studio.ads.variants.publications.create"],
  ["studioAdsVariantsPublicationsCreativeGet", "studio.ads.variants.publications.creative.get"],
  ["studioAdsVariantsPublicationsList", "studio.ads.variants.publications.list"],
  ["studioAdsVariantsWinnersList", "studio.ads.variants.winners.list"],
  ["studioCharactersArchive", "studio.characters.archive"],
  ["studioCharactersCapturePlanGet", "studio.characters.capturePlan.get"],
  ["studioCharactersCreate", "studio.characters.create"],
  ["studioCharactersDelete", "studio.characters.delete"],
  ["studioCharactersGet", "studio.characters.get"],
  ["studioCharactersList", "studio.characters.list"],
  ["studioCharactersLookProfileGenerationsCreate", "studio.characters.lookProfile.generations.create"],
  ["studioCharactersReferencesDelete", "studio.characters.references.delete"],
  ["studioCharactersReferencesUpdate", "studio.characters.references.update"],
  ["studioCharactersUnarchive", "studio.characters.unarchive"],
  ["studioCharactersUpdate", "studio.characters.update"],
  ["studioExportsCancel", "studio.exports.cancel"],
  ["studioExportsDownloadUrlGet", "studio.exports.downloadUrl.get"],
  ["studioExportsGet", "studio.exports.get"],
  ["studioExportsList", "studio.exports.list"],
  ["studioExportsStart", "studio.exports.start"],
  ["studioGenerationsCancel", "studio.generations.cancel"],
  ["studioGenerationsEstimate", "studio.generations.estimate"],
  ["studioGenerationsGet", "studio.generations.get"],
  ["studioGenerationsList", "studio.generations.list"],
  ["studioGenerationsStart", "studio.generations.start"],
  ["studioIdeasGenerate", "studio.ideas.generate"],
  ["studioIdeasGet", "studio.ideas.get"],
  ["studioIdeasList", "studio.ideas.list"],
  ["studioIdeasUpdate", "studio.ideas.update"],
  ["studioIdeationIdeasCreate", "studio.ideation.ideas.create"],
  ["studioIdeationMessagesCreate", "studio.ideation.messages.create"],
  ["studioIdeationSessionsCreate", "studio.ideation.sessions.create"],
  ["studioIdeationSessionsGet", "studio.ideation.sessions.get"],
  ["studioIdeationSessionsList", "studio.ideation.sessions.list"],
  ["studioPostsCancel", "studio.posts.cancel"],
  ["studioPostsCreate", "studio.posts.create"],
  ["studioPostsDelete", "studio.posts.delete"],
  ["studioPostsGet", "studio.posts.get"],
  ["studioPostsList", "studio.posts.list"],
  ["studioPostsMetricsList", "studio.posts.metrics.list"],
  ["studioPostsPublish", "studio.posts.publish"],
  ["studioPostsReadinessGet", "studio.posts.readiness.get"],
  ["studioPostsSchedule", "studio.posts.schedule"],
  ["studioPostsUpdate", "studio.posts.update"],
  ["studioPresentersGet", "studio.presenters.get"],
  ["studioPresentersList", "studio.presenters.list"],
  ["studioProjectsArchive", "studio.projects.archive"],
  ["studioProjectsBriefPropose", "studio.projects.brief.propose"],
  ["studioProjectsCreate", "studio.projects.create"],
  ["studioProjectsDelete", "studio.projects.delete"],
  ["studioProjectsGet", "studio.projects.get"],
  ["studioProjectsList", "studio.projects.list"],
  ["studioProjectsUnarchive", "studio.projects.unarchive"],
  ["studioProjectsUpdate", "studio.projects.update"],
  ["studioResearchCancel", "studio.research.cancel"],
  ["studioResearchGet", "studio.research.get"],
  ["studioResearchList", "studio.research.list"],
  ["studioResearchStart", "studio.research.start"],
  ["studioSettingsGet", "studio.settings.get"],
  ["studioSettingsUpdate", "studio.settings.update"],
  ["studioSocialAccountsList", "studio.socialAccounts.list"],
  ["studioTemplatesGet", "studio.templates.get"],
  ["studioTemplatesList", "studio.templates.list"],
  ["studioVideosBriefPropose", "studio.videos.brief.propose"],
  ["studioVideosChangesPropose", "studio.videos.changes.propose"],
  ["studioVideosCreate", "studio.videos.create"],
  ["studioVideosDelete", "studio.videos.delete"],
  ["studioVideosDialogueUpdate", "studio.videos.dialogue.update"],
  ["studioVideosDuplicate", "studio.videos.duplicate"],
  ["studioVideosGet", "studio.videos.get"],
  ["studioVideosKeyframesApprove", "studio.videos.keyframes.approve"],
  ["studioVideosKeyframesCreate", "studio.videos.keyframes.create"],
  ["studioVideosList", "studio.videos.list"],
  ["studioVideosNarrationGet", "studio.videos.narration.get"],
  ["studioVideosNarrationScriptUpdate", "studio.videos.narration.script.update"],
  ["studioVideosNarrationUpdate", "studio.videos.narration.update"],
  ["studioVideosScenesNarrationRetry", "studio.videos.scenes.narration.retry"],
  ["studioVideosScenesRetry", "studio.videos.scenes.retry"],
  ["studioVideosTakesDelete", "studio.videos.takes.delete"],
  ["studioVideosTakesList", "studio.videos.takes.list"],
  ["studioVideosTakesOutcomeUpdate", "studio.videos.takes.outcome.update"],
  ["studioVideosTakesRestore", "studio.videos.takes.restore"],
  ["studioVideosUpdate", "studio.videos.update"],
  ["studioVideosVersionsCreate", "studio.videos.versions.create"],
  ["studioVideosVersionsGet", "studio.videos.versions.get"],
  ["studioVideosVersionsList", "studio.videos.versions.list"],
  ["studioVideosVersionsRollback", "studio.videos.versions.rollback"],
];

export function createStudioModuleClient(invoker: OperationInvoker): StudioModuleClient {
  return {
    adsBriefsPropose(input = {}, options) {
      return invoker.invokeOperation("studio.ads.briefs.propose", input, options) as Promise<StudioContractMap["studio.ads.briefs.propose"]['output']>;
    },
    adsDeliveryGet(input, options) {
      return invoker.invokeOperation("studio.ads.delivery.get", input, options) as Promise<StudioContractMap["studio.ads.delivery.get"]['output']>;
    },
    adsFormatsGet(input, options) {
      return invoker.invokeOperation("studio.ads.formats.get", input, options) as Promise<StudioContractMap["studio.ads.formats.get"]['output']>;
    },
    adsFormatsList(input = {}, options) {
      return invoker.invokeOperation("studio.ads.formats.list", input, options) as Promise<StudioContractMap["studio.ads.formats.list"]['output']>;
    },
    adsHooksPropose(input, options) {
      return invoker.invokeOperation("studio.ads.hooks.propose", input, options) as Promise<StudioContractMap["studio.ads.hooks.propose"]['output']>;
    },
    adsQcGet(input, options) {
      return invoker.invokeOperation("studio.ads.qc.get", input, options) as Promise<StudioContractMap["studio.ads.qc.get"]['output']>;
    },
    adsQcList(input, options) {
      return invoker.invokeOperation("studio.ads.qc.list", input, options) as Promise<StudioContractMap["studio.ads.qc.list"]['output']>;
    },
    adsScriptsGenerate(input, options) {
      return invoker.invokeOperation("studio.ads.scripts.generate", input, options) as Promise<StudioContractMap["studio.ads.scripts.generate"]['output']>;
    },
    adsVariantsCreate(input, options) {
      return invoker.invokeOperation("studio.ads.variants.create", input, options) as Promise<StudioContractMap["studio.ads.variants.create"]['output']>;
    },
    adsVariantsCreativePlanGet(input, options) {
      return invoker.invokeOperation("studio.ads.variants.creativePlan.get", input, options) as Promise<StudioContractMap["studio.ads.variants.creativePlan.get"]['output']>;
    },
    adsVariantsEstimate(input, options) {
      return invoker.invokeOperation("studio.ads.variants.estimate", input, options) as Promise<StudioContractMap["studio.ads.variants.estimate"]['output']>;
    },
    adsVariantsGet(input, options) {
      return invoker.invokeOperation("studio.ads.variants.get", input, options) as Promise<StudioContractMap["studio.ads.variants.get"]['output']>;
    },
    adsVariantsLaunchesCreate(input, options) {
      return invoker.invokeOperation("studio.ads.variants.launches.create", input, options) as Promise<StudioContractMap["studio.ads.variants.launches.create"]['output']>;
    },
    adsVariantsList(input = {}, options) {
      return invoker.invokeOperation("studio.ads.variants.list", input, options) as Promise<StudioContractMap["studio.ads.variants.list"]['output']>;
    },
    adsVariantsPerformanceGet(input, options) {
      return invoker.invokeOperation("studio.ads.variants.performance.get", input, options) as Promise<StudioContractMap["studio.ads.variants.performance.get"]['output']>;
    },
    adsVariantsPublicationsCreate(input, options) {
      return invoker.invokeOperation("studio.ads.variants.publications.create", input, options) as Promise<StudioContractMap["studio.ads.variants.publications.create"]['output']>;
    },
    adsVariantsPublicationsCreativeGet(input, options) {
      return invoker.invokeOperation("studio.ads.variants.publications.creative.get", input, options) as Promise<StudioContractMap["studio.ads.variants.publications.creative.get"]['output']>;
    },
    adsVariantsPublicationsList(input = {}, options) {
      return invoker.invokeOperation("studio.ads.variants.publications.list", input, options) as Promise<StudioContractMap["studio.ads.variants.publications.list"]['output']>;
    },
    adsVariantsWinnersList(input, options) {
      return invoker.invokeOperation("studio.ads.variants.winners.list", input, options) as Promise<StudioContractMap["studio.ads.variants.winners.list"]['output']>;
    },
    charactersArchive(input, options) {
      return invoker.invokeOperation("studio.characters.archive", input, options) as Promise<StudioContractMap["studio.characters.archive"]['output']>;
    },
    charactersCapturePlanGet(input, options) {
      return invoker.invokeOperation("studio.characters.capturePlan.get", input, options) as Promise<StudioContractMap["studio.characters.capturePlan.get"]['output']>;
    },
    charactersCreate(input, options) {
      return invoker.invokeOperation("studio.characters.create", input, options) as Promise<StudioContractMap["studio.characters.create"]['output']>;
    },
    charactersDelete(input, options) {
      return invoker.invokeOperation("studio.characters.delete", input, options) as Promise<StudioContractMap["studio.characters.delete"]['output']>;
    },
    charactersGet(input, options) {
      return invoker.invokeOperation("studio.characters.get", input, options) as Promise<StudioContractMap["studio.characters.get"]['output']>;
    },
    charactersList(input = {}, options) {
      return invoker.invokeOperation("studio.characters.list", input, options) as Promise<StudioContractMap["studio.characters.list"]['output']>;
    },
    charactersLookProfileGenerationsCreate(input, options) {
      return invoker.invokeOperation("studio.characters.lookProfile.generations.create", input, options) as Promise<StudioContractMap["studio.characters.lookProfile.generations.create"]['output']>;
    },
    charactersReferencesDelete(input, options) {
      return invoker.invokeOperation("studio.characters.references.delete", input, options) as Promise<StudioContractMap["studio.characters.references.delete"]['output']>;
    },
    charactersReferencesUpdate(input, options) {
      return invoker.invokeOperation("studio.characters.references.update", input, options) as Promise<StudioContractMap["studio.characters.references.update"]['output']>;
    },
    charactersUnarchive(input, options) {
      return invoker.invokeOperation("studio.characters.unarchive", input, options) as Promise<StudioContractMap["studio.characters.unarchive"]['output']>;
    },
    charactersUpdate(input, options) {
      return invoker.invokeOperation("studio.characters.update", input, options) as Promise<StudioContractMap["studio.characters.update"]['output']>;
    },
    exportsCancel(input, options) {
      return invoker.invokeOperation("studio.exports.cancel", input, options) as Promise<StudioContractMap["studio.exports.cancel"]['output']>;
    },
    exportsDownloadUrlGet(input, options) {
      return invoker.invokeOperation("studio.exports.downloadUrl.get", input, options) as Promise<StudioContractMap["studio.exports.downloadUrl.get"]['output']>;
    },
    exportsGet(input, options) {
      return invoker.invokeOperation("studio.exports.get", input, options) as Promise<StudioContractMap["studio.exports.get"]['output']>;
    },
    exportsList(input, options) {
      return invoker.invokeOperation("studio.exports.list", input, options) as Promise<StudioContractMap["studio.exports.list"]['output']>;
    },
    exportsStart(input, options) {
      return invoker.invokeOperation("studio.exports.start", input, options) as Promise<StudioContractMap["studio.exports.start"]['output']>;
    },
    generationsCancel(input, options) {
      return invoker.invokeOperation("studio.generations.cancel", input, options) as Promise<StudioContractMap["studio.generations.cancel"]['output']>;
    },
    generationsEstimate(input, options) {
      return invoker.invokeOperation("studio.generations.estimate", input, options) as Promise<StudioContractMap["studio.generations.estimate"]['output']>;
    },
    generationsGet(input, options) {
      return invoker.invokeOperation("studio.generations.get", input, options) as Promise<StudioContractMap["studio.generations.get"]['output']>;
    },
    generationsList(input, options) {
      return invoker.invokeOperation("studio.generations.list", input, options) as Promise<StudioContractMap["studio.generations.list"]['output']>;
    },
    generationsStart(input, options) {
      return invoker.invokeOperation("studio.generations.start", input, options) as Promise<StudioContractMap["studio.generations.start"]['output']>;
    },
    ideasGenerate(input, options) {
      return invoker.invokeOperation("studio.ideas.generate", input, options) as Promise<StudioContractMap["studio.ideas.generate"]['output']>;
    },
    ideasGet(input, options) {
      return invoker.invokeOperation("studio.ideas.get", input, options) as Promise<StudioContractMap["studio.ideas.get"]['output']>;
    },
    ideasList(input, options) {
      return invoker.invokeOperation("studio.ideas.list", input, options) as Promise<StudioContractMap["studio.ideas.list"]['output']>;
    },
    ideasUpdate(input, options) {
      return invoker.invokeOperation("studio.ideas.update", input, options) as Promise<StudioContractMap["studio.ideas.update"]['output']>;
    },
    ideationIdeasCreate(input, options) {
      return invoker.invokeOperation("studio.ideation.ideas.create", input, options) as Promise<StudioContractMap["studio.ideation.ideas.create"]['output']>;
    },
    ideationMessagesCreate(input, options) {
      return invoker.invokeOperation("studio.ideation.messages.create", input, options) as Promise<StudioContractMap["studio.ideation.messages.create"]['output']>;
    },
    ideationSessionsCreate(input, options) {
      return invoker.invokeOperation("studio.ideation.sessions.create", input, options) as Promise<StudioContractMap["studio.ideation.sessions.create"]['output']>;
    },
    ideationSessionsGet(input, options) {
      return invoker.invokeOperation("studio.ideation.sessions.get", input, options) as Promise<StudioContractMap["studio.ideation.sessions.get"]['output']>;
    },
    ideationSessionsList(input, options) {
      return invoker.invokeOperation("studio.ideation.sessions.list", input, options) as Promise<StudioContractMap["studio.ideation.sessions.list"]['output']>;
    },
    postsCancel(input, options) {
      return invoker.invokeOperation("studio.posts.cancel", input, options) as Promise<StudioContractMap["studio.posts.cancel"]['output']>;
    },
    postsCreate(input, options) {
      return invoker.invokeOperation("studio.posts.create", input, options) as Promise<StudioContractMap["studio.posts.create"]['output']>;
    },
    postsDelete(input, options) {
      return invoker.invokeOperation("studio.posts.delete", input, options) as Promise<StudioContractMap["studio.posts.delete"]['output']>;
    },
    postsGet(input, options) {
      return invoker.invokeOperation("studio.posts.get", input, options) as Promise<StudioContractMap["studio.posts.get"]['output']>;
    },
    postsList(input = {}, options) {
      return invoker.invokeOperation("studio.posts.list", input, options) as Promise<StudioContractMap["studio.posts.list"]['output']>;
    },
    postsMetricsList(input, options) {
      return invoker.invokeOperation("studio.posts.metrics.list", input, options) as Promise<StudioContractMap["studio.posts.metrics.list"]['output']>;
    },
    postsPublish(input, options) {
      return invoker.invokeOperation("studio.posts.publish", input, options) as Promise<StudioContractMap["studio.posts.publish"]['output']>;
    },
    postsReadinessGet(input, options) {
      return invoker.invokeOperation("studio.posts.readiness.get", input, options) as Promise<StudioContractMap["studio.posts.readiness.get"]['output']>;
    },
    postsSchedule(input, options) {
      return invoker.invokeOperation("studio.posts.schedule", input, options) as Promise<StudioContractMap["studio.posts.schedule"]['output']>;
    },
    postsUpdate(input, options) {
      return invoker.invokeOperation("studio.posts.update", input, options) as Promise<StudioContractMap["studio.posts.update"]['output']>;
    },
    presentersGet(input, options) {
      return invoker.invokeOperation("studio.presenters.get", input, options) as Promise<StudioContractMap["studio.presenters.get"]['output']>;
    },
    presentersList(input = {}, options) {
      return invoker.invokeOperation("studio.presenters.list", input, options) as Promise<StudioContractMap["studio.presenters.list"]['output']>;
    },
    projectsArchive(input, options) {
      return invoker.invokeOperation("studio.projects.archive", input, options) as Promise<StudioContractMap["studio.projects.archive"]['output']>;
    },
    projectsBriefPropose(input, options) {
      return invoker.invokeOperation("studio.projects.brief.propose", input, options) as Promise<StudioContractMap["studio.projects.brief.propose"]['output']>;
    },
    projectsCreate(input, options) {
      return invoker.invokeOperation("studio.projects.create", input, options) as Promise<StudioContractMap["studio.projects.create"]['output']>;
    },
    projectsDelete(input, options) {
      return invoker.invokeOperation("studio.projects.delete", input, options) as Promise<StudioContractMap["studio.projects.delete"]['output']>;
    },
    projectsGet(input, options) {
      return invoker.invokeOperation("studio.projects.get", input, options) as Promise<StudioContractMap["studio.projects.get"]['output']>;
    },
    projectsList(input = {}, options) {
      return invoker.invokeOperation("studio.projects.list", input, options) as Promise<StudioContractMap["studio.projects.list"]['output']>;
    },
    projectsUnarchive(input, options) {
      return invoker.invokeOperation("studio.projects.unarchive", input, options) as Promise<StudioContractMap["studio.projects.unarchive"]['output']>;
    },
    projectsUpdate(input, options) {
      return invoker.invokeOperation("studio.projects.update", input, options) as Promise<StudioContractMap["studio.projects.update"]['output']>;
    },
    researchCancel(input, options) {
      return invoker.invokeOperation("studio.research.cancel", input, options) as Promise<StudioContractMap["studio.research.cancel"]['output']>;
    },
    researchGet(input, options) {
      return invoker.invokeOperation("studio.research.get", input, options) as Promise<StudioContractMap["studio.research.get"]['output']>;
    },
    researchList(input, options) {
      return invoker.invokeOperation("studio.research.list", input, options) as Promise<StudioContractMap["studio.research.list"]['output']>;
    },
    researchStart(input, options) {
      return invoker.invokeOperation("studio.research.start", input, options) as Promise<StudioContractMap["studio.research.start"]['output']>;
    },
    settingsGet(input = {}, options) {
      return invoker.invokeOperation("studio.settings.get", input, options) as Promise<StudioContractMap["studio.settings.get"]['output']>;
    },
    settingsUpdate(input = {}, options) {
      return invoker.invokeOperation("studio.settings.update", input, options) as Promise<StudioContractMap["studio.settings.update"]['output']>;
    },
    socialAccountsList(input = {}, options) {
      return invoker.invokeOperation("studio.socialAccounts.list", input, options) as Promise<StudioContractMap["studio.socialAccounts.list"]['output']>;
    },
    templatesGet(input, options) {
      return invoker.invokeOperation("studio.templates.get", input, options) as Promise<StudioContractMap["studio.templates.get"]['output']>;
    },
    templatesList(input = {}, options) {
      return invoker.invokeOperation("studio.templates.list", input, options) as Promise<StudioContractMap["studio.templates.list"]['output']>;
    },
    videosBriefPropose(input, options) {
      return invoker.invokeOperation("studio.videos.brief.propose", input, options) as Promise<StudioContractMap["studio.videos.brief.propose"]['output']>;
    },
    videosChangesPropose(input, options) {
      return invoker.invokeOperation("studio.videos.changes.propose", input, options) as Promise<StudioContractMap["studio.videos.changes.propose"]['output']>;
    },
    videosCreate(input = {}, options) {
      return invoker.invokeOperation("studio.videos.create", input, options) as Promise<StudioContractMap["studio.videos.create"]['output']>;
    },
    videosDelete(input, options) {
      return invoker.invokeOperation("studio.videos.delete", input, options) as Promise<StudioContractMap["studio.videos.delete"]['output']>;
    },
    videosDialogueUpdate(input, options) {
      return invoker.invokeOperation("studio.videos.dialogue.update", input, options) as Promise<StudioContractMap["studio.videos.dialogue.update"]['output']>;
    },
    videosDuplicate(input, options) {
      return invoker.invokeOperation("studio.videos.duplicate", input, options) as Promise<StudioContractMap["studio.videos.duplicate"]['output']>;
    },
    videosGet(input, options) {
      return invoker.invokeOperation("studio.videos.get", input, options) as Promise<StudioContractMap["studio.videos.get"]['output']>;
    },
    videosKeyframesApprove(input, options) {
      return invoker.invokeOperation("studio.videos.keyframes.approve", input, options) as Promise<StudioContractMap["studio.videos.keyframes.approve"]['output']>;
    },
    videosKeyframesCreate(input, options) {
      return invoker.invokeOperation("studio.videos.keyframes.create", input, options) as Promise<StudioContractMap["studio.videos.keyframes.create"]['output']>;
    },
    videosList(input = {}, options) {
      return invoker.invokeOperation("studio.videos.list", input, options) as Promise<StudioContractMap["studio.videos.list"]['output']>;
    },
    videosNarrationGet(input, options) {
      return invoker.invokeOperation("studio.videos.narration.get", input, options) as Promise<StudioContractMap["studio.videos.narration.get"]['output']>;
    },
    videosNarrationScriptUpdate(input, options) {
      return invoker.invokeOperation("studio.videos.narration.script.update", input, options) as Promise<StudioContractMap["studio.videos.narration.script.update"]['output']>;
    },
    videosNarrationUpdate(input, options) {
      return invoker.invokeOperation("studio.videos.narration.update", input, options) as Promise<StudioContractMap["studio.videos.narration.update"]['output']>;
    },
    videosScenesNarrationRetry(input, options) {
      return invoker.invokeOperation("studio.videos.scenes.narration.retry", input, options) as Promise<StudioContractMap["studio.videos.scenes.narration.retry"]['output']>;
    },
    videosScenesRetry(input, options) {
      return invoker.invokeOperation("studio.videos.scenes.retry", input, options) as Promise<StudioContractMap["studio.videos.scenes.retry"]['output']>;
    },
    videosTakesDelete(input, options) {
      return invoker.invokeOperation("studio.videos.takes.delete", input, options) as Promise<StudioContractMap["studio.videos.takes.delete"]['output']>;
    },
    videosTakesList(input, options) {
      return invoker.invokeOperation("studio.videos.takes.list", input, options) as Promise<StudioContractMap["studio.videos.takes.list"]['output']>;
    },
    videosTakesOutcomeUpdate(input, options) {
      return invoker.invokeOperation("studio.videos.takes.outcome.update", input, options) as Promise<StudioContractMap["studio.videos.takes.outcome.update"]['output']>;
    },
    videosTakesRestore(input, options) {
      return invoker.invokeOperation("studio.videos.takes.restore", input, options) as Promise<StudioContractMap["studio.videos.takes.restore"]['output']>;
    },
    videosUpdate(input, options) {
      return invoker.invokeOperation("studio.videos.update", input, options) as Promise<StudioContractMap["studio.videos.update"]['output']>;
    },
    videosVersionsCreate(input, options) {
      return invoker.invokeOperation("studio.videos.versions.create", input, options) as Promise<StudioContractMap["studio.videos.versions.create"]['output']>;
    },
    videosVersionsGet(input, options) {
      return invoker.invokeOperation("studio.videos.versions.get", input, options) as Promise<StudioContractMap["studio.videos.versions.get"]['output']>;
    },
    videosVersionsList(input, options) {
      return invoker.invokeOperation("studio.videos.versions.list", input, options) as Promise<StudioContractMap["studio.videos.versions.list"]['output']>;
    },
    videosVersionsRollback(input, options) {
      return invoker.invokeOperation("studio.videos.versions.rollback", input, options) as Promise<StudioContractMap["studio.videos.versions.rollback"]['output']>;
    },
  };
}
