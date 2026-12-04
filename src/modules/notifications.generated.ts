/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, NotificationsUserListOutputItems } from '../shared-types.generated.js';

export type NotificationsContractMap = {
  "notifications.preferences.update": {
    input: { userId: ApiUserId; installmentSellerEmailMode?: ("off") | ("immediate") | ("daily_digest") | undefined; };
    output: { id: string; preferences: { id: string; userId: ApiUserId; channelPreferences: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; mentionNotifications: boolean; usageNotifications: boolean; createdAt: string; updatedAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "notifications.reminderPreferences.update": {
    input: Record<string, never>;
    output: { id: string; meetingReminderWhatsAppTemplate: ({ status: ("missing") | ("pending") | ("approved") | ("rejected") | ("paused") | ("disabled") | ("not_utility"); language: ("de") | ("en"); templateId: (string) | (null); rejectionReason: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PROVIDER_NOT_CONNECTED")>;
  };
  "notifications.settings.get": {
    input: { userId: ApiUserId; };
    output: { id: string; preferences: ({ id: string; userId: ApiUserId; channelPreferences: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; mentionNotifications: boolean; usageNotifications: boolean; createdAt: string; updatedAt: string; }) | (null); installmentSellerEmailMode: ("off") | ("immediate") | ("daily_digest"); eventTypes: Array<("note_mention") | ("usage_limit_warning") | ("client_created") | ("form_submission_received") | ("phone_call_incoming") | ("phone_call_missed") | ("phone_voicemail_received") | ("phone_call_summary_ready") | ("payment_received") | ("payment_failed") | ("payment_upcoming") | ("invoice_overdue") | ("offer_viewed") | ("offer_accepted") | ("offer_declined") | ("contract_viewed") | ("contract_signed") | ("meeting_booked") | ("meeting_rescheduled") | ("meeting_cancelled") | ("inbound_message_received") | ("flow_decision_required") | ("ai_credit_auto_top_up_succeeded") | ("ai_credit_auto_top_up_requires_action") | ("ai_credit_auto_top_up_failed") | ("ai_credit_auto_top_up_cap_reached") | ("ai_credit_auto_top_up_disabled") | ("automation_notification") | ("seo_weekly_digest") | ("payment_refunded") | ("integration_requires_attention") | ("client_import_finished") | ("subscription_payment_failed") | ("team_invite_accepted") | ("automation_run_failed") | ("client_file_uploaded") | ("client_data_export_ready") | ("follow_up_assigned") | ("follow_up_reminder") | ("follow_up_expired") | ("conversation_assigned") | ("chatbot_suggestions_available") | ("client_assigned") | ("conversation_snooze_ended") | ("scheduled_message_failed") | ("whatsapp_call_incoming") | ("waitlist_promoted") | ("waitlist_offer_expired") | ("video_campaign_watched") | ("video_campaign_booked") | ("sending_domain_dmarc_enforcement") | ("site_requires_attention") | ("agent_action_approval_required") | ("partner_client_requires_attention") | ("meeting_participant_added") | ("meeting_participant_removed") | ("partner_access_requested") | ("partner_access_updated") | ("partner_access_expiring") | ("partner_payout_succeeded") | ("partner_payout_failed") | ("partner_referral_converted") | ("partner_terms_updated") | ("meeting_payment_unbooked")>; eventCatalog: Array<{ id: ("inbox") | ("clients") | ("follow_ups") | ("sales") | ("payments") | ("appointments") | ("automations") | ("content") | ("account"); rows: Array<{ id: string; eventTypes: Array<("note_mention") | ("usage_limit_warning") | ("client_created") | ("form_submission_received") | ("phone_call_incoming") | ("phone_call_missed") | ("phone_voicemail_received") | ("phone_call_summary_ready") | ("payment_received") | ("payment_failed") | ("payment_upcoming") | ("invoice_overdue") | ("offer_viewed") | ("offer_accepted") | ("offer_declined") | ("contract_viewed") | ("contract_signed") | ("meeting_booked") | ("meeting_rescheduled") | ("meeting_cancelled") | ("inbound_message_received") | ("flow_decision_required") | ("ai_credit_auto_top_up_succeeded") | ("ai_credit_auto_top_up_requires_action") | ("ai_credit_auto_top_up_failed") | ("ai_credit_auto_top_up_cap_reached") | ("ai_credit_auto_top_up_disabled") | ("automation_notification") | ("seo_weekly_digest") | ("payment_refunded") | ("integration_requires_attention") | ("client_import_finished") | ("subscription_payment_failed") | ("team_invite_accepted") | ("automation_run_failed") | ("client_file_uploaded") | ("client_data_export_ready") | ("follow_up_assigned") | ("follow_up_reminder") | ("follow_up_expired") | ("conversation_assigned") | ("chatbot_suggestions_available") | ("client_assigned") | ("conversation_snooze_ended") | ("scheduled_message_failed") | ("whatsapp_call_incoming") | ("waitlist_promoted") | ("waitlist_offer_expired") | ("video_campaign_watched") | ("video_campaign_booked") | ("sending_domain_dmarc_enforcement") | ("site_requires_attention") | ("agent_action_approval_required") | ("partner_client_requires_attention") | ("meeting_participant_added") | ("meeting_participant_removed") | ("partner_access_requested") | ("partner_access_updated") | ("partner_access_expiring") | ("partner_payout_succeeded") | ("partner_payout_failed") | ("partner_referral_converted") | ("partner_terms_updated") | ("meeting_payment_unbooked")>; }>; }>; channels: Array<("in_app") | ("push") | ("email")>; canManage: boolean; canManageAccountReminders: boolean; meetingReminderChannels: { email: { available: boolean; unavailableReason: (("sms_sender_missing") | ("whatsapp_not_connected")) | (null); }; sms: { available: boolean; unavailableReason: (("sms_sender_missing") | ("whatsapp_not_connected")) | (null); }; whatsapp: { available: boolean; unavailableReason: (("sms_sender_missing") | ("whatsapp_not_connected")) | (null); template: ({ status: ("missing") | ("pending") | ("approved") | ("rejected") | ("paused") | ("disabled") | ("not_utility"); language: ("de") | ("en"); templateId: (string) | (null); rejectionReason: (string) | (null); }) | (null); }; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "notifications.user.list": {
    input: { userId: ApiUserId; limit?: number | undefined; status?: ("unseen") | ("seen") | ("archived") | undefined; cursor?: string | undefined; };
    output: { items: Array<NotificationsUserListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "notifications.user.read.update": {
    input: { id: string; userId?: ApiUserId | undefined; };
    output: { id: string; notification: (NotificationsUserListOutputItems) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "notifications.user.unseen.get": {
    input: { userId: ApiUserId; limit?: number | undefined; };
    output: { id: string; items: Array<NotificationsUserListOutputItems>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type NotificationsOperationId = keyof NotificationsContractMap;

export const notificationsOperationIds = [
  "notifications.preferences.update",
  "notifications.reminderPreferences.update",
  "notifications.settings.get",
  "notifications.user.list",
  "notifications.user.read.update",
  "notifications.user.unseen.get",
] as const satisfies readonly NotificationsOperationId[];

export const notificationsOperationMetadata: Readonly<Record<NotificationsOperationId, PublicApiOperationMetadata>> = {
  "notifications.preferences.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "notificationsPreferencesUpdate",
    contractUri: "moreflow://operations/notifications.preferences.update/contract",
    outputSchemaUri: "moreflow://operations/notifications.preferences.update/output-schema",
    errors: declaredErrors("notifications.preferences.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "notifications.reminderPreferences.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "notificationsReminderPreferencesUpdate",
    contractUri: "moreflow://operations/notifications.reminderPreferences.update/contract",
    outputSchemaUri: "moreflow://operations/notifications.reminderPreferences.update/output-schema",
    errors: declaredErrors("notifications.reminderPreferences.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1219])
  },
  "notifications.settings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "notificationsSettingsGet",
    contractUri: "moreflow://operations/notifications.settings.get/contract",
    outputSchemaUri: "moreflow://operations/notifications.settings.get/output-schema",
    errors: declaredErrors("notifications.settings.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "notifications.user.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "notificationsUserList",
    contractUri: "moreflow://operations/notifications.user.list/contract",
    outputSchemaUri: "moreflow://operations/notifications.user.list/output-schema",
    errors: declaredErrors("notifications.user.list", [0,1,2,3,4,5,6,7,8,9,10,11,43])
  },
  "notifications.user.read.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "notificationsUserReadUpdate",
    contractUri: "moreflow://operations/notifications.user.read.update/contract",
    outputSchemaUri: "moreflow://operations/notifications.user.read.update/output-schema",
    errors: declaredErrors("notifications.user.read.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "notifications.user.unseen.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "notificationsUserUnseenGet",
    contractUri: "moreflow://operations/notifications.user.unseen.get/contract",
    outputSchemaUri: "moreflow://operations/notifications.user.unseen.get/output-schema",
    errors: declaredErrors("notifications.user.unseen.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
};

export interface NotificationsModuleClient {
  /**
   * Notifications Preferences Update.
   *
   * Updates per-channel and per-event notification preferences for a user.
   *
   * Operation `notifications.preferences.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example Update notification preferences
   * ```ts
   * await moreflow.notificationsPreferencesUpdate({
   *   userId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90",
   *   deliveryPreferences: {
   *     channels: {
   *       in_app: true,
   *       push: true,
   *       email: true
   *     },
   *     events: {}
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notificationsPreferencesUpdate(
    input: NotificationsContractMap["notifications.preferences.update"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.preferences.update"]['output']>;

  /**
   * Notifications Reminder Preferences Update.
   *
   * Updates account-level reminder channels and intervals. Requires owner or admin role.
   *
   * Operation `notifications.reminderPreferences.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PROVIDER_NOT_CONNECTED`: The requested SMS or WhatsApp reminder channel is not connected.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Update reminder preferences
   * ```ts
   * await moreflow.notificationsReminderPreferencesUpdate({
   *   reminderSettings: {
   *     payment_reminder_enabled: true
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notificationsReminderPreferencesUpdate(
    input?: NotificationsContractMap["notifications.reminderPreferences.update"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.reminderPreferences.update"]['output']>;

  /**
   * Notifications Settings Get.
   *
   * Returns the per-channel (in-app, email, push) and per-event notification preferences stored for
   * userId in this account, merged with account defaults so every known event has an effective
   * setting, plus eventCatalog: the ordered groups and rows clients use to present those events.
   * Read-only; change preferences with notifications.preferences.update.
   *
   * Operation `notifications.settings.get` (query, beta, contract v1).
   *
   * @example Open the notification settings page
   * ```ts
   * await moreflow.notificationsSettingsGet({
   *   userId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notificationsSettingsGet(
    input: NotificationsContractMap["notifications.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.settings.get"]['output']>;

  /**
   * Notifications User List.
   *
   * Returns the newest in-app notifications addressed to userId in the account (type, title, body,
   * linked record, seen/archived state), optionally limited to unseen, seen, or archived items.
   * Users may only read their own notifications unless they administer the account. Read-only; use
   * notifications.user.read.update to change state.
   *
   * Operation `notifications.user.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("notifications.user.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `notifications.user.list`.
   *
   * @example Load the unseen inbox of the signed-in user
   * ```ts
   * await moreflow.notificationsUserList({
   *   userId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90",
   *   status: "unseen",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notificationsUserList(
    input: NotificationsContractMap["notifications.user.list"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.user.list"]['output']>;

  /**
   * User Read Update.
   *
   * Marks a user notification as read/seen and returns the updated notification.
   *
   * Operation `notifications.user.read.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example Mark notification seen
   * ```ts
   * await moreflow.notificationsUserReadUpdate({
   *   id: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notificationsUserReadUpdate(
    input: NotificationsContractMap["notifications.user.read.update"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.user.read.update"]['output']>;

  /**
   * User Unseen Get.
   *
   * Convenience read that returns only notifications the user has not seen yet, newest first, capped
   * by limit. Equivalent to notifications.user.list with status unseen and intended for polling
   * badge counters. Read-only.
   *
   * Operation `notifications.user.unseen.get` (query, beta, contract v1).
   *
   * @example Refresh the notification badge
   * ```ts
   * await moreflow.notificationsUserUnseenGet({
   *   userId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notificationsUserUnseenGet(
    input: NotificationsContractMap["notifications.user.unseen.get"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.user.unseen.get"]['output']>;
}

export const notificationsMethodEntries: ReadonlyArray<readonly [method: string, operationId: NotificationsOperationId]> = [
  ["notificationsPreferencesUpdate", "notifications.preferences.update"],
  ["notificationsReminderPreferencesUpdate", "notifications.reminderPreferences.update"],
  ["notificationsSettingsGet", "notifications.settings.get"],
  ["notificationsUserList", "notifications.user.list"],
  ["notificationsUserReadUpdate", "notifications.user.read.update"],
  ["notificationsUserUnseenGet", "notifications.user.unseen.get"],
];

export function createNotificationsModuleClient(invoker: OperationInvoker): NotificationsModuleClient {
  return {
    notificationsPreferencesUpdate(input, options) {
      return invoker.invokeOperation("notifications.preferences.update", input, options) as Promise<NotificationsContractMap["notifications.preferences.update"]['output']>;
    },
    notificationsReminderPreferencesUpdate(input = {}, options) {
      return invoker.invokeOperation("notifications.reminderPreferences.update", input, options) as Promise<NotificationsContractMap["notifications.reminderPreferences.update"]['output']>;
    },
    notificationsSettingsGet(input, options) {
      return invoker.invokeOperation("notifications.settings.get", input, options) as Promise<NotificationsContractMap["notifications.settings.get"]['output']>;
    },
    notificationsUserList(input, options) {
      return invoker.invokeOperation("notifications.user.list", input, options) as Promise<NotificationsContractMap["notifications.user.list"]['output']>;
    },
    notificationsUserReadUpdate(input, options) {
      return invoker.invokeOperation("notifications.user.read.update", input, options) as Promise<NotificationsContractMap["notifications.user.read.update"]['output']>;
    },
    notificationsUserUnseenGet(input, options) {
      return invoker.invokeOperation("notifications.user.unseen.get", input, options) as Promise<NotificationsContractMap["notifications.user.unseen.get"]['output']>;
    },
  };
}
