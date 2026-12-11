import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError } from '../shared-types.generated.js';
export type PublicContractMap = {
    "public.trust.subprocessors.get": {
        input: Record<string, never>;
        output: {
            id: string;
            currentVersion: string;
            lastUpdated: string;
            reviewStatus: ("draft_pending_owner_review") | ("owner_reviewed");
            platformSubprocessors: Array<{
                id: ("hetzner") | ("planetscale") | ("cloudflare_r2") | ("cloudflare_turnstile") | ("temporal") | ("axiom") | ("sentry") | ("amazon_ses") | ("stripe_billing") | ("twilio_sms") | ("twilio_voice") | ("openai") | ("anthropic") | ("google") | ("openrouter") | ("tavily") | ("linkup") | ("dataforseo") | ("bright_data") | ("apify") | ("byteplus") | ("paywise") | ("cloudflare_tracking_edge") | ("cloudflare") | ("twilio") | ("resend") | ("expo_push") | ("apple_push") | ("cloudflare_realtimekit") | ("cloudflare_sites") | ("elevenlabs");
                name: string;
                purposes: Array<("hosting") | ("database") | ("file_storage") | ("bot_protection") | ("workflow_orchestration") | ("logging") | ("error_monitoring") | ("transactional_email") | ("client_email") | ("email_engagement_tracking") | ("inbound_email") | ("subscription_billing") | ("telephony_messaging") | ("ai_processing") | ("address_autocomplete") | ("web_research") | ("media_generation") | ("receivables_collection") | ("push_notifications") | ("live_video_rooms") | ("website_hosting")>;
                location: ({
                    kind: "eu";
                    country: ("DE") | (null);
                }) | ({
                    kind: "us";
                }) | ({
                    kind: "il";
                }) | ({
                    kind: "apac";
                }) | ({
                    kind: "global";
                }) | ({
                    kind: "provider_account_region";
                }) | ({
                    kind: "moreflow_hosting";
                }) | ({
                    kind: "unconfirmed";
                });
                scope: ("always") | ("feature");
                dataCategories: Array<("platform_data") | ("account_and_contact") | ("files_and_media") | ("communications") | ("payment_and_billing") | ("authentication_and_security") | ("usage_and_diagnostics") | ("ai_inputs_and_outputs") | ("web_research_queries") | ("media_generation_inputs") | ("address_queries") | ("receivables_and_debtor_data") | ("workflow_payloads")>;
                transferMechanism: ("eu_only") | ("adequacy_decision") | ("dpf") | ("scc") | ("unconfirmed");
            }>;
            connectedIntegrationProcessors: Record<string, {
                slug: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("bing_webmaster") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane");
                name: string;
            }>;
            importSourceDataLocations: Record<"hubspot" | "pipedrive" | "close" | "monday" | "csv" | "xlsx", {
                source: ("hubspot") | ("pipedrive") | ("close") | ("monday") | ("csv") | ("xlsx");
                name: string;
                sourceLocation: ({
                    kind: "eu";
                    country: ("DE") | (null);
                }) | ({
                    kind: "us";
                }) | ({
                    kind: "il";
                }) | ({
                    kind: "apac";
                }) | ({
                    kind: "global";
                }) | ({
                    kind: "provider_account_region";
                }) | ({
                    kind: "moreflow_hosting";
                }) | ({
                    kind: "unconfirmed";
                });
            }>;
            releases: Array<{
                version: string;
                announcedAt: string;
                effectiveAt: string;
                objectionWindowDays: number;
                changes: {
                    added: Array<("hetzner") | ("planetscale") | ("cloudflare_r2") | ("cloudflare_turnstile") | ("temporal") | ("axiom") | ("sentry") | ("amazon_ses") | ("stripe_billing") | ("twilio_sms") | ("twilio_voice") | ("openai") | ("anthropic") | ("google") | ("openrouter") | ("tavily") | ("linkup") | ("dataforseo") | ("bright_data") | ("apify") | ("byteplus") | ("paywise") | ("cloudflare_tracking_edge") | ("cloudflare") | ("twilio") | ("resend") | ("expo_push") | ("apple_push") | ("cloudflare_realtimekit") | ("cloudflare_sites") | ("elevenlabs")>;
                    updated: Array<{
                        id: ("hetzner") | ("planetscale") | ("cloudflare_r2") | ("cloudflare_turnstile") | ("temporal") | ("axiom") | ("sentry") | ("amazon_ses") | ("stripe_billing") | ("twilio_sms") | ("twilio_voice") | ("openai") | ("anthropic") | ("google") | ("openrouter") | ("tavily") | ("linkup") | ("dataforseo") | ("bright_data") | ("apify") | ("byteplus") | ("paywise") | ("cloudflare_tracking_edge") | ("cloudflare") | ("twilio") | ("resend") | ("expo_push") | ("apple_push") | ("cloudflare_realtimekit") | ("cloudflare_sites") | ("elevenlabs");
                        fields: Array<("name") | ("purposes") | ("location") | ("scope") | ("dataCategories") | ("transferMechanism")>;
                    }>;
                    removed: Array<("hetzner") | ("planetscale") | ("cloudflare_r2") | ("cloudflare_turnstile") | ("temporal") | ("axiom") | ("sentry") | ("amazon_ses") | ("stripe_billing") | ("twilio_sms") | ("twilio_voice") | ("openai") | ("anthropic") | ("google") | ("openrouter") | ("tavily") | ("linkup") | ("dataforseo") | ("bright_data") | ("apify") | ("byteplus") | ("paywise") | ("cloudflare_tracking_edge") | ("cloudflare") | ("twilio") | ("resend") | ("expo_push") | ("apple_push") | ("cloudflare_realtimekit") | ("cloudflare_sites") | ("elevenlabs")>;
                };
                summary: {
                    de: string;
                    en: string;
                };
            }>;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
};
export type PublicOperationId = keyof PublicContractMap;
export declare const publicOperationIds: readonly ["public.trust.subprocessors.get"];
export declare const publicOperationMetadata: Readonly<Record<PublicOperationId, PublicApiOperationMetadata>>;
/** `client.public` and `createPublicClient()`: methods named without the `public` prefix. */
export interface PublicModuleClient {
    /**
     * Get public trust subprocessor.
     *
     * Returns the versioned list of third-party processors that handle customer data for the platform
     * (with data categories and transfer basis for the AVV Annex 3), the customer-connected
     * integration processors, the per-source import data locations and the ordered release history.
     * Anonymous and idempotent; takes no input. Use currentVersion to detect changes and releases to
     * show what changed.
     *
     * Operation `public.trust.subprocessors.get` (query, beta, contract v5).
     *
     * @example Read public subprocessor registry
     * ```ts
     * await moreflow.public.trustSubprocessorsGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    trustSubprocessorsGet(input?: PublicContractMap["public.trust.subprocessors.get"]['input'], options?: RequestOptions): Promise<PublicContractMap["public.trust.subprocessors.get"]['output']>;
}
/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface PublicFlatMethods {
    /**
     * Get public trust subprocessor.
     *
     * Returns the versioned list of third-party processors that handle customer data for the platform
     * (with data categories and transfer basis for the AVV Annex 3), the customer-connected
     * integration processors, the per-source import data locations and the ordered release history.
     * Anonymous and idempotent; takes no input. Use currentVersion to detect changes and releases to
     * show what changed.
     *
     * Operation `public.trust.subprocessors.get` (query, beta, contract v5).
     *
     * @example Read public subprocessor registry
     * ```ts
     * await moreflow.publicTrustSubprocessorsGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    publicTrustSubprocessorsGet(input?: PublicContractMap["public.trust.subprocessors.get"]['input'], options?: RequestOptions): Promise<PublicContractMap["public.trust.subprocessors.get"]['output']>;
}
export declare const publicMethodEntries: ReadonlyArray<readonly [method: string, operationId: PublicOperationId]>;
export declare function createPublicModuleClient(invoker: OperationInvoker): PublicModuleClient;
