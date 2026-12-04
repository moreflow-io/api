import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError, PowerDialerAccessGetOutputActiveSession, PowerDialerAccessGetOutputCurrentItem, PowerDialerAccessGetOutputSession } from '../shared-types.generated.js';
export type PowerDialerContractMap = {
    "powerDialer.access.get": {
        input: Record<string, never>;
        output: {
            id: "access";
            allowed: boolean;
            reason: (("inactive_membership") | ("upgrade_required") | ("calling_not_activated") | ("no_assigned_number")) | (null);
            capabilities: {
                canStart: boolean;
                canManageCallingSettings: boolean;
                canCancelActiveSession: boolean;
                powerDialer: ({
                    allowed: boolean;
                    reason: (string) | (null);
                    limit: (number) | (null);
                    current: (number) | (null);
                    remaining: (number) | (null);
                }) | (null);
            };
            callableNumbers: Array<{
                id: string;
                phoneNumber: string;
                friendlyName: (string) | (null);
            }>;
            defaultFromNumber: (string) | (null);
            activeSession: (PowerDialerAccessGetOutputActiveSession) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "powerDialer.activeSession.get": {
        input: Record<string, never>;
        output: PowerDialerAccessGetOutputActiveSession;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "powerDialer.completedSessions.get": {
        input: {
            sessionId: string;
        };
        output: PowerDialerAccessGetOutputActiveSession;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "powerDialer.queue.preview.get": {
        input: {
            sourceViewId: string;
        };
        output: {
            id: string;
            sourceViewId: string;
            totalMatched: number;
            eligible: number;
            capped: number;
            excluded: {
                deleted: number;
                blocked: number;
                missingNumber: number;
                invalidNumber: number;
                duplicateNumber: number;
                wrongNumber: number;
            };
            sample: Array<{
                id: string;
                name: string;
                phoneNumber: string;
                normalizedPhoneNumber: string;
                status: (string) | (null);
                email: (string) | (null);
                company: (string) | (null);
            }>;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_OWNER_FILTER_INVALID") | ("SOURCE_VIEW_NOT_VISIBLE")>;
    };
    "powerDialer.sessionQueueItems.list": {
        input: {
            sessionId: string;
            limit?: number | undefined;
            cursor?: string | undefined;
            before?: number | undefined;
            after?: number | undefined;
        };
        output: {
            items: Array<PowerDialerAccessGetOutputCurrentItem>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "powerDialer.sessionResults.list": {
        input: {
            sessionId: string;
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<{
                id: string;
                sessionId: string;
                itemId: (string) | (null);
                clientId: ApiClientId;
                clientName: (string) | (null);
                phoneCallId: (string) | (null);
                disposition: ("connected") | ("interested") | ("not_interested") | ("no_answer") | ("voicemail") | ("busy") | ("wrong_number") | ("callback_requested") | ("callback_later") | ("converted") | ("skipped");
                notes: (string) | (null);
                callDurationSeconds: (number) | (null);
                callbackAt: (string) | (null);
                metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
                createdByActorId: (string) | (null);
                createdAt: string;
                updatedAt: string;
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "powerDialer.sessions.create": {
        input: {
            name?: string | undefined;
            sourceViewId: string;
            mode: ("manual") | ("auto");
            autoDialDelaySeconds?: number | undefined;
            fromNumber: string;
        } & {
            confirm?: true | undefined;
        };
        output: PowerDialerAccessGetOutputActiveSession;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_OWNER_FILTER_INVALID") | ("EMPTY_QUEUE") | ("PHONE_NUMBER_NOT_ASSIGNED") | ("SOURCE_VIEW_NOT_VISIBLE")>;
    };
    "powerDialer.sessions.list": {
        input: {
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<PowerDialerAccessGetOutputSession>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "powerDialer.sessions.workspace.get": {
        input: {
            sessionId: string;
        };
        output: PowerDialerAccessGetOutputActiveSession;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
};
export type PowerDialerOperationId = keyof PowerDialerContractMap;
export declare const powerDialerOperationIds: readonly ["powerDialer.access.get", "powerDialer.activeSession.get", "powerDialer.completedSessions.get", "powerDialer.queue.preview.get", "powerDialer.sessionQueueItems.list", "powerDialer.sessionResults.list", "powerDialer.sessions.create", "powerDialer.sessions.list", "powerDialer.sessions.workspace.get"];
export declare const powerDialerOperationMetadata: Readonly<Record<PowerDialerOperationId, PublicApiOperationMetadata>>;
export interface PowerDialerModuleClient {
    /**
     * Power Dialer Access Get.
     *
     * Returns whether the caller may start a power-dialer session now, and otherwise why:
     * UPGRADE_REQUIRED (plan), CALLING_NOT_ACTIVATED (calling settings), NO_ASSIGNED_NUMBER, or
     * INACTIVE_MEMBERSHIP. Also returns the calling numbers assigned to the caller, the default from
     * number, and any active session. Call it before powerDialer.sessions.create, whose fromNumber
     * must be one of callableNumbers.
     *
     * Operation `powerDialer.access.get` (query, beta, contract v1).
     *
     * @example Check dialer readiness
     * ```ts
     * await moreflow.powerDialerAccessGet({});
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerAccessGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerAccessGet(input?: PowerDialerContractMap["powerDialer.access.get"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.access.get"]['output']>;
    /**
     * Power Dialer Active Session Get.
     *
     * Returns the workspace of the power-dialer session the calling user currently has open: session
     * state, mode, the current queue item with its client, progress counters, and available actions.
     * Returns NOT_FOUND when the user has no active session. Sessions belong to the user who started
     * them.
     *
     * Operation `powerDialer.activeSession.get` (query, beta, contract v1).
     *
     * @example Resume the dialing session after reopening the app
     * ```ts
     * await moreflow.powerDialerActiveSessionGet({});
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerActiveSessionGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerActiveSessionGet(input?: PowerDialerContractMap["powerDialer.activeSession.get"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.activeSession.get"]['output']>;
    /**
     * Power Dialer Completed Sessions Get.
     *
     * Returns the workspace snapshot of a completed or stopped session owned by the caller, including
     * final progress counters and outcome totals used for the wrap-up screen. Fails with NOT_FOUND
     * when the session is unknown or belongs to another user.
     *
     * Operation `powerDialer.completedSessions.get` (query, beta, contract v1).
     *
     * @example Show the wrap-up of yesterday’s calling block
     * ```ts
     * await moreflow.powerDialerCompletedSessionsGet({
     *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e"
     * });
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerCompletedSessionsGet({
     *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerCompletedSessionsGet(input: PowerDialerContractMap["powerDialer.completedSessions.get"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.completedSessions.get"]['output']>;
    /**
     * Queue Preview Get.
     *
     * Returns how many contacts of a saved CRM view the dialer would call, in the view sort order, and
     * how many it skips as deleted, blocked, missing, invalid, wrong or duplicate numbers. Read-only;
     * the view must be visible to the caller (SOURCE_VIEW_NOT_VISIBLE otherwise). Start the session
     * with powerDialer.sessions.create using the same view as sourceViewId.
     *
     * Operation `powerDialer.queue.preview.get` (query, beta, contract v1).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CLIENT_OWNER_FILTER_INVALID`: The saved CRM view uses an owner filter that is not valid for the
     *   caller. Update the view in the moreflow web app. Recovery: `operations.discovery.get`.
     * - `SOURCE_VIEW_NOT_VISIBLE`: The saved CRM view does not exist or is not visible to the caller.
     *   Recovery: `operations.discovery.get`.
     *
     * @example Preview the queue of a CRM view
     * ```ts
     * await moreflow.powerDialerQueuePreviewGet({
     *   sourceViewId: "9a3d6f1b-4e2c-4b7a-8d5e-0c7f2a1b6e94"
     * });
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerQueuePreviewGet({
     *   sourceViewId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerQueuePreviewGet(input: PowerDialerContractMap["powerDialer.queue.preview.get"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.queue.preview.get"]['output']>;
    /**
     * Power Dialer Session Queue Items List.
     *
     * Returns a window of queue items of the given session centered on the current item: up to before
     * items already handled and after items still to call (each 0-100), with client, status, and
     * attempt data. Lets a client render the upcoming and recent calls without loading the whole
     * queue.
     *
     * Operation `powerDialer.sessionQueueItems.list` (query, beta, contract v1).
     * Cursor-paginated: `iterate("powerDialer.sessionQueueItems.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `powerDialer.sessionQueueItems.list`.
     *
     * @example Show the last three and next ten calls
     * ```ts
     * await moreflow.powerDialerSessionQueueItemsList({
     *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e",
     *   before: 3,
     *   after: 10
     * });
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerSessionQueueItemsList({
     *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerSessionQueueItemsList(input: PowerDialerContractMap["powerDialer.sessionQueueItems.list"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.sessionQueueItems.list"]['output']>;
    /**
     * Power Dialer Session Results List.
     *
     * Returns the dispositions recorded in the given session (outcome, notes, follow-up decisions, and
     * the client called) as a cursor-paginated list: limit sets the page size (default 50, max 200)
     * and nextCursor continues from the previous page. Fails with NOT_FOUND when the session is not
     * owned by the caller.
     *
     * Operation `powerDialer.sessionResults.list` (query, beta, contract v1).
     * Cursor-paginated: `iterate("powerDialer.sessionResults.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `powerDialer.sessionResults.list`.
     *
     * @example Export the outcomes of a finished session
     * ```ts
     * await moreflow.powerDialerSessionResultsList({
     *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e",
     *   limit: 100
     * });
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerSessionResultsList({
     *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerSessionResultsList(input: PowerDialerContractMap["powerDialer.sessionResults.list"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.sessionResults.list"]['output']>;
    /**
     * Power Dialer Sessions Create.
     *
     * Creates a dialing session from the eligible contacts of one saved CRM view, with manual or auto
     * dialing and one of the caller numbers assigned to the user. It places no calls itself, and it
     * consumes one unit of the account power-dialer session allowance once the queue is known to be
     * non-empty. Returns EMPTY_QUEUE when the view has no callable contacts. End a session that should
     * not run in the moreflow web app.
     *
     * Operation `powerDialer.sessions.create` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
     *   `operations.discovery.get`.
     * - `CLIENT_OWNER_FILTER_INVALID`: The saved CRM view uses an owner filter that is not valid for the
     *   caller. Update the view in the moreflow web app. Recovery: `operations.discovery.get`.
     * - `EMPTY_QUEUE`: The selected CRM view has no eligible callable contacts. Recovery:
     *   `powerDialer.queue.preview.get`.
     * - `PHONE_NUMBER_NOT_ASSIGNED`: fromNumber is not assigned to the caller. Check eligible numbers or
     *   update assignments in the moreflow web app. Recovery: `phone.outboundCallEligibility.get`.
     * - `SOURCE_VIEW_NOT_VISIBLE`: The saved CRM view does not exist or is not visible to the caller.
     *   Recovery: `powerDialer.queue.preview.get`.
     *
     * @example Start a manual session for a follow-up view
     * ```ts
     * await moreflow.powerDialerSessionsCreate({
     *   name: "Nachfassaktion Montag",
     *   sourceViewId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
     *   mode: "manual",
     *   fromNumber: "+493012345678"
     * });
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerSessionsCreate({
     *   sourceViewId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
     *   mode: "manual",
     *   fromNumber: "+4915123456789"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerSessionsCreate(input: PowerDialerContractMap["powerDialer.sessions.create"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.sessions.create"]['output']>;
    /**
     * Power Dialer Sessions List.
     *
     * Returns the calling user’s power-dialer sessions, newest first, with status, mode, source CRM
     * view, timing, and progress counters. limit caps the result (default 20, max 100). Only the
     * caller’s own sessions are returned.
     *
     * Operation `powerDialer.sessions.list` (query, beta, contract v1).
     * Cursor-paginated: `iterate("powerDialer.sessions.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `powerDialer.sessions.list`.
     *
     * @example Review the last ten calling sessions
     * ```ts
     * await moreflow.powerDialerSessionsList({
     *   limit: 10
     * });
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerSessionsList({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerSessionsList(input?: PowerDialerContractMap["powerDialer.sessions.list"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.sessions.list"]['output']>;
    /**
     * Sessions Workspace Get.
     *
     * Returns the full workspace for the given sessionId: session status and mode, the current queue
     * item and client, progress counters, and the actions available next. Fails with NOT_FOUND when
     * the session does not exist or belongs to another user.
     *
     * Operation `powerDialer.sessions.workspace.get` (query, beta, contract v1).
     *
     * @example Load a specific dialing session
     * ```ts
     * await moreflow.powerDialerSessionsWorkspaceGet({
     *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e"
     * });
     * ```
     *
     * @example minimal request
     * ```ts
     * await moreflow.powerDialerSessionsWorkspaceGet({
     *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    powerDialerSessionsWorkspaceGet(input: PowerDialerContractMap["powerDialer.sessions.workspace.get"]['input'], options?: RequestOptions): Promise<PowerDialerContractMap["powerDialer.sessions.workspace.get"]['output']>;
}
export declare const powerDialerMethodEntries: ReadonlyArray<readonly [method: string, operationId: PowerDialerOperationId]>;
export declare function createPowerDialerModuleClient(invoker: OperationInvoker): PowerDialerModuleClient;
