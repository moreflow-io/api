import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError } from '../shared-types.generated.js';
export type OnboardingContractMap = {
    "onboarding.activation.get": {
        input: Record<string, never>;
        output: {
            id: string;
            excluded: boolean;
            activated: boolean;
            activatedAt: (string) | (null);
            activatedWithinSevenDays: (boolean) | (null);
            trialStartAt: string;
            items: {
                clients: {
                    met: boolean;
                    count: number;
                    required: number;
                };
                channel: {
                    met: boolean;
                    usable: Array<("phone_number") | ("mailbox") | ("calendar") | ("form") | ("chatbot")>;
                };
                action: {
                    met: boolean;
                    completed: Array<("connected_call") | ("created_meeting") | ("staff_message")>;
                };
            };
            recommendation: ({
                step: ("add_clients") | ("connect_channel") | ("record_action");
                channel: (("phone_number") | ("mailbox") | ("calendar") | ("form") | ("chatbot")) | (null);
                action: (("connected_call") | ("created_meeting") | ("staff_message")) | (null);
                importSource: (("hubspot") | ("pipedrive") | ("close") | ("monday") | ("csv")) | (null);
                operationId: string;
                webRoute: string;
                mobileRoute: string;
            }) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "onboarding.focus.get": {
        input: Record<string, never>;
        output: {
            id: string;
            onboardingFocus: ("standard") | ("outreach_tools");
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
};
export type OnboardingOperationId = keyof OnboardingContractMap;
export declare const onboardingOperationIds: readonly ["onboarding.activation.get", "onboarding.focus.get"];
export declare const onboardingOperationMetadata: Readonly<Record<OnboardingOperationId, PublicApiOperationMetadata>>;
/** `client.onboarding` and `createOnboardingClient()`: methods named without the `onboarding` prefix. */
export interface OnboardingModuleClient {
    /**
     * Get onboarding activation.
     *
     * Activation is reached when the workspace has at least 10 clients (created or imported), at least
     * one usable connected channel (phone number, mailbox or calendar, published form or live chatbot)
     * and at least one successful real action (connected call, created meeting or successfully sent
     * staff message). The first activation time is stored once. activatedWithinSevenDays records
     * whether that happened within 7 days of trial start. recommendation is the single next step with
     * its canonical operationId and route, tailored by the onboarding use cases (appointments:
     * calendar and meeting, website_capture: form, phone: phone number and call on paid plans) and by
     * the tool the account is switching from (importSource and the import wizard route). Trial
     * accounts are never recommended a paid-only phone number purchase or outbound call. Any workspace
     * member may read it.
     *
     * Operation `onboarding.activation.get` (query, beta, contract v1).
     *
     * @example Read activation status and the next onboarding step
     * ```ts
     * await moreflow.onboarding.activationGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    activationGet(input?: OnboardingContractMap["onboarding.activation.get"]['input'], options?: RequestOptions): Promise<OnboardingContractMap["onboarding.activation.get"]['output']>;
    /**
     * Get onboarding focus.
     *
     * Any workspace member may read it. An account referred by a partner whose referral offer sets an
     * onboarding focus starts there (outreach_tools: connect Instantly, Smartlead or Pitchlane in
     * Settings > Integrations); a suspended or terminated partner's referrals and unreferred accounts
     * answer standard.
     *
     * Operation `onboarding.focus.get` (query, beta, contract v1).
     *
     * @example Read the onboarding focus
     * ```ts
     * await moreflow.onboarding.focusGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    focusGet(input?: OnboardingContractMap["onboarding.focus.get"]['input'], options?: RequestOptions): Promise<OnboardingContractMap["onboarding.focus.get"]['output']>;
}
/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface OnboardingFlatMethods {
    /**
     * Get onboarding activation.
     *
     * Activation is reached when the workspace has at least 10 clients (created or imported), at least
     * one usable connected channel (phone number, mailbox or calendar, published form or live chatbot)
     * and at least one successful real action (connected call, created meeting or successfully sent
     * staff message). The first activation time is stored once. activatedWithinSevenDays records
     * whether that happened within 7 days of trial start. recommendation is the single next step with
     * its canonical operationId and route, tailored by the onboarding use cases (appointments:
     * calendar and meeting, website_capture: form, phone: phone number and call on paid plans) and by
     * the tool the account is switching from (importSource and the import wizard route). Trial
     * accounts are never recommended a paid-only phone number purchase or outbound call. Any workspace
     * member may read it.
     *
     * Operation `onboarding.activation.get` (query, beta, contract v1).
     *
     * @example Read activation status and the next onboarding step
     * ```ts
     * await moreflow.onboardingActivationGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    onboardingActivationGet(input?: OnboardingContractMap["onboarding.activation.get"]['input'], options?: RequestOptions): Promise<OnboardingContractMap["onboarding.activation.get"]['output']>;
    /**
     * Get onboarding focus.
     *
     * Any workspace member may read it. An account referred by a partner whose referral offer sets an
     * onboarding focus starts there (outreach_tools: connect Instantly, Smartlead or Pitchlane in
     * Settings > Integrations); a suspended or terminated partner's referrals and unreferred accounts
     * answer standard.
     *
     * Operation `onboarding.focus.get` (query, beta, contract v1).
     *
     * @example Read the onboarding focus
     * ```ts
     * await moreflow.onboardingFocusGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    onboardingFocusGet(input?: OnboardingContractMap["onboarding.focus.get"]['input'], options?: RequestOptions): Promise<OnboardingContractMap["onboarding.focus.get"]['output']>;
}
export declare const onboardingMethodEntries: ReadonlyArray<readonly [method: string, operationId: OnboardingOperationId]>;
export declare function createOnboardingModuleClient(invoker: OperationInvoker): OnboardingModuleClient;
