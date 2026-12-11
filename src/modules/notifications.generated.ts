// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, NotificationsReminderPreferencesUpdateOutputAccountReminderSettings, NotificationsUserListOutputItems } from '../shared-types.generated.js';

export type NotificationsContractMap = {
  "notifications.preferences.update": {
    input: { userId: ApiUserId; deliveryPreferences: { channels: Record<"in_app" | "push" | "email", boolean>; events: Partial<Record<"note_mention" | "usage_limit_warning" | "client_created" | "form_submission_received" | "phone_call_incoming" | "phone_call_missed" | "phone_voicemail_received" | "phone_call_summary_ready" | "payment_received" | "payment_failed" | "payment_upcoming" | "invoice_overdue" | "offer_viewed" | "offer_accepted" | "offer_declined" | "contract_viewed" | "contract_signed" | "meeting_booked" | "meeting_rescheduled" | "meeting_cancelled" | "inbound_message_received" | "flow_decision_required" | "ai_credit_auto_top_up_succeeded" | "ai_credit_auto_top_up_requires_action" | "ai_credit_auto_top_up_failed" | "ai_credit_auto_top_up_cap_reached" | "ai_credit_auto_top_up_disabled" | "automation_notification" | "seo_weekly_digest" | "payment_refunded" | "integration_requires_attention" | "client_import_finished" | "subscription_payment_failed" | "team_invite_accepted" | "automation_run_failed" | "client_file_uploaded" | "client_data_export_ready" | "follow_up_assigned" | "follow_up_reminder" | "follow_up_expired" | "conversation_assigned" | "chatbot_suggestions_available" | "client_assigned" | "conversation_snooze_ended" | "scheduled_message_failed" | "whatsapp_call_incoming" | "waitlist_promoted" | "waitlist_offer_expired" | "video_campaign_watched" | "video_campaign_booked" | "sending_domain_dmarc_enforcement" | "site_requires_attention" | "agent_action_approval_required" | "partner_client_requires_attention" | "meeting_participant_added" | "meeting_participant_removed" | "partner_access_requested" | "partner_access_updated" | "partner_access_expiring" | "partner_payout_succeeded" | "partner_payout_failed" | "partner_referral_converted" | "partner_terms_updated" | "meeting_payment_unbooked" | "studio_video_ready" | "studio_video_failed", Record<"in_app" | "push" | "email", boolean>>>; }; installmentSellerEmailMode?: ("off") | ("immediate") | ("daily_digest") | undefined; };
    output: { id: string; preferences: { id: string; userId: ApiUserId; channelPreferences: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; mentionNotifications: boolean; usageNotifications: boolean; createdAt: string; updatedAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "notifications.reminderPreferences.update": {
    input: { reminderSettings: { paymentReminderEnabled?: boolean | undefined; warningEnabled?: boolean | undefined; warningDays?: (3) | (5) | (7) | (14) | (30) | undefined; contractReminderEnabled?: boolean | undefined; paymentReminderIntervals?: string | undefined; contractReminderIntervals?: string | undefined; meetingReminderEnabled?: boolean | undefined; meetingReminderIntervals?: string | undefined; meetingReminderEmailEnabled?: boolean | undefined; meetingReminderSmsEnabled?: boolean | undefined; meetingReminderWhatsappEnabled?: boolean | undefined; offerReminderEnabled?: boolean | undefined; offerReminderIntervals?: string | undefined; offerReminderSmsEnabled?: boolean | undefined; contractReminderSmsEnabled?: boolean | undefined; paymentReminderSmsEnabled?: boolean | undefined; }; };
    output: { id: string; accountReminderSettings: NotificationsReminderPreferencesUpdateOutputAccountReminderSettings; meetingReminderWhatsAppTemplate: ({ status: ("missing") | ("pending") | ("approved") | ("rejected") | ("paused") | ("disabled") | ("not_utility"); language: ("de") | ("en"); templateId: (string) | (null); rejectionReason: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PROVIDER_NOT_CONNECTED")>;
  };
  "notifications.settings.get": {
    input: { userId: ApiUserId; };
    output: { id: string; preferences: ({ id: string; userId: ApiUserId; channelPreferences: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; mentionNotifications: boolean; usageNotifications: boolean; createdAt: string; updatedAt: string; }) | (null); deliveryPreferences: { channels: Record<"in_app" | "push" | "email", boolean>; events: Record<"note_mention" | "usage_limit_warning" | "client_created" | "form_submission_received" | "phone_call_incoming" | "phone_call_missed" | "phone_voicemail_received" | "phone_call_summary_ready" | "payment_received" | "payment_failed" | "payment_upcoming" | "invoice_overdue" | "offer_viewed" | "offer_accepted" | "offer_declined" | "contract_viewed" | "contract_signed" | "meeting_booked" | "meeting_rescheduled" | "meeting_cancelled" | "inbound_message_received" | "flow_decision_required" | "ai_credit_auto_top_up_succeeded" | "ai_credit_auto_top_up_requires_action" | "ai_credit_auto_top_up_failed" | "ai_credit_auto_top_up_cap_reached" | "ai_credit_auto_top_up_disabled" | "automation_notification" | "seo_weekly_digest" | "payment_refunded" | "integration_requires_attention" | "client_import_finished" | "subscription_payment_failed" | "team_invite_accepted" | "automation_run_failed" | "client_file_uploaded" | "client_data_export_ready" | "follow_up_assigned" | "follow_up_reminder" | "follow_up_expired" | "conversation_assigned" | "chatbot_suggestions_available" | "client_assigned" | "conversation_snooze_ended" | "scheduled_message_failed" | "whatsapp_call_incoming" | "waitlist_promoted" | "waitlist_offer_expired" | "video_campaign_watched" | "video_campaign_booked" | "sending_domain_dmarc_enforcement" | "site_requires_attention" | "agent_action_approval_required" | "partner_client_requires_attention" | "meeting_participant_added" | "meeting_participant_removed" | "partner_access_requested" | "partner_access_updated" | "partner_access_expiring" | "partner_payout_succeeded" | "partner_payout_failed" | "partner_referral_converted" | "partner_terms_updated" | "meeting_payment_unbooked" | "studio_video_ready" | "studio_video_failed", Record<"in_app" | "push" | "email", boolean>>; }; installmentSellerEmailMode: ("off") | ("immediate") | ("daily_digest"); accountReminderSettings: NotificationsReminderPreferencesUpdateOutputAccountReminderSettings; eventTypes: Array<("note_mention") | ("usage_limit_warning") | ("client_created") | ("form_submission_received") | ("phone_call_incoming") | ("phone_call_missed") | ("phone_voicemail_received") | ("phone_call_summary_ready") | ("payment_received") | ("payment_failed") | ("payment_upcoming") | ("invoice_overdue") | ("offer_viewed") | ("offer_accepted") | ("offer_declined") | ("contract_viewed") | ("contract_signed") | ("meeting_booked") | ("meeting_rescheduled") | ("meeting_cancelled") | ("inbound_message_received") | ("flow_decision_required") | ("ai_credit_auto_top_up_succeeded") | ("ai_credit_auto_top_up_requires_action") | ("ai_credit_auto_top_up_failed") | ("ai_credit_auto_top_up_cap_reached") | ("ai_credit_auto_top_up_disabled") | ("automation_notification") | ("seo_weekly_digest") | ("payment_refunded") | ("integration_requires_attention") | ("client_import_finished") | ("subscription_payment_failed") | ("team_invite_accepted") | ("automation_run_failed") | ("client_file_uploaded") | ("client_data_export_ready") | ("follow_up_assigned") | ("follow_up_reminder") | ("follow_up_expired") | ("conversation_assigned") | ("chatbot_suggestions_available") | ("client_assigned") | ("conversation_snooze_ended") | ("scheduled_message_failed") | ("whatsapp_call_incoming") | ("waitlist_promoted") | ("waitlist_offer_expired") | ("video_campaign_watched") | ("video_campaign_booked") | ("sending_domain_dmarc_enforcement") | ("site_requires_attention") | ("agent_action_approval_required") | ("partner_client_requires_attention") | ("meeting_participant_added") | ("meeting_participant_removed") | ("partner_access_requested") | ("partner_access_updated") | ("partner_access_expiring") | ("partner_payout_succeeded") | ("partner_payout_failed") | ("partner_referral_converted") | ("partner_terms_updated") | ("meeting_payment_unbooked") | ("studio_video_ready") | ("studio_video_failed")>; eventCatalog: Array<{ id: ("inbox") | ("clients") | ("follow_ups") | ("sales") | ("payments") | ("appointments") | ("automations") | ("content") | ("account"); rows: Array<{ id: string; eventTypes: Array<("note_mention") | ("usage_limit_warning") | ("client_created") | ("form_submission_received") | ("phone_call_incoming") | ("phone_call_missed") | ("phone_voicemail_received") | ("phone_call_summary_ready") | ("payment_received") | ("payment_failed") | ("payment_upcoming") | ("invoice_overdue") | ("offer_viewed") | ("offer_accepted") | ("offer_declined") | ("contract_viewed") | ("contract_signed") | ("meeting_booked") | ("meeting_rescheduled") | ("meeting_cancelled") | ("inbound_message_received") | ("flow_decision_required") | ("ai_credit_auto_top_up_succeeded") | ("ai_credit_auto_top_up_requires_action") | ("ai_credit_auto_top_up_failed") | ("ai_credit_auto_top_up_cap_reached") | ("ai_credit_auto_top_up_disabled") | ("automation_notification") | ("seo_weekly_digest") | ("payment_refunded") | ("integration_requires_attention") | ("client_import_finished") | ("subscription_payment_failed") | ("team_invite_accepted") | ("automation_run_failed") | ("client_file_uploaded") | ("client_data_export_ready") | ("follow_up_assigned") | ("follow_up_reminder") | ("follow_up_expired") | ("conversation_assigned") | ("chatbot_suggestions_available") | ("client_assigned") | ("conversation_snooze_ended") | ("scheduled_message_failed") | ("whatsapp_call_incoming") | ("waitlist_promoted") | ("waitlist_offer_expired") | ("video_campaign_watched") | ("video_campaign_booked") | ("sending_domain_dmarc_enforcement") | ("site_requires_attention") | ("agent_action_approval_required") | ("partner_client_requires_attention") | ("meeting_participant_added") | ("meeting_participant_removed") | ("partner_access_requested") | ("partner_access_updated") | ("partner_access_expiring") | ("partner_payout_succeeded") | ("partner_payout_failed") | ("partner_referral_converted") | ("partner_terms_updated") | ("meeting_payment_unbooked") | ("studio_video_ready") | ("studio_video_failed")>; }>; }>; channels: Array<("in_app") | ("push") | ("email")>; canManage: boolean; canManageAccountReminders: boolean; meetingReminderChannels: { email: { available: boolean; unavailableReason: (("sms_sender_missing") | ("whatsapp_not_connected")) | (null); }; sms: { available: boolean; unavailableReason: (("sms_sender_missing") | ("whatsapp_not_connected")) | (null); }; whatsapp: { available: boolean; unavailableReason: (("sms_sender_missing") | ("whatsapp_not_connected")) | (null); template: ({ status: ("missing") | ("pending") | ("approved") | ("rejected") | ("paused") | ("disabled") | ("not_utility"); language: ("de") | ("en"); templateId: (string) | (null); rejectionReason: (string) | (null); }) | (null); }; }; };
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
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "notificationsPreferencesUpdate",
    contractUri: "moreflow://operations/notifications.preferences.update/contract",
    outputSchemaUri: "moreflow://operations/notifications.preferences.update/output-schema",
    get errors() {
      return declaredErrors("notifications.preferences.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "notifications.reminderPreferences.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "notificationsReminderPreferencesUpdate",
    contractUri: "moreflow://operations/notifications.reminderPreferences.update/contract",
    outputSchemaUri: "moreflow://operations/notifications.reminderPreferences.update/output-schema",
    get errors() {
      return declaredErrors("notifications.reminderPreferences.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1252]);
    }
  },
  "notifications.settings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: false,
    method: "notificationsSettingsGet",
    contractUri: "moreflow://operations/notifications.settings.get/contract",
    outputSchemaUri: "moreflow://operations/notifications.settings.get/output-schema",
    get errors() {
      return declaredErrors("notifications.settings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "notifications.user.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "notificationsUserList",
    contractUri: "moreflow://operations/notifications.user.list/contract",
    outputSchemaUri: "moreflow://operations/notifications.user.list/output-schema",
    get errors() {
      return declaredErrors("notifications.user.list", [22,25,16,0,2,3,4,7,8,9,10,11,41]);
    }
  },
  "notifications.user.read.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "notificationsUserReadUpdate",
    contractUri: "moreflow://operations/notifications.user.read.update/contract",
    outputSchemaUri: "moreflow://operations/notifications.user.read.update/output-schema",
    get errors() {
      return declaredErrors("notifications.user.read.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "notifications.user.unseen.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "notificationsUserUnseenGet",
    contractUri: "moreflow://operations/notifications.user.unseen.get/contract",
    outputSchemaUri: "moreflow://operations/notifications.user.unseen.get/output-schema",
    get errors() {
      return declaredErrors("notifications.user.unseen.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.notifications` and `createNotificationsClient()`: methods named without the `notifications` prefix. */
export interface NotificationsModuleClient {
  /**
   * Update notifications preferences.
   *
   * Updates per-channel and per-event notification preferences for a user.
   *
   * Operation `notifications.preferences.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Update notification preferences
   * ```ts
   * await moreflow.notifications.preferencesUpdate({
   *   userId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90",
   *   deliveryPreferences: {
   *     channels: {
   *       in_app: true,
   *       push: true,
   *       email: true
   *     },
   *     events: {
   *       note_mention: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       usage_limit_warning: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_created: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       form_submission_received: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       phone_call_incoming: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       phone_call_missed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       phone_voicemail_received: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       phone_call_summary_ready: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       payment_received: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       payment_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       payment_upcoming: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       invoice_overdue: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       offer_viewed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       offer_accepted: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       offer_declined: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       contract_viewed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       contract_signed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_booked: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_rescheduled: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_cancelled: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       inbound_message_received: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       flow_decision_required: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_succeeded: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_requires_action: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_cap_reached: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_disabled: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       automation_notification: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       seo_weekly_digest: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       payment_refunded: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       integration_requires_attention: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_import_finished: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       subscription_payment_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       team_invite_accepted: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       automation_run_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_file_uploaded: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_data_export_ready: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       follow_up_assigned: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       follow_up_reminder: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       follow_up_expired: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       conversation_assigned: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       chatbot_suggestions_available: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_assigned: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       conversation_snooze_ended: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       scheduled_message_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       whatsapp_call_incoming: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       waitlist_promoted: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       waitlist_offer_expired: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       video_campaign_watched: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       video_campaign_booked: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       sending_domain_dmarc_enforcement: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       site_requires_attention: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       agent_action_approval_required: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_client_requires_attention: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_participant_added: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_participant_removed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_access_requested: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_access_updated: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_access_expiring: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_payout_succeeded: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_payout_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_referral_converted: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_terms_updated: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_payment_unbooked: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       studio_video_ready: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       studio_video_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       }
   *     }
   *   },
   *   installmentSellerEmailMode: "daily_digest"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  preferencesUpdate(
    input: NotificationsContractMap["notifications.preferences.update"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.preferences.update"]['output']>;

  /**
   * Update notifications reminder preferences.
   *
   * Updates account-level reminder channels and intervals. reminderSettings is a partial patch:
   * omitted settings stay unchanged. Requires owner or admin role.
   *
   * Operation `notifications.reminderPreferences.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `PROVIDER_NOT_CONNECTED`: The requested SMS or WhatsApp reminder channel is not connected.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Turn on meeting reminders by email
   * ```ts
   * await moreflow.notifications.reminderPreferencesUpdate({
   *   reminderSettings: {
   *     meetingReminderEnabled: true,
   *     meetingReminderEmailEnabled: true
   *   }
   * });
   * ```
   *
   * @example Update reminder preferences
   * ```ts
   * await moreflow.notifications.reminderPreferencesUpdate({
   *   reminderSettings: {
   *     meetingReminderEnabled: true
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reminderPreferencesUpdate(
    input: NotificationsContractMap["notifications.reminderPreferences.update"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.reminderPreferences.update"]['output']>;

  /**
   * Get notifications settings.
   *
   * Returns the per-channel (in-app, email, push) and per-event notification preferences stored for
   * userId in this account, merged with account defaults so every known event has an effective
   * setting, plus eventCatalog: the ordered groups and rows clients use to present those events.
   * Read-only; change preferences with notifications.preferences.update.
   *
   * Operation `notifications.settings.get` (query, beta, contract v4).
   *
   * @example Open the notification settings page
   * ```ts
   * await moreflow.notifications.settingsGet({
   *   userId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  settingsGet(
    input: NotificationsContractMap["notifications.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.settings.get"]['output']>;

  /**
   * List notifications user.
   *
   * Returns { items, nextCursor }: the newest in-app notifications addressed to userId in the
   * account (type, title, body, linked record, seen/archived state), optionally limited to unseen,
   * seen, or archived items. Pass nextCursor back as cursor to read the next page; nextCursor is
   * null on the last page. Users may only read their own notifications unless they administer the
   * account. Read-only; use notifications.user.read.update to change state.
   *
   * Operation `notifications.user.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("notifications.user.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `notifications.user.list`.
   *
   * @example Load the unseen inbox of the signed-in user
   * ```ts
   * await moreflow.notifications.userList({
   *   userId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90",
   *   status: "unseen",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  userList(
    input: NotificationsContractMap["notifications.user.list"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.user.list"]['output']>;

  /**
   * Update notifications user read.
   *
   * Marks a user notification as read/seen and returns the updated notification.
   *
   * Operation `notifications.user.read.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Mark notification seen
   * ```ts
   * await moreflow.notifications.userReadUpdate({
   *   id: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  userReadUpdate(
    input: NotificationsContractMap["notifications.user.read.update"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.user.read.update"]['output']>;

  /**
   * Get notifications user unseen.
   *
   * Convenience read that returns only notifications the user has not seen yet, newest first, capped
   * by limit. Equivalent to notifications.user.list with status unseen and intended for polling
   * badge counters. Read-only.
   *
   * Operation `notifications.user.unseen.get` (query, beta, contract v2).
   *
   * @example Refresh the notification badge
   * ```ts
   * await moreflow.notifications.userUnseenGet({
   *   userId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  userUnseenGet(
    input: NotificationsContractMap["notifications.user.unseen.get"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.user.unseen.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface NotificationsFlatMethods {
  /**
   * Update notifications preferences.
   *
   * Updates per-channel and per-event notification preferences for a user.
   *
   * Operation `notifications.preferences.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   *     events: {
   *       note_mention: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       usage_limit_warning: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_created: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       form_submission_received: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       phone_call_incoming: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       phone_call_missed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       phone_voicemail_received: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       phone_call_summary_ready: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       payment_received: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       payment_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       payment_upcoming: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       invoice_overdue: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       offer_viewed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       offer_accepted: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       offer_declined: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       contract_viewed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       contract_signed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_booked: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_rescheduled: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_cancelled: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       inbound_message_received: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       flow_decision_required: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_succeeded: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_requires_action: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_cap_reached: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       ai_credit_auto_top_up_disabled: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       automation_notification: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       seo_weekly_digest: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       payment_refunded: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       integration_requires_attention: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_import_finished: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       subscription_payment_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       team_invite_accepted: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       automation_run_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_file_uploaded: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_data_export_ready: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       follow_up_assigned: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       follow_up_reminder: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       follow_up_expired: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       conversation_assigned: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       chatbot_suggestions_available: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       client_assigned: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       conversation_snooze_ended: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       scheduled_message_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       whatsapp_call_incoming: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       waitlist_promoted: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       waitlist_offer_expired: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       video_campaign_watched: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       video_campaign_booked: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       sending_domain_dmarc_enforcement: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       site_requires_attention: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       agent_action_approval_required: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_client_requires_attention: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_participant_added: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_participant_removed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_access_requested: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_access_updated: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_access_expiring: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_payout_succeeded: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_payout_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_referral_converted: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       partner_terms_updated: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       meeting_payment_unbooked: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       studio_video_ready: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       },
   *       studio_video_failed: {
   *         in_app: true,
   *         push: true,
   *         email: true
   *       }
   *     }
   *   },
   *   installmentSellerEmailMode: "daily_digest"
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
   * Update notifications reminder preferences.
   *
   * Updates account-level reminder channels and intervals. reminderSettings is a partial patch:
   * omitted settings stay unchanged. Requires owner or admin role.
   *
   * Operation `notifications.reminderPreferences.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `PROVIDER_NOT_CONNECTED`: The requested SMS or WhatsApp reminder channel is not connected.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Turn on meeting reminders by email
   * ```ts
   * await moreflow.notificationsReminderPreferencesUpdate({
   *   reminderSettings: {
   *     meetingReminderEnabled: true,
   *     meetingReminderEmailEnabled: true
   *   }
   * });
   * ```
   *
   * @example Update reminder preferences
   * ```ts
   * await moreflow.notificationsReminderPreferencesUpdate({
   *   reminderSettings: {
   *     meetingReminderEnabled: true
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notificationsReminderPreferencesUpdate(
    input: NotificationsContractMap["notifications.reminderPreferences.update"]['input'],
    options?: RequestOptions
  ): Promise<NotificationsContractMap["notifications.reminderPreferences.update"]['output']>;

  /**
   * Get notifications settings.
   *
   * Returns the per-channel (in-app, email, push) and per-event notification preferences stored for
   * userId in this account, merged with account defaults so every known event has an effective
   * setting, plus eventCatalog: the ordered groups and rows clients use to present those events.
   * Read-only; change preferences with notifications.preferences.update.
   *
   * Operation `notifications.settings.get` (query, beta, contract v4).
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
   * List notifications user.
   *
   * Returns { items, nextCursor }: the newest in-app notifications addressed to userId in the
   * account (type, title, body, linked record, seen/archived state), optionally limited to unseen,
   * seen, or archived items. Pass nextCursor back as cursor to read the next page; nextCursor is
   * null on the last page. Users may only read their own notifications unless they administer the
   * account. Read-only; use notifications.user.read.update to change state.
   *
   * Operation `notifications.user.list` (query, beta, contract v2).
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
   * Update notifications user read.
   *
   * Marks a user notification as read/seen and returns the updated notification.
   *
   * Operation `notifications.user.read.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Get notifications user unseen.
   *
   * Convenience read that returns only notifications the user has not seen yet, newest first, capped
   * by limit. Equivalent to notifications.user.list with status unseen and intended for polling
   * badge counters. Read-only.
   *
   * Operation `notifications.user.unseen.get` (query, beta, contract v2).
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
    preferencesUpdate(input, options) {
      return invoker.invokeOperation("notifications.preferences.update", input, options) as Promise<NotificationsContractMap["notifications.preferences.update"]['output']>;
    },
    reminderPreferencesUpdate(input, options) {
      return invoker.invokeOperation("notifications.reminderPreferences.update", input, options) as Promise<NotificationsContractMap["notifications.reminderPreferences.update"]['output']>;
    },
    settingsGet(input, options) {
      return invoker.invokeOperation("notifications.settings.get", input, options) as Promise<NotificationsContractMap["notifications.settings.get"]['output']>;
    },
    userList(input, options) {
      return invoker.invokeOperation("notifications.user.list", input, options) as Promise<NotificationsContractMap["notifications.user.list"]['output']>;
    },
    userReadUpdate(input, options) {
      return invoker.invokeOperation("notifications.user.read.update", input, options) as Promise<NotificationsContractMap["notifications.user.read.update"]['output']>;
    },
    userUnseenGet(input, options) {
      return invoker.invokeOperation("notifications.user.unseen.get", input, options) as Promise<NotificationsContractMap["notifications.user.unseen.get"]['output']>;
    },
  };
}
