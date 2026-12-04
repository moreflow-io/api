import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError } from '../shared-types.generated.js';
export type SetupWizardContractMap = {
    "setupWizard.dataImport.update": {
        input: {
            previousTool?: (("hubspot") | ("pipedrive") | ("close") | ("monday") | ("excel_csv") | ("other")) | (null) | undefined;
            skipped?: boolean | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            dataImport: {
                previousTool: (("hubspot") | ("pipedrive") | ("close") | ("monday") | ("excel_csv") | ("other")) | (null);
                skippedAt: (string) | (null);
                finishedImport: boolean;
                suggestedImportSource: (("hubspot") | ("pipedrive") | ("close") | ("monday") | ("csv")) | (null);
            };
            completed: boolean;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
    };
    "setupWizard.status.get": {
        input: Record<string, never>;
        output: {
            id: string;
            steps: Array<{
                stepId: ("data_import") | ("brand_details") | ("company_info") | ("calendar_booking") | ("mailbox") | ("first_product") | ("custom_fields") | ("contract_templates") | ("team_member") | ("payment_integration") | ("flow_introduction") | ("pipeline_configuration");
                completed: boolean;
                notNeeded: boolean;
            }>;
            completionEvidence: {
                calendars: number;
                bookableMeetingTypes: number;
                emailAccounts: number;
                verifiedSendingDomains: number;
                products: number;
                flowThreads: number;
            };
            progress: {
                completed: number;
                total: number;
            };
            dataImport: {
                previousTool: (("hubspot") | ("pipedrive") | ("close") | ("monday") | ("excel_csv") | ("other")) | (null);
                skippedAt: (string) | (null);
                finishedImport: boolean;
                suggestedImportSource: (("hubspot") | ("pipedrive") | ("close") | ("monday") | ("csv")) | (null);
            };
            pipelineConfiguration: {
                pipelineCount: number;
                canManagePipelines: boolean;
            };
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "setupWizard.steps.notNeeded.update": {
        input: {
            stepId: ("data_import") | ("brand_details") | ("company_info") | ("calendar_booking") | ("mailbox") | ("first_product") | ("custom_fields") | ("contract_templates") | ("team_member") | ("payment_integration") | ("flow_introduction") | ("pipeline_configuration");
            notNeeded: boolean;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            stepId: ("data_import") | ("brand_details") | ("company_info") | ("calendar_booking") | ("mailbox") | ("first_product") | ("custom_fields") | ("contract_templates") | ("team_member") | ("payment_integration") | ("flow_introduction") | ("pipeline_configuration");
            notNeeded: boolean;
            progress: {
                completed: number;
                total: number;
            };
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
    };
};
export type SetupWizardOperationId = keyof SetupWizardContractMap;
export declare const setupWizardOperationIds: readonly ["setupWizard.dataImport.update", "setupWizard.status.get", "setupWizard.steps.notNeeded.update"];
export declare const setupWizardOperationMetadata: Readonly<Record<SetupWizardOperationId, PublicApiOperationMetadata>>;
export interface SetupWizardModuleClient {
    /**
     * Setup Wizard Data Import Update.
     *
     * Stores previousTool on the account (null clears it) and sets or clears the explicit skip of the
     * "Bring your data" setup step. The step is complete once a client import job finished or the step
     * was skipped; read it back with setupWizard.status.get. To import instead of skipping, use the
     * import wizard in the moreflow web app with dataImport.suggestedImportSource.
     *
     * Operation `setupWizard.dataImport.update` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Switching from HubSpot
     * ```ts
     * await moreflow.setupWizardDataImportUpdate({
     *   previousTool: "hubspot"
     * });
     * ```
     *
     * @example Start without importing
     * ```ts
     * await moreflow.setupWizardDataImportUpdate({
     *   skipped: true
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    setupWizardDataImportUpdate(input?: SetupWizardContractMap["setupWizard.dataImport.update"]['input'], options?: RequestOptions): Promise<SetupWizardContractMap["setupWizard.dataImport.update"]['output']>;
    /**
     * Setup Wizard Status Get.
     *
     * Returns, for the tenant account, which onboarding checklist steps are complete with their
     * evidence, which are marked not needed, the step order, overall progress, the data-import state,
     * and the pipeline configuration. Takes no input and requires active membership. Mark steps with
     * setupWizard.steps.notNeeded.update or record the import with setupWizard.dataImport.update.
     *
     * Operation `setupWizard.status.get` (query, beta, contract v1).
     *
     * @example Read setup progress
     * ```ts
     * await moreflow.setupWizardStatusGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    setupWizardStatusGet(input?: SetupWizardContractMap["setupWizard.status.get"]['input'], options?: RequestOptions): Promise<SetupWizardContractMap["setupWizard.status.get"]['output']>;
    /**
     * Steps Not Needed Update.
     *
     * Stores the step as not needed for the whole account, so web and mobile agree. Not-needed steps
     * are left out of progress; the step can still be completed. Pass notNeeded: false to undo or to
     * restore a step that is not needed by default from the onboarding answers; the restore persists.
     * Read the result back through setupWizard.status.get.
     *
     * Operation `setupWizard.steps.notNeeded.update` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Mark the mailbox step not needed
     * ```ts
     * await moreflow.setupWizardStepsNotNeededUpdate({
     *   stepId: "mailbox",
     *   notNeeded: true
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    setupWizardStepsNotNeededUpdate(input: SetupWizardContractMap["setupWizard.steps.notNeeded.update"]['input'], options?: RequestOptions): Promise<SetupWizardContractMap["setupWizard.steps.notNeeded.update"]['output']>;
}
export declare const setupWizardMethodEntries: ReadonlyArray<readonly [method: string, operationId: SetupWizardOperationId]>;
export declare function createSetupWizardModuleClient(invoker: OperationInvoker): SetupWizardModuleClient;
