// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ClientsBatchDeleteOutputClients, ClientsBatchDeleteOutputCustomFields, ClientsConsentEventBatchesCreateOutputEvents, ClientsConsentEventBatchesCreateOutputPurposes, ClientsContactPointsCreateOutput, ClientsCreateInputCustomFields, ClientsCreateOutput, ClientsCustomFieldsArchiveOutputDefinitions, ClientsDeleteOutput, ClientsFollowUpsCompleteOutput, ClientsFollowUpsCreateInputRepeatRule, ClientsFollowUpsListOutputItems, ClientsInboundAssignmentGetOutputSla, ClientsListInputFilters, ClientsNotesBatchGetOutputNotes, ClientsOwnerBatchUpdateInputFilter, ClientsOwnerBulkJobsCreateOutput, ClientsTagsBulkJobsCreateOutput, ClientsTouchpointsGetOutput } from '../shared-types.generated.js';

export type ClientsContractMap = {
  "clients.batchDelete": {
    input: { clientIds: Array<string>; } & { confirm?: true | undefined; };
    output: { clients: Array<ClientsBatchDeleteOutputClients>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.capabilities.get": {
    input: Record<string, never>;
    output: { canCreateClient: boolean; canUpdateClient: boolean; canArchiveClient: boolean; canCreateNote: boolean; canPinNote: boolean; canCreateFollowUp: boolean; canCompleteFollowUp: boolean; canReadCustomFields: boolean; canReadTags: boolean; canBulkUpdateStatus: boolean; canBulkBlock: boolean; canBulkArchive: boolean; canRestoreClients: boolean; canPurgeClients: boolean; canExportClients: boolean; canBulkGrantTracking: boolean; id: "capabilities"; canManageTags: boolean; canManageCustomFields: boolean; canManageOtherUsersFollowUps: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.consent.eventBatches.create": {
    input: { changes: Array<{ clientId: ApiClientId; purpose: ("marketing_email") | ("email_tracking") | ("marketing_sms") | ("marketing_whatsapp"); action: ("grant") | ("withdraw"); channel: "staff_manual"; evidenceId?: string | undefined; wordingVersion?: string | undefined; note?: string | undefined; }>; } & { confirm?: true | undefined; };
    output: { id: "consent_event_batch"; results: Array<{ clientId: ApiClientId; purpose: ("marketing_email") | ("email_tracking") | ("marketing_sms") | ("marketing_whatsapp"); outcome: ("recorded") | ("unchanged"); }>; events: Array<ClientsConsentEventBatchesCreateOutputEvents>; clients: Array<{ clientId: ApiClientId; purposes: ClientsConsentEventBatchesCreateOutputPurposes; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_EDIT_NOT_OWNER") | ("CLIENT_CONSENT_EVIDENCE_ID_NOT_ALLOWED") | ("CLIENT_CONSENT_RECORDER_REQUIRED") | ("CLIENT_CONSENT_BULK_TRACKING_GRANT_FORBIDDEN") | ("CLIENT_CONSENT_BULK_TRACKING_GRANT_NOTE_REQUIRED") | ("CONFIGURATION_ERROR")>;
  };
  "clients.consent.get": {
    input: { clientId: ApiClientId; limit?: number | undefined; };
    output: { clientId: ApiClientId; purposes: ClientsConsentEventBatchesCreateOutputPurposes; id: string; history: Array<ClientsConsentEventBatchesCreateOutputEvents>; capabilities: { canRecord: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFIGURATION_ERROR")>;
  };
  "clients.contactPoints.create": {
    input: { clientId: ApiClientId; expectedVersion?: number | undefined; kind: ("email") | ("phone"); value: string; label?: ("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other") | undefined; makePrimary?: boolean | undefined; } & { confirm?: true | undefined; };
    output: ClientsContactPointsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("CONTACT_POINT_EMAIL_IN_USE") | ("CONTACT_POINT_INVALID_VALUE") | ("CONTACT_POINT_ALREADY_ON_CLIENT") | ("CONTACT_POINT_LIMIT_REACHED") | ("PROVIDER_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "clients.contactPoints.delete": {
    input: { clientId: ApiClientId; expectedVersion?: number | undefined; contactPointId: string; newPrimaryContactPointId?: string | undefined; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("CONTACT_POINT_NOT_FOUND") | ("CONTACT_POINT_INVALID_NEW_PRIMARY") | ("PROVIDER_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("CONTACT_POINT_EMAIL_IN_USE")>;
  };
  "clients.contactPoints.primary.update": {
    input: { clientId: ApiClientId; expectedVersion?: number | undefined; contactPointId: string; } & { confirm?: true | undefined; };
    output: ClientsContactPointsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("CONTACT_POINT_NOT_FOUND") | ("CONTACT_POINT_INVALID_VALUE") | ("PROVIDER_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("CONTACT_POINT_EMAIL_IN_USE")>;
  };
  "clients.contactPoints.update": {
    input: { clientId: ApiClientId; expectedVersion?: number | undefined; contactPointId: string; value?: string | undefined; label?: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null) | undefined; } & { confirm?: true | undefined; };
    output: ClientsContactPointsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("CONTACT_POINT_EMAIL_IN_USE") | ("CONTACT_POINT_INVALID_VALUE") | ("CONTACT_POINT_ALREADY_ON_CLIENT") | ("CONTACT_POINT_NOT_FOUND") | ("PROVIDER_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "clients.create": {
    input: { ownerUserId?: (string) | (null) | undefined; email?: string | undefined; firstName: string; lastName: string; phoneNumber?: string | undefined; emails?: Array<{ value: string; label?: ("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other") | undefined; primary?: boolean | undefined; }> | undefined; phones?: Array<{ value: string; label?: ("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other") | undefined; primary?: boolean | undefined; }> | undefined; company?: string | undefined; vatId?: (string) | (null) | undefined; buyerReference?: (string) | (null) | undefined; billingCcEmails?: Array<string> | undefined; birthDate?: string | undefined; recommender?: string | undefined; address?: { street?: string | undefined; postal?: string | undefined; city?: string | undefined; state?: string | undefined; country?: string | undefined; } | undefined; status?: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | undefined; source?: ("chatbot") | ("close") | ("convex_migration_derived") | ("csv") | ("facebook") | ("form") | ("google") | ("hubspot") | ("instagram") | ("instantly") | ("linkedin") | ("monday") | ("other") | ("out_of_home") | ("phone_intake") | ("pipedrive") | ("pitchlane") | ("product") | ("public_product") | ("recommendation") | ("smartlead") | ("tiktok") | ("website") | ("xlsx") | ("xing") | ("youtube") | undefined; disqualificationReasonCode?: ("no_need") | ("no_budget") | ("bad_timing") | ("not_decision_maker") | ("out_of_target_group") | ("unresponsive") | ("invalid_contact_data") | ("duplicate") | ("went_with_competitor") | ("other") | undefined; disqualificationReasonText?: string | undefined; utm?: Array<{ type: string; value?: (string) | (null) | undefined; }> | undefined; gadSource?: string | undefined; privacyConsent?: boolean | undefined; trackingConsent?: boolean | undefined; tagIds?: Array<string> | undefined; customFields?: Array<ClientsCreateInputCustomFields> | undefined; attribution?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: ClientsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("VALIDATION_ERROR") | ("PROVIDER_ERROR") | ("CONTACT_POINT_EMAIL_IN_USE") | ("CLIENT_CONSENT_RECORDER_REQUIRED") | ("CLIENT_OWNER_NOT_MEMBER") | ("CONFIGURATION_ERROR")>;
  };
  "clients.customFields.archive": {
    input: { fieldId: string; target?: ("client") | ("deal") | undefined; } & { confirm?: true | undefined; };
    output: { id: "custom_fields"; definitions: Array<ClientsCustomFieldsArchiveOutputDefinitions>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN")>;
  };
  "clients.customFields.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; includeArchived?: boolean | undefined; target?: ("client") | ("deal") | undefined; };
    output: { items: Array<ClientsCustomFieldsArchiveOutputDefinitions>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "clients.customFields.unarchive": {
    input: { fieldId: string; target?: ("client") | ("deal") | undefined; } & { confirm?: true | undefined; };
    output: { id: "custom_fields"; definitions: Array<ClientsCustomFieldsArchiveOutputDefinitions>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("FORBIDDEN")>;
  };
  "clients.customFields.update": {
    input: { definitions: Array<{ id?: string | undefined; fieldId?: string | undefined; name?: string | undefined; label?: (string) | (null) | undefined; type?: ("text") | ("textarea") | ("number") | ("date") | ("email") | ("phone_number") | ("address") | ("country") | ("dropdown") | ("select") | ("boolean") | ("currency") | ("url") | ("team_member") | undefined; options?: Array<{ id?: string | undefined; value: string; index?: number | undefined; }> | undefined; index?: number | undefined; archived?: boolean | undefined; archivedAt?: (string) | (null) | undefined; required?: boolean | undefined; createdAt?: (string) | (null) | undefined; updatedAt?: (string) | (null) | undefined; }>; target?: ("client") | ("deal") | undefined; } & { confirm?: true | undefined; };
    output: { id: "custom_fields"; definitions: Array<ClientsCustomFieldsArchiveOutputDefinitions>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR")>;
  };
  "clients.customFieldValues.update": {
    input: { clientId: ApiClientId; fieldId: string; value?: (string) | (number) | (boolean) | (null) | undefined; optionId?: string | undefined; expectedVersion?: number | undefined; } & { confirm?: true | undefined; };
    output: ClientsBatchDeleteOutputClients;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_EDIT_NOT_OWNER") | ("CONFLICT") | ("VALIDATION_ERROR") | ("PROVIDER_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "clients.delete": {
    input: { clientId: ApiClientId; expectedVersion: number; };
    output: ClientsDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("PROVIDER_ERROR")>;
  };
  "clients.detailSummary.get": {
    input: { clientId: ApiClientId; };
    output: { client: (ClientsBatchDeleteOutputClients) | (null); capabilities: { canViewLinkedAccountPanel: boolean; canManageCustomFields: boolean; canManagePlans: boolean; clientLifecycle: { canBlock: boolean; canUnblock: boolean; canArchive: boolean; canRestore: boolean; canPurge: boolean; }; canManageOtherUsers: boolean; canUpdateClient: boolean; canCreateFollowUp: boolean; canBulkUpdateStatus: boolean; }; customFieldDefinitions: Array<ClientsCustomFieldsArchiveOutputDefinitions>; counts: { notes: number; files: number; emails: number; phone: number; messages: number; whatsapp: number; }; id: string; editCapabilities: { canEdit: boolean; canDelete: boolean; canAssignOwner: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.duplicates.dismissals.create": {
    input: { clientId: ApiClientId; otherClientId: string; } & { confirm?: true | undefined; };
    output: { id: string; clientAId: string; clientBId: string; created: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_DUPLICATE_SAME_CLIENT") | ("NOT_FOUND") | ("CLIENT_EDIT_NOT_OWNER") | ("CONFIGURATION_ERROR")>;
  };
  "clients.duplicates.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ groupKey: string; reason: ("email") | ("phone") | ("name_company"); clients: Array<{ id: string; firstName: string; lastName: string; email: (string) | (null); phoneNumber: (string) | (null); company: (string) | (null); createdAt: string; }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("CONFIGURATION_ERROR")>;
  };
  "clients.duplicates.matches.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; firstName?: string | undefined; lastName?: string | undefined; email?: string | undefined; phoneNumber?: string | undefined; };
    output: { items: Array<{ id: string; firstName: string; lastName: string; email: (string) | (null); phoneNumber: (string) | (null); company: (string) | (null); matchReason: ("email") | ("phone") | ("name"); matchedValue: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "clients.editPolicy.get": {
    input: Record<string, never>;
    output: { id: "edit_policy"; clientEditPolicy: ("open") | ("edit_own"); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.editPolicy.update": {
    input: { clientEditPolicy: ("open") | ("edit_own"); } & { confirm?: true | undefined; };
    output: { id: "edit_policy"; clientEditPolicy: ("open") | ("edit_own"); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
  "clients.followUps.complete": {
    input: { followUpId?: string | undefined; target?: { clientId: ApiClientId; select: "newest_open"; } | undefined; } & { confirm?: true | undefined; };
    output: ClientsFollowUpsCompleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "clients.followUps.create": {
    input: { clientId: ApiClientId; followUpAt: string; note?: string | undefined; sourceNoteId?: string | undefined; dealId?: string | undefined; visibility?: ("private") | ("assigned") | ("global") | undefined; assignedToUserIds?: Array<string> | undefined; type?: ("call") | ("email") | ("meeting") | ("task") | undefined; priority?: ("low") | ("normal") | ("high") | undefined; repeatRule?: (ClientsFollowUpsCreateInputRepeatRule) | (null) | undefined; } & { confirm?: true | undefined; };
    output: ClientsFollowUpsCompleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("SOURCE_NOTE_NOT_FOUND") | ("VALIDATION_ERROR") | ("DEAL_NOT_FOUND") | ("DEAL_CLIENT_MISMATCH") | ("REPEAT_END_BEFORE_START")>;
  };
  "clients.followUps.delete": {
    input: { followUpId: string; clientId: ApiClientId; } & { confirm?: true | undefined; };
    output: ClientsFollowUpsCompleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "clients.followUps.due.list": {
    input: { bucket: ("overdue") | ("today") | ("tomorrow") | ("later"); assignedToUserId?: string | undefined; types?: Array<("call") | ("email") | ("meeting") | ("task")> | undefined; priorities?: Array<("low") | ("normal") | ("high")> | undefined; clientId?: ApiClientId | undefined; origin?: "missed_call" | undefined; orderBy?: ("due asc") | ("priority asc") | undefined; cursor?: string | undefined; limit?: number | undefined; timeZone?: string | undefined; dueDate?: string | undefined; };
    output: { items: Array<{ id: string; clientId: ApiClientId; visibility: ("private") | ("assigned") | ("global"); type: ("call") | ("email") | ("meeting") | ("task"); priority: ("low") | ("normal") | ("high"); assignedToUserIds: Array<string>; followUpAt: string; note: (string) | (null); sourceNoteId: (string) | (null); dealId: (string) | (null); repeatRule: ({ frequency: ("daily") | ("weekly") | ("monthly") | ("every_n_days"); weekdays: (Array<("mon") | ("tue") | ("wed") | ("thu") | ("fri") | ("sat") | ("sun")>) | (null); intervalDays: (number) | (null); dayOfMonth: (number) | (null); untilDate: (string) | (null); occurrenceCount: (number) | (null); }) | (null); occurrenceNumber: number; skipped: boolean; completed: boolean; completedAt: (string) | (null); sourcePhoneCallId: (string) | (null); completedByPhoneCallId: (string) | (null); missedCall: ({ attempts: number; lastMissedAt: string; voicemailId: (string) | (null); callbackAttempts: number; }) | (null); deleted: boolean; deletedAt: (string) | (null); createdAt: string; updatedAt: string; createdByUser: ({ id: string; name: (string) | (null); email: string; firstName: (string) | (null); lastName: (string) | (null); }) | (null); completedByUser: ({ id: string; name: (string) | (null); email: string; firstName: (string) | (null); lastName: (string) | (null); }) | (null); deletedByUser: ({ id: string; name: (string) | (null); email: string; firstName: (string) | (null); lastName: (string) | (null); }) | (null); assignedToUsers: Array<{ id: string; name: (string) | (null); email: string; firstName: (string) | (null); lastName: (string) | (null); }>; canEdit: boolean; canComplete: boolean; canDelete: boolean; canRestore: boolean; client: { id: string; email: (string) | (null); firstName: string; lastName: string; company: (string) | (null); phoneNumber: (string) | (null); }; deal: ({ id: string; title: string; }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "clients.followUps.import": {
    input: { clientIds: Array<string>; followUpAt: string; note?: string | undefined; sourceNoteId?: string | undefined; visibility?: ("private") | ("assigned") | ("global") | undefined; assignedToUserIds?: Array<string> | undefined; type?: ("call") | ("email") | ("meeting") | ("task") | undefined; priority?: ("low") | ("normal") | ("high") | undefined; repeatRule?: (ClientsFollowUpsCreateInputRepeatRule) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; outcomes: Array<{ clientId: ApiClientId; status: ("succeeded") | ("failed"); followUp: (ClientsFollowUpsCompleteOutput) | (null); error: ({ code: string; message: string; context: ({ clientId: ApiClientId; sourceNoteId: (string) | (null); }) | (null); }) | (null); }>; summary: { requested: number; succeeded: number; failed: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("REPEAT_END_BEFORE_START")>;
  };
  "clients.followUps.list": {
    input: { clientId?: ApiClientId | undefined; dealId?: string | undefined; assignedToUserId?: string | undefined; status?: ("open") | ("completed") | undefined; followUpStartAt?: string | undefined; followUpEndAt?: string | undefined; includeDeleted?: boolean | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<ClientsFollowUpsListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("VALIDATION_ERROR") | ("FORBIDDEN")>;
  };
  "clients.followUps.manager.transferOwnership": {
    input: { fromUserId: string; toUserId?: string | undefined; toUserIds?: Array<string> | undefined; followUpIds?: Array<string> | undefined; clientIds?: Array<string> | undefined; makeGlobal?: boolean | undefined; transferAll?: boolean | undefined; mode?: ("transfer") | ("share") | undefined; } & { confirm?: true | undefined; };
    output: { transferredCount: number; skippedCount: number; followUps: Array<ClientsFollowUpsListOutputItems>; outcomes: Array<{ clientId: ApiClientId; status: ("succeeded") | ("failed") | ("skipped"); error: ({ code: string; message: string; }) | (null); }>; id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
  "clients.followUps.occurrences.update": {
    input: { followUpId: string; status: "skipped"; } & { confirm?: true | undefined; };
    output: ClientsFollowUpsCompleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FOLLOW_UP_NOT_REPEATING") | ("FOLLOW_UP_ALREADY_COMPLETED") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "clients.followUps.ownerCounts.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ user: { id: string; name: (string) | (null); email: string; firstName: (string) | (null); lastName: (string) | (null); }; role: string; activeCount: number; totalCount: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "clients.followUps.restore": {
    input: { followUpId: string; clientId: ApiClientId; } & { confirm?: true | undefined; };
    output: ClientsFollowUpsCompleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "clients.followUps.update": {
    input: { followUpId?: string | undefined; target?: { clientId: ApiClientId; select: "newest_open"; } | undefined; followUpAt?: string | undefined; note?: string | undefined; visibility?: ("private") | ("assigned") | ("global") | undefined; assignedToUserIds?: Array<string> | undefined; type?: ("call") | ("email") | ("meeting") | ("task") | undefined; priority?: ("low") | ("normal") | ("high") | undefined; dealId?: (string) | (null) | undefined; repeatRule?: (ClientsFollowUpsCreateInputRepeatRule) | (null) | undefined; completed?: boolean | undefined; deleted?: boolean | undefined; } & { confirm?: true | undefined; };
    output: ClientsFollowUpsCompleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("RECURRING_FOLLOW_UP_REQUIRES_COMPLETE") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("DEAL_NOT_FOUND") | ("DEAL_CLIENT_MISMATCH") | ("PROVIDER_ERROR") | ("REPEAT_END_BEFORE_START")>;
  };
  "clients.get": {
    input: { clientId: ApiClientId; };
    output: { id: string; ownerUserId: (string) | (null); email: (string) | (null); firstName: string; lastName: string; phoneNumber: (string) | (null); emails: Array<{ id: string; value: string; label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null); primary: boolean; }>; phones: Array<{ id: string; value: string; label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null); primary: boolean; }>; company: (string) | (null); billingCcEmails: Array<string>; vatId: (string) | (null); buyerReference: (string) | (null); birthDate: (string) | (null); recommender: (string) | (null); address: ({ street: (string) | (null); postal: (string) | (null); city: (string) | (null); state: (string) | (null); country: (string) | (null); }) | (null); status: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked"); source: (("chatbot") | ("close") | ("convex_migration_derived") | ("csv") | ("facebook") | ("form") | ("google") | ("hubspot") | ("instagram") | ("instantly") | ("linkedin") | ("monday") | ("other") | ("out_of_home") | ("phone_intake") | ("pipedrive") | ("pitchlane") | ("product") | ("public_product") | ("recommendation") | ("smartlead") | ("tiktok") | ("website") | ("xlsx") | ("xing") | ("youtube")) | (null); utm: (Array<{ type: string; value: (string) | (null); }>) | (null); gadSource: (string) | (null); disqualificationReasonCode: (("no_need") | ("no_budget") | ("bad_timing") | ("not_decision_maker") | ("out_of_target_group") | ("unresponsive") | ("invalid_contact_data") | ("duplicate") | ("went_with_competitor") | ("other")) | (null); disqualificationReasonText: (string) | (null); customFields: Array<ClientsBatchDeleteOutputCustomFields>; tagIds: Array<string>; attribution: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; privacyConsent: boolean; lastActivityAt: (string) | (null); nextFollowUpAt: (string) | (null); lastEngagedAt: (string) | (null); engagementStatus: (("new") | ("active") | ("inactive") | ("sunset")) | (null); unengagedCampaignCount: (number) | (null); unengagedStartAt: (string) | (null); reEngagementSentAt: (string) | (null); version: number; createdAt: string; updatedAt: string; archivedAt: (string) | (null); permanentDeletionAt: (string) | (null); owner: ({ userId: ApiUserId; displayName: string; }) | (null); blocked: boolean; editCapabilities: { canEdit: boolean; canDelete: boolean; canAssignOwner: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "clients.import.documentAttachments.create": {
    input: { jobId: string; fileRef?: string | undefined; source?: ("zip") | ("connector") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; jobId: string; created: number; skipped: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FIELD_MISMATCH") | ("IMPORT_ALREADY_REVERTED") | ("IMPORT_DOCUMENTS_TOO_LARGE") | ("IMPORT_DOCUMENT_TOO_LARGE") | ("IMPORT_FILE_SOURCE_NOT_CONFIGURED") | ("IMPORT_JOB_NOT_FINISHED") | ("IMPORT_TOO_MANY_DOCUMENTS") | ("IMPORT_TOO_MANY_ROWS") | ("INVALID_IMPORT_FILE") | ("INVALID_INPUT") | ("INVALID_QUOTE") | ("UNSUPPORTED_OPERATION") | ("UNTERMINATED_QUOTE")>;
  };
  "clients.import.jobs.get": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { id: string; items: Array<{ id: string; provider: string; status: string; createdAt: string; completedAt: (string) | (null); totalItems: number; createdItems: number; updatedItems: number; skippedItems: number; invalidItems: number; failedItems: number; revert: ({ state: ("reverting") | ("reverted"); startedAt: string; revertedAt: (string) | (null); forced: boolean; removed: number; restored: number; alreadyRemoved: number; }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.import.reverts.create": {
    input: { jobId: string; force?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; jobId: string; state: ("reverting") | ("reverted"); startedAt: string; revertedAt: (string) | (null); forced: boolean; removed: number; restored: number; alreadyRemoved: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("IMPORT_JOB_NOT_FINISHED") | ("IMPORT_NOTHING_TO_REVERT") | ("IMPORT_REVERT_BLOCKED") | ("IMPORT_REVERT_CONSENT_REFUSED") | ("IMPORT_REVERT_EMAIL_IN_USE") | ("IMPORT_REVERT_IN_PROGRESS") | ("IMPORT_REVERT_UNAVAILABLE")>;
  };
  "clients.import.rowExports.get": {
    input: { jobId: string; outcomes?: Array<("created") | ("updated") | ("skipped") | ("invalid") | ("failed")> | undefined; entityTypes?: Array<("client") | ("deal") | ("note") | ("document")> | undefined; };
    output: { id: string; fileName: string; contentType: "text/csv"; content: string; rowCount: number; truncated: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.import.rows.get": {
    input: { jobId: string; outcomes?: Array<("created") | ("updated") | ("skipped") | ("invalid") | ("failed")> | undefined; entityTypes?: Array<("client") | ("deal") | ("note") | ("document")> | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { id: string; items: Array<{ row: number; entityType: ("client") | ("deal") | ("note") | ("document"); entityIndex: number; outcome: ("created") | ("updated") | ("skipped") | ("invalid") | ("failed"); reasonCode: (string) | (null); reason: (string) | (null); entityId: (string) | (null); matchedOn: (("email") | ("phone")) | (null); issues: Array<{ row: number; code: string; severity: ("error") | ("warning"); field: (string) | (null); value: (string) | (null); message: string; }>; source: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); }>; total: number; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_INPUT")>;
  };
  "clients.inboundAssignment.get": {
    input: Record<string, never>;
    output: { id: "inbound_assignment"; mode: ("none") | ("fixed") | ("round_robin"); fixedUserId: (string) | (null); memberUserIds: Array<string>; candidates: Array<{ userId: ApiUserId; displayName: string; }>; sla: ClientsInboundAssignmentGetOutputSla; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.inboundAssignment.update": {
    input: { mode: ("none") | ("fixed") | ("round_robin"); fixedUserId?: (string) | (null) | undefined; memberUserIds?: Array<string> | undefined; sla?: { enabled: boolean; timeoutMinutes: number; action: ("reassign_next") | ("notify_owner"); respectWorkingHours: boolean; workingHoursStart: string; workingHoursEnd: string; workingDays: Array<number>; timeZone: (string) | (null); priorityGrade?: (("warm") | ("hot") | ("sales_ready")) | (null) | undefined; priorityTimeoutMinutes?: (number) | (null) | undefined; priorityUserIds?: Array<string> | undefined; } | undefined; } & { confirm?: true | undefined; };
    output: { id: "inbound_assignment"; mode: ("none") | ("fixed") | ("round_robin"); fixedUserId: (string) | (null); memberUserIds: Array<string>; candidates: Array<{ userId: ApiUserId; displayName: string; }>; sla: ClientsInboundAssignmentGetOutputSla; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("INBOUND_ASSIGNMENT_INVALID") | ("CLIENT_OWNER_NOT_MEMBER")>;
  };
  "clients.lifecycle.blocks.create": {
    input: { clientId: ApiClientId; expectedVersion: number; reason: ("manual_review") | ("fraud_risk") | ("abuse") | ("spam") | ("payment_issue") | ("duplicate") | ("invalid_contact_data") | ("other"); } & { confirm?: true | undefined; };
    output: ClientsDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_EDIT_NOT_OWNER") | ("CONFLICT") | ("INVALID_STATE") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "clients.lifecycle.blocks.delete": {
    input: { clientId: ApiClientId; expectedVersion: number; } & { confirm?: true | undefined; };
    output: ClientsDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("INVALID_STATE") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "clients.list": {
    input: { status?: (("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked")) | (Array<("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked")>) | undefined; query?: string | undefined; includeDeleted?: boolean | undefined; lifecycle?: ("active") | ("trash") | undefined; tagIds?: Array<string> | undefined; enrichment?: { enriched?: boolean | undefined; industries?: Array<string> | undefined; companySizes?: Array<string> | undefined; minEmployeeCount?: number | undefined; maxEmployeeCount?: number | undefined; technologies?: Array<string> | undefined; trackingTechnologies?: Array<string> | undefined; commercialSignals?: Array<("booking_widget") | ("checkout") | ("careers_page") | ("lead_magnet")> | undefined; } | undefined; ids?: Array<string> | undefined; filters?: Array<ClientsListInputFilters> | undefined; orderBy?: (("name asc") | ("name desc") | ("email asc") | ("email desc") | ("firstName asc") | ("firstName desc") | ("lastName asc") | ("lastName desc") | ("phoneNumber asc") | ("phoneNumber desc") | ("status asc") | ("status desc") | ("source asc") | ("source desc") | ("birthDate asc") | ("birthDate desc") | ("company asc") | ("company desc") | ("vatId asc") | ("vatId desc") | ("buyerReference asc") | ("buyerReference desc") | ("recommender asc") | ("recommender desc") | ("createdAt asc") | ("createdAt desc") | ("updatedAt asc") | ("updatedAt desc") | ("lastActivityAt asc") | ("lastActivityAt desc") | ("nextFollowUpAt asc") | ("nextFollowUpAt desc") | ("lastEngagedAt asc") | ("lastEngagedAt desc") | ("engagementStatus asc") | ("engagementStatus desc") | ("utm_source asc") | ("utm_source desc") | ("utm_medium asc") | ("utm_medium desc") | ("utm_campaign asc") | ("utm_campaign desc") | ("utm_term asc") | ("utm_term desc") | ("utm_content asc") | ("utm_content desc") | ("privacyConsent asc") | ("privacyConsent desc") | ("isBlocked asc") | ("isBlocked desc") | ("addressStreet asc") | ("addressStreet desc") | ("addressPostal asc") | ("addressPostal desc") | ("addressCity asc") | ("addressCity desc") | ("addressState asc") | ("addressState desc") | ("addressCountry asc") | ("addressCountry desc") | ("owner asc") | ("owner desc") | ("fitScore asc") | ("fitScore desc") | ("behavioralScore asc") | ("behavioralScore desc") | ("totalScore asc") | ("totalScore desc") | ("scoreGrade asc") | ("scoreGrade desc")) | (string) | undefined; cursor?: string | undefined; includeCounts?: boolean | undefined; includeFollowUps?: boolean | undefined; includeCustomFields?: boolean | undefined; includeTags?: boolean | undefined; limit?: number | undefined; include?: Array<("attribution") | ("emails") | ("engagement") | ("leadScore") | ("match") | ("phones") | ("utm")> | undefined; };
    output: { items: Array<{ id: string; ownerUserId: (string) | (null); email: (string) | (null); firstName: string; lastName: string; phoneNumber: (string) | (null); emails: Array<{ id: string; value: string; label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null); primary: boolean; }>; phones: Array<{ id: string; value: string; label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null); primary: boolean; }>; company: (string) | (null); billingCcEmails: Array<string>; vatId: (string) | (null); buyerReference: (string) | (null); birthDate: (string) | (null); recommender: (string) | (null); address: ({ street: (string) | (null); postal: (string) | (null); city: (string) | (null); state: (string) | (null); country: (string) | (null); }) | (null); status: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked"); source: (("chatbot") | ("close") | ("convex_migration_derived") | ("csv") | ("facebook") | ("form") | ("google") | ("hubspot") | ("instagram") | ("instantly") | ("linkedin") | ("monday") | ("other") | ("out_of_home") | ("phone_intake") | ("pipedrive") | ("pitchlane") | ("product") | ("public_product") | ("recommendation") | ("smartlead") | ("tiktok") | ("website") | ("xlsx") | ("xing") | ("youtube")) | (null); utm: (Array<{ type: string; value: (string) | (null); }>) | (null); gadSource: (string) | (null); disqualificationReasonCode: (("no_need") | ("no_budget") | ("bad_timing") | ("not_decision_maker") | ("out_of_target_group") | ("unresponsive") | ("invalid_contact_data") | ("duplicate") | ("went_with_competitor") | ("other")) | (null); disqualificationReasonText: (string) | (null); customFields: Array<ClientsBatchDeleteOutputCustomFields>; tagIds: Array<string>; attribution: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; privacyConsent: boolean; lastActivityAt: (string) | (null); nextFollowUpAt: (string) | (null); lastEngagedAt: (string) | (null); engagementStatus: (("new") | ("active") | ("inactive") | ("sunset")) | (null); unengagedCampaignCount: (number) | (null); unengagedStartAt: (string) | (null); reEngagementSentAt: (string) | (null); version: number; createdAt: string; updatedAt: string; archivedAt: (string) | (null); permanentDeletionAt: (string) | (null); owner: ({ userId: ApiUserId; displayName: string; }) | (null); blocked: boolean; editCapabilities: { canEdit: boolean; canDelete: boolean; canAssignOwner: boolean; }; match: ({ score: number; matchedFields: Array<{ field: ("email") | ("phoneNumber") | ("name") | ("company"); kind: ("exact") | ("prefix") | ("substring") | ("fuzzy"); terms: Array<string>; matchedValue: (string) | (null); contactPointId: (string) | (null); primary: (boolean) | (null); }>; }) | (null); leadScore: ({ fitScore: number; behavioralScore: number; totalScore: number; scoreGrade: ("cold") | ("warm") | ("hot") | ("sales_ready"); scoredAt: string; scoreDelta7d: (number) | (null); gradeChangedAt: (string) | (null); }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("VALIDATION_ERROR") | ("CLIENT_OWNER_FILTER_INVALID")>;
  };
  "clients.mergePreviews.get": {
    input: { keepClientId: string; mergeClientIds: Array<string>; };
    output: { id: string; clients: Array<{ clientId: ApiClientId; kept: boolean; scalars: { firstName: (string) | (null); lastName: (string) | (null); email: (string) | (null); phoneNumber: (string) | (null); company: (string) | (null); vatId: (string) | (null); buyerReference: (string) | (null); birthDate: (string) | (null); recommender: (string) | (null); addressStreet: (string) | (null); addressPostal: (string) | (null); addressCity: (string) | (null); addressState: (string) | (null); addressCountry: (string) | (null); source: (string) | (null); }; customFields: Array<{ fieldId: string; value: (string) | (number) | (boolean) | (null); }>; contactPoints: Array<{ kind: ("email") | ("phone"); value: string; label: (string) | (null); primary: boolean; }>; tags: Array<{ tagId: string; name: string; }>; }>; defaultResolution: { scalars: { firstName: { value: (string) | (null); sourceClientId: (string) | (null); }; lastName: { value: (string) | (null); sourceClientId: (string) | (null); }; email: { value: (string) | (null); sourceClientId: (string) | (null); }; phoneNumber: { value: (string) | (null); sourceClientId: (string) | (null); }; company: { value: (string) | (null); sourceClientId: (string) | (null); }; vatId: { value: (string) | (null); sourceClientId: (string) | (null); }; buyerReference: { value: (string) | (null); sourceClientId: (string) | (null); }; birthDateResolution: { birthDate: (string) | (null); sourceClientId: (string) | (null); }; recommender: { value: (string) | (null); sourceClientId: (string) | (null); }; addressStreet: { value: (string) | (null); sourceClientId: (string) | (null); }; addressPostal: { value: (string) | (null); sourceClientId: (string) | (null); }; addressCity: { value: (string) | (null); sourceClientId: (string) | (null); }; addressState: { value: (string) | (null); sourceClientId: (string) | (null); }; addressCountry: { value: (string) | (null); sourceClientId: (string) | (null); }; source: { value: (string) | (null); sourceClientId: (string) | (null); }; }; customFields: Array<{ fieldId: string; sourceClientId: string; value: (string) | (number) | (boolean) | (null); }>; }; recordCounts: Record<string, number>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_MERGE_SAME_CLIENT") | ("CLIENT_MERGE_DUPLICATE_CLIENT") | ("CLIENT_MERGE_CLIENT_ARCHIVED") | ("CONFIGURATION_ERROR")>;
  };
  "clients.merges.create": {
    input: { keepClientId: string; mergeClientIds: Array<string>; fieldChoices?: { firstName?: string | undefined; lastName?: string | undefined; email?: string | undefined; phoneNumber?: string | undefined; company?: string | undefined; vatId?: string | undefined; buyerReference?: string | undefined; birthDateClientId?: string | undefined; recommender?: string | undefined; addressStreet?: string | undefined; addressPostal?: string | undefined; addressCity?: string | undefined; addressState?: string | undefined; addressCountry?: string | undefined; source?: string | undefined; } | undefined; customFieldChoices?: Record<string, string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; client: ClientsBatchDeleteOutputClients; mergedClientIds: Array<string>; movedCounts: Record<string, number>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_EDIT_NOT_OWNER") | ("CLIENT_MERGE_SAME_CLIENT") | ("CLIENT_MERGE_DUPLICATE_CLIENT") | ("CLIENT_MERGE_CLIENT_ARCHIVED") | ("CLIENT_MERGE_FIELD_CHOICE_INVALID") | ("CONFIGURATION_ERROR")>;
  };
  "clients.notes.batchGet": {
    input: { clientIds: Array<string>; limitPerClient?: number | undefined; };
    output: { items: Array<{ clientId: ApiClientId; notes: Array<ClientsNotesBatchGetOutputNotes>; totalCount: number; truncated: boolean; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "clients.notes.create": {
    input: { clientId: ApiClientId; dealId?: string | undefined; title?: string | undefined; content: string; contentFormat?: ("plain") | ("markdown") | undefined; contentPreview?: string | undefined; mentionedUserIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: ClientsNotesBatchGetOutputNotes;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("DEAL_NOT_FOUND") | ("DEAL_CLIENT_MISMATCH") | ("PROVIDER_ERROR")>;
  };
  "clients.notes.delete": {
    input: { noteId: string; } & { confirm?: true | undefined; };
    output: ClientsNotesBatchGetOutputNotes;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.notes.get": {
    input: { noteId: string; clientId: ApiClientId; };
    output: { id: string; clientId: ApiClientId; dealId: (string) | (null); title: (string) | (null); content: string; contentPreview: (string) | (null); importedAuthor: (string) | (null); sourceProvider: (string) | (null); noteType: string; pinnedAt: (string) | (null); mentionedUserIds: Array<string>; editedByUserIds: Array<string>; createdAt: string; updatedAt: string; deletedAt: (string) | (null); pinned: boolean; draft: boolean; deleted: boolean; capabilities: { canEditBody: boolean; bodyOwner: ("operation") | ("collaboration"); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "clients.notes.list": {
    input: { clientId: ApiClientId; dealId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; includeContent?: boolean | undefined; };
    output: { items: Array<{ id: string; clientId: ApiClientId; dealId: (string) | (null); title: (string) | (null); content: (string) | (null); contentPreview: (string) | (null); importedAuthor: (string) | (null); sourceProvider: (string) | (null); noteType: string; pinnedAt: (string) | (null); mentionedUserIds: Array<string>; editedByUserIds: Array<string>; createdAt: string; updatedAt: string; deletedAt: (string) | (null); pinned: boolean; draft: boolean; deleted: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "clients.notes.update": {
    input: { noteId: string; dealId?: (string) | (null) | undefined; content?: string | undefined; mentionedUserIds?: Array<string> | undefined; pinned?: boolean | undefined; clientId: ApiClientId; title?: (string) | (null) | undefined; contentPreview?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: ClientsNotesBatchGetOutputNotes;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("SNAPSHOT_NOT_CREATED") | ("COLLABORATION_PROJECTION_CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("DEAL_NOT_FOUND") | ("DEAL_CLIENT_MISMATCH") | ("PROVIDER_ERROR")>;
  };
  "clients.owner.batchUpdate": {
    input: { ownerUserId: (string) | (null); clientIds?: Array<string> | undefined; filter?: ClientsOwnerBatchUpdateInputFilter | undefined; } & { confirm?: true | undefined; };
    output: { matchedCount: number; changedClientIds: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_OWNER_NOT_MEMBER") | ("CLIENT_OWNER_FILTER_INVALID") | ("CLIENT_OWNER_BULK_TOO_LARGE") | ("CLIENT_ASSIGN_NOT_ALLOWED") | ("CLIENT_EDIT_NOT_OWNER") | ("CONFLICT") | ("PROVIDER_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "clients.owner.bulkJobs.create": {
    input: { ownerUserId: (string) | (null); filter?: ClientsOwnerBatchUpdateInputFilter | undefined; } & { confirm?: true | undefined; };
    output: ClientsOwnerBulkJobsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_ASSIGN_NOT_ALLOWED") | ("CLIENT_OWNER_FILTER_INVALID") | ("CLIENT_OWNER_NOT_MEMBER")>;
  };
  "clients.owner.bulkJobs.get": {
    input: { jobId: string; };
    output: ClientsOwnerBulkJobsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.public.checkoutOtps.create": {
    input: { email: string; } & { confirm?: true | undefined; };
    output: { id: string; channel: ("email") | ("sms"); channelHint: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("NO_CHANNELS_AVAILABLE")>;
  };
  "clients.public.checkoutOtps.verify": {
    input: { otpId: string; code: string; email?: string | undefined; };
    output: { checkoutVerificationToken: string; client: { firstName: string; lastName: string; phoneNumber: (string) | (null); company: (string) | (null); address: ({ street: (string) | (null); postal: (string) | (null); city: (string) | (null); state: (string) | (null); country: (string) | (null); }) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NO_OTP") | ("INVALID_CODE") | ("INVALID_OR_EXPIRED") | ("MAX_ATTEMPTS")>;
  };
  "clients.recipients.get": {
    input: { clientId: ApiClientId; kind: ("email") | ("phone"); purpose?: ("general") | ("invoice") | ("payment") | undefined; };
    output: { id: string; kind: ("email") | ("phone"); purpose: ("general") | ("invoice") | ("payment"); defaultRecipient: ({ id: (string) | (null); value: string; label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null); primary: boolean; default: boolean; }) | (null); candidates: Array<{ id: (string) | (null); value: string; label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null); primary: boolean; default: boolean; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "clients.restore": {
    input: { clientIds: Array<string>; } & { confirm?: true | undefined; };
    output: { clients: Array<ClientsBatchDeleteOutputClients>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("NOT_IN_TRASH") | ("CONFLICT")>;
  };
  "clients.revenueJourney.get": {
    input: { clientId?: ApiClientId | undefined; offerId?: string | undefined; timeZone: string; nowAt?: string | undefined; };
    output: { id: string; clientId: (ApiClientId) | (null); offerId: (string) | (null); stage: ("empty") | ("pre_offer") | ("offer_pending") | ("offer_accepted") | ("contract_required") | ("payment_required") | ("paid_finalized") | ("failed_recoverable") | ("stale"); reasonCode: ("no_commercial_work") | ("offer_draft") | ("offer_awaiting_response") | ("offer_viewed") | ("offer_accepted") | ("contract_awaiting_signature") | ("contract_email_delivery_failed") | ("contract_sms_delivery_failed") | ("contract_terminal") | ("invoice_terminal") | ("payment_due") | ("payment_processing") | ("payment_requires_action") | ("payment_failed") | ("journey_complete") | ("journey_stale") | ("action_not_permitted"); blockers: Array<{ code: ("no_commercial_work") | ("offer_draft") | ("offer_awaiting_response") | ("offer_viewed") | ("offer_accepted") | ("contract_awaiting_signature") | ("contract_email_delivery_failed") | ("contract_sms_delivery_failed") | ("contract_terminal") | ("invoice_terminal") | ("payment_due") | ("payment_processing") | ("payment_requires_action") | ("payment_failed") | ("journey_complete") | ("journey_stale") | ("action_not_permitted"); source: ({ kind: ("client") | ("offer") | ("contract") | ("invoice") | ("payment"); id: string; status: (string) | (null); href: string; }) | (null); recovery: ({ kind: "route"; href: string; }) | ({ kind: "operation"; operation: string; args: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: (Array<string>) | (null); }); }>; evidence: Array<{ kind: ("client") | ("offer") | ("contract") | ("invoice") | ("payment"); id: string; status: (string) | (null); href: string; }>; actions: Array<{ code: ("open_offer") | ("open_contract") | ("open_client") | ("continue_payment"); reasonCode: ("no_commercial_work") | ("offer_draft") | ("offer_awaiting_response") | ("offer_viewed") | ("offer_accepted") | ("contract_awaiting_signature") | ("contract_email_delivery_failed") | ("contract_sms_delivery_failed") | ("contract_terminal") | ("invoice_terminal") | ("payment_due") | ("payment_processing") | ("payment_requires_action") | ("payment_failed") | ("journey_complete") | ("journey_stale") | ("action_not_permitted"); priority: number; permitted: boolean; capability: "commercial.read"; target: ({ kind: "route"; href: string; }) | ({ kind: "operation"; operation: string; args: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: (Array<string>) | (null); }); }>; capabilities: { canRead: boolean; canAct: boolean; }; urgency: { asOfAt: string; timeZone: string; staleAfterDays: number; oldestPendingAt: (string) | (null); }; coverage: { asOfAt: string; sources: Array<("crm") | ("offers") | ("contracts") | ("invoices") | ("payments")>; candidatesEvaluated: number; candidatesTruncated: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
  "clients.status.batchUpdate": {
    input: { clientIds: Array<string>; status: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up"); disqualificationReasonCode?: ("no_need") | ("no_budget") | ("bad_timing") | ("not_decision_maker") | ("out_of_target_group") | ("unresponsive") | ("invalid_contact_data") | ("duplicate") | ("went_with_competitor") | ("other") | undefined; disqualificationReasonText?: string | undefined; } & { confirm?: true | undefined; };
    output: { clients: Array<ClientsBatchDeleteOutputClients>; outcomes: Array<{ clientId: ApiClientId; status: "succeeded"; client: ClientsBatchDeleteOutputClients; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "clients.tags.batchCreate": {
    input: { tagIds: Array<string>; clientIds: Array<string>; } & { confirm?: true | undefined; };
    output: { matchedCount: number; changedClientIds: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_EDIT_NOT_OWNER") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "clients.tags.batchDelete": {
    input: { tagIds: Array<string>; clientIds: Array<string>; } & { confirm?: true | undefined; };
    output: { matchedCount: number; changedClientIds: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_EDIT_NOT_OWNER") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "clients.tags.bulkJobs.create": {
    input: { mode: ("add") | ("remove"); tagIds: Array<string>; filter?: ClientsOwnerBatchUpdateInputFilter | undefined; } & { confirm?: true | undefined; };
    output: ClientsTagsBulkJobsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_OWNER_FILTER_INVALID") | ("CLIENT_EDIT_NOT_OWNER") | ("INVALID_STATE")>;
  };
  "clients.tags.bulkJobs.estimate": {
    input: { filter?: ClientsOwnerBatchUpdateInputFilter | undefined; };
    output: { matchingCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_OWNER_FILTER_INVALID")>;
  };
  "clients.tags.bulkJobs.get": {
    input: { jobId: string; };
    output: ClientsTagsBulkJobsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.tags.color.update": {
    input: { tagId: string; color: (("neutral") | ("success") | ("warning") | ("destructive")) | (null); } & { confirm?: true | undefined; };
    output: { id: string; name: string; color: (("neutral") | ("success") | ("warning") | ("destructive")) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN")>;
  };
  "clients.tags.delete": {
    input: { tagId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN") | ("TAG_IN_USE_BY_AUTOMATIONS") | ("TAG_BULK_LIMIT_EXCEEDED") | ("TAG_REFERENCE_CHECK_UNAVAILABLE") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "clients.tags.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; name: string; color: (("neutral") | ("success") | ("warning") | ("destructive")) | (null); createdAt: string; updatedAt: string; usageCount: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "clients.tags.merges.create": {
    input: { sourceTagIds: Array<string>; targetTagId: string; } & { confirm?: true | undefined; };
    output: { id: string; changedClientIds: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN") | ("TAG_BULK_LIMIT_EXCEEDED") | ("TAG_REFERENCE_CHECK_UNAVAILABLE") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "clients.tags.name.update": {
    input: { tagId: string; name: string; } & { confirm?: true | undefined; };
    output: { id: string; name: string; color: (("neutral") | ("success") | ("warning") | ("destructive")) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN") | ("TAG_NAME_TAKEN")>;
  };
  "clients.tags.update": {
    input: { name: string; } & { confirm?: true | undefined; };
    output: { id: string; name: string; color: (("neutral") | ("success") | ("warning") | ("destructive")) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.touchpoints.get": {
    input: { clientId: ApiClientId; touchpointId: string; };
    output: ClientsTouchpointsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "clients.touchpoints.list": {
    input: { clientId: ApiClientId; orderBy?: ("occurredAt asc") | ("occurredAt desc") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<ClientsTouchpointsGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "clients.update": {
    input: { clientId: ApiClientId; ownerUserId?: (string) | (null) | undefined; email?: ((string) | (null)) | (null) | undefined; firstName?: string | undefined; lastName?: string | undefined; phoneNumber?: string | undefined; company?: (string) | (null) | undefined; vatId?: (string) | (null) | undefined; buyerReference?: (string) | (null) | undefined; billingCcEmails?: Array<string> | undefined; birthDate?: (string) | (null) | undefined; recommender?: (string) | (null) | undefined; address?: ({ street?: (string) | (null) | undefined; postal?: (string) | (null) | undefined; city?: (string) | (null) | undefined; state?: (string) | (null) | undefined; country?: (string) | (null) | undefined; }) | (null) | undefined; status?: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | undefined; source?: (("chatbot") | ("close") | ("convex_migration_derived") | ("csv") | ("facebook") | ("form") | ("google") | ("hubspot") | ("instagram") | ("instantly") | ("linkedin") | ("monday") | ("other") | ("out_of_home") | ("phone_intake") | ("pipedrive") | ("pitchlane") | ("product") | ("public_product") | ("recommendation") | ("smartlead") | ("tiktok") | ("website") | ("xlsx") | ("xing") | ("youtube")) | (null) | undefined; disqualificationReasonCode?: (("no_need") | ("no_budget") | ("bad_timing") | ("not_decision_maker") | ("out_of_target_group") | ("unresponsive") | ("invalid_contact_data") | ("duplicate") | ("went_with_competitor") | ("other")) | (null) | undefined; disqualificationReasonText?: ((string) | (null)) | (null) | undefined; utm?: Array<{ type: string; value?: (string) | (null) | undefined; }> | undefined; gadSource?: (string) | (null) | undefined; privacyConsent?: boolean | undefined; trackingConsent?: boolean | undefined; tagIds?: Array<string> | undefined; customFields?: Array<ClientsCreateInputCustomFields> | undefined; attribution?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; expectedVersion?: number | undefined; blockReason?: ("manual_review") | ("fraud_risk") | ("abuse") | ("spam") | ("payment_issue") | ("duplicate") | ("invalid_contact_data") | ("other") | undefined; } & { confirm?: true | undefined; };
    output: ClientsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("VALIDATION_ERROR") | ("PROVIDER_ERROR") | ("INVALID_STATE") | ("CLIENT_CONSENT_RECORDER_REQUIRED") | ("CLIENT_OWNER_NOT_MEMBER") | ("CONFIGURATION_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE")>;
  };
  "clients.uploadLinks.shareLinks.create": {
    input: { clientId: ApiClientId; folderId?: (string) | (null) | undefined; expiresInDays?: number | undefined; maxFiles?: number | undefined; } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; folderId: (string) | (null); status: ("active") | ("expired") | ("revoked") | ("used"); expiresAt: string; expiresInDays: number; maxFiles: (number) | (null); token: (string) | (null); useCount: number; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "clients.uploadLinks.shareLinks.delete": {
    input: { clientId: ApiClientId; linkId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.uploadLinks.shareLinks.get": {
    input: { clientId: ApiClientId; };
    output: { id: string; clientId: ApiClientId; folderId: (string) | (null); status: ("active") | ("expired") | ("revoked") | ("used"); expiresAt: string; expiresInDays: number; maxFiles: (number) | (null); token: (string) | (null); useCount: number; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.uploadLinks.shareLinks.update": {
    input: { clientId: ApiClientId; folderId?: (string) | (null) | undefined; expiresInDays?: number | undefined; maxFiles?: number | undefined; linkId: string; } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; folderId: (string) | (null); status: ("active") | ("expired") | ("revoked") | ("used"); expiresAt: string; expiresInDays: number; maxFiles: (number) | (null); token: (string) | (null); useCount: number; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "clients.websiteJourney.get": {
    input: { clientId: ApiClientId; };
    output: { id: string; clientId: ApiClientId; eventStoreConfigured: boolean; firstSeenAt: (string) | (null); lastSeenAt: (string) | (null); visitorIds: Array<string>; sessions: Array<{ propertyId: string; sessionId: string; visitorId: string; startedAt: string; endedAt: string; entry: { referrerHost: string; utmSource: string; utmMedium: string; utmCampaign: string; clickIdKind: string; landingPath: string; }; deviceClass: string; country: string; pages: Array<{ path: string; occurredAt: string; }>; clicks: Array<{ eventName: string; path: string; occurredAt: string; tag: string; text: string; href: string; host: string; xPct: (number) | (null); yPct: (number) | (null); }>; goals: Array<{ goalKey: string; goalName: string; eventName: string; path: string; occurredAt: string; valueCents: (number) | (null); currency: string; }>; variants: Array<{ experimentKey: string; variant: string; }>; }>; truncated: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
};

export type ClientsOperationId = keyof ClientsContractMap;

export const clientsOperationIds = [
  "clients.batchDelete",
  "clients.capabilities.get",
  "clients.consent.eventBatches.create",
  "clients.consent.get",
  "clients.contactPoints.create",
  "clients.contactPoints.delete",
  "clients.contactPoints.primary.update",
  "clients.contactPoints.update",
  "clients.create",
  "clients.customFields.archive",
  "clients.customFields.list",
  "clients.customFields.unarchive",
  "clients.customFields.update",
  "clients.customFieldValues.update",
  "clients.delete",
  "clients.detailSummary.get",
  "clients.duplicates.dismissals.create",
  "clients.duplicates.list",
  "clients.duplicates.matches.list",
  "clients.editPolicy.get",
  "clients.editPolicy.update",
  "clients.followUps.complete",
  "clients.followUps.create",
  "clients.followUps.delete",
  "clients.followUps.due.list",
  "clients.followUps.import",
  "clients.followUps.list",
  "clients.followUps.manager.transferOwnership",
  "clients.followUps.occurrences.update",
  "clients.followUps.ownerCounts.list",
  "clients.followUps.restore",
  "clients.followUps.update",
  "clients.get",
  "clients.import.documentAttachments.create",
  "clients.import.jobs.get",
  "clients.import.reverts.create",
  "clients.import.rowExports.get",
  "clients.import.rows.get",
  "clients.inboundAssignment.get",
  "clients.inboundAssignment.update",
  "clients.lifecycle.blocks.create",
  "clients.lifecycle.blocks.delete",
  "clients.list",
  "clients.mergePreviews.get",
  "clients.merges.create",
  "clients.notes.batchGet",
  "clients.notes.create",
  "clients.notes.delete",
  "clients.notes.get",
  "clients.notes.list",
  "clients.notes.update",
  "clients.owner.batchUpdate",
  "clients.owner.bulkJobs.create",
  "clients.owner.bulkJobs.get",
  "clients.public.checkoutOtps.create",
  "clients.public.checkoutOtps.verify",
  "clients.recipients.get",
  "clients.restore",
  "clients.revenueJourney.get",
  "clients.status.batchUpdate",
  "clients.tags.batchCreate",
  "clients.tags.batchDelete",
  "clients.tags.bulkJobs.create",
  "clients.tags.bulkJobs.estimate",
  "clients.tags.bulkJobs.get",
  "clients.tags.color.update",
  "clients.tags.delete",
  "clients.tags.list",
  "clients.tags.merges.create",
  "clients.tags.name.update",
  "clients.tags.update",
  "clients.touchpoints.get",
  "clients.touchpoints.list",
  "clients.update",
  "clients.uploadLinks.shareLinks.create",
  "clients.uploadLinks.shareLinks.delete",
  "clients.uploadLinks.shareLinks.get",
  "clients.uploadLinks.shareLinks.update",
  "clients.websiteJourney.get",
] as const satisfies readonly ClientsOperationId[];

export const clientsOperationMetadata: Readonly<Record<ClientsOperationId, PublicApiOperationMetadata>> = {
  "clients.batchDelete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsBatchDelete",
    contractUri: "moreflow://operations/clients.batchDelete/contract",
    outputSchemaUri: "moreflow://operations/clients.batchDelete/output-schema",
    get errors() {
      return declaredErrors("clients.batchDelete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "clients.capabilities.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsCapabilitiesGet",
    contractUri: "moreflow://operations/clients.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/clients.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("clients.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.consent.eventBatches.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsConsentEventBatchesCreate",
    contractUri: "moreflow://operations/clients.consent.eventBatches.create/contract",
    outputSchemaUri: "moreflow://operations/clients.consent.eventBatches.create/output-schema",
    get errors() {
      return declaredErrors("clients.consent.eventBatches.create", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,205,206,207,208,209,210,211]);
    }
  },
  "clients.consent.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsConsentGet",
    contractUri: "moreflow://operations/clients.consent.get/contract",
    outputSchemaUri: "moreflow://operations/clients.consent.get/output-schema",
    get errors() {
      return declaredErrors("clients.consent.get", [22,25,16,2,3,4,7,8,9,10,11,212,213]);
    }
  },
  "clients.contactPoints.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsContactPointsCreate",
    contractUri: "moreflow://operations/clients.contactPoints.create/contract",
    outputSchemaUri: "moreflow://operations/clients.contactPoints.create/output-schema",
    get errors() {
      return declaredErrors("clients.contactPoints.create", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214,215,216,217,218,219,220,221]);
    }
  },
  "clients.contactPoints.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsContactPointsDelete",
    contractUri: "moreflow://operations/clients.contactPoints.delete/contract",
    outputSchemaUri: "moreflow://operations/clients.contactPoints.delete/output-schema",
    get errors() {
      return declaredErrors("clients.contactPoints.delete", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214,215,222,223,220,221,224]);
    }
  },
  "clients.contactPoints.primary.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsContactPointsPrimaryUpdate",
    contractUri: "moreflow://operations/clients.contactPoints.primary.update/contract",
    outputSchemaUri: "moreflow://operations/clients.contactPoints.primary.update/output-schema",
    get errors() {
      return declaredErrors("clients.contactPoints.primary.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214,215,222,225,220,221,224]);
    }
  },
  "clients.contactPoints.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsContactPointsUpdate",
    contractUri: "moreflow://operations/clients.contactPoints.update/contract",
    outputSchemaUri: "moreflow://operations/clients.contactPoints.update/output-schema",
    get errors() {
      return declaredErrors("clients.contactPoints.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214,215,216,226,218,222,220,221]);
    }
  },
  "clients.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsCreate",
    contractUri: "moreflow://operations/clients.create/contract",
    outputSchemaUri: "moreflow://operations/clients.create/output-schema",
    get errors() {
      return declaredErrors("clients.create", [22,25,0,1,2,3,4,5,6,7,8,9,10,11,215,227,220,228,229,230,231]);
    }
  },
  "clients.customFields.archive": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsCustomFieldsArchive",
    contractUri: "moreflow://operations/clients.customFields.archive/contract",
    outputSchemaUri: "moreflow://operations/clients.customFields.archive/output-schema",
    get errors() {
      return declaredErrors("clients.customFields.archive", [22,16,1,2,3,4,5,6,7,8,9,10,11,232,233]);
    }
  },
  "clients.customFields.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsCustomFieldsList",
    contractUri: "moreflow://operations/clients.customFields.list/contract",
    outputSchemaUri: "moreflow://operations/clients.customFields.list/output-schema",
    get errors() {
      return declaredErrors("clients.customFields.list", [22,25,16,0,2,3,4,7,8,9,10,11,234]);
    }
  },
  "clients.customFields.unarchive": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsCustomFieldsUnarchive",
    contractUri: "moreflow://operations/clients.customFields.unarchive/contract",
    outputSchemaUri: "moreflow://operations/clients.customFields.unarchive/output-schema",
    get errors() {
      return declaredErrors("clients.customFields.unarchive", [22,16,1,2,3,4,5,6,7,8,9,10,11,232,235,236]);
    }
  },
  "clients.customFields.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsCustomFieldsUpdate",
    contractUri: "moreflow://operations/clients.customFields.update/contract",
    outputSchemaUri: "moreflow://operations/clients.customFields.update/output-schema",
    get errors() {
      return declaredErrors("clients.customFields.update", [22,25,0,1,2,3,4,5,6,7,8,9,10,11,227]);
    }
  },
  "clients.customFieldValues.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsCustomFieldValuesUpdate",
    contractUri: "moreflow://operations/clients.customFieldValues.update/contract",
    outputSchemaUri: "moreflow://operations/clients.customFieldValues.update/output-schema",
    get errors() {
      return declaredErrors("clients.customFieldValues.update", [22,25,1,2,3,4,5,6,7,8,9,10,11,237,238,239,240,241,221]);
    }
  },
  "clients.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsDelete",
    contractUri: "moreflow://operations/clients.delete/contract",
    outputSchemaUri: "moreflow://operations/clients.delete/output-schema",
    get errors() {
      return declaredErrors("clients.delete", [22,25,16,2,3,4,5,6,7,8,9,10,11,214,215,220]);
    }
  },
  "clients.detailSummary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsDetailSummaryGet",
    contractUri: "moreflow://operations/clients.detailSummary.get/contract",
    outputSchemaUri: "moreflow://operations/clients.detailSummary.get/output-schema",
    get errors() {
      return declaredErrors("clients.detailSummary.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.duplicates.dismissals.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsDuplicatesDismissalsCreate",
    contractUri: "moreflow://operations/clients.duplicates.dismissals.create/contract",
    outputSchemaUri: "moreflow://operations/clients.duplicates.dismissals.create/output-schema",
    get errors() {
      return declaredErrors("clients.duplicates.dismissals.create", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,242,243,244,245]);
    }
  },
  "clients.duplicates.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsDuplicatesList",
    contractUri: "moreflow://operations/clients.duplicates.list/contract",
    outputSchemaUri: "moreflow://operations/clients.duplicates.list/output-schema",
    get errors() {
      return declaredErrors("clients.duplicates.list", [22,25,16,0,2,3,4,7,8,9,10,11,246,245]);
    }
  },
  "clients.duplicates.matches.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsDuplicatesMatchesList",
    contractUri: "moreflow://operations/clients.duplicates.matches.list/contract",
    outputSchemaUri: "moreflow://operations/clients.duplicates.matches.list/output-schema",
    get errors() {
      return declaredErrors("clients.duplicates.matches.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "clients.editPolicy.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsEditPolicyGet",
    contractUri: "moreflow://operations/clients.editPolicy.get/contract",
    outputSchemaUri: "moreflow://operations/clients.editPolicy.get/output-schema",
    get errors() {
      return declaredErrors("clients.editPolicy.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.editPolicy.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsEditPolicyUpdate",
    contractUri: "moreflow://operations/clients.editPolicy.update/contract",
    outputSchemaUri: "moreflow://operations/clients.editPolicy.update/output-schema",
    get errors() {
      return declaredErrors("clients.editPolicy.update", [22,16,0,2,3,4,5,6,7,8,9,10,11,247]);
    }
  },
  "clients.followUps.complete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsFollowUpsComplete",
    contractUri: "moreflow://operations/clients.followUps.complete/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.complete/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.complete", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214,221,248]);
    }
  },
  "clients.followUps.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsFollowUpsCreate",
    contractUri: "moreflow://operations/clients.followUps.create/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.create/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.create", [22,25,1,2,3,4,5,6,7,8,9,10,11,214,249,250,251,252,253]);
    }
  },
  "clients.followUps.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsFollowUpsDelete",
    contractUri: "moreflow://operations/clients.followUps.delete/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.delete/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.delete", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214]);
    }
  },
  "clients.followUps.due.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsFollowUpsDueList",
    contractUri: "moreflow://operations/clients.followUps.due.list/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.due.list/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.due.list", [22,25,16,0,2,3,4,7,8,9,10,11,254]);
    }
  },
  "clients.followUps.import": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsFollowUpsImport",
    contractUri: "moreflow://operations/clients.followUps.import/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.import/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.import", [22,25,0,1,2,3,4,5,6,7,8,9,10,11,250,255]);
    }
  },
  "clients.followUps.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsFollowUpsList",
    contractUri: "moreflow://operations/clients.followUps.list/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.list/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.list", [22,0,2,3,4,7,8,9,10,11,256,257,258]);
    }
  },
  "clients.followUps.manager.transferOwnership": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsFollowUpsManagerTransferOwnership",
    contractUri: "moreflow://operations/clients.followUps.manager.transferOwnership/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.manager.transferOwnership/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.manager.transferOwnership", [22,25,1,2,3,4,5,6,7,8,9,10,11,259,260]);
    }
  },
  "clients.followUps.occurrences.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsFollowUpsOccurrencesUpdate",
    contractUri: "moreflow://operations/clients.followUps.occurrences.update/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.occurrences.update/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.occurrences.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,261,262,263,221,264]);
    }
  },
  "clients.followUps.ownerCounts.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsFollowUpsOwnerCountsList",
    contractUri: "moreflow://operations/clients.followUps.ownerCounts.list/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.ownerCounts.list/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.ownerCounts.list", [22,25,16,0,2,3,4,7,8,9,10,11,265]);
    }
  },
  "clients.followUps.restore": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsFollowUpsRestore",
    contractUri: "moreflow://operations/clients.followUps.restore/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.restore/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.restore", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214]);
    }
  },
  "clients.followUps.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsFollowUpsUpdate",
    contractUri: "moreflow://operations/clients.followUps.update/contract",
    outputSchemaUri: "moreflow://operations/clients.followUps.update/output-schema",
    get errors() {
      return declaredErrors("clients.followUps.update", [22,25,1,2,3,4,5,6,7,8,9,10,11,214,266,267,221,251,252,248,268]);
    }
  },
  "clients.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsGet",
    contractUri: "moreflow://operations/clients.get/contract",
    outputSchemaUri: "moreflow://operations/clients.get/output-schema",
    get errors() {
      return declaredErrors("clients.get", [22,25,16,2,3,4,7,8,9,10,11,214]);
    }
  },
  "clients.import.documentAttachments.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsImportDocumentAttachmentsCreate",
    contractUri: "moreflow://operations/clients.import.documentAttachments.create/contract",
    outputSchemaUri: "moreflow://operations/clients.import.documentAttachments.create/output-schema",
    get errors() {
      return declaredErrors("clients.import.documentAttachments.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,269,270,271,272,273,274,275,276,277,278,279,280,281]);
    }
  },
  "clients.import.jobs.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsImportJobsGet",
    contractUri: "moreflow://operations/clients.import.jobs.get/contract",
    outputSchemaUri: "moreflow://operations/clients.import.jobs.get/output-schema",
    get errors() {
      return declaredErrors("clients.import.jobs.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.import.reverts.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsImportRevertsCreate",
    contractUri: "moreflow://operations/clients.import.reverts.create/contract",
    outputSchemaUri: "moreflow://operations/clients.import.reverts.create/output-schema",
    get errors() {
      return declaredErrors("clients.import.reverts.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,274,282,283,284,285,286,287]);
    }
  },
  "clients.import.rowExports.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsImportRowExportsGet",
    contractUri: "moreflow://operations/clients.import.rowExports.get/contract",
    outputSchemaUri: "moreflow://operations/clients.import.rowExports.get/output-schema",
    get errors() {
      return declaredErrors("clients.import.rowExports.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.import.rows.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsImportRowsGet",
    contractUri: "moreflow://operations/clients.import.rows.get/contract",
    outputSchemaUri: "moreflow://operations/clients.import.rows.get/output-schema",
    get errors() {
      return declaredErrors("clients.import.rows.get", [22,25,16,0,2,3,4,7,8,9,10,11,288]);
    }
  },
  "clients.inboundAssignment.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsInboundAssignmentGet",
    contractUri: "moreflow://operations/clients.inboundAssignment.get/contract",
    outputSchemaUri: "moreflow://operations/clients.inboundAssignment.get/output-schema",
    get errors() {
      return declaredErrors("clients.inboundAssignment.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.inboundAssignment.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsInboundAssignmentUpdate",
    contractUri: "moreflow://operations/clients.inboundAssignment.update/contract",
    outputSchemaUri: "moreflow://operations/clients.inboundAssignment.update/output-schema",
    get errors() {
      return declaredErrors("clients.inboundAssignment.update", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,289,290,291]);
    }
  },
  "clients.lifecycle.blocks.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsLifecycleBlocksCreate",
    contractUri: "moreflow://operations/clients.lifecycle.blocks.create/contract",
    outputSchemaUri: "moreflow://operations/clients.lifecycle.blocks.create/output-schema",
    get errors() {
      return declaredErrors("clients.lifecycle.blocks.create", [22,25,16,1,2,3,4,6,7,8,9,10,11,292,238,239,293,294]);
    }
  },
  "clients.lifecycle.blocks.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsLifecycleBlocksDelete",
    contractUri: "moreflow://operations/clients.lifecycle.blocks.delete/contract",
    outputSchemaUri: "moreflow://operations/clients.lifecycle.blocks.delete/output-schema",
    get errors() {
      return declaredErrors("clients.lifecycle.blocks.delete", [22,25,16,1,2,3,4,6,7,8,9,10,11,292,239,295,296]);
    }
  },
  "clients.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsList",
    contractUri: "moreflow://operations/clients.list/contract",
    outputSchemaUri: "moreflow://operations/clients.list/output-schema",
    get errors() {
      return declaredErrors("clients.list", [22,25,0,2,3,4,7,8,9,10,11,297,227,298]);
    }
  },
  "clients.mergePreviews.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsMergePreviewsGet",
    contractUri: "moreflow://operations/clients.mergePreviews.get/contract",
    outputSchemaUri: "moreflow://operations/clients.mergePreviews.get/output-schema",
    get errors() {
      return declaredErrors("clients.mergePreviews.get", [22,25,16,2,3,4,7,8,9,10,11,299,300,301,302,303]);
    }
  },
  "clients.merges.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsMergesCreate",
    contractUri: "moreflow://operations/clients.merges.create/contract",
    outputSchemaUri: "moreflow://operations/clients.merges.create/output-schema",
    get errors() {
      return declaredErrors("clients.merges.create", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,299,304,305,306,302,307,303]);
    }
  },
  "clients.notes.batchGet": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsNotesBatchGet",
    contractUri: "moreflow://operations/clients.notes.batchGet/contract",
    outputSchemaUri: "moreflow://operations/clients.notes.batchGet/output-schema",
    get errors() {
      return declaredErrors("clients.notes.batchGet", [22,25,16,2,3,4,7,8,9,10,11,308]);
    }
  },
  "clients.notes.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsNotesCreate",
    contractUri: "moreflow://operations/clients.notes.create/contract",
    outputSchemaUri: "moreflow://operations/clients.notes.create/output-schema",
    get errors() {
      return declaredErrors("clients.notes.create", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214,221,251,252,309]);
    }
  },
  "clients.notes.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsNotesDelete",
    contractUri: "moreflow://operations/clients.notes.delete/contract",
    outputSchemaUri: "moreflow://operations/clients.notes.delete/output-schema",
    get errors() {
      return declaredErrors("clients.notes.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "clients.notes.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsNotesGet",
    contractUri: "moreflow://operations/clients.notes.get/contract",
    outputSchemaUri: "moreflow://operations/clients.notes.get/output-schema",
    get errors() {
      return declaredErrors("clients.notes.get", [22,25,16,2,3,4,7,8,9,10,11,214]);
    }
  },
  "clients.notes.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsNotesList",
    contractUri: "moreflow://operations/clients.notes.list/contract",
    outputSchemaUri: "moreflow://operations/clients.notes.list/output-schema",
    get errors() {
      return declaredErrors("clients.notes.list", [22,25,16,0,2,3,4,7,8,9,10,11,310]);
    }
  },
  "clients.notes.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsNotesUpdate",
    contractUri: "moreflow://operations/clients.notes.update/contract",
    outputSchemaUri: "moreflow://operations/clients.notes.update/output-schema",
    get errors() {
      return declaredErrors("clients.notes.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,214,311,312,313,221,251,252,309]);
    }
  },
  "clients.owner.batchUpdate": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsOwnerBatchUpdate",
    contractUri: "moreflow://operations/clients.owner.batchUpdate/contract",
    outputSchemaUri: "moreflow://operations/clients.owner.batchUpdate/output-schema",
    get errors() {
      return declaredErrors("clients.owner.batchUpdate", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,292,230,314,315,316,317,318,319,221]);
    }
  },
  "clients.owner.bulkJobs.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsOwnerBulkJobsCreate",
    contractUri: "moreflow://operations/clients.owner.bulkJobs.create/contract",
    outputSchemaUri: "moreflow://operations/clients.owner.bulkJobs.create/output-schema",
    get errors() {
      return declaredErrors("clients.owner.bulkJobs.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,320,321,322]);
    }
  },
  "clients.owner.bulkJobs.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsOwnerBulkJobsGet",
    contractUri: "moreflow://operations/clients.owner.bulkJobs.get/contract",
    outputSchemaUri: "moreflow://operations/clients.owner.bulkJobs.get/output-schema",
    get errors() {
      return declaredErrors("clients.owner.bulkJobs.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.public.checkoutOtps.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsPublicCheckoutOtpsCreate",
    contractUri: "moreflow://operations/clients.public.checkoutOtps.create/contract",
    outputSchemaUri: "moreflow://operations/clients.public.checkoutOtps.create/output-schema",
    get errors() {
      return declaredErrors("clients.public.checkoutOtps.create", [22,25,1,2,3,4,5,6,7,8,9,10,11,323,324,325]);
    }
  },
  "clients.public.checkoutOtps.verify": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsPublicCheckoutOtpsVerify",
    contractUri: "moreflow://operations/clients.public.checkoutOtps.verify/contract",
    outputSchemaUri: "moreflow://operations/clients.public.checkoutOtps.verify/output-schema",
    get errors() {
      return declaredErrors("clients.public.checkoutOtps.verify", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,326,327,328,329]);
    }
  },
  "clients.recipients.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsRecipientsGet",
    contractUri: "moreflow://operations/clients.recipients.get/contract",
    outputSchemaUri: "moreflow://operations/clients.recipients.get/output-schema",
    get errors() {
      return declaredErrors("clients.recipients.get", [22,25,16,2,3,4,7,8,9,10,11,330]);
    }
  },
  "clients.restore": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsRestore",
    contractUri: "moreflow://operations/clients.restore/contract",
    outputSchemaUri: "moreflow://operations/clients.restore/output-schema",
    get errors() {
      return declaredErrors("clients.restore", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,308,331,332]);
    }
  },
  "clients.revenueJourney.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsRevenueJourneyGet",
    contractUri: "moreflow://operations/clients.revenueJourney.get/contract",
    outputSchemaUri: "moreflow://operations/clients.revenueJourney.get/output-schema",
    get errors() {
      return declaredErrors("clients.revenueJourney.get", [22,25,2,3,4,7,8,9,10,11,333,334]);
    }
  },
  "clients.status.batchUpdate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsStatusBatchUpdate",
    contractUri: "moreflow://operations/clients.status.batchUpdate/contract",
    outputSchemaUri: "moreflow://operations/clients.status.batchUpdate/output-schema",
    get errors() {
      return declaredErrors("clients.status.batchUpdate", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,335]);
    }
  },
  "clients.tags.batchCreate": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsTagsBatchCreate",
    contractUri: "moreflow://operations/clients.tags.batchCreate/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.batchCreate/output-schema",
    get errors() {
      return declaredErrors("clients.tags.batchCreate", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,292,336,221,337]);
    }
  },
  "clients.tags.batchDelete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsTagsBatchDelete",
    contractUri: "moreflow://operations/clients.tags.batchDelete/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.batchDelete/output-schema",
    get errors() {
      return declaredErrors("clients.tags.batchDelete", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,292,336,221,337]);
    }
  },
  "clients.tags.bulkJobs.create": {
    kind: "job",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsTagsBulkJobsCreate",
    contractUri: "moreflow://operations/clients.tags.bulkJobs.create/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.bulkJobs.create/output-schema",
    get errors() {
      return declaredErrors("clients.tags.bulkJobs.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,298,338,339]);
    }
  },
  "clients.tags.bulkJobs.estimate": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsTagsBulkJobsEstimate",
    contractUri: "moreflow://operations/clients.tags.bulkJobs.estimate/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.bulkJobs.estimate/output-schema",
    get errors() {
      return declaredErrors("clients.tags.bulkJobs.estimate", [22,25,16,0,2,3,4,7,8,9,10,11,298]);
    }
  },
  "clients.tags.bulkJobs.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsTagsBulkJobsGet",
    contractUri: "moreflow://operations/clients.tags.bulkJobs.get/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.bulkJobs.get/output-schema",
    get errors() {
      return declaredErrors("clients.tags.bulkJobs.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.tags.color.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsTagsColorUpdate",
    contractUri: "moreflow://operations/clients.tags.color.update/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.color.update/output-schema",
    get errors() {
      return declaredErrors("clients.tags.color.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,340,341]);
    }
  },
  "clients.tags.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsTagsDelete",
    contractUri: "moreflow://operations/clients.tags.delete/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.delete/output-schema",
    get errors() {
      return declaredErrors("clients.tags.delete", [22,16,1,2,3,4,5,6,7,8,9,10,11,340,342,343,344,345,346,347]);
    }
  },
  "clients.tags.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsTagsList",
    contractUri: "moreflow://operations/clients.tags.list/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.list/output-schema",
    get errors() {
      return declaredErrors("clients.tags.list", [22,25,16,0,2,3,4,7,8,9,10,11,348]);
    }
  },
  "clients.tags.merges.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsTagsMergesCreate",
    contractUri: "moreflow://operations/clients.tags.merges.create/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.merges.create/output-schema",
    get errors() {
      return declaredErrors("clients.tags.merges.create", [22,16,1,2,3,4,5,6,7,8,9,10,11,349,350,351,345,352,353]);
    }
  },
  "clients.tags.name.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsTagsNameUpdate",
    contractUri: "moreflow://operations/clients.tags.name.update/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.name.update/output-schema",
    get errors() {
      return declaredErrors("clients.tags.name.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,340,354,355]);
    }
  },
  "clients.tags.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsTagsUpdate",
    contractUri: "moreflow://operations/clients.tags.update/contract",
    outputSchemaUri: "moreflow://operations/clients.tags.update/output-schema",
    get errors() {
      return declaredErrors("clients.tags.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "clients.touchpoints.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsTouchpointsGet",
    contractUri: "moreflow://operations/clients.touchpoints.get/contract",
    outputSchemaUri: "moreflow://operations/clients.touchpoints.get/output-schema",
    get errors() {
      return declaredErrors("clients.touchpoints.get", [22,25,16,2,3,4,7,8,9,10,11,356]);
    }
  },
  "clients.touchpoints.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: true,
    method: "clientsTouchpointsList",
    contractUri: "moreflow://operations/clients.touchpoints.list/contract",
    outputSchemaUri: "moreflow://operations/clients.touchpoints.list/output-schema",
    get errors() {
      return declaredErrors("clients.touchpoints.list", [22,25,16,2,3,4,7,8,9,10,11,330,357]);
    }
  },
  "clients.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsUpdate",
    contractUri: "moreflow://operations/clients.update/contract",
    outputSchemaUri: "moreflow://operations/clients.update/output-schema",
    get errors() {
      return declaredErrors("clients.update", [22,25,1,2,3,4,6,7,8,9,10,11,214,215,227,220,358,359,230,231,221]);
    }
  },
  "clients.uploadLinks.shareLinks.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsUploadLinksShareLinksCreate",
    contractUri: "moreflow://operations/clients.uploadLinks.shareLinks.create/contract",
    outputSchemaUri: "moreflow://operations/clients.uploadLinks.shareLinks.create/output-schema",
    get errors() {
      return declaredErrors("clients.uploadLinks.shareLinks.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,360]);
    }
  },
  "clients.uploadLinks.shareLinks.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsUploadLinksShareLinksDelete",
    contractUri: "moreflow://operations/clients.uploadLinks.shareLinks.delete/contract",
    outputSchemaUri: "moreflow://operations/clients.uploadLinks.shareLinks.delete/output-schema",
    get errors() {
      return declaredErrors("clients.uploadLinks.shareLinks.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "clients.uploadLinks.shareLinks.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsUploadLinksShareLinksGet",
    contractUri: "moreflow://operations/clients.uploadLinks.shareLinks.get/contract",
    outputSchemaUri: "moreflow://operations/clients.uploadLinks.shareLinks.get/output-schema",
    get errors() {
      return declaredErrors("clients.uploadLinks.shareLinks.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "clients.uploadLinks.shareLinks.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "clientsUploadLinksShareLinksUpdate",
    contractUri: "moreflow://operations/clients.uploadLinks.shareLinks.update/contract",
    outputSchemaUri: "moreflow://operations/clients.uploadLinks.shareLinks.update/output-schema",
    get errors() {
      return declaredErrors("clients.uploadLinks.shareLinks.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "clients.websiteJourney.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "clientsWebsiteJourneyGet",
    contractUri: "moreflow://operations/clients.websiteJourney.get/contract",
    outputSchemaUri: "moreflow://operations/clients.websiteJourney.get/output-schema",
    get errors() {
      return declaredErrors("clients.websiteJourney.get", [22,25,16,2,3,4,7,8,9,10,11,361,362]);
    }
  },
};

/** `client.clients` and `createClientsClient()`: methods named without the `clients` prefix. */
export interface ClientsModuleClient {
  /**
   * Batch delete clients.
   *
   * Archives 1–200 explicitly selected clients after validating that every requested id belongs to
   * the account. It records activities, emits client-archived webhooks, and dispatches
   * client-deleted effect triggers. Archived clients remain in the trash and can be restored with
   * clients.restore during the retention period; already archived clients are returned without being
   * archived again. Always requires confirmation, and the approval preview shows the count and
   * account-scoped client display names.
   *
   * Operation `clients.batchDelete` (mutation, beta, contract v1).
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
   * @example Archive two duplicate client records
   * ```ts
   * await moreflow.clients.batchDelete({
   *   clientIds: [
   *     "62000000-0000-4000-8000-000000000101",
   *     "62000000-0000-4000-8000-000000000102"
   *   ]
   * });
   * ```
   *
   * @example Batch delete clients
   * ```ts
   * await moreflow.clients.batchDelete({
   *   clientIds: [
   *     "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  batchDelete(
    input: ClientsContractMap["clients.batchDelete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.batchDelete"]['output']>;

  /**
   * Get clients capabilities.
   *
   * Returns the client capabilities (create, update, archive, notes, follow-ups, bulk actions,
   * restore, purge, export, bulk tracking grants) plus canManageTags, canManageCustomFields and
   * canManageOtherUsersFollowUps. The mutations enforce the same rules.
   *
   * Operation `clients.capabilities.get` (query, stable, contract v1).
   *
   * @example Client capabilities
   * ```ts
   * await moreflow.clients.capabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  capabilitiesGet(
    input?: ClientsContractMap["clients.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.capabilities.get"]['output']>;

  /**
   * Create clients consent event batche.
   *
   * Records consent grants and withdrawals for one or more clients (1 to 500 changes) in the client
   * consent ledger. Each change names the client, the purpose (marketing_email or email_tracking,
   * independent of each other), grant or withdraw, and channel staff_manual: the calling staff
   * member is stored as the recorder, and no evidenceId is taken. Consent given through a form,
   * chatbot, double opt-in, import or the preference center is recorded by that intake itself, with
   * its own evidence, and cannot be recorded here. wordingVersion optionally names the consent text
   * staff referred to. A withdrawal records an event only while consent is granted; a grant records
   * one only when consent is not granted. Repeats return outcome unchanged. Changes apply in order
   * and the batch is atomic: an unknown client fails with NOT_FOUND (recovery: clients.list), an
   * evidenceId with CLIENT_CONSENT_EVIDENCE_ID_NOT_ALLOWED, a change without a user with
   * CLIENT_CONSENT_RECORDER_REQUIRED, each naming the change index, and nothing is recorded.
   * Requires edit permission on every client. A bulk email tracking grant (email_tracking grants for
   * more than one client in one batch) is limited to account owners and admins and fails otherwise
   * with CLIENT_CONSENT_BULK_TRACKING_GRANT_FORBIDDEN (recovery: grant per client, or ask an owner
   * or admin; clients.list reports capabilities.canBulkGrantTracking); each of its grants needs a
   * note with the reason or source, or it fails with
   * CLIENT_CONSENT_BULK_TRACKING_GRANT_NOTE_REQUIRED naming the change index. The note is stored on
   * the event. Withdrawals and single-client grants have no such limit. Events are never deleted; a
   * later withdrawal or grant supersedes them. Each event projects onto the client: marketing_email
   * onto privacyConsent (a withdrawal also clears the double opt-in confirmation), email_tracking
   * onto the tracking consent that campaign sends snapshot.
   *
   * Operation `clients.consent.eventBatches.create` (mutation, beta, contract v2).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own a
   *   target client. Recovery: `clients.editPolicy.get`.
   * - `CLIENT_CONSENT_EVIDENCE_ID_NOT_ALLOWED`: Staff consent changes rest on the recording staff
   *   member and take no evidenceId. Recovery: `clients.consent.eventBatches.create`.
   * - `CLIENT_CONSENT_RECORDER_REQUIRED`: Staff consent changes require a signed-in staff member as
   *   the recorder. Recovery: `clients.consent.eventBatches.create`.
   * - `CLIENT_CONSENT_BULK_TRACKING_GRANT_FORBIDDEN`: Bulk email_tracking grants for more than one
   *   client are limited to account owners and admins. Recovery:
   *   `clients.consent.eventBatches.create`.
   * - `CLIENT_CONSENT_BULK_TRACKING_GRANT_NOTE_REQUIRED`: A bulk email_tracking grant requires a note
   *   on every grant. Recovery: `clients.consent.eventBatches.create`.
   * - `CONFIGURATION_ERROR`: The client consent ledger is not available in this runtime; nothing was
   *   recorded.
   *
   * @example Staff records tracking consent a client gave by phone
   * ```ts
   * await moreflow.clients.consentEventBatchesCreate({
   *   changes: [
   *     {
   *       clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *       purpose: "email_tracking",
   *       action: "grant",
   *       channel: "staff_manual"
   *     }
   *   ]
   * });
   * ```
   *
   * @example Staff records that a client withdrew marketing consent by email
   * ```ts
   * await moreflow.clients.consentEventBatchesCreate({
   *   changes: [
   *     {
   *       clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *       purpose: "marketing_email",
   *       action: "withdraw",
   *       channel: "staff_manual"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  consentEventBatchesCreate(
    input: ClientsContractMap["clients.consent.eventBatches.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.consent.eventBatches.create"]['output']>;

  /**
   * Get clients consent.
   *
   * Returns the consent in force for one client per purpose (marketing_email, email_tracking) with
   * the ledger grant behind it, the consent history newest first (channel, evidence id, wording
   * version, staff note, recorder, actor kind user or agent, time), and whether the caller may
   * record staff consent changes (capabilities.canRecord). legacy_record events were backfilled from
   * consent recorded before the ledger existed. Read-only. Fails with NOT_FOUND for an unknown
   * client (recovery: clients.list).
   *
   * Operation `clients.consent.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIGURATION_ERROR`: The client consent ledger is not available in this runtime; nothing was
   *   read.
   *
   * @example Consent and history of one client
   * ```ts
   * await moreflow.clients.consentGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  consentGet(
    input: ClientsContractMap["clients.consent.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.consent.get"]['output']>;

  /**
   * Create clients contact point.
   *
   * Adds one address of the given kind. The first address of a kind becomes primary; makePrimary:
   * true promotes the new one and keeps the previous primary as a secondary address. `email` /
   * `phoneNumber` on the client always equal the primaries. An email may belong to only one active
   * client: an email saved on another active client fails with CONTACT_POINT_EMAIL_IN_USE naming
   * that client (recovery: clients.get). A phone number may be shared; the result then carries a
   * CONTACT_POINT_PHONE_SHARED warning listing the other clients. Other failures:
   * CONTACT_POINT_ALREADY_ON_CLIENT (the client already has it; use its contactPointId),
   * CONTACT_POINT_INVALID_VALUE, CONTACT_POINT_LIMIT_REACHED, CONFLICT when expectedVersion is
   * stale. Returns the updated client and the saved contactPoint.
   *
   * Operation `clients.contactPoints.create` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client owns the submitted email address. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_INVALID_VALUE`: The submitted address is invalid for its kind. Recovery:
   *   `clients.contactPoints.create`.
   * - `CONTACT_POINT_ALREADY_ON_CLIENT`: The client already has this address saved. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_LIMIT_REACHED`: The per-kind address limit would be exceeded. Recovery:
   *   `clients.contactPoints.delete`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Save a billing email as a secondary address
   * ```ts
   * await moreflow.clients.contactPointsCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   kind: "email",
   *   value: "buchhaltung@nordlicht-consulting.de",
   *   label: "billing"
   * });
   * ```
   *
   * @example Save a mobile number and make it the primary phone
   * ```ts
   * await moreflow.clients.contactPointsCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   kind: "phone",
   *   value: "+491701234567",
   *   label: "mobile",
   *   makePrimary: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contactPointsCreate(
    input: ClientsContractMap["clients.contactPoints.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.contactPoints.create"]['output']>;

  /**
   * Delete clients contact point.
   *
   * Deletes the address identified by contactPointId. Removing a secondary address leaves the
   * primary unchanged. Removing the primary promotes newPrimaryContactPointId when given (it must be
   * another address of the same kind, else CONTACT_POINT_INVALID_NEW_PRIMARY); without it the
   * remaining address of that kind with the lowest position, i.e. the one saved earliest, becomes
   * primary. Removing the last address of a kind clears `email` / `phoneNumber`. Re-add an address
   * with clients.contactPoints.create. Fails with CONTACT_POINT_NOT_FOUND (recovery: clients.get) or
   * CONFLICT when expectedVersion is stale.
   *
   * Operation `clients.contactPoints.delete` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `CONTACT_POINT_NOT_FOUND`: The saved address does not belong to the client. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_INVALID_NEW_PRIMARY`: The replacement primary is not another saved address of the
   *   same kind. Recovery: `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client already owns the email address that would
   *   become this client's primary email. Recovery: `clients.get`.
   *
   * @example Remove an outdated phone number
   * ```ts
   * await moreflow.clients.contactPointsDelete({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   contactPointId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contactPointsDelete(
    input: ClientsContractMap["clients.contactPoints.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.contactPoints.delete"]['output']>;

  /**
   * Update clients contact points primary.
   *
   * Promotes the address identified by contactPointId to the primary of its kind. The previous
   * primary stays saved as a secondary address, and `email` / `phoneNumber` change to the new
   * primary, so sends that use the default address go there. Fails with CONTACT_POINT_NOT_FOUND
   * (recovery: clients.get) or CONFLICT when expectedVersion is stale.
   *
   * Operation `clients.contactPoints.primary.update` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `CONTACT_POINT_NOT_FOUND`: The saved address does not belong to the client. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_INVALID_VALUE`: The submitted address is invalid for its kind. Recovery:
   *   `clients.contactPoints.update`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client already owns the email address that would
   *   become this client's primary email. Recovery: `clients.get`.
   *
   * @example Use a secondary email as the primary
   * ```ts
   * await moreflow.clients.contactPointsPrimaryUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   contactPointId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contactPointsPrimaryUpdate(
    input: ClientsContractMap["clients.contactPoints.primary.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.contactPoints.primary.update"]['output']>;

  /**
   * Update clients contact point.
   *
   * Changes the value and/or label of the address identified by contactPointId (from
   * client.emails[].id / client.phones[].id). The kind and primary status stay the same; correcting
   * the primary also updates `email` / `phoneNumber`. The same rules as clients.contactPoints.create
   * apply: CONTACT_POINT_EMAIL_IN_USE when another active client has the email, a
   * CONTACT_POINT_PHONE_SHARED warning for a shared phone number, CONTACT_POINT_NOT_FOUND (recovery:
   * clients.get), CONTACT_POINT_INVALID_VALUE, CONTACT_POINT_ALREADY_ON_CLIENT, CONFLICT when
   * expectedVersion is stale.
   *
   * Operation `clients.contactPoints.update` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client owns the submitted email address. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_INVALID_VALUE`: The submitted address is invalid for its kind. Recovery:
   *   `clients.contactPoints.update`.
   * - `CONTACT_POINT_ALREADY_ON_CLIENT`: The client already has this address saved. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_NOT_FOUND`: The saved address does not belong to the client. Recovery:
   *   `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Fix a typo in a saved email address
   * ```ts
   * await moreflow.clients.contactPointsUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   contactPointId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43",
   *   value: "lena.fischer@nordlicht-consulting.de"
   * });
   * ```
   *
   * @example Label a saved number as private
   * ```ts
   * await moreflow.clients.contactPointsUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   contactPointId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43",
   *   label: "private"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contactPointsUpdate(
    input: ClientsContractMap["clients.contactPoints.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.contactPoints.update"]['output']>;

  /**
   * Create client.
   *
   * Inserts a new client into the account, records a creation activity, and dispatches
   * client-created effect triggers (automations, notifications). Requires first and last name;
   * email, phone, company, address, status, source, attribution, tag ids, and custom field values
   * are optional. Requires an Idempotency-Key; Flow confirmation follows the effective
   * account/domain autonomy policy, except that an AI agent granting privacyConsent or
   * trackingConsent always needs the person’s confirmation; the consent event records the agent as
   * its actor kind. The created client is returned and can later be archived, so the write is
   * reversible in practice. Run clients.duplicates.matches.list first to avoid duplicate records.
   *
   * Operation `clients.create` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client owns a submitted secondary email. Recovery:
   *   `clients.get`.
   * - `CLIENT_CONSENT_RECORDER_REQUIRED`: Consent fields were sent without a signed-in staff member as
   *   the recorder; nothing was recorded. Send the create without privacyConsent or trackingConsent.
   *   Recovery: `operations.discovery.get`.
   * - `CLIENT_OWNER_NOT_MEMBER`: ownerUserId is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `CONFIGURATION_ERROR`: Consent fields were sent, but the client consent ledger is not available
   *   in this runtime; nothing was read or recorded.
   *
   * @example Create a website lead with company and phone
   * ```ts
   * await moreflow.clients.create({
   *   firstName: "Lena",
   *   lastName: "Fischer",
   *   email: "lena.fischer@example.com",
   *   phoneNumber: "+49 40 1234567",
   *   company: "Nordlicht Consulting GmbH",
   *   status: "lead",
   *   source: "website"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: ClientsContractMap["clients.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.create"]['output']>;

  /**
   * Archive clients custom field.
   *
   * Marks an active custom field definition as archived without deleting existing values stored on
   * clients or deals. Restore it with clients.customFields.unarchive.
   *
   * Operation `clients.customFields.archive` (mutation, beta, contract v2).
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
   * @example Archive a client custom field
   * ```ts
   * await moreflow.clients.customFieldsArchive({
   *   fieldId: "industry",
   *   target: "client"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  customFieldsArchive(
    input: ClientsContractMap["clients.customFields.archive"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFields.archive"]['output']>;

  /**
   * List clients custom fields.
   *
   * Returns the account's custom client field definitions (key, label, type, options) as a
   * cursor-paginated page plus the complete definition set. Pass the returned nextCursor to fetch
   * the next page; an invalid or expired cursor fails with INVALID_CURSOR and a recovery pointer
   * back to the first page.
   *
   * Operation `clients.customFields.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.customFields.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The definition cursor is malformed. Recovery: `clients.customFields.list`.
   *
   * @example First page of custom field definitions
   * ```ts
   * await moreflow.clients.customFieldsList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  customFieldsList(
    input?: ClientsContractMap["clients.customFields.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFields.list"]['output']>;

  /**
   * Unarchive clients custom field.
   *
   * Restores an archived custom field definition to the active set. Fails with CONFLICT if another
   * active field already uses the same name or key.
   *
   * Operation `clients.customFields.unarchive` (mutation, beta, contract v2).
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
   * - `CONFLICT`: An active custom field already uses this name or key. Recovery:
   *   `clients.customFields.archive`.
   *
   * @example Restore an archived client custom field
   * ```ts
   * await moreflow.clients.customFieldsUnarchive({
   *   fieldId: "industry",
   *   target: "client"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  customFieldsUnarchive(
    input: ClientsContractMap["clients.customFields.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFields.unarchive"]['output']>;

  /**
   * Update clients custom field.
   *
   * Replaces the complete account definition set after validating field names, types and options.
   * Requires the server canManageCustomFields capability and preserves the existing definition
   * identifiers. Returns the updated configuration resource.
   *
   * Operation `clients.customFields.update` (mutation, stable, contract v1).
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
   * @example Set one text field
   * ```ts
   * await moreflow.clients.customFieldsUpdate({
   *   definitions: [
   *     {
   *       name: "Industry",
   *       type: "text"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  customFieldsUpdate(
    input: ClientsContractMap["clients.customFields.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFields.update"]['output']>;

  /**
   * Update clients custom field value.
   *
   * Writes exactly one custom-field value; other values of the client stay untouched, so concurrent
   * edits of different fields both persist. Dropdown/select values may be given as option label
   * (value) or optionId and are resolved against the account definition. Null or an empty value
   * clears the field. Pass expectedVersion to fail with CONFLICT (recovery: clients.get) instead of
   * overwriting a concurrent edit. Returns the updated client.
   *
   * Operation `clients.customFieldValues.update` (mutation, beta, contract v2).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own the
   *   client. Recovery: `clients.editPolicy.get`.
   * - `CONFLICT`: The client changed concurrently; read the latest version before retrying. Recovery:
   *   `clients.get`.
   * - `PROVIDER_ERROR`: The write committed but required effect delivery remains pending; read the
   *   client before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Pick a dropdown option by its label
   * ```ts
   * await moreflow.clients.customFieldValuesUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   fieldId: "leadSource",
   *   value: "Website",
   *   expectedVersion: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  customFieldValuesUpdate(
    input: ClientsContractMap["clients.customFieldValues.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFieldValues.update"]['output']>;

  /**
   * Delete client.
   *
   * Moves one client to the trash after verifying expectedVersion matches the stored record, writes
   * an archive activity, and dispatches client-deleted effect triggers. Archived clients move to the
   * trash and are permanently deleted after 30 days (the returned client carries
   * permanentDeletionAt). Until then the client no longer appears in lists or searches unless
   * includeDeleted is set, is listed by clients.list with lifecycle 'trash', and can be restored
   * with clients.restore. Reversible within the trash period, so it runs without a separate approval
   * unless the caller's autonomy policy asks; retrying with the same version after a successful
   * archive is treated as idempotent.
   *
   * Operation `clients.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   *
   * @example Archive a duplicate client record
   * ```ts
   * await moreflow.clients.delete({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   expectedVersion: 4
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  delete(
    input: ClientsContractMap["clients.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.delete"]['output']>;

  /**
   * Get clients detail summary.
   *
   * Composes the client profile with its contract and payment status, the follow-ups visible to the
   * caller, related record counts, and account-level context such as whether debt collection is
   * enabled. Intended as the first read when reasoning about a client; the underlying notes, files,
   * and messages are not returned in full. A trashed (archived) client is still returned with
   * archivedAt, permanentDeletionAt, and capabilities.clientLifecycle.canRestore/canPurge; its
   * client actions report CLIENT_INACTIVE until it is restored with clients.restore.
   *
   * Operation `clients.detailSummary.get` (query, beta, contract v2).
   *
   * @example Summarize a client before a follow-up call
   * ```ts
   * await moreflow.clients.detailSummaryGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  detailSummaryGet(
    input: ClientsContractMap["clients.detailSummary.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.detailSummary.get"]['output']>;

  /**
   * Create clients duplicates dismissal.
   *
   * Records that two clients are not duplicates of each other. The pair is stored once (order does
   * not matter) and then hidden from clients.duplicates.list for every reason. Idempotent:
   * dismissing an already dismissed pair returns created: false. Fails with
   * CLIENT_DUPLICATE_SAME_CLIENT when both ids are equal (recovery: clients.duplicates.list), and
   * NOT_FOUND when either client is missing or trashed (recovery: clients.list). Requires the same
   * edit permission as editing the client.
   *
   * Operation `clients.duplicates.dismissals.create` (mutation, beta, contract v1).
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
   * - `CLIENT_DUPLICATE_SAME_CLIENT`: clientId and otherClientId refer to the same client. Recovery:
   *   `clients.duplicates.list`.
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own one of
   *   the clients. Recovery: `clients.editPolicy.get`.
   * - `CONFIGURATION_ERROR`: Client duplicate detection is not available in this runtime.
   *
   * @example Dismiss a pair of clients that share a company contact
   * ```ts
   * await moreflow.clients.duplicatesDismissalsCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   otherClientId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  duplicatesDismissalsCreate(
    input: ClientsContractMap["clients.duplicates.dismissals.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.duplicates.dismissals.create"]['output']>;

  /**
   * List clients duplicates.
   *
   * Lists likely duplicate clients of the account as groups, one page at a time. A group matches
   * when its clients share a normalized email (primary or any saved address), the same phone number
   * (any saved phone), or the same first and last name plus the same company. Each group carries its
   * reason and two or more clients (id, names, primary email and phone, company, createdAt). Clients
   * that are archived, trashed or purged never appear. Pairs recorded with
   * clients.duplicates.dismissals.create are hidden; a client dismissed against every other member
   * of a group is dropped from it, and a group left with fewer than two clients disappears. Page
   * with cursor / page.nextCursor; limit defaults to 20 groups (max 50). Read-only. Time budget: the
   * first page must return within 1500 ms on the MPU West Development data volume (about 20k
   * clients), measured by the real-Postgres test in
   * backend/repositories/client-duplicates/postgres-repository.test.ts. An invalid cursor fails with
   * INVALID_CURSOR (recovery: clients.duplicates.list without cursor).
   *
   * Operation `clients.duplicates.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("clients.duplicates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The duplicate group cursor is malformed. Recovery: `clients.duplicates.list`.
   * - `CONFIGURATION_ERROR`: Client duplicate detection is not available in this runtime.
   *
   * @example First page of likely duplicates
   * ```ts
   * await moreflow.clients.duplicatesList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  duplicatesList(
    input?: ClientsContractMap["clients.duplicates.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.duplicates.list"]['output']>;

  /**
   * List clients duplicates matches.
   *
   * Pre-create duplicate check. Searches active clients by the supplied email, phone number (against
   * every saved address, not only primaries), and first/last name and returns matching candidates
   * with the field that matched and, for email/phone, the saved address that matched (matchedValue),
   * so a caller can decide whether to update an existing client instead of creating a new one. Pages
   * with limit and cursor like every list (default 20). Read-only; no client is created or changed.
   *
   * Operation `clients.duplicates.matches.list` (query, stable, contract v2).
   * Cursor-paginated: `iterate("clients.duplicates.matches.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `clients.duplicates.matches.list`.
   *
   * @example Check a new inbound lead for an existing record
   * ```ts
   * await moreflow.clients.duplicatesMatchesList({
   *   firstName: "Lena",
   *   lastName: "Fischer",
   *   email: "lena.fischer@example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  duplicatesMatchesList(
    input?: ClientsContractMap["clients.duplicates.matches.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.duplicates.matches.list"]['output']>;

  /**
   * Read client edit policy.
   *
   * Returns clientEditPolicy: 'open' (default; every member edits every client, the owner is
   * informational) or 'edit_own' (members other than owners and admins may edit, delete and assign
   * only clients they own or unassigned clients). capabilities.canManage is true for owners and
   * admins. Read-only.
   *
   * Operation `clients.editPolicy.get` (query, stable, contract v1).
   *
   * @example Read the client edit policy
   * ```ts
   * await moreflow.clients.editPolicyGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  editPolicyGet(
    input?: ClientsContractMap["clients.editPolicy.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.editPolicy.get"]['output']>;

  /**
   * Update clients edit policy.
   *
   * Stores clientEditPolicy: 'open' (every member edits every client) or 'edit_own' (members other
   * than owners and admins edit, delete and assign only their own or unassigned clients). Requires
   * capabilities.canManage from clients.editPolicy.get; other members get FORBIDDEN. Takes effect
   * for the next client write.
   *
   * Operation `clients.editPolicy.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Restrict editing to own clients
   * ```ts
   * await moreflow.clients.editPolicyUpdate({
   *   clientEditPolicy: "edit_own"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  editPolicyUpdate(
    input: ClientsContractMap["clients.editPolicy.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.editPolicy.update"]['output']>;

  /**
   * Complete clients follow up.
   *
   * Sets the follow-up to completed with the caller as completing user and a completion timestamp,
   * removing it from upcoming lists. Address it by followUpId, or with target { clientId, select:
   * "newest_open" } to complete the newest open follow-up of that client that the caller can see; a
   * client without one fails with NO_OPEN_FOLLOW_UP and a recovery to clients.followUps.create.
   * Requires the caller’s complete capability on that follow-up. For a repeating follow-up the next
   * occurrence is created in the same step, and none is created once the repeat rule has ended; find
   * it with clients.followUps.list. Concurrent completions of the same occurrence create only one
   * next occurrence. Writes an activity entry and returns the completed follow-up; reopen it with
   * clients.followUps.update and completed false.
   *
   * Operation `clients.followUps.complete` (mutation, stable, contract v1).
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
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued or the
   *   sales cadence task it stands for could not be completed; read the record before retrying.
   *   Recovery: `clients.followUps.list`.
   *
   * @example Close a follow-up after the call happened
   * ```ts
   * await moreflow.clients.followUpsComplete({
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsComplete(
    input?: ClientsContractMap["clients.followUps.complete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.complete"]['output']>;

  /**
   * Create clients follow up.
   *
   * Creates a follow-up on the given client with a due timestamp (followUpAt), an optional note, a
   * visibility (private, assigned, or global), and optional assignee user ids that must belong to
   * the account. Records a client activity entry and returns the follow-up with resolved user
   * records. Reversible: the follow-up can later be completed, removed, or restored.
   *
   * Operation `clients.followUps.create` (mutation, stable, contract v1).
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
   * - `SOURCE_NOTE_NOT_FOUND`: The source note is deleted, foreign, or belongs to another client.
   *   Recovery: `clients.notes.list`.
   * - `DEAL_NOT_FOUND`: dealId does not name a deal of this account. Recovery: `deals.list`.
   * - `DEAL_CLIENT_MISMATCH`: dealId belongs to a different client than this record; pass a deal of
   *   the same client. Recovery: `deals.list`.
   * - `REPEAT_END_BEFORE_START`: The repeat rule ends (untilDate) before the local date of the first
   *   occurrence. Recovery: `clients.followUps.create`.
   *
   * @example Schedule a call-back for next week and assign a colleague
   * ```ts
   * await moreflow.clients.followUpsCreate({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   followUpAt: "2026-09-14T09:30:00.000Z",
   *   note: "Call back about the extended support offer.",
   *   visibility: "assigned",
   *   assignedToUserIds: [
   *     "a1d2c3b4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsCreate(
    input: ClientsContractMap["clients.followUps.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.create"]['output']>;

  /**
   * Delete clients follow up.
   *
   * Marks the follow-up as deleted and records who deleted it; the row is kept so
   * clients.followUps.restore can undo the removal. Requires the caller’s delete capability on that
   * follow-up. Writes an activity entry and returns the follow-up in its deleted state.
   *
   * Operation `clients.followUps.delete` (mutation, stable, contract v1).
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
   * @example Remove a follow-up that was created by mistake
   * ```ts
   * await moreflow.clients.followUpsDelete({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsDelete(
    input: ClientsContractMap["clients.followUps.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.delete"]['output']>;

  /**
   * List clients follow ups due.
   *
   * Returns the open follow-ups the caller can see in one due bucket (overdue, today, tomorrow,
   * later), plus the count of every bucket under the same filters. Narrow with assignedToUserId
   * (assigned to that user, or unassigned and created by them; pass your own id for “my
   * follow-ups”), types, priorities and clientId. sort due (default) lists oldest due first; sort
   * priority lists high, normal, then low, each oldest due first. Days start in timeZone, defaulting
   * to the account time zone. Follow-ups of archived or deleted clients are excluded. Page with
   * page.nextCursor; a cursor only continues the bucket it came from.
   *
   * Operation `clients.followUps.due.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("clients.followUps.due.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The due follow-up cursor is malformed or belongs to another bucket. Recovery:
   *   `clients.followUps.due.list`.
   *
   * @example Show overdue follow-ups
   * ```ts
   * await moreflow.clients.followUpsDueList({
   *   bucket: "overdue",
   *   limit: 25
   * });
   * ```
   *
   * @example Show my high-priority calls due today
   * ```ts
   * await moreflow.clients.followUpsDueList({
   *   bucket: "today",
   *   assignedToUserId: "2d4f6a8c-1b3e-4c5d-9e7f-0a1b2c3d4e5f",
   *   types: [
   *     "call"
   *   ],
   *   priorities: [
   *     "high"
   *   ],
   *   orderBy: "priority asc"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsDueList(
    input: ClientsContractMap["clients.followUps.due.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.due.list"]['output']>;

  /**
   * Import clients follow ups.
   *
   * Creates the same follow-up request for up to 100 selected clients. Missing or stale client ids
   * fail only their own outcome; successful follow-ups are retained and are not repeated when the
   * same idempotency key is retried.
   *
   * Operation `clients.followUps.import` (mutation, stable, contract v1).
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
   * - `REPEAT_END_BEFORE_START`: The repeat rule ends (untilDate) before the local date of the first
   *   occurrence. Recovery: `clients.followUps.import`.
   *
   * @example Schedule the same follow-up for two selected clients
   * ```ts
   * await moreflow.clients.followUpsImport({
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *     "4f0b7c2e-6d3a-4b9f-8c1e-0a2d3f4b5c6e"
   *   ],
   *   followUpAt: "2026-09-14T09:30:00.000Z",
   *   note: "Call back about the extended support offer.",
   *   visibility: "assigned"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsImport(
    input: ClientsContractMap["clients.followUps.import"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.import"]['output']>;

  /**
   * List clients follow ups.
   *
   * Returns follow-ups the caller is allowed to see (private, assigned, or global visibility rules
   * apply), each with resolved creator and assignee user records, per-item capabilities and its
   * client summary (null if the client is gone). With clientId: that client’s follow-ups. dealId
   * narrows to follow-ups linked to that deal, with or without clientId. Without clientId: the
   * account’s follow-ups of active clients, ordered by due time. assignedToUserId narrows to one
   * member’s follow-ups (owners and administrators may inspect any member, including their private
   * follow-ups, to reassign them with clients.followUps.manager.transferOwnership; other members
   * only their own id). status open or completed narrows by completion, followUpStartAt to
   * follow-ups due on or after that day (UTC), followUpEndAt to follow-ups due before that instant;
   * pass status open and followUpStartAt now for the upcoming follow-ups. includeDeleted adds
   * soft-deleted follow-ups that can still be restored. Whether the caller may manage other members’
   * follow-ups: clients.capabilities.get.
   *
   * Operation `clients.followUps.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.followUps.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The follow-up cursor is malformed. Recovery: `clients.followUps.list`.
   *
   * @example Review the follow-up history of a client
   * ```ts
   * await moreflow.clients.followUpsList({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   * });
   * ```
   *
   * @example Show the next ten upcoming follow-ups
   * ```ts
   * await moreflow.clients.followUpsList({
   *   status: "open",
   *   followUpStartAt: "2026-09-14T06:00:00.000Z",
   *   limit: 10
   * });
   * ```
   *
   * @example Inspect the open follow-ups of a departing colleague
   * ```ts
   * await moreflow.clients.followUpsList({
   *   assignedToUserId: "a1d2c3b4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
   *   status: "open"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsList(
    input?: ClientsContractMap["clients.followUps.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.list"]['output']>;

  /**
   * Transfer clients follow ups manager ownership.
   *
   * Transfers or shares follow-ups selected by follow-up id or client id between active users in the
   * same account. The operation returns per-client outcomes and requires manager capability when
   * changing another user’s ownership.
   *
   * Operation `clients.followUps.manager.transferOwnership` (mutation, stable, contract v1).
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
   * @example Transfer selected client follow-ups to a colleague
   * ```ts
   * await moreflow.clients.followUpsManagerTransferOwnership({
   *   fromUserId: "a1d2c3b4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
   *   toUserId: "b2e3d4c5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   *   ],
   *   mode: "transfer"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsManagerTransferOwnership(
    input: ClientsContractMap["clients.followUps.manager.transferOwnership"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.manager.transferOwnership"]['output']>;

  /**
   * Update clients follow ups occurrence.
   *
   * Marks the current occurrence of a repeating follow-up as skipped: it is completed with skipped
   * set, so it leaves upcoming lists without counting as done. The next occurrence of the series is
   * created in the same step; none is created once the repeat rule has ended, and
   * clients.followUps.list shows it. Fails with FOLLOW_UP_NOT_REPEATING for a one-off follow-up (use
   * clients.followUps.complete) and with FOLLOW_UP_ALREADY_COMPLETED for an occurrence that is
   * already completed or skipped; a retry with the same idempotency key replays the first result.
   * Requires the caller’s complete capability on that follow-up.
   *
   * Operation `clients.followUps.occurrences.update` (mutation, stable, contract v1).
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
   * - `FOLLOW_UP_NOT_REPEATING`: The follow-up has no repeat rule, so it has no occurrence to skip.
   *   Recovery: `clients.followUps.complete`.
   * - `FOLLOW_UP_ALREADY_COMPLETED`: This occurrence was already completed or skipped; the series
   *   continues from its next occurrence. Recovery: `clients.followUps.list`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.followUps.list`.
   *
   * @example Skip this week’s recurring call
   * ```ts
   * await moreflow.clients.followUpsOccurrencesUpdate({
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a",
   *   status: "skipped"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsOccurrencesUpdate(
    input: ClientsContractMap["clients.followUps.occurrences.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.occurrences.update"]['output']>;

  /**
   * List clients follow ups owner counts.
   *
   * Returns every account user with their role, the number of open follow-ups they own, and the
   * total including completed ones, counting only follow-ups the caller is allowed to see. Useful to
   * pick source and target users before transferring ownership. Whether the caller may manage other
   * users’ follow-ups: clients.capabilities.get.
   *
   * Operation `clients.followUps.ownerCounts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.followUps.ownerCounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The owner-count cursor is malformed. Recovery:
   *   `clients.followUps.ownerCounts.list`.
   *
   * @example See who owns how many open follow-ups
   * ```ts
   * await moreflow.clients.followUpsOwnerCountsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsOwnerCountsList(
    input?: ClientsContractMap["clients.followUps.ownerCounts.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.ownerCounts.list"]['output']>;

  /**
   * Restore clients follow up.
   *
   * Clears the deleted flag on a follow-up removed via clients.followUps.delete so it appears in
   * client and upcoming lists again. Requires the caller’s restore capability on that follow-up.
   * Writes an activity entry and returns the restored follow-up.
   *
   * Operation `clients.followUps.restore` (mutation, stable, contract v1).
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
   * @example Undo an accidental removal
   * ```ts
   * await moreflow.clients.followUpsRestore({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsRestore(
    input: ClientsContractMap["clients.followUps.restore"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.restore"]['output']>;

  /**
   * Update clients follow up.
   *
   * Applies a partial update to a follow-up: new due time (followUpAt), note, visibility, assignee
   * list, or the completed / deleted flags. Only the fields provided change; switching visibility
   * away from assigned clears assignees unless a new list is given. Each requested change is
   * authorized against the caller’s edit, complete, delete, or restore capability on that follow-up.
   * Writes an activity entry and returns the updated follow-up; the change is reversible by a
   * further update.
   *
   * Operation `clients.followUps.update` (mutation, stable, contract v1).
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
   * - `RECURRING_FOLLOW_UP_REQUIRES_COMPLETE`: A repeating open occurrence was marked completed
   *   through update; it must be completed with clients.followUps.complete so the next occurrence is
   *   created. Recovery: `clients.followUps.complete`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `DEAL_NOT_FOUND`: dealId does not name a deal of this account. Recovery: `deals.list`.
   * - `DEAL_CLIENT_MISMATCH`: dealId belongs to a different client than this record; pass a deal of
   *   the same client. Recovery: `deals.list`.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued or the
   *   sales cadence task it stands for could not be completed; read the record before retrying.
   *   Recovery: `clients.followUps.list`.
   * - `REPEAT_END_BEFORE_START`: The repeat rule ends (untilDate) before the local date of the first
   *   occurrence. Recovery: `clients.followUps.update`.
   *
   * @example Postpone a follow-up by a week and update the note
   * ```ts
   * await moreflow.clients.followUpsUpdate({
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a",
   *   followUpAt: "2026-09-21T09:30:00.000Z",
   *   note: "Client asked to talk after the board meeting."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsUpdate(
    input?: ClientsContractMap["clients.followUps.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.update"]['output']>;

  /**
   * Get client.
   *
   * Returns the complete client record (contact details, address, pipeline status, source and
   * attribution, tags, custom field values, version). Fails with NOT_FOUND when no active client
   * with that id exists in the account. Notes, files, messages, and activity history are served by
   * their own operations.
   *
   * Operation `clients.get` (query, stable, contract v1).
   *
   * @example Open a client profile
   * ```ts
   * await moreflow.clients.get({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: ClientsContractMap["clients.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.get"]['output']>;

  /**
   * Create clients import document attachment.
   *
   * Accepts a staged ZIP containing mapping.csv with file_path and client_email columns, or
   * retrieves supported file attachments from the source CRM. Documents are attached to matched
   * clients and recorded in the import receipt so the import can be reverted.
   *
   * Operation `clients.import.documentAttachments.create` (mutation, beta, contract v1).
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
   * - `FIELD_MISMATCH`: The mapping.csv inside the ZIP archive has a mismatched column count.
   *   Recovery: `operations.discovery.get`.
   * - `IMPORT_ALREADY_REVERTED`: The import job has already been reverted. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_DOCUMENTS_TOO_LARGE`: Total size of documents exceeds the per-import limit. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_DOCUMENT_TOO_LARGE`: An individual document exceeds the maximum file size. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_FILE_SOURCE_NOT_CONFIGURED`: The durable import file reader is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_JOB_NOT_FINISHED`: The import job is still running. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_TOO_MANY_DOCUMENTS`: The import exceeds the maximum number of documents. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_TOO_MANY_ROWS`: The import has too many rows to retrieve connector documents in one run.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_IMPORT_FILE`: The ZIP archive or mapping.csv could not be read or parsed. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_INPUT`: Choose a ZIP archive or connector documents, not both. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_QUOTE`: The mapping.csv inside the ZIP archive contains malformed quotes. Recovery:
   *   `operations.discovery.get`.
   * - `UNSUPPORTED_OPERATION`: The import source or connector does not support document attachments.
   *   Recovery: `operations.discovery.get`.
   * - `UNTERMINATED_QUOTE`: The mapping.csv inside the ZIP archive has an unterminated quoted field.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Attach documents from a staged ZIP archive
   * ```ts
   * await moreflow.clients.importDocumentAttachmentsCreate({
   *   jobId: "9b2e4f7a-3c1d-4e8b-a6f5-0d7c2b9e4a13",
   *   fileRef: "4e7a1c3b-8d2f-4b9e-95a6-1f3c7d0e2b58",
   *   source: "zip"
   * });
   * ```
   *
   * @example Pull attachments from the source CRM
   * ```ts
   * await moreflow.clients.importDocumentAttachmentsCreate({
   *   jobId: "9b2e4f7a-3c1d-4e8b-a6f5-0d7c2b9e4a13",
   *   source: "connector"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  importDocumentAttachmentsCreate(
    input: ClientsContractMap["clients.import.documentAttachments.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.documentAttachments.create"]['output']>;

  /**
   * Get clients import job.
   *
   * Returns the most recent client import jobs with source, lifecycle status,
   * created/updated/skipped/invalid/failed counts, and revert state. Use a job id with
   * clients.import.rows.get, clients.import.rowExports.get, or clients.import.reverts.create.
   *
   * Operation `clients.import.jobs.get` (query, beta, contract v2).
   * Cursor-paginated: `iterate("clients.import.jobs.get", input)` walks every page.
   *
   * @example Import history
   * ```ts
   * await moreflow.clients.importJobsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  importJobsGet(
    input?: ClientsContractMap["clients.import.jobs.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.jobs.get"]['output']>;

  /**
   * Create clients import revert.
   *
   * Reverts a completed, failed, or cancelled import job using its per-row ledger. Created clients
   * are archived, imported deals, notes, and documents are removed, and updated clients get exactly
   * the changed fields restored. Consent the import granted (marketing email, email tracking) is
   * withdrawn on the import channel with the same job:row evidence for every imported or matched
   * client, including rows that changed nothing, but only while that grant is still the latest
   * consent event of the client for the purpose; later grants from forms, the chatbot, double
   * opt-in, or staff stay in force. When a created client gained activity since the import
   * (follow-ups, offers, contracts, invoices, payments, messages, calls, meetings, files, or records
   * from another import) or an updated client was edited afterwards, the revert is refused with
   * IMPORT_REVERT_BLOCKED listing those records; pass force: true to revert anyway. When an email
   * the import replaced now belongs to another active client, the revert is refused with
   * IMPORT_REVERT_EMAIL_IN_USE (force does not override it): change or archive that client first.
   * Repeating a finished revert returns the same result.
   *
   * Operation `clients.import.reverts.create` (mutation, beta, contract v2).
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
   * - `IMPORT_JOB_NOT_FINISHED`: The import job is still running. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_NOTHING_TO_REVERT`: The import job created or updated no records to revert. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_REVERT_BLOCKED`: Imported clients gained activity or were edited after import; pass
   *   force: true to override. Recovery: `operations.discovery.get`.
   * - `IMPORT_REVERT_CONSENT_REFUSED`: Withdrawing import-granted consent was refused. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_REVERT_EMAIL_IN_USE`: An email replaced by the import now belongs to another active
   *   client. Recovery: `operations.discovery.get`.
   * - `IMPORT_REVERT_IN_PROGRESS`: Another revert of this import job is already in progress. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_REVERT_UNAVAILABLE`: The import job has no receipt ledger available for reverting.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Undo an import
   * ```ts
   * await moreflow.clients.importRevertsCreate({
   *   jobId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  importRevertsCreate(
    input: ClientsContractMap["clients.import.reverts.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.reverts.create"]['output']>;

  /**
   * Get clients import row export.
   *
   * Builds an RFC 4180 CSV of an import job receipt: the original source columns of each selected
   * row followed by moreflow_row, moreflow_record_type, moreflow_record_index, moreflow_outcome,
   * moreflow_reason_code, and moreflow_reason. The record index distinguishes multiple deals or
   * notes imported from one client row. Defaults to skipped, invalid, and failed rows so the file
   * can be corrected and imported again with the same mapping. Formula-like cells are neutralized.
   *
   * Operation `clients.import.rowExports.get` (query, beta, contract v2).
   *
   * @example Download skipped and invalid rows
   * ```ts
   * await moreflow.clients.importRowExportsGet({
   *   jobId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  importRowExportsGet(
    input: ClientsContractMap["clients.import.rowExports.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.rowExports.get"]['output']>;

  /**
   * Get clients import row.
   *
   * Returns what happened to each source row of an import job listed by clients.import.jobs.get:
   * created, updated, skipped, invalid, or failed, with a reason code, the written or matched record
   * id, and the original source values for rows that were not imported. Paginate with cursor/limit;
   * totals come back with every page.
   *
   * Operation `clients.import.rows.get` (query, beta, contract v2).
   * Cursor-paginated: `iterate("clients.import.rows.get", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The pagination cursor is not a valid non-negative integer offset. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Rows that were not imported
   * ```ts
   * await moreflow.clients.importRowsGet({
   *   jobId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b",
   *   outcomes: [
   *     "skipped",
   *     "invalid",
   *     "failed"
   *   ],
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  importRowsGet(
    input: ClientsContractMap["clients.import.rows.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.rows.get"]['output']>;

  /**
   * Read inbound lead assignment.
   *
   * Returns mode: 'none' (new inbound clients stay unassigned), 'fixed' (fixedUserId owns them) or
   * 'round_robin' (memberUserIds take turns). candidates lists the active members a rule can name.
   * sla holds the unclaimed-lead SLA escalation settings. Only clients created by those sources are
   * affected. Read-only.
   *
   * Operation `clients.inboundAssignment.get` (query, stable, contract v1).
   *
   * @example Read the inbound assignment rule
   * ```ts
   * await moreflow.clients.inboundAssignmentGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  inboundAssignmentGet(
    input?: ClientsContractMap["clients.inboundAssignment.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.inboundAssignment.get"]['output']>;

  /**
   * Update clients inbound assignment.
   *
   * Stores mode 'none', 'fixed' (fixedUserId, an active member) or 'round_robin' (memberUserIds,
   * active members). Every chosen member must be active, otherwise CLIENT_OWNER_NOT_MEMBER. Applies
   * to clients created after the change; existing clients and matched duplicates are untouched. The
   * optional sla object sets the unclaimed-lead SLA: owned inbound leads nobody touched within
   * sla.timeoutMinutes (optionally counted inside working hours only) are reassigned to the next
   * eligible member or their owner is reminded, once per lead.
   *
   * Operation `clients.inboundAssignment.update` (mutation, stable, contract v1).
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
   * - `INBOUND_ASSIGNMENT_INVALID`: The mode is missing its required fixedUserId or memberUserIds, or
   *   the lead SLA settings are inconsistent (working hours end before they start, no working day,
   *   unknown time zone). Recovery: `clients.inboundAssignment.get`.
   * - `CLIENT_OWNER_NOT_MEMBER`: A chosen fixed or round-robin member is not an active member of the
   *   account. Recovery: `users.memberships.list`.
   *
   * @example Round-robin among two members
   * ```ts
   * await moreflow.clients.inboundAssignmentUpdate({
   *   mode: "round_robin",
   *   memberUserIds: [
   *     "4b7e2d91-3c6a-4f85-9d1e-7a2c5b8f0e34",
   *     "9e1c6a3f-5d28-4b7e-a0f4-2c8d6b1e9a57"
   *   ]
   * });
   * ```
   *
   * @example Reassign leads untouched for 30 working minutes
   * ```ts
   * await moreflow.clients.inboundAssignmentUpdate({
   *   mode: "round_robin",
   *   memberUserIds: [
   *     "4b7e2d91-3c6a-4f85-9d1e-7a2c5b8f0e34",
   *     "9e1c6a3f-5d28-4b7e-a0f4-2c8d6b1e9a57"
   *   ],
   *   sla: {
   *     enabled: true,
   *     timeoutMinutes: 30,
   *     action: "reassign_next",
   *     respectWorkingHours: true,
   *     workingHoursStart: "09:00",
   *     workingHoursEnd: "18:00",
   *     workingDays: [
   *       1,
   *       2,
   *       3,
   *       4,
   *       5
   *     ],
   *     timeZone: null
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  inboundAssignmentUpdate(
    input: ClientsContractMap["clients.inboundAssignment.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.inboundAssignment.update"]['output']>;

  /**
   * Create clients lifecycle block.
   *
   * Atomically sets the client lifecycle to blocked, stores the selected block reason, and records
   * the lifecycle update. Supply the current expectedVersion from the client record; a stale version
   * fails with a conflict. Blocked clients are ineligible for supported commercial email and SMS
   * delivery until clients.lifecycle.blocks.delete restores their prior eligible status.
   *
   * Operation `clients.lifecycle.blocks.create` (mutation, beta, contract v2).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own the
   *   client. Recovery: `clients.editPolicy.get`.
   * - `CONFLICT`: The client changed concurrently; read the latest version before retrying. Recovery:
   *   `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The block is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Block a client because the contact data is invalid
   * ```ts
   * await moreflow.clients.lifecycleBlocksCreate({
   *   clientId: "62000000-0000-4000-8000-000000000101",
   *   expectedVersion: 3,
   *   reason: "invalid_contact_data"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  lifecycleBlocksCreate(
    input: ClientsContractMap["clients.lifecycle.blocks.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.lifecycle.blocks.create"]['output']>;

  /**
   * Delete clients lifecycle block.
   *
   * Clears the block state and reason for one client, restoring its prior lifecycle status when that
   * status remains valid; otherwise the client returns to lead. Supply the current expectedVersion
   * from the client record. A stale version fails with a conflict.
   *
   * Operation `clients.lifecycle.blocks.delete` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The client changed concurrently; read the latest version before retrying. Recovery:
   *   `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The unblock is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Unblock a client after reviewing the record
   * ```ts
   * await moreflow.clients.lifecycleBlocksDelete({
   *   clientId: "62000000-0000-4000-8000-000000000101",
   *   expectedVersion: 4
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  lifecycleBlocksDelete(
    input: ClientsContractMap["clients.lifecycle.blocks.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.lifecycle.blocks.delete"]['output']>;

  /**
   * List clients.
   *
   * Returns a cursor-paginated page of client profile rows as {items, nextCursor}. The public input
   * accepts query text, status, an opaque cursor, and a limit from 1 to 100 (default 25). Query text
   * without orderBy, status, filters, tagIds or ids ranks by relevance (the client lookup): it
   * matches name, reversed name, email, phone and company with accent and phone normalization and
   * the buyer VAT ID or buyer reference (Leitweg-ID) exactly, and with include: ['match'] each
   * item's match carries its score and matchedFields (match is null without that include token);
   * every other combination filters by indexed substring match and returns match null. lifecycle:
   * 'trash' lists archived clients instead, oldest first, each with permanentDeletionAt (30 days
   * after archiving); restore them with clients.restore before that date. Sales notes, files,
   * messages, and activity history are not included; use clients.get or the dedicated note/file
   * operations for those.
   *
   * Operation `clients.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is invalid for the requested lifecycle or mode (a relevance-ranked
   *   page cursor only continues relevance pages). Recovery: `clients.list`.
   * - `CLIENT_OWNER_FILTER_INVALID`: An owner filter value is not an active member id, "me" or
   *   "unassigned". Recovery: `users.memberships.list`.
   *
   * @example Open leads tagged for the autumn campaign, newest first
   * ```ts
   * await moreflow.clients.list({
   *   query: "autumn campaign",
   *   status: "lead",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: ClientsContractMap["clients.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.list"]['output']>;

  /**
   * Get clients merge preview.
   *
   * Read-only. Loads the kept client and up to 10 clients to merge into it, returns them side by
   * side (scalar fields, custom field values, contact points, tags), the default field values a
   * merge would keep (the kept value, with an empty kept value filled from the first merged client
   * that has one), and the number of records per kind that would move. Fails with
   * CLIENT_MERGE_SAME_CLIENT, CLIENT_MERGE_DUPLICATE_CLIENT, NOT_FOUND or
   * CLIENT_MERGE_CLIENT_ARCHIVED. Run clients.merges.create with the same ids to perform it.
   *
   * Operation `clients.mergePreviews.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CLIENT_MERGE_SAME_CLIENT`: keepClientId is also listed in mergeClientIds. Recovery:
   *   `clients.mergePreviews.get`.
   * - `CLIENT_MERGE_DUPLICATE_CLIENT`: mergeClientIds contains the same client id more than once.
   *   Recovery: `clients.mergePreviews.get`.
   * - `CLIENT_MERGE_CLIENT_ARCHIVED`: One of the clients is in the trash and must be restored before
   *   merging. Recovery: `clients.restore`.
   * - `CONFIGURATION_ERROR`: Client merge is not available in this runtime.
   *
   * @example Preview merging one duplicate into the kept client
   * ```ts
   * await moreflow.clients.mergePreviewsGet({
   *   keepClientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   mergeClientIds: [
   *     "2c6f8b10-7d4e-4a1f-9b3c-5e8d2a7f0c11"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mergePreviewsGet(
    input: ClientsContractMap["clients.mergePreviews.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.mergePreviews.get"]['output']>;

  /**
   * Create clients merge.
   *
   * Merges up to 10 clients (mergeClientIds) into keepClientId in one transaction. Every record
   * referencing a merged client (notes, follow-ups, deals, meetings, activities, files,
   * conversations and messages, offers, contracts, invoices, payments, form entries, consents and
   * every other client reference) moves to the kept client. Contact points and tags are unioned;
   * scalar and custom fields keep the kept value unless fieldChoices or customFieldChoices names
   * another client, and an empty kept value is filled from the first merged client that has one. The
   * chosen email or phone number becomes the kept client primary. Merged clients move to the trash
   * with mergedInto set to the kept client, leave every list and duplicate check, and are deleted
   * after 30 days unless restored. Records an activity on the kept client and emits client.merged.
   * Requires edit access to the kept client and delete access to each merged client. Always requires
   * confirmation.
   *
   * Operation `clients.merges.create` (mutation, beta, contract v2).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy does not allow editing the kept client or
   *   deleting a merged client. Recovery: `clients.editPolicy.get`.
   * - `CLIENT_MERGE_SAME_CLIENT`: keepClientId is also listed in mergeClientIds. Recovery:
   *   `clients.mergePreviews.get`.
   * - `CLIENT_MERGE_DUPLICATE_CLIENT`: mergeClientIds contains the same client id more than once.
   *   Recovery: `clients.mergePreviews.get`.
   * - `CLIENT_MERGE_CLIENT_ARCHIVED`: One of the clients is in the trash and must be restored before
   *   merging. Recovery: `clients.restore`.
   * - `CLIENT_MERGE_FIELD_CHOICE_INVALID`: A field choice does not name one of the merge participants
   *   or a mergeable field. Recovery: `clients.mergePreviews.get`.
   * - `CONFIGURATION_ERROR`: Client merge is not available in this runtime.
   *
   * @example Merge one duplicate and keep the newer phone number
   * ```ts
   * await moreflow.clients.mergesCreate({
   *   keepClientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   mergeClientIds: [
   *     "2c6f8b10-7d4e-4a1f-9b3c-5e8d2a7f0c11"
   *   ],
   *   fieldChoices: {
   *     phoneNumber: "2c6f8b10-7d4e-4a1f-9b3c-5e8d2a7f0c11"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  mergesCreate(
    input: ClientsContractMap["clients.merges.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.merges.create"]['output']>;

  /**
   * Batch get clients notes.
   *
   * Loads the most recent notes, including their full content, for every client id in clientIds (1
   * to 100) and returns them grouped per client with a per-client truncation flag. limitPerClient
   * caps how many notes each client contributes (max 50). Use it for cross-client analysis instead
   * of calling clients.notes.list once per client.
   *
   * Operation `clients.notes.batchGet` (query, beta, contract v2).
   *
   * @example Notes for three accounts under review
   * ```ts
   * await moreflow.clients.notesBatchGet({
   *   clientIds: [
   *     "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *     "8e2d5c17-4a6b-4c9d-b3e1-9f0a1b2c3d4e",
   *     "b5c7d9e1-2f3a-4b6c-8d0e-1f2a3b4c5d6e"
   *   ],
   *   limitPerClient: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notesBatchGet(
    input: ClientsContractMap["clients.notes.batchGet"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.batchGet"]['output']>;

  /**
   * Create clients note.
   *
   * Stores a new note with content (and optional title, preview, and mentioned user ids) on the
   * given client, records a client activity, and notifies mentioned team members. An optional dealId
   * links the note to a deal of that same client (DEAL_NOT_FOUND or DEAL_CLIENT_MISMATCH otherwise).
   * Requires an idempotency key; replaying the same key returns the original note. The note can
   * later be edited with clients.notes.update or soft-deleted with clients.notes.delete.
   *
   * Operation `clients.notes.create` (mutation, stable, contract v1).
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
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `DEAL_NOT_FOUND`: dealId does not name a deal of this account. Recovery: `deals.list`.
   * - `DEAL_CLIENT_MISMATCH`: dealId belongs to a different client than this record; pass a deal of
   *   the same client. Recovery: `deals.list`.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.notes.list`.
   *
   * @example Log a discovery-call summary
   * ```ts
   * await moreflow.clients.notesCreate({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   title: "Discovery call 14 Sep",
   *   content: "Spoke with Lena Fischer (Nordlicht Consulting GmbH). Budget approved for Q4, wants a proposal for the onboarding package by 25 Sep."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notesCreate(
    input: ClientsContractMap["clients.notes.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.create"]['output']>;

  /**
   * Delete clients note.
   *
   * Soft-deletes a note: it is marked deleted (isDeleted and deletedAt are set) so it leaves note
   * lists and the timeline, the row is kept, a delete activity is logged, and downstream
   * integrations are notified. This is a reversible write under the default confirmation policy, so
   * it needs no always-on confirmation step. Restore it by calling clients.notes.update with the
   * same noteId and isDeleted false. Fails with NOT_FOUND when the note does not belong to the
   * account. The input has no idempotencyKey field, so send an Idempotency-Key header (over MCP,
   * pass the MCP write tool idempotencyKey argument); a retry with the same key replays the stored
   * result with Idempotency-Replayed: true, and reusing the key for a different request returns 409
   * IDEMPOTENCY_CONFLICT.
   *
   * Operation `clients.notes.delete` (mutation, stable, contract v1).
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
   * @example Remove a duplicate note
   * ```ts
   * await moreflow.clients.notesDelete({
   *   noteId: "c4d8e2f6-1a3b-4c5d-9e7f-8a9b0c1d2e3f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notesDelete(
    input: ClientsContractMap["clients.notes.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.delete"]['output']>;

  /**
   * Get clients note.
   *
   * Returns the note together with capabilities; fails with NOT_FOUND when the note does not exist
   * for this client in this account. Capabilities: canEditBody is false and bodyOwner is
   * "collaboration" when the note body is managed by the live collaborative editor, in which case
   * clients.notes.update rejects body changes.
   *
   * Operation `clients.notes.get` (query, stable, contract v1).
   *
   * @example Open a note before editing it
   * ```ts
   * await moreflow.clients.notesGet({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   noteId: "c4d8e2f6-1a3b-4c5d-9e7f-8a9b0c1d2e3f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notesGet(
    input: ClientsContractMap["clients.notes.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.get"]['output']>;

  /**
   * List clients notes.
   *
   * Returns a cursor-paginated page of one client's notes ordered by creation time and id, newest
   * first. Application clients also receive the exact totalCount. Notes are previews by default; set
   * includeContent to true to receive the full body of each note on the page.
   *
   * Operation `clients.notes.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.notes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The note cursor is malformed. Recovery: `clients.notes.list`.
   *
   * @example Latest notes with full bodies
   * ```ts
   * await moreflow.clients.notesList({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   limit: 10,
   *   includeContent: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notesList(
    input: ClientsContractMap["clients.notes.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.list"]['output']>;

  /**
   * Update clients note.
   *
   * Applies a partial update to a note: title, content, contentPreview, mentionedUserIds, pinned,
   * isDraft, isDeleted, or dealId (a deal of the same client; null clears the link). Only the fields
   * you pass change. For notes owned by the collaborative editor, a body edit first saves a
   * restorable snapshot of the previous body and then replaces the live document; it fails with
   * CONFLICT (nothing overwritten) when a concurrent live edit races it, so re-read and retry. Each
   * update is recorded as a client activity and can be reverted with another update.
   *
   * Operation `clients.notes.update` (mutation, stable, contract v1).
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
   * - `CONFLICT`: A live editor changed the note body while this body update was applied; nothing was
   *   overwritten. Re-read the note and retry. Recovery: `clients.notes.get`.
   * - `SNAPSHOT_NOT_CREATED`: The restorable snapshot of the previous body could not be saved, so the
   *   body was left unchanged; retry the update. Recovery: `operations.discovery.get`.
   * - `COLLABORATION_PROJECTION_CONFLICT`: The collaboration projection changed during publication.
   *   Recovery: `clients.notes.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `DEAL_NOT_FOUND`: dealId does not name a deal of this account. Recovery: `deals.list`.
   * - `DEAL_CLIENT_MISMATCH`: dealId belongs to a different client than this record; pass a deal of
   *   the same client. Recovery: `deals.list`.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.notes.list`.
   *
   * @example Fix a typo in the title
   * ```ts
   * await moreflow.clients.notesUpdate({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   noteId: "c4d8e2f6-1a3b-4c5d-9e7f-8a9b0c1d2e3f",
   *   title: "Discovery call 14 Sep - follow-up items"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notesUpdate(
    input: ClientsContractMap["clients.notes.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.update"]['output']>;

  /**
   * Batch update clients owner.
   *
   * Sets the owner of up to 500 clients, selected either by clientIds or by a client list filter
   * (the same fields as clients.list; "me" resolves to the caller). ownerUserId must be an active
   * account member (CLIENT_OWNER_NOT_MEMBER otherwise); null unassigns. A filter matching more than
   * 500 clients fails with CLIENT_OWNER_BULK_TOO_LARGE; narrow the filter or pass explicit clientIds
   * instead (larger bulk jobs run from the moreflow web app). Clients already owned by ownerUserId
   * are skipped. Returns the matched count and the ids that changed.
   *
   * Operation `clients.owner.batchUpdate` (mutation, stable, contract v1).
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
   * - `CLIENT_OWNER_NOT_MEMBER`: ownerUserId is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `CLIENT_OWNER_FILTER_INVALID`: An owner filter value is not an active member id, "me" or
   *   "unassigned". Recovery: `clients.list`.
   * - `CLIENT_OWNER_BULK_TOO_LARGE`: The filter matches more clients than the bulk limit; nothing
   *   changed. Recovery: `clients.list`.
   * - `CLIENT_ASSIGN_NOT_ALLOWED`: The account edit policy does not let the caller assign one of the
   *   selected clients; nothing changed. Recovery: `clients.editPolicy.get`.
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own one of
   *   the selected clients; nothing changed. Recovery: `clients.editPolicy.get`.
   * - `CONFLICT`: A client changed during the owner update. Recovery: `clients.list`.
   * - `PROVIDER_ERROR`: The owner change committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.list`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Assign every unassigned lead to a colleague
   * ```ts
   * await moreflow.clients.ownerBatchUpdate({
   *   ownerUserId: "10000000-0000-4000-8000-000000000003",
   *   filter: {
   *     status: "lead",
   *     filters: [
   *       {
   *         field: "owner",
   *         operator: "is_empty"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ownerBatchUpdate(
    input: ClientsContractMap["clients.owner.batchUpdate"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.owner.batchUpdate"]['output']>;

  /**
   * Create clients owner bulk job.
   *
   * Queues an owner job over every active client matching the filter (or every active client when no
   * filter is passed); the exact match count is stored as matchedCount. ownerUserId must be an
   * active account member (CLIENT_OWNER_NOT_MEMBER otherwise); null unassigns. A worker first
   * records the matching clients, then assigns the owner in pages of 100. Each changed client gets
   * the same client.updated and client.owner_changed webhooks and client_owner_changed automation
   * trigger as a single edit, exactly once; clients already owned by ownerUserId are skipped. The
   * new owner gets one summary notification when the job completes. Requires an owner or admin, or
   * the open client edit policy. Use clients.owner.batchUpdate for up to 500 explicit clients
   * instead.
   *
   * Operation `clients.owner.bulkJobs.create` (mutation, beta, contract v1).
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
   * - `CLIENT_ASSIGN_NOT_ALLOWED`: The caller is not an owner or admin and the account client edit
   *   policy is restricted. Recovery: `operations.discovery.get`.
   * - `CLIENT_OWNER_FILTER_INVALID`: The bulk owner filter references an invalid or unknown field.
   *   Recovery: `operations.discovery.get`.
   * - `CLIENT_OWNER_NOT_MEMBER`: The selected owner is not an active member of this account. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Assign every unassigned lead to a colleague
   * ```ts
   * await moreflow.clients.ownerBulkJobsCreate({
   *   ownerUserId: "10000000-0000-4000-8000-000000000003",
   *   filter: {
   *     status: "lead",
   *     filters: [
   *       {
   *         field: "owner",
   *         operator: "is_empty"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @example Create bulk owner reassignment job
   * ```ts
   * await moreflow.clients.ownerBulkJobsCreate({
   *   ownerUserId: "4e7a1c3b-8d2f-4b9e-95a6-1f3c7d0e2b58"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ownerBulkJobsCreate(
    input: ClientsContractMap["clients.owner.bulkJobs.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.owner.bulkJobs.create"]['output']>;

  /**
   * Get clients owner bulk job.
   *
   * Returns one background owner job: status (queued, running, completed or failed), phase (collect,
   * then apply), matchedCount, collectedCount, processedCount, changedCount and, for a failed job or
   * a running job retrying an effect, errorCode and errorMessage. Poll until status is completed or
   * failed. Read-only.
   *
   * Operation `clients.owner.bulkJobs.get` (query, beta, contract v1).
   *
   * @example Read a job
   * ```ts
   * await moreflow.clients.ownerBulkJobsGet({
   *   jobId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   * });
   * ```
   *
   * @example Get bulk owner reassignment job
   * ```ts
   * await moreflow.clients.ownerBulkJobsGet({
   *   jobId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  ownerBulkJobsGet(
    input: ClientsContractMap["clients.owner.bulkJobs.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.owner.bulkJobs.get"]['output']>;

  /**
   * Create clients public checkout otp.
   *
   * Anonymous. Sends a 6 digit code, valid for 10 minutes, to the entered email address, answering
   * the same way whether or not it belongs to a client. Verify it with
   * clients.public.checkoutOtps.verify. Requires an Idempotency-Key. A shared address answers with
   * the same generic VALIDATION_ERROR as any other refused checkout.
   *
   * Operation `clients.public.checkoutOtps.create` (mutation, beta, contract v3).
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
   * - `NO_CHANNELS_AVAILABLE`: No email address or phone number can receive the code. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Send a code
   * ```ts
   * await moreflow.clients.publicCheckoutOtpsCreate({
   *   email: "guest@example.test"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicCheckoutOtpsCreate(
    input: ClientsContractMap["clients.public.checkoutOtps.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.public.checkoutOtps.create"]['output']>;

  /**
   * Verify clients public checkout otp.
   *
   * Anonymous. Requires an Idempotency-Key. Checks the code from clients.public.checkoutOtps.create
   * and returns a checkoutVerificationToken (valid 10 minutes) plus the stored client details to
   * prefill the form. Pass the token to meetings.public.bookings.create as
   * checkoutVerificationToken.
   *
   * Operation `clients.public.checkoutOtps.verify` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `NO_OTP`: No code was requested under this id, or (when email is given) not for that address.
   *   Recovery: `clients.public.checkoutOtps.create`.
   * - `INVALID_CODE`: The code is wrong; context.attemptsRemaining says how many tries are left.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_OR_EXPIRED`: The code expired. Recovery: `clients.public.checkoutOtps.create`.
   * - `MAX_ATTEMPTS`: Too many wrong codes. Recovery: `clients.public.checkoutOtps.create`.
   *
   * @example Verify a code
   * ```ts
   * await moreflow.clients.publicCheckoutOtpsVerify({
   *   otpId: "6a000000-0000-4000-8000-000000000001",
   *   code: "123456"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicCheckoutOtpsVerify(
    input: ClientsContractMap["clients.public.checkoutOtps.verify"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.public.checkoutOtps.verify"]['output']>;

  /**
   * Get clients recipient.
   *
   * Returns the client's saved addresses of one kind (email or phone) and the default recipient a
   * send uses when no recipient is chosen: the primary address, except invoice and payment emails,
   * which go to the first billing-labelled email when one exists. Pass a candidate id as
   * recipient.contactPointId to contracts, offers, invoices, payment-link, portal-link, and meeting
   * sends. Only saved addresses can be chosen; add one with clients.contactPoints.create. Read-only.
   *
   * Operation `clients.recipients.get` (query, beta, contract v2).
   *
   * @example Where does the invoice email go?
   * ```ts
   * await moreflow.clients.recipientsGet({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *   kind: "email",
   *   purpose: "invoice"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  recipientsGet(
    input: ClientsContractMap["clients.recipients.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.recipients.get"]['output']>;

  /**
   * Restore client.
   *
   * Restores 1–200 clients that clients.delete moved to the trash (list them with clients.list
   * lifecycle 'trash') before their permanent deletion 30 days after deleting. Every id must be in
   * the trash: an active client fails with NOT_IN_TRASH and an unknown or other-account id with
   * NOT_FOUND, and nothing is restored unless all ids pass. A restored client whose email another
   * active client now owns fails with CONFLICT. Records a restore activity and emits a
   * client.restored webhook per client.
   *
   * Operation `clients.restore` (mutation, stable, contract v1).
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
   * - `NOT_IN_TRASH`: A requested client is active, so there is nothing to restore. Recovery:
   *   `clients.get`.
   * - `CONFLICT`: A client changed while it was being restored, or an active client already owns its
   *   email. Recovery: `clients.list`.
   *
   * @example Restore a client deleted by mistake
   * ```ts
   * await moreflow.clients.restore({
   *   clientIds: [
   *     "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  restore(
    input: ClientsContractMap["clients.restore"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.restore"]['output']>;

  /**
   * Get clients revenue journey.
   *
   * Evaluates a client’s commercial journey (optionally pinned to one offerId) and returns its
   * current stage, the reason code, any blockers, and the next actions that are permitted right now,
   * computed in the given IANA timeZone. Optional nowAt overrides the reference time. Read-only; use
   * it before proposing offers, contracts, or payment steps so the suggested action fits the stage.
   *
   * Operation `clients.revenueJourney.get` (query, stable, contract v1).
   *
   * @example Decide the next commercial step for a client
   * ```ts
   * await moreflow.clients.revenueJourneyGet({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   timeZone: "Europe/Berlin"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  revenueJourneyGet(
    input: ClientsContractMap["clients.revenueJourney.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.revenueJourney.get"]['output']>;

  /**
   * Batch update clients status.
   *
   * Changes the lifecycle status for up to 200 explicitly selected clients after validating tenant
   * ownership, blocked-record rules, and status-specific disqualification reasons. The operation is
   * idempotent for the same tenant request key and returns every updated client.
   *
   * Operation `clients.status.batchUpdate` (mutation, beta, contract v1).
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
   * - `CONFLICT`: A client changed concurrently during the bulk status update. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Move selected leads into follow-up
   * ```ts
   * await moreflow.clients.statusBatchUpdate({
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   *   ],
   *   status: "follow_up"
   * });
   * ```
   *
   * @example Batch update client status
   * ```ts
   * await moreflow.clients.statusBatchUpdate({
   *   clientIds: [
   *     "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   *   ],
   *   status: "lead"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  statusBatchUpdate(
    input: ClientsContractMap["clients.status.batchUpdate"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.status.batchUpdate"]['output']>;

  /**
   * Batch create clients tags.
   *
   * Adds the tags to up to 500 explicitly listed clients (clientIds; filters are rejected, so for
   * every client matching a filter use clients.tags.bulkJobs.create instead). Clients that already
   * carry every tag are skipped. changedClientIds lists only the clients whose tags actually
   * changed, and each one emits a tag_added automation trigger, as clients.update does. Confirm the
   * selection with the user before calling: one call can change up to 500 clients and start
   * automations. The change is reversible: to undo it, call clients.tags.batchDelete with the same
   * tagIds and only the returned changedClientIds (exact unless another edit happened in between).
   * An unknown clientId fails with NOT_FOUND and changes nothing; more than 500 ids fails
   * validation. The input has no idempotencyKey field, so send an Idempotency-Key header (over MCP,
   * pass the MCP write tool idempotencyKey argument). A retry with the same key and body replays the
   * stored result with Idempotency-Replayed: true and changes nothing again; reusing the key for a
   * different body returns 409 IDEMPOTENCY_CONFLICT, so use a new key; 409 IDEMPOTENCY_IN_PROGRESS
   * means the identical request is still running, so wait details.retryAfterSeconds and retry with
   * the same key. Requires account membership and a signed-in user.
   *
   * Operation `clients.tags.batchCreate` (mutation, stable, contract v1).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own the
   *   client; nothing changed. Recovery: `clients.editPolicy.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.get`.
   *
   * @example Tag two clients
   * ```ts
   * await moreflow.clients.tagsBatchCreate({
   *   tagIds: [
   *     "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *   ],
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsBatchCreate(
    input: ClientsContractMap["clients.tags.batchCreate"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.batchCreate"]['output']>;

  /**
   * Batch delete clients tags.
   *
   * Removes the tags from up to 500 explicitly listed clients (clientIds; filters are rejected, so
   * for every client matching a filter use clients.tags.bulkJobs.create instead). Clients that carry
   * none of the tags are skipped. changedClientIds lists only the clients that actually lost a tag,
   * and each one emits a tag_removed automation trigger, as clients.update does. Confirm the
   * selection with the user before calling: one call can change up to 500 clients and start
   * automations. The change is reversible: to undo it, call clients.tags.batchCreate with the same
   * tagIds and only the returned changedClientIds (exact unless another edit happened in between).
   * An unknown clientId fails with NOT_FOUND and changes nothing; more than 500 ids fails
   * validation. The input has no idempotencyKey field, so send an Idempotency-Key header (over MCP,
   * pass the MCP write tool idempotencyKey argument). A retry with the same key and body replays the
   * stored result with Idempotency-Replayed: true and changes nothing again; reusing the key for a
   * different body returns 409 IDEMPOTENCY_CONFLICT, so use a new key; 409 IDEMPOTENCY_IN_PROGRESS
   * means the identical request is still running, so wait details.retryAfterSeconds and retry with
   * the same key. Requires account membership and a signed-in user.
   *
   * Operation `clients.tags.batchDelete` (mutation, stable, contract v1).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own the
   *   client; nothing changed. Recovery: `clients.editPolicy.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.get`.
   *
   * @example Untag two clients
   * ```ts
   * await moreflow.clients.tagsBatchDelete({
   *   tagIds: [
   *     "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *   ],
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsBatchDelete(
    input: ClientsContractMap["clients.tags.batchDelete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.batchDelete"]['output']>;

  /**
   * Create clients tags bulk job.
   *
   * Queues a bulk tag job over every active client matching the filter (or every active client when
   * no filter is passed). Returns the standard job resource with status queued; progress.total is
   * the exact match count. A worker applies the change in pages of 100 clients, emits the same
   * tag_added or tag_removed automation trigger as a single edit for each client that changes, and
   * advances progress.completed (clients visited) and changedCount (clients changed). There is no
   * client cap for filter scopes. Use clients.tags.batchCreate or clients.tags.batchDelete for an
   * explicit list of up to 500 clients instead. Confirm the filter and tagIds with the user before
   * calling: the job can change every matching client and start automations, and it is not undone
   * automatically: to reverse it, start a second job with the opposite mode, which may match a
   * different client set if client data changed in between. Call clients.tags.bulkJobs.estimate
   * first to see the expected match count. The input has no idempotencyKey field, so send an
   * Idempotency-Key header (over MCP, pass the MCP write tool idempotencyKey argument). A retry with
   * the same key and body replays the stored job with Idempotency-Replayed: true and starts no
   * second job; reusing the key for a different body returns 409 IDEMPOTENCY_CONFLICT, so use a new
   * key; 409 IDEMPOTENCY_IN_PROGRESS means the identical request is still running, so wait
   * details.retryAfterSeconds and retry with the same key. A missing tag fails with NOT_FOUND, so
   * list tags with clients.tags.list first. Requires account membership and a signed-in user.
   *
   * Operation `clients.tags.bulkJobs.create` (job, stable, contract v1).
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
   * - `CLIENT_OWNER_FILTER_INVALID`: An owner filter value is not an active member id, "me" or
   *   "unassigned". Recovery: `users.memberships.list`.
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the filter matches clients the
   *   caller does not own; nothing changed. Recovery: `clients.editPolicy.get`.
   *
   * @example Tag every lead
   * ```ts
   * await moreflow.clients.tagsBulkJobsCreate({
   *   mode: "add",
   *   tagIds: [
   *     "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *   ],
   *   filter: {
   *     status: "lead"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsBulkJobsCreate(
    input: ClientsContractMap["clients.tags.bulkJobs.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.bulkJobs.create"]['output']>;

  /**
   * Estimate clients tags bulk job.
   *
   * Returns the exact number of active clients that the filter matches, using the same fields and
   * visibility as clients.list. Use it to confirm the size of a bulk tag job before
   * clients.tags.bulk.start. Omitting the filter counts every active client. Read-only.
   *
   * Operation `clients.tags.bulkJobs.estimate` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CLIENT_OWNER_FILTER_INVALID`: An owner filter value is not an active member id, "me" or
   *   "unassigned". Recovery: `users.memberships.list`.
   *
   * @example Count leads
   * ```ts
   * await moreflow.clients.tagsBulkJobsEstimate({
   *   filter: {
   *     status: "lead"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsBulkJobsEstimate(
    input?: ClientsContractMap["clients.tags.bulkJobs.estimate"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.bulkJobs.estimate"]['output']>;

  /**
   * Get clients tags bulk job.
   *
   * Returns one bulk tag job as the standard job resource: status (queued, running, succeeded or
   * failed; a tag job has no cancel), progress {completed: clients visited, total: clients matched},
   * changedCount and, for a failed job, error {code, message}. Poll until status is succeeded or
   * failed. Read-only.
   *
   * Operation `clients.tags.bulkJobs.get` (query, stable, contract v1).
   *
   * @example Read a job
   * ```ts
   * await moreflow.clients.tagsBulkJobsGet({
   *   jobId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsBulkJobsGet(
    input: ClientsContractMap["clients.tags.bulkJobs.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.bulkJobs.get"]['output']>;

  /**
   * Update clients tags color.
   *
   * Sets the semantic colour of one tag (neutral, success, warning or destructive) or clears it with
   * color null. Colours are names, never hex values; the UI maps each name to a design token.
   * Requires an account owner or admin.
   *
   * Operation `clients.tags.color.update` (mutation, beta, contract v2).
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
   * @example Mark a tag as warning
   * ```ts
   * await moreflow.clients.tagsColorUpdate({
   *   tagId: "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a",
   *   color: "warning"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsColorUpdate(
    input: ClientsContractMap["clients.tags.color.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.color.update"]['output']>;

  /**
   * Delete clients tag.
   *
   * Deletes one tag and removes it from every client that carries it, emitting tag_removed for each
   * affected client. Refuses with TAG_BULK_LIMIT_EXCEEDED when more than 500 clients carry the tag;
   * remove it from those clients in batches first. Requires an account owner or admin.
   *
   * Operation `clients.tags.delete` (mutation, beta, contract v2).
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
   * - `TAG_IN_USE_BY_AUTOMATIONS`: One or more automations still reference this tag. Recovery:
   *   `automations.list`.
   * - `TAG_BULK_LIMIT_EXCEEDED`: More than 500 clients carry this tag; remove it in batches first.
   *   Recovery: `clients.tags.batchDelete`.
   * - `TAG_REFERENCE_CHECK_UNAVAILABLE`: Automation references could not be checked in this runtime.
   *   Recovery: `clients.tags.list`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The tag deletion is saved, but this runtime has no
   *   automation trigger dispatcher, so pending automation triggers were not dispatched.
   * - `PROVIDER_ERROR`: The tag deletion is saved, but required effect delivery remains pending; read
   *   the tags before retrying. Recovery: `clients.tags.list`.
   *
   * @example Delete an unused tag
   * ```ts
   * await moreflow.clients.tagsDelete({
   *   tagId: "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsDelete(
    input: ClientsContractMap["clients.tags.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.delete"]['output']>;

  /**
   * List clients tags.
   *
   * Returns the account's tags as a cursor-paged list sorted by name, each with id, name, colour (a
   * semantic name or null) and usageCount (non-archived clients that carry it). Follow nextCursor
   * until it is null to read every tag. Use it to resolve a tag name to its id before filtering
   * client lists, before creating a tag with clients.tags.update, or before renaming, recolouring,
   * merging or deleting a tag.
   *
   * Operation `clients.tags.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.tags.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The tag cursor is malformed. Recovery: `clients.tags.list`.
   *
   * @example Load the tag catalog
   * ```ts
   * await moreflow.clients.tagsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsList(
    input?: ClientsContractMap["clients.tags.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.list"]['output']>;

  /**
   * Create clients tags merge.
   *
   * Moves every client of the source tags onto the target tag, keeps one assignment where a client
   * already had the target, deletes the source tags, and emits tag_added for each client that newly
   * receives the target and tag_removed for each source it lost. Refuses with
   * TAG_BULK_LIMIT_EXCEEDED when more than 500 clients carry a source tag; remove the tag from those
   * clients in batches first. Requires an account owner or admin.
   *
   * Operation `clients.tags.merges.create` (mutation, beta, contract v2).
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
   * - `TAG_BULK_LIMIT_EXCEEDED`: More than 500 clients carry a source tag; remove it in batches first.
   *   Recovery: `clients.tags.batchDelete`.
   * - `TAG_REFERENCE_CHECK_UNAVAILABLE`: Automation references could not be checked in this runtime.
   *   Recovery: `clients.tags.list`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The tag merge is saved, but this runtime has no
   *   automation trigger dispatcher, so pending automation triggers were not dispatched.
   * - `PROVIDER_ERROR`: The tag merge is saved, but required effect delivery remains pending; read the
   *   tags before retrying. Recovery: `clients.tags.list`.
   *
   * @example Merge two spellings of a trade fair tag
   * ```ts
   * await moreflow.clients.tagsMergesCreate({
   *   sourceTagIds: [
   *     "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *   ],
   *   targetTagId: "1d0f2e3b-4c5d-4e6f-9a7b-8c9d0e1f2a3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsMergesCreate(
    input: ClientsContractMap["clients.tags.merges.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.merges.create"]['output']>;

  /**
   * Update clients tags name.
   *
   * Renames one tag. Names are unique per account ignoring case and surrounding spaces. When another
   * tag already has the name, the operation fails with TAG_NAME_TAKEN and recovery points to
   * clients.tags.merges.create, which folds the two tags together instead. Clients keep their
   * assignments; only the label changes. Requires an account owner or admin.
   *
   * Operation `clients.tags.name.update` (mutation, beta, contract v2).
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
   * - `TAG_NAME_TAKEN`: Another tag of this account already has that name. Recovery:
   *   `clients.tags.merges.create`.
   *
   * @example Rename a tag
   * ```ts
   * await moreflow.clients.tagsNameUpdate({
   *   tagId: "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a",
   *   name: "Messe 2027"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsNameUpdate(
    input: ClientsContractMap["clients.tags.name.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.name.update"]['output']>;

  /**
   * Update clients tag.
   *
   * Idempotently ensures a tag with the given name exists in the account and returns it. It is
   * naturally idempotent by name: the name is trimmed and lowercased before matching, so calling it
   * again with the same name returns the same tag id instead of a duplicate. Creating a tag does not
   * assign it to any client; it only adds a reusable label. It is a reversible local write under the
   * default confirmation policy, so it needs no separate confirmation step. The input has no
   * idempotencyKey field, so send an Idempotency-Key header (over MCP, pass the MCP write tool
   * idempotencyKey argument). A retry with the same key and body replays the stored tag with
   * Idempotency-Replayed: true; reusing the key for a different body returns 409
   * IDEMPOTENCY_CONFLICT, so use a new key. Requires a signed-in account member. Renaming,
   * recolouring, merging, or deleting tags is managed in the moreflow web app.
   *
   * Operation `clients.tags.update` (mutation, stable, contract v1).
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
   * @example Create a tag for trade-fair leads
   * ```ts
   * await moreflow.clients.tagsUpdate({
   *   name: "Messe 2026"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tagsUpdate(
    input: ClientsContractMap["clients.tags.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.update"]['output']>;

  /**
   * Get client touchpoint.
   *
   * Returns one touchpoint of the client: acquisition channel, UTM values, ad click ids, ad platform
   * ids and names, landing page, referrer, visitor id, the source record (sourceType, sourceId) and
   * when it occurred. NOT_FOUND when the client or the touchpoint does not exist in this account, or
   * the touchpoint belongs to another client; list them with clients.touchpoints.list.
   *
   * Operation `clients.touchpoints.get` (query, beta, contract v4).
   *
   * @example Open a touchpoint
   * ```ts
   * await moreflow.clients.touchpointsGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   touchpointId: "0b6f2d4e-8a1c-4e3b-9f5d-7c2a1e0b8d64"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  touchpointsGet(
    input: ClientsContractMap["clients.touchpoints.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.touchpoints.get"]['output']>;

  /**
   * List client touchpoints.
   *
   * Returns a cursor-paginated page of the client’s touchpoints as {items, nextCursor}, oldest first
   * by default (orderBy occurredAt desc for newest first). Each touchpoint is one inbound conversion
   * (form submission, booking, chatbot lead, ad platform lead, ...) with its acquisition channel,
   * UTM values, ad click ids, ad platform ids and names, landing page, referrer and the source
   * record id. The first touch is the first item of orderBy occurredAt asc and the latest the first
   * of occurredAt desc; a deal is credited to the latest touch at or before its creation. Trashed
   * clients stay readable. NOT_FOUND when the client does not exist in this account.
   *
   * Operation `clients.touchpoints.list` (query, beta, contract v4).
   * Cursor-paginated: `iterate("clients.touchpoints.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or was issued for the other order. Recovery:
   *   `clients.touchpoints.list`.
   *
   * @example Show where a client came from
   * ```ts
   * await moreflow.clients.touchpointsList({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   limit: 25
   * });
   * ```
   *
   * @example Newest touches first
   * ```ts
   * await moreflow.clients.touchpointsList({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   orderBy: "occurredAt desc",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  touchpointsList(
    input: ClientsContractMap["clients.touchpoints.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.touchpoints.list"]['output']>;

  /**
   * Update client.
   *
   * Applies a partial update to one client identified by clientId: only the supplied fields change,
   * and status changes are validated against the pipeline lifecycle (for example a disqualification
   * reason is required for not_qualified). Supplying email or phoneNumber replaces that kind’s
   * primary; if the value is already a secondary address on this client, it is promoted and the
   * former primary stays as a secondary. A genuinely new address also becomes primary. Pass
   * expectedVersion to fail with a conflict instead of overwriting a concurrent edit. Supplying
   * privacyConsent or trackingConsent records a staff_manual grant or withdrawal in the consent
   * ledger, recorded by the calling user; when an AI agent supplies either, the call always needs
   * the person’s confirmation, and the consent event records the agent as its actor kind. Records an
   * activity, publishes an operation event, and returns the updated client. Previous values are not
   * restored automatically, but every field can be edited again.
   *
   * Operation `clients.update` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `CLIENT_CONSENT_RECORDER_REQUIRED`: Consent fields were sent without a signed-in staff member as
   *   the recorder; nothing was recorded. Send the update without privacyConsent or trackingConsent.
   *   Recovery: `operations.discovery.get`.
   * - `CLIENT_OWNER_NOT_MEMBER`: ownerUserId is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `CONFIGURATION_ERROR`: Consent fields were sent, but the client consent ledger is not available
   *   in this runtime; nothing was read or recorded.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Mark a client as appointment scheduled and correct the phone number
   * ```ts
   * await moreflow.clients.update({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   status: "appointment_scheduled",
   *   phoneNumber: "+49 40 7654321",
   *   expectedVersion: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  update(
    input: ClientsContractMap["clients.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.update"]['output']>;

  /**
   * Create clients upload links share link.
   *
   * Creates the file-upload share link for one client, or renews an expired one, and returns it with
   * the raw token, expiry, and file limit. Fails with CONFLICT while an active link already exists;
   * check clients.uploadLinks.shareLinks.get first. The returned token is a bearer capability: share
   * the link only with the client it was created for.
   *
   * Operation `clients.uploadLinks.shareLinks.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: An active client upload link already exists for this client. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Create an upload link for a client to send documents
   * ```ts
   * await moreflow.clients.uploadLinksShareLinksCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   expiresInDays: 14,
   *   maxFiles: 10
   * });
   * ```
   *
   * @example Create upload link share link
   * ```ts
   * await moreflow.clients.uploadLinksShareLinksCreate({
   *   clientId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadLinksShareLinksCreate(
    input: ClientsContractMap["clients.uploadLinks.shareLinks.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.uploadLinks.shareLinks.create"]['output']>;

  /**
   * Delete clients upload links share link.
   *
   * Revokes a client's file-upload link so the client can no longer upload through it; files already
   * uploaded stay in the client folder. A revoked link cannot be reactivated; create a new one with
   * clients.uploadLinks.shareLinks.create.
   *
   * Operation `clients.uploadLinks.shareLinks.delete` (mutation, beta, contract v3).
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
   * @example Delete upload link share link
   * ```ts
   * await moreflow.clients.uploadLinksShareLinksDelete({
   *   clientId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b",
   *   linkId: "4e7a1c3b-8d2f-4b9e-95a6-1f3c7d0e2b58"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadLinksShareLinksDelete(
    input: ClientsContractMap["clients.uploadLinks.shareLinks.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.uploadLinks.shareLinks.delete"]['output']>;

  /**
   * Get clients upload links share link.
   *
   * Returns the currently active file-upload share link for one client (public URL, expiry, status).
   * Fails with NOT_FOUND, recovering to clients.uploadLinks.shareLinks.create, when no active link
   * exists. Upload links let a client submit documents without logging in. Read-only.
   *
   * Operation `clients.uploadLinks.shareLinks.get` (query, beta, contract v2).
   *
   * @example Check whether a client already has an upload link to share
   * ```ts
   * await moreflow.clients.uploadLinksShareLinksGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @example Get upload link share link
   * ```ts
   * await moreflow.clients.uploadLinksShareLinksGet({
   *   clientId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadLinksShareLinksGet(
    input: ClientsContractMap["clients.uploadLinks.shareLinks.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.uploadLinks.shareLinks.get"]['output']>;

  /**
   * Update clients upload links share link.
   *
   * Changes the target folder, expiry or file limit of a client's file-upload link and rotates its
   * token. The previously shared URL stops working immediately and cannot be restored, so send the
   * client the new link from the result. Only the active link can be updated; a revoked link returns
   * NOT_FOUND, so create a new one with clients.uploadLinks.shareLinks.create.
   *
   * Operation `clients.uploadLinks.shareLinks.update` (mutation, beta, contract v3).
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
   * @example Update upload link share link
   * ```ts
   * await moreflow.clients.uploadLinksShareLinksUpdate({
   *   clientId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b",
   *   linkId: "4e7a1c3b-8d2f-4b9e-95a6-1f3c7d0e2b58",
   *   expiresInDays: 7
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  uploadLinksShareLinksUpdate(
    input: ClientsContractMap["clients.uploadLinks.shareLinks.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.uploadLinks.shareLinks.update"]['output']>;

  /**
   * Get website journey of a client.
   *
   * Returns the website sessions of the browsers the client identified with consent and of the visit
   * its lead came from (when the visit link is on), newest first, with entry referrer, UTM source,
   * medium and campaign, landing page, pages, autocapture button and link clicks, goal events and
   * experiment variants, plus first and last seen. A client with neither has an empty journey. A
   * server outcome (booking, contract, payment) counts as a goal event of the visit session it is
   * linked to; other server events are not part of it. Readable by every member who may read the
   * client.
   *
   * Operation `clients.websiteJourney.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `clients.websiteJourney.get`.
   *
   * @example Journey of one client
   * ```ts
   * await moreflow.clients.websiteJourneyGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  websiteJourneyGet(
    input: ClientsContractMap["clients.websiteJourney.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.websiteJourney.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface ClientsFlatMethods {
  /**
   * Batch delete clients.
   *
   * Archives 1–200 explicitly selected clients after validating that every requested id belongs to
   * the account. It records activities, emits client-archived webhooks, and dispatches
   * client-deleted effect triggers. Archived clients remain in the trash and can be restored with
   * clients.restore during the retention period; already archived clients are returned without being
   * archived again. Always requires confirmation, and the approval preview shows the count and
   * account-scoped client display names.
   *
   * Operation `clients.batchDelete` (mutation, beta, contract v1).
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
   * @example Archive two duplicate client records
   * ```ts
   * await moreflow.clientsBatchDelete({
   *   clientIds: [
   *     "62000000-0000-4000-8000-000000000101",
   *     "62000000-0000-4000-8000-000000000102"
   *   ]
   * });
   * ```
   *
   * @example Batch delete clients
   * ```ts
   * await moreflow.clientsBatchDelete({
   *   clientIds: [
   *     "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsBatchDelete(
    input: ClientsContractMap["clients.batchDelete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.batchDelete"]['output']>;

  /**
   * Get clients capabilities.
   *
   * Returns the client capabilities (create, update, archive, notes, follow-ups, bulk actions,
   * restore, purge, export, bulk tracking grants) plus canManageTags, canManageCustomFields and
   * canManageOtherUsersFollowUps. The mutations enforce the same rules.
   *
   * Operation `clients.capabilities.get` (query, stable, contract v1).
   *
   * @example Client capabilities
   * ```ts
   * await moreflow.clientsCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsCapabilitiesGet(
    input?: ClientsContractMap["clients.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.capabilities.get"]['output']>;

  /**
   * Create clients consent event batche.
   *
   * Records consent grants and withdrawals for one or more clients (1 to 500 changes) in the client
   * consent ledger. Each change names the client, the purpose (marketing_email or email_tracking,
   * independent of each other), grant or withdraw, and channel staff_manual: the calling staff
   * member is stored as the recorder, and no evidenceId is taken. Consent given through a form,
   * chatbot, double opt-in, import or the preference center is recorded by that intake itself, with
   * its own evidence, and cannot be recorded here. wordingVersion optionally names the consent text
   * staff referred to. A withdrawal records an event only while consent is granted; a grant records
   * one only when consent is not granted. Repeats return outcome unchanged. Changes apply in order
   * and the batch is atomic: an unknown client fails with NOT_FOUND (recovery: clients.list), an
   * evidenceId with CLIENT_CONSENT_EVIDENCE_ID_NOT_ALLOWED, a change without a user with
   * CLIENT_CONSENT_RECORDER_REQUIRED, each naming the change index, and nothing is recorded.
   * Requires edit permission on every client. A bulk email tracking grant (email_tracking grants for
   * more than one client in one batch) is limited to account owners and admins and fails otherwise
   * with CLIENT_CONSENT_BULK_TRACKING_GRANT_FORBIDDEN (recovery: grant per client, or ask an owner
   * or admin; clients.list reports capabilities.canBulkGrantTracking); each of its grants needs a
   * note with the reason or source, or it fails with
   * CLIENT_CONSENT_BULK_TRACKING_GRANT_NOTE_REQUIRED naming the change index. The note is stored on
   * the event. Withdrawals and single-client grants have no such limit. Events are never deleted; a
   * later withdrawal or grant supersedes them. Each event projects onto the client: marketing_email
   * onto privacyConsent (a withdrawal also clears the double opt-in confirmation), email_tracking
   * onto the tracking consent that campaign sends snapshot.
   *
   * Operation `clients.consent.eventBatches.create` (mutation, beta, contract v2).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own a
   *   target client. Recovery: `clients.editPolicy.get`.
   * - `CLIENT_CONSENT_EVIDENCE_ID_NOT_ALLOWED`: Staff consent changes rest on the recording staff
   *   member and take no evidenceId. Recovery: `clients.consent.eventBatches.create`.
   * - `CLIENT_CONSENT_RECORDER_REQUIRED`: Staff consent changes require a signed-in staff member as
   *   the recorder. Recovery: `clients.consent.eventBatches.create`.
   * - `CLIENT_CONSENT_BULK_TRACKING_GRANT_FORBIDDEN`: Bulk email_tracking grants for more than one
   *   client are limited to account owners and admins. Recovery:
   *   `clients.consent.eventBatches.create`.
   * - `CLIENT_CONSENT_BULK_TRACKING_GRANT_NOTE_REQUIRED`: A bulk email_tracking grant requires a note
   *   on every grant. Recovery: `clients.consent.eventBatches.create`.
   * - `CONFIGURATION_ERROR`: The client consent ledger is not available in this runtime; nothing was
   *   recorded.
   *
   * @example Staff records tracking consent a client gave by phone
   * ```ts
   * await moreflow.clientsConsentEventBatchesCreate({
   *   changes: [
   *     {
   *       clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *       purpose: "email_tracking",
   *       action: "grant",
   *       channel: "staff_manual"
   *     }
   *   ]
   * });
   * ```
   *
   * @example Staff records that a client withdrew marketing consent by email
   * ```ts
   * await moreflow.clientsConsentEventBatchesCreate({
   *   changes: [
   *     {
   *       clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *       purpose: "marketing_email",
   *       action: "withdraw",
   *       channel: "staff_manual"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsConsentEventBatchesCreate(
    input: ClientsContractMap["clients.consent.eventBatches.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.consent.eventBatches.create"]['output']>;

  /**
   * Get clients consent.
   *
   * Returns the consent in force for one client per purpose (marketing_email, email_tracking) with
   * the ledger grant behind it, the consent history newest first (channel, evidence id, wording
   * version, staff note, recorder, actor kind user or agent, time), and whether the caller may
   * record staff consent changes (capabilities.canRecord). legacy_record events were backfilled from
   * consent recorded before the ledger existed. Read-only. Fails with NOT_FOUND for an unknown
   * client (recovery: clients.list).
   *
   * Operation `clients.consent.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIGURATION_ERROR`: The client consent ledger is not available in this runtime; nothing was
   *   read.
   *
   * @example Consent and history of one client
   * ```ts
   * await moreflow.clientsConsentGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsConsentGet(
    input: ClientsContractMap["clients.consent.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.consent.get"]['output']>;

  /**
   * Create clients contact point.
   *
   * Adds one address of the given kind. The first address of a kind becomes primary; makePrimary:
   * true promotes the new one and keeps the previous primary as a secondary address. `email` /
   * `phoneNumber` on the client always equal the primaries. An email may belong to only one active
   * client: an email saved on another active client fails with CONTACT_POINT_EMAIL_IN_USE naming
   * that client (recovery: clients.get). A phone number may be shared; the result then carries a
   * CONTACT_POINT_PHONE_SHARED warning listing the other clients. Other failures:
   * CONTACT_POINT_ALREADY_ON_CLIENT (the client already has it; use its contactPointId),
   * CONTACT_POINT_INVALID_VALUE, CONTACT_POINT_LIMIT_REACHED, CONFLICT when expectedVersion is
   * stale. Returns the updated client and the saved contactPoint.
   *
   * Operation `clients.contactPoints.create` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client owns the submitted email address. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_INVALID_VALUE`: The submitted address is invalid for its kind. Recovery:
   *   `clients.contactPoints.create`.
   * - `CONTACT_POINT_ALREADY_ON_CLIENT`: The client already has this address saved. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_LIMIT_REACHED`: The per-kind address limit would be exceeded. Recovery:
   *   `clients.contactPoints.delete`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Save a billing email as a secondary address
   * ```ts
   * await moreflow.clientsContactPointsCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   kind: "email",
   *   value: "buchhaltung@nordlicht-consulting.de",
   *   label: "billing"
   * });
   * ```
   *
   * @example Save a mobile number and make it the primary phone
   * ```ts
   * await moreflow.clientsContactPointsCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   kind: "phone",
   *   value: "+491701234567",
   *   label: "mobile",
   *   makePrimary: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsContactPointsCreate(
    input: ClientsContractMap["clients.contactPoints.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.contactPoints.create"]['output']>;

  /**
   * Delete clients contact point.
   *
   * Deletes the address identified by contactPointId. Removing a secondary address leaves the
   * primary unchanged. Removing the primary promotes newPrimaryContactPointId when given (it must be
   * another address of the same kind, else CONTACT_POINT_INVALID_NEW_PRIMARY); without it the
   * remaining address of that kind with the lowest position, i.e. the one saved earliest, becomes
   * primary. Removing the last address of a kind clears `email` / `phoneNumber`. Re-add an address
   * with clients.contactPoints.create. Fails with CONTACT_POINT_NOT_FOUND (recovery: clients.get) or
   * CONFLICT when expectedVersion is stale.
   *
   * Operation `clients.contactPoints.delete` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `CONTACT_POINT_NOT_FOUND`: The saved address does not belong to the client. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_INVALID_NEW_PRIMARY`: The replacement primary is not another saved address of the
   *   same kind. Recovery: `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client already owns the email address that would
   *   become this client's primary email. Recovery: `clients.get`.
   *
   * @example Remove an outdated phone number
   * ```ts
   * await moreflow.clientsContactPointsDelete({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   contactPointId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsContactPointsDelete(
    input: ClientsContractMap["clients.contactPoints.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.contactPoints.delete"]['output']>;

  /**
   * Update clients contact points primary.
   *
   * Promotes the address identified by contactPointId to the primary of its kind. The previous
   * primary stays saved as a secondary address, and `email` / `phoneNumber` change to the new
   * primary, so sends that use the default address go there. Fails with CONTACT_POINT_NOT_FOUND
   * (recovery: clients.get) or CONFLICT when expectedVersion is stale.
   *
   * Operation `clients.contactPoints.primary.update` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `CONTACT_POINT_NOT_FOUND`: The saved address does not belong to the client. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_INVALID_VALUE`: The submitted address is invalid for its kind. Recovery:
   *   `clients.contactPoints.update`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client already owns the email address that would
   *   become this client's primary email. Recovery: `clients.get`.
   *
   * @example Use a secondary email as the primary
   * ```ts
   * await moreflow.clientsContactPointsPrimaryUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   contactPointId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsContactPointsPrimaryUpdate(
    input: ClientsContractMap["clients.contactPoints.primary.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.contactPoints.primary.update"]['output']>;

  /**
   * Update clients contact point.
   *
   * Changes the value and/or label of the address identified by contactPointId (from
   * client.emails[].id / client.phones[].id). The kind and primary status stay the same; correcting
   * the primary also updates `email` / `phoneNumber`. The same rules as clients.contactPoints.create
   * apply: CONTACT_POINT_EMAIL_IN_USE when another active client has the email, a
   * CONTACT_POINT_PHONE_SHARED warning for a shared phone number, CONTACT_POINT_NOT_FOUND (recovery:
   * clients.get), CONTACT_POINT_INVALID_VALUE, CONTACT_POINT_ALREADY_ON_CLIENT, CONFLICT when
   * expectedVersion is stale.
   *
   * Operation `clients.contactPoints.update` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client owns the submitted email address. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_INVALID_VALUE`: The submitted address is invalid for its kind. Recovery:
   *   `clients.contactPoints.update`.
   * - `CONTACT_POINT_ALREADY_ON_CLIENT`: The client already has this address saved. Recovery:
   *   `clients.get`.
   * - `CONTACT_POINT_NOT_FOUND`: The saved address does not belong to the client. Recovery:
   *   `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Fix a typo in a saved email address
   * ```ts
   * await moreflow.clientsContactPointsUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   contactPointId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43",
   *   value: "lena.fischer@nordlicht-consulting.de"
   * });
   * ```
   *
   * @example Label a saved number as private
   * ```ts
   * await moreflow.clientsContactPointsUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   contactPointId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43",
   *   label: "private"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsContactPointsUpdate(
    input: ClientsContractMap["clients.contactPoints.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.contactPoints.update"]['output']>;

  /**
   * Create client.
   *
   * Inserts a new client into the account, records a creation activity, and dispatches
   * client-created effect triggers (automations, notifications). Requires first and last name;
   * email, phone, company, address, status, source, attribution, tag ids, and custom field values
   * are optional. Requires an Idempotency-Key; Flow confirmation follows the effective
   * account/domain autonomy policy, except that an AI agent granting privacyConsent or
   * trackingConsent always needs the person’s confirmation; the consent event records the agent as
   * its actor kind. The created client is returned and can later be archived, so the write is
   * reversible in practice. Run clients.duplicates.matches.list first to avoid duplicate records.
   *
   * Operation `clients.create` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `CONTACT_POINT_EMAIL_IN_USE`: Another active client owns a submitted secondary email. Recovery:
   *   `clients.get`.
   * - `CLIENT_CONSENT_RECORDER_REQUIRED`: Consent fields were sent without a signed-in staff member as
   *   the recorder; nothing was recorded. Send the create without privacyConsent or trackingConsent.
   *   Recovery: `operations.discovery.get`.
   * - `CLIENT_OWNER_NOT_MEMBER`: ownerUserId is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `CONFIGURATION_ERROR`: Consent fields were sent, but the client consent ledger is not available
   *   in this runtime; nothing was read or recorded.
   *
   * @example Create a website lead with company and phone
   * ```ts
   * await moreflow.clientsCreate({
   *   firstName: "Lena",
   *   lastName: "Fischer",
   *   email: "lena.fischer@example.com",
   *   phoneNumber: "+49 40 1234567",
   *   company: "Nordlicht Consulting GmbH",
   *   status: "lead",
   *   source: "website"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsCreate(
    input: ClientsContractMap["clients.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.create"]['output']>;

  /**
   * Archive clients custom field.
   *
   * Marks an active custom field definition as archived without deleting existing values stored on
   * clients or deals. Restore it with clients.customFields.unarchive.
   *
   * Operation `clients.customFields.archive` (mutation, beta, contract v2).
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
   * @example Archive a client custom field
   * ```ts
   * await moreflow.clientsCustomFieldsArchive({
   *   fieldId: "industry",
   *   target: "client"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsCustomFieldsArchive(
    input: ClientsContractMap["clients.customFields.archive"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFields.archive"]['output']>;

  /**
   * List clients custom fields.
   *
   * Returns the account's custom client field definitions (key, label, type, options) as a
   * cursor-paginated page plus the complete definition set. Pass the returned nextCursor to fetch
   * the next page; an invalid or expired cursor fails with INVALID_CURSOR and a recovery pointer
   * back to the first page.
   *
   * Operation `clients.customFields.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.customFields.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The definition cursor is malformed. Recovery: `clients.customFields.list`.
   *
   * @example First page of custom field definitions
   * ```ts
   * await moreflow.clientsCustomFieldsList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsCustomFieldsList(
    input?: ClientsContractMap["clients.customFields.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFields.list"]['output']>;

  /**
   * Unarchive clients custom field.
   *
   * Restores an archived custom field definition to the active set. Fails with CONFLICT if another
   * active field already uses the same name or key.
   *
   * Operation `clients.customFields.unarchive` (mutation, beta, contract v2).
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
   * - `CONFLICT`: An active custom field already uses this name or key. Recovery:
   *   `clients.customFields.archive`.
   *
   * @example Restore an archived client custom field
   * ```ts
   * await moreflow.clientsCustomFieldsUnarchive({
   *   fieldId: "industry",
   *   target: "client"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsCustomFieldsUnarchive(
    input: ClientsContractMap["clients.customFields.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFields.unarchive"]['output']>;

  /**
   * Update clients custom field.
   *
   * Replaces the complete account definition set after validating field names, types and options.
   * Requires the server canManageCustomFields capability and preserves the existing definition
   * identifiers. Returns the updated configuration resource.
   *
   * Operation `clients.customFields.update` (mutation, stable, contract v1).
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
   * @example Set one text field
   * ```ts
   * await moreflow.clientsCustomFieldsUpdate({
   *   definitions: [
   *     {
   *       name: "Industry",
   *       type: "text"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsCustomFieldsUpdate(
    input: ClientsContractMap["clients.customFields.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFields.update"]['output']>;

  /**
   * Update clients custom field value.
   *
   * Writes exactly one custom-field value; other values of the client stay untouched, so concurrent
   * edits of different fields both persist. Dropdown/select values may be given as option label
   * (value) or optionId and are resolved against the account definition. Null or an empty value
   * clears the field. Pass expectedVersion to fail with CONFLICT (recovery: clients.get) instead of
   * overwriting a concurrent edit. Returns the updated client.
   *
   * Operation `clients.customFieldValues.update` (mutation, beta, contract v2).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own the
   *   client. Recovery: `clients.editPolicy.get`.
   * - `CONFLICT`: The client changed concurrently; read the latest version before retrying. Recovery:
   *   `clients.get`.
   * - `PROVIDER_ERROR`: The write committed but required effect delivery remains pending; read the
   *   client before retrying. Recovery: `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Pick a dropdown option by its label
   * ```ts
   * await moreflow.clientsCustomFieldValuesUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   fieldId: "leadSource",
   *   value: "Website",
   *   expectedVersion: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsCustomFieldValuesUpdate(
    input: ClientsContractMap["clients.customFieldValues.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.customFieldValues.update"]['output']>;

  /**
   * Delete client.
   *
   * Moves one client to the trash after verifying expectedVersion matches the stored record, writes
   * an archive activity, and dispatches client-deleted effect triggers. Archived clients move to the
   * trash and are permanently deleted after 30 days (the returned client carries
   * permanentDeletionAt). Until then the client no longer appears in lists or searches unless
   * includeDeleted is set, is listed by clients.list with lifecycle 'trash', and can be restored
   * with clients.restore. Reversible within the trash period, so it runs without a separate approval
   * unless the caller's autonomy policy asks; retrying with the same version after a successful
   * archive is treated as idempotent.
   *
   * Operation `clients.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   *
   * @example Archive a duplicate client record
   * ```ts
   * await moreflow.clientsDelete({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   expectedVersion: 4
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsDelete(
    input: ClientsContractMap["clients.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.delete"]['output']>;

  /**
   * Get clients detail summary.
   *
   * Composes the client profile with its contract and payment status, the follow-ups visible to the
   * caller, related record counts, and account-level context such as whether debt collection is
   * enabled. Intended as the first read when reasoning about a client; the underlying notes, files,
   * and messages are not returned in full. A trashed (archived) client is still returned with
   * archivedAt, permanentDeletionAt, and capabilities.clientLifecycle.canRestore/canPurge; its
   * client actions report CLIENT_INACTIVE until it is restored with clients.restore.
   *
   * Operation `clients.detailSummary.get` (query, beta, contract v2).
   *
   * @example Summarize a client before a follow-up call
   * ```ts
   * await moreflow.clientsDetailSummaryGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsDetailSummaryGet(
    input: ClientsContractMap["clients.detailSummary.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.detailSummary.get"]['output']>;

  /**
   * Create clients duplicates dismissal.
   *
   * Records that two clients are not duplicates of each other. The pair is stored once (order does
   * not matter) and then hidden from clients.duplicates.list for every reason. Idempotent:
   * dismissing an already dismissed pair returns created: false. Fails with
   * CLIENT_DUPLICATE_SAME_CLIENT when both ids are equal (recovery: clients.duplicates.list), and
   * NOT_FOUND when either client is missing or trashed (recovery: clients.list). Requires the same
   * edit permission as editing the client.
   *
   * Operation `clients.duplicates.dismissals.create` (mutation, beta, contract v1).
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
   * - `CLIENT_DUPLICATE_SAME_CLIENT`: clientId and otherClientId refer to the same client. Recovery:
   *   `clients.duplicates.list`.
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own one of
   *   the clients. Recovery: `clients.editPolicy.get`.
   * - `CONFIGURATION_ERROR`: Client duplicate detection is not available in this runtime.
   *
   * @example Dismiss a pair of clients that share a company contact
   * ```ts
   * await moreflow.clientsDuplicatesDismissalsCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   otherClientId: "5c2e8a17-4b3d-4e9f-8a6c-1d7b9e0f2a43"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsDuplicatesDismissalsCreate(
    input: ClientsContractMap["clients.duplicates.dismissals.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.duplicates.dismissals.create"]['output']>;

  /**
   * List clients duplicates.
   *
   * Lists likely duplicate clients of the account as groups, one page at a time. A group matches
   * when its clients share a normalized email (primary or any saved address), the same phone number
   * (any saved phone), or the same first and last name plus the same company. Each group carries its
   * reason and two or more clients (id, names, primary email and phone, company, createdAt). Clients
   * that are archived, trashed or purged never appear. Pairs recorded with
   * clients.duplicates.dismissals.create are hidden; a client dismissed against every other member
   * of a group is dropped from it, and a group left with fewer than two clients disappears. Page
   * with cursor / page.nextCursor; limit defaults to 20 groups (max 50). Read-only. Time budget: the
   * first page must return within 1500 ms on the MPU West Development data volume (about 20k
   * clients), measured by the real-Postgres test in
   * backend/repositories/client-duplicates/postgres-repository.test.ts. An invalid cursor fails with
   * INVALID_CURSOR (recovery: clients.duplicates.list without cursor).
   *
   * Operation `clients.duplicates.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("clients.duplicates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The duplicate group cursor is malformed. Recovery: `clients.duplicates.list`.
   * - `CONFIGURATION_ERROR`: Client duplicate detection is not available in this runtime.
   *
   * @example First page of likely duplicates
   * ```ts
   * await moreflow.clientsDuplicatesList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsDuplicatesList(
    input?: ClientsContractMap["clients.duplicates.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.duplicates.list"]['output']>;

  /**
   * List clients duplicates matches.
   *
   * Pre-create duplicate check. Searches active clients by the supplied email, phone number (against
   * every saved address, not only primaries), and first/last name and returns matching candidates
   * with the field that matched and, for email/phone, the saved address that matched (matchedValue),
   * so a caller can decide whether to update an existing client instead of creating a new one. Pages
   * with limit and cursor like every list (default 20). Read-only; no client is created or changed.
   *
   * Operation `clients.duplicates.matches.list` (query, stable, contract v2).
   * Cursor-paginated: `iterate("clients.duplicates.matches.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `clients.duplicates.matches.list`.
   *
   * @example Check a new inbound lead for an existing record
   * ```ts
   * await moreflow.clientsDuplicatesMatchesList({
   *   firstName: "Lena",
   *   lastName: "Fischer",
   *   email: "lena.fischer@example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsDuplicatesMatchesList(
    input?: ClientsContractMap["clients.duplicates.matches.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.duplicates.matches.list"]['output']>;

  /**
   * Read client edit policy.
   *
   * Returns clientEditPolicy: 'open' (default; every member edits every client, the owner is
   * informational) or 'edit_own' (members other than owners and admins may edit, delete and assign
   * only clients they own or unassigned clients). capabilities.canManage is true for owners and
   * admins. Read-only.
   *
   * Operation `clients.editPolicy.get` (query, stable, contract v1).
   *
   * @example Read the client edit policy
   * ```ts
   * await moreflow.clientsEditPolicyGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsEditPolicyGet(
    input?: ClientsContractMap["clients.editPolicy.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.editPolicy.get"]['output']>;

  /**
   * Update clients edit policy.
   *
   * Stores clientEditPolicy: 'open' (every member edits every client) or 'edit_own' (members other
   * than owners and admins edit, delete and assign only their own or unassigned clients). Requires
   * capabilities.canManage from clients.editPolicy.get; other members get FORBIDDEN. Takes effect
   * for the next client write.
   *
   * Operation `clients.editPolicy.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Restrict editing to own clients
   * ```ts
   * await moreflow.clientsEditPolicyUpdate({
   *   clientEditPolicy: "edit_own"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsEditPolicyUpdate(
    input: ClientsContractMap["clients.editPolicy.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.editPolicy.update"]['output']>;

  /**
   * Complete clients follow up.
   *
   * Sets the follow-up to completed with the caller as completing user and a completion timestamp,
   * removing it from upcoming lists. Address it by followUpId, or with target { clientId, select:
   * "newest_open" } to complete the newest open follow-up of that client that the caller can see; a
   * client without one fails with NO_OPEN_FOLLOW_UP and a recovery to clients.followUps.create.
   * Requires the caller’s complete capability on that follow-up. For a repeating follow-up the next
   * occurrence is created in the same step, and none is created once the repeat rule has ended; find
   * it with clients.followUps.list. Concurrent completions of the same occurrence create only one
   * next occurrence. Writes an activity entry and returns the completed follow-up; reopen it with
   * clients.followUps.update and completed false.
   *
   * Operation `clients.followUps.complete` (mutation, stable, contract v1).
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
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued or the
   *   sales cadence task it stands for could not be completed; read the record before retrying.
   *   Recovery: `clients.followUps.list`.
   *
   * @example Close a follow-up after the call happened
   * ```ts
   * await moreflow.clientsFollowUpsComplete({
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsComplete(
    input?: ClientsContractMap["clients.followUps.complete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.complete"]['output']>;

  /**
   * Create clients follow up.
   *
   * Creates a follow-up on the given client with a due timestamp (followUpAt), an optional note, a
   * visibility (private, assigned, or global), and optional assignee user ids that must belong to
   * the account. Records a client activity entry and returns the follow-up with resolved user
   * records. Reversible: the follow-up can later be completed, removed, or restored.
   *
   * Operation `clients.followUps.create` (mutation, stable, contract v1).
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
   * - `SOURCE_NOTE_NOT_FOUND`: The source note is deleted, foreign, or belongs to another client.
   *   Recovery: `clients.notes.list`.
   * - `DEAL_NOT_FOUND`: dealId does not name a deal of this account. Recovery: `deals.list`.
   * - `DEAL_CLIENT_MISMATCH`: dealId belongs to a different client than this record; pass a deal of
   *   the same client. Recovery: `deals.list`.
   * - `REPEAT_END_BEFORE_START`: The repeat rule ends (untilDate) before the local date of the first
   *   occurrence. Recovery: `clients.followUps.create`.
   *
   * @example Schedule a call-back for next week and assign a colleague
   * ```ts
   * await moreflow.clientsFollowUpsCreate({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   followUpAt: "2026-09-14T09:30:00.000Z",
   *   note: "Call back about the extended support offer.",
   *   visibility: "assigned",
   *   assignedToUserIds: [
   *     "a1d2c3b4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsCreate(
    input: ClientsContractMap["clients.followUps.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.create"]['output']>;

  /**
   * Delete clients follow up.
   *
   * Marks the follow-up as deleted and records who deleted it; the row is kept so
   * clients.followUps.restore can undo the removal. Requires the caller’s delete capability on that
   * follow-up. Writes an activity entry and returns the follow-up in its deleted state.
   *
   * Operation `clients.followUps.delete` (mutation, stable, contract v1).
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
   * @example Remove a follow-up that was created by mistake
   * ```ts
   * await moreflow.clientsFollowUpsDelete({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsDelete(
    input: ClientsContractMap["clients.followUps.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.delete"]['output']>;

  /**
   * List clients follow ups due.
   *
   * Returns the open follow-ups the caller can see in one due bucket (overdue, today, tomorrow,
   * later), plus the count of every bucket under the same filters. Narrow with assignedToUserId
   * (assigned to that user, or unassigned and created by them; pass your own id for “my
   * follow-ups”), types, priorities and clientId. sort due (default) lists oldest due first; sort
   * priority lists high, normal, then low, each oldest due first. Days start in timeZone, defaulting
   * to the account time zone. Follow-ups of archived or deleted clients are excluded. Page with
   * page.nextCursor; a cursor only continues the bucket it came from.
   *
   * Operation `clients.followUps.due.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("clients.followUps.due.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The due follow-up cursor is malformed or belongs to another bucket. Recovery:
   *   `clients.followUps.due.list`.
   *
   * @example Show overdue follow-ups
   * ```ts
   * await moreflow.clientsFollowUpsDueList({
   *   bucket: "overdue",
   *   limit: 25
   * });
   * ```
   *
   * @example Show my high-priority calls due today
   * ```ts
   * await moreflow.clientsFollowUpsDueList({
   *   bucket: "today",
   *   assignedToUserId: "2d4f6a8c-1b3e-4c5d-9e7f-0a1b2c3d4e5f",
   *   types: [
   *     "call"
   *   ],
   *   priorities: [
   *     "high"
   *   ],
   *   orderBy: "priority asc"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsDueList(
    input: ClientsContractMap["clients.followUps.due.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.due.list"]['output']>;

  /**
   * Import clients follow ups.
   *
   * Creates the same follow-up request for up to 100 selected clients. Missing or stale client ids
   * fail only their own outcome; successful follow-ups are retained and are not repeated when the
   * same idempotency key is retried.
   *
   * Operation `clients.followUps.import` (mutation, stable, contract v1).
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
   * - `REPEAT_END_BEFORE_START`: The repeat rule ends (untilDate) before the local date of the first
   *   occurrence. Recovery: `clients.followUps.import`.
   *
   * @example Schedule the same follow-up for two selected clients
   * ```ts
   * await moreflow.clientsFollowUpsImport({
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *     "4f0b7c2e-6d3a-4b9f-8c1e-0a2d3f4b5c6e"
   *   ],
   *   followUpAt: "2026-09-14T09:30:00.000Z",
   *   note: "Call back about the extended support offer.",
   *   visibility: "assigned"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsImport(
    input: ClientsContractMap["clients.followUps.import"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.import"]['output']>;

  /**
   * List clients follow ups.
   *
   * Returns follow-ups the caller is allowed to see (private, assigned, or global visibility rules
   * apply), each with resolved creator and assignee user records, per-item capabilities and its
   * client summary (null if the client is gone). With clientId: that client’s follow-ups. dealId
   * narrows to follow-ups linked to that deal, with or without clientId. Without clientId: the
   * account’s follow-ups of active clients, ordered by due time. assignedToUserId narrows to one
   * member’s follow-ups (owners and administrators may inspect any member, including their private
   * follow-ups, to reassign them with clients.followUps.manager.transferOwnership; other members
   * only their own id). status open or completed narrows by completion, followUpStartAt to
   * follow-ups due on or after that day (UTC), followUpEndAt to follow-ups due before that instant;
   * pass status open and followUpStartAt now for the upcoming follow-ups. includeDeleted adds
   * soft-deleted follow-ups that can still be restored. Whether the caller may manage other members’
   * follow-ups: clients.capabilities.get.
   *
   * Operation `clients.followUps.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.followUps.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The follow-up cursor is malformed. Recovery: `clients.followUps.list`.
   *
   * @example Review the follow-up history of a client
   * ```ts
   * await moreflow.clientsFollowUpsList({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   * });
   * ```
   *
   * @example Show the next ten upcoming follow-ups
   * ```ts
   * await moreflow.clientsFollowUpsList({
   *   status: "open",
   *   followUpStartAt: "2026-09-14T06:00:00.000Z",
   *   limit: 10
   * });
   * ```
   *
   * @example Inspect the open follow-ups of a departing colleague
   * ```ts
   * await moreflow.clientsFollowUpsList({
   *   assignedToUserId: "a1d2c3b4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
   *   status: "open"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsList(
    input?: ClientsContractMap["clients.followUps.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.list"]['output']>;

  /**
   * Transfer clients follow ups manager ownership.
   *
   * Transfers or shares follow-ups selected by follow-up id or client id between active users in the
   * same account. The operation returns per-client outcomes and requires manager capability when
   * changing another user’s ownership.
   *
   * Operation `clients.followUps.manager.transferOwnership` (mutation, stable, contract v1).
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
   * @example Transfer selected client follow-ups to a colleague
   * ```ts
   * await moreflow.clientsFollowUpsManagerTransferOwnership({
   *   fromUserId: "a1d2c3b4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
   *   toUserId: "b2e3d4c5-f6a7-4b8c-9d0e-1f2a3b4c5d6e",
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   *   ],
   *   mode: "transfer"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsManagerTransferOwnership(
    input: ClientsContractMap["clients.followUps.manager.transferOwnership"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.manager.transferOwnership"]['output']>;

  /**
   * Update clients follow ups occurrence.
   *
   * Marks the current occurrence of a repeating follow-up as skipped: it is completed with skipped
   * set, so it leaves upcoming lists without counting as done. The next occurrence of the series is
   * created in the same step; none is created once the repeat rule has ended, and
   * clients.followUps.list shows it. Fails with FOLLOW_UP_NOT_REPEATING for a one-off follow-up (use
   * clients.followUps.complete) and with FOLLOW_UP_ALREADY_COMPLETED for an occurrence that is
   * already completed or skipped; a retry with the same idempotency key replays the first result.
   * Requires the caller’s complete capability on that follow-up.
   *
   * Operation `clients.followUps.occurrences.update` (mutation, stable, contract v1).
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
   * - `FOLLOW_UP_NOT_REPEATING`: The follow-up has no repeat rule, so it has no occurrence to skip.
   *   Recovery: `clients.followUps.complete`.
   * - `FOLLOW_UP_ALREADY_COMPLETED`: This occurrence was already completed or skipped; the series
   *   continues from its next occurrence. Recovery: `clients.followUps.list`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.followUps.list`.
   *
   * @example Skip this week’s recurring call
   * ```ts
   * await moreflow.clientsFollowUpsOccurrencesUpdate({
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a",
   *   status: "skipped"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsOccurrencesUpdate(
    input: ClientsContractMap["clients.followUps.occurrences.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.occurrences.update"]['output']>;

  /**
   * List clients follow ups owner counts.
   *
   * Returns every account user with their role, the number of open follow-ups they own, and the
   * total including completed ones, counting only follow-ups the caller is allowed to see. Useful to
   * pick source and target users before transferring ownership. Whether the caller may manage other
   * users’ follow-ups: clients.capabilities.get.
   *
   * Operation `clients.followUps.ownerCounts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.followUps.ownerCounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The owner-count cursor is malformed. Recovery:
   *   `clients.followUps.ownerCounts.list`.
   *
   * @example See who owns how many open follow-ups
   * ```ts
   * await moreflow.clientsFollowUpsOwnerCountsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsOwnerCountsList(
    input?: ClientsContractMap["clients.followUps.ownerCounts.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.ownerCounts.list"]['output']>;

  /**
   * Restore clients follow up.
   *
   * Clears the deleted flag on a follow-up removed via clients.followUps.delete so it appears in
   * client and upcoming lists again. Requires the caller’s restore capability on that follow-up.
   * Writes an activity entry and returns the restored follow-up.
   *
   * Operation `clients.followUps.restore` (mutation, stable, contract v1).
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
   * @example Undo an accidental removal
   * ```ts
   * await moreflow.clientsFollowUpsRestore({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsRestore(
    input: ClientsContractMap["clients.followUps.restore"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.restore"]['output']>;

  /**
   * Update clients follow up.
   *
   * Applies a partial update to a follow-up: new due time (followUpAt), note, visibility, assignee
   * list, or the completed / deleted flags. Only the fields provided change; switching visibility
   * away from assigned clears assignees unless a new list is given. Each requested change is
   * authorized against the caller’s edit, complete, delete, or restore capability on that follow-up.
   * Writes an activity entry and returns the updated follow-up; the change is reversible by a
   * further update.
   *
   * Operation `clients.followUps.update` (mutation, stable, contract v1).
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
   * - `RECURRING_FOLLOW_UP_REQUIRES_COMPLETE`: A repeating open occurrence was marked completed
   *   through update; it must be completed with clients.followUps.complete so the next occurrence is
   *   created. Recovery: `clients.followUps.complete`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `DEAL_NOT_FOUND`: dealId does not name a deal of this account. Recovery: `deals.list`.
   * - `DEAL_CLIENT_MISMATCH`: dealId belongs to a different client than this record; pass a deal of
   *   the same client. Recovery: `deals.list`.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued or the
   *   sales cadence task it stands for could not be completed; read the record before retrying.
   *   Recovery: `clients.followUps.list`.
   * - `REPEAT_END_BEFORE_START`: The repeat rule ends (untilDate) before the local date of the first
   *   occurrence. Recovery: `clients.followUps.update`.
   *
   * @example Postpone a follow-up by a week and update the note
   * ```ts
   * await moreflow.clientsFollowUpsUpdate({
   *   followUpId: "5b8e2f7c-1a4d-4c9e-a3f6-8d7b6c5e4f3a",
   *   followUpAt: "2026-09-21T09:30:00.000Z",
   *   note: "Client asked to talk after the board meeting."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsFollowUpsUpdate(
    input?: ClientsContractMap["clients.followUps.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.followUps.update"]['output']>;

  /**
   * Get client.
   *
   * Returns the complete client record (contact details, address, pipeline status, source and
   * attribution, tags, custom field values, version). Fails with NOT_FOUND when no active client
   * with that id exists in the account. Notes, files, messages, and activity history are served by
   * their own operations.
   *
   * Operation `clients.get` (query, stable, contract v1).
   *
   * @example Open a client profile
   * ```ts
   * await moreflow.clientsGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsGet(
    input: ClientsContractMap["clients.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.get"]['output']>;

  /**
   * Create clients import document attachment.
   *
   * Accepts a staged ZIP containing mapping.csv with file_path and client_email columns, or
   * retrieves supported file attachments from the source CRM. Documents are attached to matched
   * clients and recorded in the import receipt so the import can be reverted.
   *
   * Operation `clients.import.documentAttachments.create` (mutation, beta, contract v1).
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
   * - `FIELD_MISMATCH`: The mapping.csv inside the ZIP archive has a mismatched column count.
   *   Recovery: `operations.discovery.get`.
   * - `IMPORT_ALREADY_REVERTED`: The import job has already been reverted. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_DOCUMENTS_TOO_LARGE`: Total size of documents exceeds the per-import limit. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_DOCUMENT_TOO_LARGE`: An individual document exceeds the maximum file size. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_FILE_SOURCE_NOT_CONFIGURED`: The durable import file reader is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_JOB_NOT_FINISHED`: The import job is still running. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_TOO_MANY_DOCUMENTS`: The import exceeds the maximum number of documents. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_TOO_MANY_ROWS`: The import has too many rows to retrieve connector documents in one run.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_IMPORT_FILE`: The ZIP archive or mapping.csv could not be read or parsed. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_INPUT`: Choose a ZIP archive or connector documents, not both. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_QUOTE`: The mapping.csv inside the ZIP archive contains malformed quotes. Recovery:
   *   `operations.discovery.get`.
   * - `UNSUPPORTED_OPERATION`: The import source or connector does not support document attachments.
   *   Recovery: `operations.discovery.get`.
   * - `UNTERMINATED_QUOTE`: The mapping.csv inside the ZIP archive has an unterminated quoted field.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Attach documents from a staged ZIP archive
   * ```ts
   * await moreflow.clientsImportDocumentAttachmentsCreate({
   *   jobId: "9b2e4f7a-3c1d-4e8b-a6f5-0d7c2b9e4a13",
   *   fileRef: "4e7a1c3b-8d2f-4b9e-95a6-1f3c7d0e2b58",
   *   source: "zip"
   * });
   * ```
   *
   * @example Pull attachments from the source CRM
   * ```ts
   * await moreflow.clientsImportDocumentAttachmentsCreate({
   *   jobId: "9b2e4f7a-3c1d-4e8b-a6f5-0d7c2b9e4a13",
   *   source: "connector"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsImportDocumentAttachmentsCreate(
    input: ClientsContractMap["clients.import.documentAttachments.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.documentAttachments.create"]['output']>;

  /**
   * Get clients import job.
   *
   * Returns the most recent client import jobs with source, lifecycle status,
   * created/updated/skipped/invalid/failed counts, and revert state. Use a job id with
   * clients.import.rows.get, clients.import.rowExports.get, or clients.import.reverts.create.
   *
   * Operation `clients.import.jobs.get` (query, beta, contract v2).
   * Cursor-paginated: `iterate("clients.import.jobs.get", input)` walks every page.
   *
   * @example Import history
   * ```ts
   * await moreflow.clientsImportJobsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsImportJobsGet(
    input?: ClientsContractMap["clients.import.jobs.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.jobs.get"]['output']>;

  /**
   * Create clients import revert.
   *
   * Reverts a completed, failed, or cancelled import job using its per-row ledger. Created clients
   * are archived, imported deals, notes, and documents are removed, and updated clients get exactly
   * the changed fields restored. Consent the import granted (marketing email, email tracking) is
   * withdrawn on the import channel with the same job:row evidence for every imported or matched
   * client, including rows that changed nothing, but only while that grant is still the latest
   * consent event of the client for the purpose; later grants from forms, the chatbot, double
   * opt-in, or staff stay in force. When a created client gained activity since the import
   * (follow-ups, offers, contracts, invoices, payments, messages, calls, meetings, files, or records
   * from another import) or an updated client was edited afterwards, the revert is refused with
   * IMPORT_REVERT_BLOCKED listing those records; pass force: true to revert anyway. When an email
   * the import replaced now belongs to another active client, the revert is refused with
   * IMPORT_REVERT_EMAIL_IN_USE (force does not override it): change or archive that client first.
   * Repeating a finished revert returns the same result.
   *
   * Operation `clients.import.reverts.create` (mutation, beta, contract v2).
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
   * - `IMPORT_JOB_NOT_FINISHED`: The import job is still running. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_NOTHING_TO_REVERT`: The import job created or updated no records to revert. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_REVERT_BLOCKED`: Imported clients gained activity or were edited after import; pass
   *   force: true to override. Recovery: `operations.discovery.get`.
   * - `IMPORT_REVERT_CONSENT_REFUSED`: Withdrawing import-granted consent was refused. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_REVERT_EMAIL_IN_USE`: An email replaced by the import now belongs to another active
   *   client. Recovery: `operations.discovery.get`.
   * - `IMPORT_REVERT_IN_PROGRESS`: Another revert of this import job is already in progress. Recovery:
   *   `operations.discovery.get`.
   * - `IMPORT_REVERT_UNAVAILABLE`: The import job has no receipt ledger available for reverting.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Undo an import
   * ```ts
   * await moreflow.clientsImportRevertsCreate({
   *   jobId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsImportRevertsCreate(
    input: ClientsContractMap["clients.import.reverts.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.reverts.create"]['output']>;

  /**
   * Get clients import row export.
   *
   * Builds an RFC 4180 CSV of an import job receipt: the original source columns of each selected
   * row followed by moreflow_row, moreflow_record_type, moreflow_record_index, moreflow_outcome,
   * moreflow_reason_code, and moreflow_reason. The record index distinguishes multiple deals or
   * notes imported from one client row. Defaults to skipped, invalid, and failed rows so the file
   * can be corrected and imported again with the same mapping. Formula-like cells are neutralized.
   *
   * Operation `clients.import.rowExports.get` (query, beta, contract v2).
   *
   * @example Download skipped and invalid rows
   * ```ts
   * await moreflow.clientsImportRowExportsGet({
   *   jobId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsImportRowExportsGet(
    input: ClientsContractMap["clients.import.rowExports.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.rowExports.get"]['output']>;

  /**
   * Get clients import row.
   *
   * Returns what happened to each source row of an import job listed by clients.import.jobs.get:
   * created, updated, skipped, invalid, or failed, with a reason code, the written or matched record
   * id, and the original source values for rows that were not imported. Paginate with cursor/limit;
   * totals come back with every page.
   *
   * Operation `clients.import.rows.get` (query, beta, contract v2).
   * Cursor-paginated: `iterate("clients.import.rows.get", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_INPUT`: The pagination cursor is not a valid non-negative integer offset. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Rows that were not imported
   * ```ts
   * await moreflow.clientsImportRowsGet({
   *   jobId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b",
   *   outcomes: [
   *     "skipped",
   *     "invalid",
   *     "failed"
   *   ],
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsImportRowsGet(
    input: ClientsContractMap["clients.import.rows.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.import.rows.get"]['output']>;

  /**
   * Read inbound lead assignment.
   *
   * Returns mode: 'none' (new inbound clients stay unassigned), 'fixed' (fixedUserId owns them) or
   * 'round_robin' (memberUserIds take turns). candidates lists the active members a rule can name.
   * sla holds the unclaimed-lead SLA escalation settings. Only clients created by those sources are
   * affected. Read-only.
   *
   * Operation `clients.inboundAssignment.get` (query, stable, contract v1).
   *
   * @example Read the inbound assignment rule
   * ```ts
   * await moreflow.clientsInboundAssignmentGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsInboundAssignmentGet(
    input?: ClientsContractMap["clients.inboundAssignment.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.inboundAssignment.get"]['output']>;

  /**
   * Update clients inbound assignment.
   *
   * Stores mode 'none', 'fixed' (fixedUserId, an active member) or 'round_robin' (memberUserIds,
   * active members). Every chosen member must be active, otherwise CLIENT_OWNER_NOT_MEMBER. Applies
   * to clients created after the change; existing clients and matched duplicates are untouched. The
   * optional sla object sets the unclaimed-lead SLA: owned inbound leads nobody touched within
   * sla.timeoutMinutes (optionally counted inside working hours only) are reassigned to the next
   * eligible member or their owner is reminded, once per lead.
   *
   * Operation `clients.inboundAssignment.update` (mutation, stable, contract v1).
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
   * - `INBOUND_ASSIGNMENT_INVALID`: The mode is missing its required fixedUserId or memberUserIds, or
   *   the lead SLA settings are inconsistent (working hours end before they start, no working day,
   *   unknown time zone). Recovery: `clients.inboundAssignment.get`.
   * - `CLIENT_OWNER_NOT_MEMBER`: A chosen fixed or round-robin member is not an active member of the
   *   account. Recovery: `users.memberships.list`.
   *
   * @example Round-robin among two members
   * ```ts
   * await moreflow.clientsInboundAssignmentUpdate({
   *   mode: "round_robin",
   *   memberUserIds: [
   *     "4b7e2d91-3c6a-4f85-9d1e-7a2c5b8f0e34",
   *     "9e1c6a3f-5d28-4b7e-a0f4-2c8d6b1e9a57"
   *   ]
   * });
   * ```
   *
   * @example Reassign leads untouched for 30 working minutes
   * ```ts
   * await moreflow.clientsInboundAssignmentUpdate({
   *   mode: "round_robin",
   *   memberUserIds: [
   *     "4b7e2d91-3c6a-4f85-9d1e-7a2c5b8f0e34",
   *     "9e1c6a3f-5d28-4b7e-a0f4-2c8d6b1e9a57"
   *   ],
   *   sla: {
   *     enabled: true,
   *     timeoutMinutes: 30,
   *     action: "reassign_next",
   *     respectWorkingHours: true,
   *     workingHoursStart: "09:00",
   *     workingHoursEnd: "18:00",
   *     workingDays: [
   *       1,
   *       2,
   *       3,
   *       4,
   *       5
   *     ],
   *     timeZone: null
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsInboundAssignmentUpdate(
    input: ClientsContractMap["clients.inboundAssignment.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.inboundAssignment.update"]['output']>;

  /**
   * Create clients lifecycle block.
   *
   * Atomically sets the client lifecycle to blocked, stores the selected block reason, and records
   * the lifecycle update. Supply the current expectedVersion from the client record; a stale version
   * fails with a conflict. Blocked clients are ineligible for supported commercial email and SMS
   * delivery until clients.lifecycle.blocks.delete restores their prior eligible status.
   *
   * Operation `clients.lifecycle.blocks.create` (mutation, beta, contract v2).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own the
   *   client. Recovery: `clients.editPolicy.get`.
   * - `CONFLICT`: The client changed concurrently; read the latest version before retrying. Recovery:
   *   `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The block is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Block a client because the contact data is invalid
   * ```ts
   * await moreflow.clientsLifecycleBlocksCreate({
   *   clientId: "62000000-0000-4000-8000-000000000101",
   *   expectedVersion: 3,
   *   reason: "invalid_contact_data"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsLifecycleBlocksCreate(
    input: ClientsContractMap["clients.lifecycle.blocks.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.lifecycle.blocks.create"]['output']>;

  /**
   * Delete clients lifecycle block.
   *
   * Clears the block state and reason for one client, restoring its prior lifecycle status when that
   * status remains valid; otherwise the client returns to lead. Supply the current expectedVersion
   * from the client record. A stale version fails with a conflict.
   *
   * Operation `clients.lifecycle.blocks.delete` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The client changed concurrently; read the latest version before retrying. Recovery:
   *   `clients.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The unblock is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Unblock a client after reviewing the record
   * ```ts
   * await moreflow.clientsLifecycleBlocksDelete({
   *   clientId: "62000000-0000-4000-8000-000000000101",
   *   expectedVersion: 4
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsLifecycleBlocksDelete(
    input: ClientsContractMap["clients.lifecycle.blocks.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.lifecycle.blocks.delete"]['output']>;

  /**
   * List clients.
   *
   * Returns a cursor-paginated page of client profile rows as {items, nextCursor}. The public input
   * accepts query text, status, an opaque cursor, and a limit from 1 to 100 (default 25). Query text
   * without orderBy, status, filters, tagIds or ids ranks by relevance (the client lookup): it
   * matches name, reversed name, email, phone and company with accent and phone normalization and
   * the buyer VAT ID or buyer reference (Leitweg-ID) exactly, and with include: ['match'] each
   * item's match carries its score and matchedFields (match is null without that include token);
   * every other combination filters by indexed substring match and returns match null. lifecycle:
   * 'trash' lists archived clients instead, oldest first, each with permanentDeletionAt (30 days
   * after archiving); restore them with clients.restore before that date. Sales notes, files,
   * messages, and activity history are not included; use clients.get or the dedicated note/file
   * operations for those.
   *
   * Operation `clients.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is invalid for the requested lifecycle or mode (a relevance-ranked
   *   page cursor only continues relevance pages). Recovery: `clients.list`.
   * - `CLIENT_OWNER_FILTER_INVALID`: An owner filter value is not an active member id, "me" or
   *   "unassigned". Recovery: `users.memberships.list`.
   *
   * @example Open leads tagged for the autumn campaign, newest first
   * ```ts
   * await moreflow.clientsList({
   *   query: "autumn campaign",
   *   status: "lead",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsList(
    input?: ClientsContractMap["clients.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.list"]['output']>;

  /**
   * Get clients merge preview.
   *
   * Read-only. Loads the kept client and up to 10 clients to merge into it, returns them side by
   * side (scalar fields, custom field values, contact points, tags), the default field values a
   * merge would keep (the kept value, with an empty kept value filled from the first merged client
   * that has one), and the number of records per kind that would move. Fails with
   * CLIENT_MERGE_SAME_CLIENT, CLIENT_MERGE_DUPLICATE_CLIENT, NOT_FOUND or
   * CLIENT_MERGE_CLIENT_ARCHIVED. Run clients.merges.create with the same ids to perform it.
   *
   * Operation `clients.mergePreviews.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CLIENT_MERGE_SAME_CLIENT`: keepClientId is also listed in mergeClientIds. Recovery:
   *   `clients.mergePreviews.get`.
   * - `CLIENT_MERGE_DUPLICATE_CLIENT`: mergeClientIds contains the same client id more than once.
   *   Recovery: `clients.mergePreviews.get`.
   * - `CLIENT_MERGE_CLIENT_ARCHIVED`: One of the clients is in the trash and must be restored before
   *   merging. Recovery: `clients.restore`.
   * - `CONFIGURATION_ERROR`: Client merge is not available in this runtime.
   *
   * @example Preview merging one duplicate into the kept client
   * ```ts
   * await moreflow.clientsMergePreviewsGet({
   *   keepClientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   mergeClientIds: [
   *     "2c6f8b10-7d4e-4a1f-9b3c-5e8d2a7f0c11"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsMergePreviewsGet(
    input: ClientsContractMap["clients.mergePreviews.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.mergePreviews.get"]['output']>;

  /**
   * Create clients merge.
   *
   * Merges up to 10 clients (mergeClientIds) into keepClientId in one transaction. Every record
   * referencing a merged client (notes, follow-ups, deals, meetings, activities, files,
   * conversations and messages, offers, contracts, invoices, payments, form entries, consents and
   * every other client reference) moves to the kept client. Contact points and tags are unioned;
   * scalar and custom fields keep the kept value unless fieldChoices or customFieldChoices names
   * another client, and an empty kept value is filled from the first merged client that has one. The
   * chosen email or phone number becomes the kept client primary. Merged clients move to the trash
   * with mergedInto set to the kept client, leave every list and duplicate check, and are deleted
   * after 30 days unless restored. Records an activity on the kept client and emits client.merged.
   * Requires edit access to the kept client and delete access to each merged client. Always requires
   * confirmation.
   *
   * Operation `clients.merges.create` (mutation, beta, contract v2).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy does not allow editing the kept client or
   *   deleting a merged client. Recovery: `clients.editPolicy.get`.
   * - `CLIENT_MERGE_SAME_CLIENT`: keepClientId is also listed in mergeClientIds. Recovery:
   *   `clients.mergePreviews.get`.
   * - `CLIENT_MERGE_DUPLICATE_CLIENT`: mergeClientIds contains the same client id more than once.
   *   Recovery: `clients.mergePreviews.get`.
   * - `CLIENT_MERGE_CLIENT_ARCHIVED`: One of the clients is in the trash and must be restored before
   *   merging. Recovery: `clients.restore`.
   * - `CLIENT_MERGE_FIELD_CHOICE_INVALID`: A field choice does not name one of the merge participants
   *   or a mergeable field. Recovery: `clients.mergePreviews.get`.
   * - `CONFIGURATION_ERROR`: Client merge is not available in this runtime.
   *
   * @example Merge one duplicate and keep the newer phone number
   * ```ts
   * await moreflow.clientsMergesCreate({
   *   keepClientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   mergeClientIds: [
   *     "2c6f8b10-7d4e-4a1f-9b3c-5e8d2a7f0c11"
   *   ],
   *   fieldChoices: {
   *     phoneNumber: "2c6f8b10-7d4e-4a1f-9b3c-5e8d2a7f0c11"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsMergesCreate(
    input: ClientsContractMap["clients.merges.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.merges.create"]['output']>;

  /**
   * Batch get clients notes.
   *
   * Loads the most recent notes, including their full content, for every client id in clientIds (1
   * to 100) and returns them grouped per client with a per-client truncation flag. limitPerClient
   * caps how many notes each client contributes (max 50). Use it for cross-client analysis instead
   * of calling clients.notes.list once per client.
   *
   * Operation `clients.notes.batchGet` (query, beta, contract v2).
   *
   * @example Notes for three accounts under review
   * ```ts
   * await moreflow.clientsNotesBatchGet({
   *   clientIds: [
   *     "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *     "8e2d5c17-4a6b-4c9d-b3e1-9f0a1b2c3d4e",
   *     "b5c7d9e1-2f3a-4b6c-8d0e-1f2a3b4c5d6e"
   *   ],
   *   limitPerClient: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsNotesBatchGet(
    input: ClientsContractMap["clients.notes.batchGet"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.batchGet"]['output']>;

  /**
   * Create clients note.
   *
   * Stores a new note with content (and optional title, preview, and mentioned user ids) on the
   * given client, records a client activity, and notifies mentioned team members. An optional dealId
   * links the note to a deal of that same client (DEAL_NOT_FOUND or DEAL_CLIENT_MISMATCH otherwise).
   * Requires an idempotency key; replaying the same key returns the original note. The note can
   * later be edited with clients.notes.update or soft-deleted with clients.notes.delete.
   *
   * Operation `clients.notes.create` (mutation, stable, contract v1).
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
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `DEAL_NOT_FOUND`: dealId does not name a deal of this account. Recovery: `deals.list`.
   * - `DEAL_CLIENT_MISMATCH`: dealId belongs to a different client than this record; pass a deal of
   *   the same client. Recovery: `deals.list`.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.notes.list`.
   *
   * @example Log a discovery-call summary
   * ```ts
   * await moreflow.clientsNotesCreate({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   title: "Discovery call 14 Sep",
   *   content: "Spoke with Lena Fischer (Nordlicht Consulting GmbH). Budget approved for Q4, wants a proposal for the onboarding package by 25 Sep."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsNotesCreate(
    input: ClientsContractMap["clients.notes.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.create"]['output']>;

  /**
   * Delete clients note.
   *
   * Soft-deletes a note: it is marked deleted (isDeleted and deletedAt are set) so it leaves note
   * lists and the timeline, the row is kept, a delete activity is logged, and downstream
   * integrations are notified. This is a reversible write under the default confirmation policy, so
   * it needs no always-on confirmation step. Restore it by calling clients.notes.update with the
   * same noteId and isDeleted false. Fails with NOT_FOUND when the note does not belong to the
   * account. The input has no idempotencyKey field, so send an Idempotency-Key header (over MCP,
   * pass the MCP write tool idempotencyKey argument); a retry with the same key replays the stored
   * result with Idempotency-Replayed: true, and reusing the key for a different request returns 409
   * IDEMPOTENCY_CONFLICT.
   *
   * Operation `clients.notes.delete` (mutation, stable, contract v1).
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
   * @example Remove a duplicate note
   * ```ts
   * await moreflow.clientsNotesDelete({
   *   noteId: "c4d8e2f6-1a3b-4c5d-9e7f-8a9b0c1d2e3f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsNotesDelete(
    input: ClientsContractMap["clients.notes.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.delete"]['output']>;

  /**
   * Get clients note.
   *
   * Returns the note together with capabilities; fails with NOT_FOUND when the note does not exist
   * for this client in this account. Capabilities: canEditBody is false and bodyOwner is
   * "collaboration" when the note body is managed by the live collaborative editor, in which case
   * clients.notes.update rejects body changes.
   *
   * Operation `clients.notes.get` (query, stable, contract v1).
   *
   * @example Open a note before editing it
   * ```ts
   * await moreflow.clientsNotesGet({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   noteId: "c4d8e2f6-1a3b-4c5d-9e7f-8a9b0c1d2e3f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsNotesGet(
    input: ClientsContractMap["clients.notes.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.get"]['output']>;

  /**
   * List clients notes.
   *
   * Returns a cursor-paginated page of one client's notes ordered by creation time and id, newest
   * first. Application clients also receive the exact totalCount. Notes are previews by default; set
   * includeContent to true to receive the full body of each note on the page.
   *
   * Operation `clients.notes.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.notes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The note cursor is malformed. Recovery: `clients.notes.list`.
   *
   * @example Latest notes with full bodies
   * ```ts
   * await moreflow.clientsNotesList({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   limit: 10,
   *   includeContent: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsNotesList(
    input: ClientsContractMap["clients.notes.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.list"]['output']>;

  /**
   * Update clients note.
   *
   * Applies a partial update to a note: title, content, contentPreview, mentionedUserIds, pinned,
   * isDraft, isDeleted, or dealId (a deal of the same client; null clears the link). Only the fields
   * you pass change. For notes owned by the collaborative editor, a body edit first saves a
   * restorable snapshot of the previous body and then replaces the live document; it fails with
   * CONFLICT (nothing overwritten) when a concurrent live edit races it, so re-read and retry. Each
   * update is recorded as a client activity and can be reverted with another update.
   *
   * Operation `clients.notes.update` (mutation, stable, contract v1).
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
   * - `CONFLICT`: A live editor changed the note body while this body update was applied; nothing was
   *   overwritten. Re-read the note and retry. Recovery: `clients.notes.get`.
   * - `SNAPSHOT_NOT_CREATED`: The restorable snapshot of the previous body could not be saved, so the
   *   body was left unchanged; retry the update. Recovery: `operations.discovery.get`.
   * - `COLLABORATION_PROJECTION_CONFLICT`: The collaboration projection changed during publication.
   *   Recovery: `clients.notes.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `DEAL_NOT_FOUND`: dealId does not name a deal of this account. Recovery: `deals.list`.
   * - `DEAL_CLIENT_MISMATCH`: dealId belongs to a different client than this record; pass a deal of
   *   the same client. Recovery: `deals.list`.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.notes.list`.
   *
   * @example Fix a typo in the title
   * ```ts
   * await moreflow.clientsNotesUpdate({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   noteId: "c4d8e2f6-1a3b-4c5d-9e7f-8a9b0c1d2e3f",
   *   title: "Discovery call 14 Sep - follow-up items"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsNotesUpdate(
    input: ClientsContractMap["clients.notes.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.notes.update"]['output']>;

  /**
   * Batch update clients owner.
   *
   * Sets the owner of up to 500 clients, selected either by clientIds or by a client list filter
   * (the same fields as clients.list; "me" resolves to the caller). ownerUserId must be an active
   * account member (CLIENT_OWNER_NOT_MEMBER otherwise); null unassigns. A filter matching more than
   * 500 clients fails with CLIENT_OWNER_BULK_TOO_LARGE; narrow the filter or pass explicit clientIds
   * instead (larger bulk jobs run from the moreflow web app). Clients already owned by ownerUserId
   * are skipped. Returns the matched count and the ids that changed.
   *
   * Operation `clients.owner.batchUpdate` (mutation, stable, contract v1).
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
   * - `CLIENT_OWNER_NOT_MEMBER`: ownerUserId is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `CLIENT_OWNER_FILTER_INVALID`: An owner filter value is not an active member id, "me" or
   *   "unassigned". Recovery: `clients.list`.
   * - `CLIENT_OWNER_BULK_TOO_LARGE`: The filter matches more clients than the bulk limit; nothing
   *   changed. Recovery: `clients.list`.
   * - `CLIENT_ASSIGN_NOT_ALLOWED`: The account edit policy does not let the caller assign one of the
   *   selected clients; nothing changed. Recovery: `clients.editPolicy.get`.
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own one of
   *   the selected clients; nothing changed. Recovery: `clients.editPolicy.get`.
   * - `CONFLICT`: A client changed during the owner update. Recovery: `clients.list`.
   * - `PROVIDER_ERROR`: The owner change committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.list`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Assign every unassigned lead to a colleague
   * ```ts
   * await moreflow.clientsOwnerBatchUpdate({
   *   ownerUserId: "10000000-0000-4000-8000-000000000003",
   *   filter: {
   *     status: "lead",
   *     filters: [
   *       {
   *         field: "owner",
   *         operator: "is_empty"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsOwnerBatchUpdate(
    input: ClientsContractMap["clients.owner.batchUpdate"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.owner.batchUpdate"]['output']>;

  /**
   * Create clients owner bulk job.
   *
   * Queues an owner job over every active client matching the filter (or every active client when no
   * filter is passed); the exact match count is stored as matchedCount. ownerUserId must be an
   * active account member (CLIENT_OWNER_NOT_MEMBER otherwise); null unassigns. A worker first
   * records the matching clients, then assigns the owner in pages of 100. Each changed client gets
   * the same client.updated and client.owner_changed webhooks and client_owner_changed automation
   * trigger as a single edit, exactly once; clients already owned by ownerUserId are skipped. The
   * new owner gets one summary notification when the job completes. Requires an owner or admin, or
   * the open client edit policy. Use clients.owner.batchUpdate for up to 500 explicit clients
   * instead.
   *
   * Operation `clients.owner.bulkJobs.create` (mutation, beta, contract v1).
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
   * - `CLIENT_ASSIGN_NOT_ALLOWED`: The caller is not an owner or admin and the account client edit
   *   policy is restricted. Recovery: `operations.discovery.get`.
   * - `CLIENT_OWNER_FILTER_INVALID`: The bulk owner filter references an invalid or unknown field.
   *   Recovery: `operations.discovery.get`.
   * - `CLIENT_OWNER_NOT_MEMBER`: The selected owner is not an active member of this account. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Assign every unassigned lead to a colleague
   * ```ts
   * await moreflow.clientsOwnerBulkJobsCreate({
   *   ownerUserId: "10000000-0000-4000-8000-000000000003",
   *   filter: {
   *     status: "lead",
   *     filters: [
   *       {
   *         field: "owner",
   *         operator: "is_empty"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @example Create bulk owner reassignment job
   * ```ts
   * await moreflow.clientsOwnerBulkJobsCreate({
   *   ownerUserId: "4e7a1c3b-8d2f-4b9e-95a6-1f3c7d0e2b58"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsOwnerBulkJobsCreate(
    input: ClientsContractMap["clients.owner.bulkJobs.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.owner.bulkJobs.create"]['output']>;

  /**
   * Get clients owner bulk job.
   *
   * Returns one background owner job: status (queued, running, completed or failed), phase (collect,
   * then apply), matchedCount, collectedCount, processedCount, changedCount and, for a failed job or
   * a running job retrying an effect, errorCode and errorMessage. Poll until status is completed or
   * failed. Read-only.
   *
   * Operation `clients.owner.bulkJobs.get` (query, beta, contract v1).
   *
   * @example Read a job
   * ```ts
   * await moreflow.clientsOwnerBulkJobsGet({
   *   jobId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   * });
   * ```
   *
   * @example Get bulk owner reassignment job
   * ```ts
   * await moreflow.clientsOwnerBulkJobsGet({
   *   jobId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsOwnerBulkJobsGet(
    input: ClientsContractMap["clients.owner.bulkJobs.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.owner.bulkJobs.get"]['output']>;

  /**
   * Create clients public checkout otp.
   *
   * Anonymous. Sends a 6 digit code, valid for 10 minutes, to the entered email address, answering
   * the same way whether or not it belongs to a client. Verify it with
   * clients.public.checkoutOtps.verify. Requires an Idempotency-Key. A shared address answers with
   * the same generic VALIDATION_ERROR as any other refused checkout.
   *
   * Operation `clients.public.checkoutOtps.create` (mutation, beta, contract v3).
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
   * - `NO_CHANNELS_AVAILABLE`: No email address or phone number can receive the code. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Send a code
   * ```ts
   * await moreflow.clientsPublicCheckoutOtpsCreate({
   *   email: "guest@example.test"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsPublicCheckoutOtpsCreate(
    input: ClientsContractMap["clients.public.checkoutOtps.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.public.checkoutOtps.create"]['output']>;

  /**
   * Verify clients public checkout otp.
   *
   * Anonymous. Requires an Idempotency-Key. Checks the code from clients.public.checkoutOtps.create
   * and returns a checkoutVerificationToken (valid 10 minutes) plus the stored client details to
   * prefill the form. Pass the token to meetings.public.bookings.create as
   * checkoutVerificationToken.
   *
   * Operation `clients.public.checkoutOtps.verify` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `NO_OTP`: No code was requested under this id, or (when email is given) not for that address.
   *   Recovery: `clients.public.checkoutOtps.create`.
   * - `INVALID_CODE`: The code is wrong; context.attemptsRemaining says how many tries are left.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_OR_EXPIRED`: The code expired. Recovery: `clients.public.checkoutOtps.create`.
   * - `MAX_ATTEMPTS`: Too many wrong codes. Recovery: `clients.public.checkoutOtps.create`.
   *
   * @example Verify a code
   * ```ts
   * await moreflow.clientsPublicCheckoutOtpsVerify({
   *   otpId: "6a000000-0000-4000-8000-000000000001",
   *   code: "123456"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsPublicCheckoutOtpsVerify(
    input: ClientsContractMap["clients.public.checkoutOtps.verify"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.public.checkoutOtps.verify"]['output']>;

  /**
   * Get clients recipient.
   *
   * Returns the client's saved addresses of one kind (email or phone) and the default recipient a
   * send uses when no recipient is chosen: the primary address, except invoice and payment emails,
   * which go to the first billing-labelled email when one exists. Pass a candidate id as
   * recipient.contactPointId to contracts, offers, invoices, payment-link, portal-link, and meeting
   * sends. Only saved addresses can be chosen; add one with clients.contactPoints.create. Read-only.
   *
   * Operation `clients.recipients.get` (query, beta, contract v2).
   *
   * @example Where does the invoice email go?
   * ```ts
   * await moreflow.clientsRecipientsGet({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60",
   *   kind: "email",
   *   purpose: "invoice"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsRecipientsGet(
    input: ClientsContractMap["clients.recipients.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.recipients.get"]['output']>;

  /**
   * Restore client.
   *
   * Restores 1–200 clients that clients.delete moved to the trash (list them with clients.list
   * lifecycle 'trash') before their permanent deletion 30 days after deleting. Every id must be in
   * the trash: an active client fails with NOT_IN_TRASH and an unknown or other-account id with
   * NOT_FOUND, and nothing is restored unless all ids pass. A restored client whose email another
   * active client now owns fails with CONFLICT. Records a restore activity and emits a
   * client.restored webhook per client.
   *
   * Operation `clients.restore` (mutation, stable, contract v1).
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
   * - `NOT_IN_TRASH`: A requested client is active, so there is nothing to restore. Recovery:
   *   `clients.get`.
   * - `CONFLICT`: A client changed while it was being restored, or an active client already owns its
   *   email. Recovery: `clients.list`.
   *
   * @example Restore a client deleted by mistake
   * ```ts
   * await moreflow.clientsRestore({
   *   clientIds: [
   *     "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsRestore(
    input: ClientsContractMap["clients.restore"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.restore"]['output']>;

  /**
   * Get clients revenue journey.
   *
   * Evaluates a client’s commercial journey (optionally pinned to one offerId) and returns its
   * current stage, the reason code, any blockers, and the next actions that are permitted right now,
   * computed in the given IANA timeZone. Optional nowAt overrides the reference time. Read-only; use
   * it before proposing offers, contracts, or payment steps so the suggested action fits the stage.
   *
   * Operation `clients.revenueJourney.get` (query, stable, contract v1).
   *
   * @example Decide the next commercial step for a client
   * ```ts
   * await moreflow.clientsRevenueJourneyGet({
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   timeZone: "Europe/Berlin"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsRevenueJourneyGet(
    input: ClientsContractMap["clients.revenueJourney.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.revenueJourney.get"]['output']>;

  /**
   * Batch update clients status.
   *
   * Changes the lifecycle status for up to 200 explicitly selected clients after validating tenant
   * ownership, blocked-record rules, and status-specific disqualification reasons. The operation is
   * idempotent for the same tenant request key and returns every updated client.
   *
   * Operation `clients.status.batchUpdate` (mutation, beta, contract v1).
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
   * - `CONFLICT`: A client changed concurrently during the bulk status update. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Move selected leads into follow-up
   * ```ts
   * await moreflow.clientsStatusBatchUpdate({
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   *   ],
   *   status: "follow_up"
   * });
   * ```
   *
   * @example Batch update client status
   * ```ts
   * await moreflow.clientsStatusBatchUpdate({
   *   clientIds: [
   *     "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   *   ],
   *   status: "lead"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsStatusBatchUpdate(
    input: ClientsContractMap["clients.status.batchUpdate"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.status.batchUpdate"]['output']>;

  /**
   * Batch create clients tags.
   *
   * Adds the tags to up to 500 explicitly listed clients (clientIds; filters are rejected, so for
   * every client matching a filter use clients.tags.bulkJobs.create instead). Clients that already
   * carry every tag are skipped. changedClientIds lists only the clients whose tags actually
   * changed, and each one emits a tag_added automation trigger, as clients.update does. Confirm the
   * selection with the user before calling: one call can change up to 500 clients and start
   * automations. The change is reversible: to undo it, call clients.tags.batchDelete with the same
   * tagIds and only the returned changedClientIds (exact unless another edit happened in between).
   * An unknown clientId fails with NOT_FOUND and changes nothing; more than 500 ids fails
   * validation. The input has no idempotencyKey field, so send an Idempotency-Key header (over MCP,
   * pass the MCP write tool idempotencyKey argument). A retry with the same key and body replays the
   * stored result with Idempotency-Replayed: true and changes nothing again; reusing the key for a
   * different body returns 409 IDEMPOTENCY_CONFLICT, so use a new key; 409 IDEMPOTENCY_IN_PROGRESS
   * means the identical request is still running, so wait details.retryAfterSeconds and retry with
   * the same key. Requires account membership and a signed-in user.
   *
   * Operation `clients.tags.batchCreate` (mutation, stable, contract v1).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own the
   *   client; nothing changed. Recovery: `clients.editPolicy.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.get`.
   *
   * @example Tag two clients
   * ```ts
   * await moreflow.clientsTagsBatchCreate({
   *   tagIds: [
   *     "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *   ],
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsBatchCreate(
    input: ClientsContractMap["clients.tags.batchCreate"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.batchCreate"]['output']>;

  /**
   * Batch delete clients tags.
   *
   * Removes the tags from up to 500 explicitly listed clients (clientIds; filters are rejected, so
   * for every client matching a filter use clients.tags.bulkJobs.create instead). Clients that carry
   * none of the tags are skipped. changedClientIds lists only the clients that actually lost a tag,
   * and each one emits a tag_removed automation trigger, as clients.update does. Confirm the
   * selection with the user before calling: one call can change up to 500 clients and start
   * automations. The change is reversible: to undo it, call clients.tags.batchCreate with the same
   * tagIds and only the returned changedClientIds (exact unless another edit happened in between).
   * An unknown clientId fails with NOT_FOUND and changes nothing; more than 500 ids fails
   * validation. The input has no idempotencyKey field, so send an Idempotency-Key header (over MCP,
   * pass the MCP write tool idempotencyKey argument). A retry with the same key and body replays the
   * stored result with Idempotency-Replayed: true and changes nothing again; reusing the key for a
   * different body returns 409 IDEMPOTENCY_CONFLICT, so use a new key; 409 IDEMPOTENCY_IN_PROGRESS
   * means the identical request is still running, so wait details.retryAfterSeconds and retry with
   * the same key. Requires account membership and a signed-in user.
   *
   * Operation `clients.tags.batchDelete` (mutation, stable, contract v1).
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
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the caller does not own the
   *   client; nothing changed. Recovery: `clients.editPolicy.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   * - `PROVIDER_ERROR`: The change is saved, but its automation trigger could not be queued; read the
   *   record before retrying. Recovery: `clients.get`.
   *
   * @example Untag two clients
   * ```ts
   * await moreflow.clientsTagsBatchDelete({
   *   tagIds: [
   *     "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *   ],
   *   clientIds: [
   *     "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsBatchDelete(
    input: ClientsContractMap["clients.tags.batchDelete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.batchDelete"]['output']>;

  /**
   * Create clients tags bulk job.
   *
   * Queues a bulk tag job over every active client matching the filter (or every active client when
   * no filter is passed). Returns the standard job resource with status queued; progress.total is
   * the exact match count. A worker applies the change in pages of 100 clients, emits the same
   * tag_added or tag_removed automation trigger as a single edit for each client that changes, and
   * advances progress.completed (clients visited) and changedCount (clients changed). There is no
   * client cap for filter scopes. Use clients.tags.batchCreate or clients.tags.batchDelete for an
   * explicit list of up to 500 clients instead. Confirm the filter and tagIds with the user before
   * calling: the job can change every matching client and start automations, and it is not undone
   * automatically: to reverse it, start a second job with the opposite mode, which may match a
   * different client set if client data changed in between. Call clients.tags.bulkJobs.estimate
   * first to see the expected match count. The input has no idempotencyKey field, so send an
   * Idempotency-Key header (over MCP, pass the MCP write tool idempotencyKey argument). A retry with
   * the same key and body replays the stored job with Idempotency-Replayed: true and starts no
   * second job; reusing the key for a different body returns 409 IDEMPOTENCY_CONFLICT, so use a new
   * key; 409 IDEMPOTENCY_IN_PROGRESS means the identical request is still running, so wait
   * details.retryAfterSeconds and retry with the same key. A missing tag fails with NOT_FOUND, so
   * list tags with clients.tags.list first. Requires account membership and a signed-in user.
   *
   * Operation `clients.tags.bulkJobs.create` (job, stable, contract v1).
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
   * - `CLIENT_OWNER_FILTER_INVALID`: An owner filter value is not an active member id, "me" or
   *   "unassigned". Recovery: `users.memberships.list`.
   * - `CLIENT_EDIT_NOT_OWNER`: The account edit policy is edit_own and the filter matches clients the
   *   caller does not own; nothing changed. Recovery: `clients.editPolicy.get`.
   *
   * @example Tag every lead
   * ```ts
   * await moreflow.clientsTagsBulkJobsCreate({
   *   mode: "add",
   *   tagIds: [
   *     "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *   ],
   *   filter: {
   *     status: "lead"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsBulkJobsCreate(
    input: ClientsContractMap["clients.tags.bulkJobs.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.bulkJobs.create"]['output']>;

  /**
   * Estimate clients tags bulk job.
   *
   * Returns the exact number of active clients that the filter matches, using the same fields and
   * visibility as clients.list. Use it to confirm the size of a bulk tag job before
   * clients.tags.bulk.start. Omitting the filter counts every active client. Read-only.
   *
   * Operation `clients.tags.bulkJobs.estimate` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CLIENT_OWNER_FILTER_INVALID`: An owner filter value is not an active member id, "me" or
   *   "unassigned". Recovery: `users.memberships.list`.
   *
   * @example Count leads
   * ```ts
   * await moreflow.clientsTagsBulkJobsEstimate({
   *   filter: {
   *     status: "lead"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsBulkJobsEstimate(
    input?: ClientsContractMap["clients.tags.bulkJobs.estimate"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.bulkJobs.estimate"]['output']>;

  /**
   * Get clients tags bulk job.
   *
   * Returns one bulk tag job as the standard job resource: status (queued, running, succeeded or
   * failed; a tag job has no cancel), progress {completed: clients visited, total: clients matched},
   * changedCount and, for a failed job, error {code, message}. Poll until status is succeeded or
   * failed. Read-only.
   *
   * Operation `clients.tags.bulkJobs.get` (query, stable, contract v1).
   *
   * @example Read a job
   * ```ts
   * await moreflow.clientsTagsBulkJobsGet({
   *   jobId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsBulkJobsGet(
    input: ClientsContractMap["clients.tags.bulkJobs.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.bulkJobs.get"]['output']>;

  /**
   * Update clients tags color.
   *
   * Sets the semantic colour of one tag (neutral, success, warning or destructive) or clears it with
   * color null. Colours are names, never hex values; the UI maps each name to a design token.
   * Requires an account owner or admin.
   *
   * Operation `clients.tags.color.update` (mutation, beta, contract v2).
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
   * @example Mark a tag as warning
   * ```ts
   * await moreflow.clientsTagsColorUpdate({
   *   tagId: "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a",
   *   color: "warning"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsColorUpdate(
    input: ClientsContractMap["clients.tags.color.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.color.update"]['output']>;

  /**
   * Delete clients tag.
   *
   * Deletes one tag and removes it from every client that carries it, emitting tag_removed for each
   * affected client. Refuses with TAG_BULK_LIMIT_EXCEEDED when more than 500 clients carry the tag;
   * remove it from those clients in batches first. Requires an account owner or admin.
   *
   * Operation `clients.tags.delete` (mutation, beta, contract v2).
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
   * - `TAG_IN_USE_BY_AUTOMATIONS`: One or more automations still reference this tag. Recovery:
   *   `automations.list`.
   * - `TAG_BULK_LIMIT_EXCEEDED`: More than 500 clients carry this tag; remove it in batches first.
   *   Recovery: `clients.tags.batchDelete`.
   * - `TAG_REFERENCE_CHECK_UNAVAILABLE`: Automation references could not be checked in this runtime.
   *   Recovery: `clients.tags.list`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The tag deletion is saved, but this runtime has no
   *   automation trigger dispatcher, so pending automation triggers were not dispatched.
   * - `PROVIDER_ERROR`: The tag deletion is saved, but required effect delivery remains pending; read
   *   the tags before retrying. Recovery: `clients.tags.list`.
   *
   * @example Delete an unused tag
   * ```ts
   * await moreflow.clientsTagsDelete({
   *   tagId: "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsDelete(
    input: ClientsContractMap["clients.tags.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.delete"]['output']>;

  /**
   * List clients tags.
   *
   * Returns the account's tags as a cursor-paged list sorted by name, each with id, name, colour (a
   * semantic name or null) and usageCount (non-archived clients that carry it). Follow nextCursor
   * until it is null to read every tag. Use it to resolve a tag name to its id before filtering
   * client lists, before creating a tag with clients.tags.update, or before renaming, recolouring,
   * merging or deleting a tag.
   *
   * Operation `clients.tags.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("clients.tags.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The tag cursor is malformed. Recovery: `clients.tags.list`.
   *
   * @example Load the tag catalog
   * ```ts
   * await moreflow.clientsTagsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsList(
    input?: ClientsContractMap["clients.tags.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.list"]['output']>;

  /**
   * Create clients tags merge.
   *
   * Moves every client of the source tags onto the target tag, keeps one assignment where a client
   * already had the target, deletes the source tags, and emits tag_added for each client that newly
   * receives the target and tag_removed for each source it lost. Refuses with
   * TAG_BULK_LIMIT_EXCEEDED when more than 500 clients carry a source tag; remove the tag from those
   * clients in batches first. Requires an account owner or admin.
   *
   * Operation `clients.tags.merges.create` (mutation, beta, contract v2).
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
   * - `TAG_BULK_LIMIT_EXCEEDED`: More than 500 clients carry a source tag; remove it in batches first.
   *   Recovery: `clients.tags.batchDelete`.
   * - `TAG_REFERENCE_CHECK_UNAVAILABLE`: Automation references could not be checked in this runtime.
   *   Recovery: `clients.tags.list`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The tag merge is saved, but this runtime has no
   *   automation trigger dispatcher, so pending automation triggers were not dispatched.
   * - `PROVIDER_ERROR`: The tag merge is saved, but required effect delivery remains pending; read the
   *   tags before retrying. Recovery: `clients.tags.list`.
   *
   * @example Merge two spellings of a trade fair tag
   * ```ts
   * await moreflow.clientsTagsMergesCreate({
   *   sourceTagIds: [
   *     "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *   ],
   *   targetTagId: "1d0f2e3b-4c5d-4e6f-9a7b-8c9d0e1f2a3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsMergesCreate(
    input: ClientsContractMap["clients.tags.merges.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.merges.create"]['output']>;

  /**
   * Update clients tags name.
   *
   * Renames one tag. Names are unique per account ignoring case and surrounding spaces. When another
   * tag already has the name, the operation fails with TAG_NAME_TAKEN and recovery points to
   * clients.tags.merges.create, which folds the two tags together instead. Clients keep their
   * assignments; only the label changes. Requires an account owner or admin.
   *
   * Operation `clients.tags.name.update` (mutation, beta, contract v2).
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
   * - `TAG_NAME_TAKEN`: Another tag of this account already has that name. Recovery:
   *   `clients.tags.merges.create`.
   *
   * @example Rename a tag
   * ```ts
   * await moreflow.clientsTagsNameUpdate({
   *   tagId: "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a",
   *   name: "Messe 2027"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsNameUpdate(
    input: ClientsContractMap["clients.tags.name.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.name.update"]['output']>;

  /**
   * Update clients tag.
   *
   * Idempotently ensures a tag with the given name exists in the account and returns it. It is
   * naturally idempotent by name: the name is trimmed and lowercased before matching, so calling it
   * again with the same name returns the same tag id instead of a duplicate. Creating a tag does not
   * assign it to any client; it only adds a reusable label. It is a reversible local write under the
   * default confirmation policy, so it needs no separate confirmation step. The input has no
   * idempotencyKey field, so send an Idempotency-Key header (over MCP, pass the MCP write tool
   * idempotencyKey argument). A retry with the same key and body replays the stored tag with
   * Idempotency-Replayed: true; reusing the key for a different body returns 409
   * IDEMPOTENCY_CONFLICT, so use a new key. Requires a signed-in account member. Renaming,
   * recolouring, merging, or deleting tags is managed in the moreflow web app.
   *
   * Operation `clients.tags.update` (mutation, stable, contract v1).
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
   * @example Create a tag for trade-fair leads
   * ```ts
   * await moreflow.clientsTagsUpdate({
   *   name: "Messe 2026"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTagsUpdate(
    input: ClientsContractMap["clients.tags.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.tags.update"]['output']>;

  /**
   * Get client touchpoint.
   *
   * Returns one touchpoint of the client: acquisition channel, UTM values, ad click ids, ad platform
   * ids and names, landing page, referrer, visitor id, the source record (sourceType, sourceId) and
   * when it occurred. NOT_FOUND when the client or the touchpoint does not exist in this account, or
   * the touchpoint belongs to another client; list them with clients.touchpoints.list.
   *
   * Operation `clients.touchpoints.get` (query, beta, contract v4).
   *
   * @example Open a touchpoint
   * ```ts
   * await moreflow.clientsTouchpointsGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   touchpointId: "0b6f2d4e-8a1c-4e3b-9f5d-7c2a1e0b8d64"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTouchpointsGet(
    input: ClientsContractMap["clients.touchpoints.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.touchpoints.get"]['output']>;

  /**
   * List client touchpoints.
   *
   * Returns a cursor-paginated page of the client’s touchpoints as {items, nextCursor}, oldest first
   * by default (orderBy occurredAt desc for newest first). Each touchpoint is one inbound conversion
   * (form submission, booking, chatbot lead, ad platform lead, ...) with its acquisition channel,
   * UTM values, ad click ids, ad platform ids and names, landing page, referrer and the source
   * record id. The first touch is the first item of orderBy occurredAt asc and the latest the first
   * of occurredAt desc; a deal is credited to the latest touch at or before its creation. Trashed
   * clients stay readable. NOT_FOUND when the client does not exist in this account.
   *
   * Operation `clients.touchpoints.list` (query, beta, contract v4).
   * Cursor-paginated: `iterate("clients.touchpoints.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or was issued for the other order. Recovery:
   *   `clients.touchpoints.list`.
   *
   * @example Show where a client came from
   * ```ts
   * await moreflow.clientsTouchpointsList({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   limit: 25
   * });
   * ```
   *
   * @example Newest touches first
   * ```ts
   * await moreflow.clientsTouchpointsList({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   orderBy: "occurredAt desc",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsTouchpointsList(
    input: ClientsContractMap["clients.touchpoints.list"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.touchpoints.list"]['output']>;

  /**
   * Update client.
   *
   * Applies a partial update to one client identified by clientId: only the supplied fields change,
   * and status changes are validated against the pipeline lifecycle (for example a disqualification
   * reason is required for not_qualified). Supplying email or phoneNumber replaces that kind’s
   * primary; if the value is already a secondary address on this client, it is promoted and the
   * former primary stays as a secondary. A genuinely new address also becomes primary. Pass
   * expectedVersion to fail with a conflict instead of overwriting a concurrent edit. Supplying
   * privacyConsent or trackingConsent records a staff_manual grant or withdrawal in the consent
   * ledger, recorded by the calling user; when an AI agent supplies either, the call always needs
   * the person’s confirmation, and the consent event records the agent as its actor kind. Records an
   * activity, publishes an operation event, and returns the updated client. Previous values are not
   * restored automatically, but every field can be edited again.
   *
   * Operation `clients.update` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The record changed concurrently or an active client already owns the email.
   *   Recovery: `clients.get`.
   * - `PROVIDER_ERROR`: The client write committed but required effect delivery remains pending; read
   *   the committed state before retrying. Recovery: `clients.get`.
   * - `CLIENT_CONSENT_RECORDER_REQUIRED`: Consent fields were sent without a signed-in staff member as
   *   the recorder; nothing was recorded. Send the update without privacyConsent or trackingConsent.
   *   Recovery: `operations.discovery.get`.
   * - `CLIENT_OWNER_NOT_MEMBER`: ownerUserId is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `CONFIGURATION_ERROR`: Consent fields were sent, but the client consent ledger is not available
   *   in this runtime; nothing was read or recorded.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The change is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not repeat the
   *   write.
   *
   * @example Mark a client as appointment scheduled and correct the phone number
   * ```ts
   * await moreflow.clientsUpdate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   status: "appointment_scheduled",
   *   phoneNumber: "+49 40 7654321",
   *   expectedVersion: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsUpdate(
    input: ClientsContractMap["clients.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.update"]['output']>;

  /**
   * Create clients upload links share link.
   *
   * Creates the file-upload share link for one client, or renews an expired one, and returns it with
   * the raw token, expiry, and file limit. Fails with CONFLICT while an active link already exists;
   * check clients.uploadLinks.shareLinks.get first. The returned token is a bearer capability: share
   * the link only with the client it was created for.
   *
   * Operation `clients.uploadLinks.shareLinks.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: An active client upload link already exists for this client. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Create an upload link for a client to send documents
   * ```ts
   * await moreflow.clientsUploadLinksShareLinksCreate({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   expiresInDays: 14,
   *   maxFiles: 10
   * });
   * ```
   *
   * @example Create upload link share link
   * ```ts
   * await moreflow.clientsUploadLinksShareLinksCreate({
   *   clientId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsUploadLinksShareLinksCreate(
    input: ClientsContractMap["clients.uploadLinks.shareLinks.create"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.uploadLinks.shareLinks.create"]['output']>;

  /**
   * Delete clients upload links share link.
   *
   * Revokes a client's file-upload link so the client can no longer upload through it; files already
   * uploaded stay in the client folder. A revoked link cannot be reactivated; create a new one with
   * clients.uploadLinks.shareLinks.create.
   *
   * Operation `clients.uploadLinks.shareLinks.delete` (mutation, beta, contract v3).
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
   * @example Delete upload link share link
   * ```ts
   * await moreflow.clientsUploadLinksShareLinksDelete({
   *   clientId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b",
   *   linkId: "4e7a1c3b-8d2f-4b9e-95a6-1f3c7d0e2b58"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsUploadLinksShareLinksDelete(
    input: ClientsContractMap["clients.uploadLinks.shareLinks.delete"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.uploadLinks.shareLinks.delete"]['output']>;

  /**
   * Get clients upload links share link.
   *
   * Returns the currently active file-upload share link for one client (public URL, expiry, status).
   * Fails with NOT_FOUND, recovering to clients.uploadLinks.shareLinks.create, when no active link
   * exists. Upload links let a client submit documents without logging in. Read-only.
   *
   * Operation `clients.uploadLinks.shareLinks.get` (query, beta, contract v2).
   *
   * @example Check whether a client already has an upload link to share
   * ```ts
   * await moreflow.clientsUploadLinksShareLinksGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @example Get upload link share link
   * ```ts
   * await moreflow.clientsUploadLinksShareLinksGet({
   *   clientId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsUploadLinksShareLinksGet(
    input: ClientsContractMap["clients.uploadLinks.shareLinks.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.uploadLinks.shareLinks.get"]['output']>;

  /**
   * Update clients upload links share link.
   *
   * Changes the target folder, expiry or file limit of a client's file-upload link and rotates its
   * token. The previously shared URL stops working immediately and cannot be restored, so send the
   * client the new link from the result. Only the active link can be updated; a revoked link returns
   * NOT_FOUND, so create a new one with clients.uploadLinks.shareLinks.create.
   *
   * Operation `clients.uploadLinks.shareLinks.update` (mutation, beta, contract v3).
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
   * @example Update upload link share link
   * ```ts
   * await moreflow.clientsUploadLinksShareLinksUpdate({
   *   clientId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b",
   *   linkId: "4e7a1c3b-8d2f-4b9e-95a6-1f3c7d0e2b58",
   *   expiresInDays: 7
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsUploadLinksShareLinksUpdate(
    input: ClientsContractMap["clients.uploadLinks.shareLinks.update"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.uploadLinks.shareLinks.update"]['output']>;

  /**
   * Get website journey of a client.
   *
   * Returns the website sessions of the browsers the client identified with consent and of the visit
   * its lead came from (when the visit link is on), newest first, with entry referrer, UTM source,
   * medium and campaign, landing page, pages, autocapture button and link clicks, goal events and
   * experiment variants, plus first and last seen. A client with neither has an empty journey. A
   * server outcome (booking, contract, payment) counts as a goal event of the visit session it is
   * linked to; other server events are not part of it. Readable by every member who may read the
   * client.
   *
   * Operation `clients.websiteJourney.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `clients.websiteJourney.get`.
   *
   * @example Journey of one client
   * ```ts
   * await moreflow.clientsWebsiteJourneyGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  clientsWebsiteJourneyGet(
    input: ClientsContractMap["clients.websiteJourney.get"]['input'],
    options?: RequestOptions
  ): Promise<ClientsContractMap["clients.websiteJourney.get"]['output']>;
}

export const clientsMethodEntries: ReadonlyArray<readonly [method: string, operationId: ClientsOperationId]> = [
  ["clientsBatchDelete", "clients.batchDelete"],
  ["clientsCapabilitiesGet", "clients.capabilities.get"],
  ["clientsConsentEventBatchesCreate", "clients.consent.eventBatches.create"],
  ["clientsConsentGet", "clients.consent.get"],
  ["clientsContactPointsCreate", "clients.contactPoints.create"],
  ["clientsContactPointsDelete", "clients.contactPoints.delete"],
  ["clientsContactPointsPrimaryUpdate", "clients.contactPoints.primary.update"],
  ["clientsContactPointsUpdate", "clients.contactPoints.update"],
  ["clientsCreate", "clients.create"],
  ["clientsCustomFieldsArchive", "clients.customFields.archive"],
  ["clientsCustomFieldsList", "clients.customFields.list"],
  ["clientsCustomFieldsUnarchive", "clients.customFields.unarchive"],
  ["clientsCustomFieldsUpdate", "clients.customFields.update"],
  ["clientsCustomFieldValuesUpdate", "clients.customFieldValues.update"],
  ["clientsDelete", "clients.delete"],
  ["clientsDetailSummaryGet", "clients.detailSummary.get"],
  ["clientsDuplicatesDismissalsCreate", "clients.duplicates.dismissals.create"],
  ["clientsDuplicatesList", "clients.duplicates.list"],
  ["clientsDuplicatesMatchesList", "clients.duplicates.matches.list"],
  ["clientsEditPolicyGet", "clients.editPolicy.get"],
  ["clientsEditPolicyUpdate", "clients.editPolicy.update"],
  ["clientsFollowUpsComplete", "clients.followUps.complete"],
  ["clientsFollowUpsCreate", "clients.followUps.create"],
  ["clientsFollowUpsDelete", "clients.followUps.delete"],
  ["clientsFollowUpsDueList", "clients.followUps.due.list"],
  ["clientsFollowUpsImport", "clients.followUps.import"],
  ["clientsFollowUpsList", "clients.followUps.list"],
  ["clientsFollowUpsManagerTransferOwnership", "clients.followUps.manager.transferOwnership"],
  ["clientsFollowUpsOccurrencesUpdate", "clients.followUps.occurrences.update"],
  ["clientsFollowUpsOwnerCountsList", "clients.followUps.ownerCounts.list"],
  ["clientsFollowUpsRestore", "clients.followUps.restore"],
  ["clientsFollowUpsUpdate", "clients.followUps.update"],
  ["clientsGet", "clients.get"],
  ["clientsImportDocumentAttachmentsCreate", "clients.import.documentAttachments.create"],
  ["clientsImportJobsGet", "clients.import.jobs.get"],
  ["clientsImportRevertsCreate", "clients.import.reverts.create"],
  ["clientsImportRowExportsGet", "clients.import.rowExports.get"],
  ["clientsImportRowsGet", "clients.import.rows.get"],
  ["clientsInboundAssignmentGet", "clients.inboundAssignment.get"],
  ["clientsInboundAssignmentUpdate", "clients.inboundAssignment.update"],
  ["clientsLifecycleBlocksCreate", "clients.lifecycle.blocks.create"],
  ["clientsLifecycleBlocksDelete", "clients.lifecycle.blocks.delete"],
  ["clientsList", "clients.list"],
  ["clientsMergePreviewsGet", "clients.mergePreviews.get"],
  ["clientsMergesCreate", "clients.merges.create"],
  ["clientsNotesBatchGet", "clients.notes.batchGet"],
  ["clientsNotesCreate", "clients.notes.create"],
  ["clientsNotesDelete", "clients.notes.delete"],
  ["clientsNotesGet", "clients.notes.get"],
  ["clientsNotesList", "clients.notes.list"],
  ["clientsNotesUpdate", "clients.notes.update"],
  ["clientsOwnerBatchUpdate", "clients.owner.batchUpdate"],
  ["clientsOwnerBulkJobsCreate", "clients.owner.bulkJobs.create"],
  ["clientsOwnerBulkJobsGet", "clients.owner.bulkJobs.get"],
  ["clientsPublicCheckoutOtpsCreate", "clients.public.checkoutOtps.create"],
  ["clientsPublicCheckoutOtpsVerify", "clients.public.checkoutOtps.verify"],
  ["clientsRecipientsGet", "clients.recipients.get"],
  ["clientsRestore", "clients.restore"],
  ["clientsRevenueJourneyGet", "clients.revenueJourney.get"],
  ["clientsStatusBatchUpdate", "clients.status.batchUpdate"],
  ["clientsTagsBatchCreate", "clients.tags.batchCreate"],
  ["clientsTagsBatchDelete", "clients.tags.batchDelete"],
  ["clientsTagsBulkJobsCreate", "clients.tags.bulkJobs.create"],
  ["clientsTagsBulkJobsEstimate", "clients.tags.bulkJobs.estimate"],
  ["clientsTagsBulkJobsGet", "clients.tags.bulkJobs.get"],
  ["clientsTagsColorUpdate", "clients.tags.color.update"],
  ["clientsTagsDelete", "clients.tags.delete"],
  ["clientsTagsList", "clients.tags.list"],
  ["clientsTagsMergesCreate", "clients.tags.merges.create"],
  ["clientsTagsNameUpdate", "clients.tags.name.update"],
  ["clientsTagsUpdate", "clients.tags.update"],
  ["clientsTouchpointsGet", "clients.touchpoints.get"],
  ["clientsTouchpointsList", "clients.touchpoints.list"],
  ["clientsUpdate", "clients.update"],
  ["clientsUploadLinksShareLinksCreate", "clients.uploadLinks.shareLinks.create"],
  ["clientsUploadLinksShareLinksDelete", "clients.uploadLinks.shareLinks.delete"],
  ["clientsUploadLinksShareLinksGet", "clients.uploadLinks.shareLinks.get"],
  ["clientsUploadLinksShareLinksUpdate", "clients.uploadLinks.shareLinks.update"],
  ["clientsWebsiteJourneyGet", "clients.websiteJourney.get"],
];

export function createClientsModuleClient(invoker: OperationInvoker): ClientsModuleClient {
  return {
    batchDelete(input, options) {
      return invoker.invokeOperation("clients.batchDelete", input, options) as Promise<ClientsContractMap["clients.batchDelete"]['output']>;
    },
    capabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("clients.capabilities.get", input, options) as Promise<ClientsContractMap["clients.capabilities.get"]['output']>;
    },
    consentEventBatchesCreate(input, options) {
      return invoker.invokeOperation("clients.consent.eventBatches.create", input, options) as Promise<ClientsContractMap["clients.consent.eventBatches.create"]['output']>;
    },
    consentGet(input, options) {
      return invoker.invokeOperation("clients.consent.get", input, options) as Promise<ClientsContractMap["clients.consent.get"]['output']>;
    },
    contactPointsCreate(input, options) {
      return invoker.invokeOperation("clients.contactPoints.create", input, options) as Promise<ClientsContractMap["clients.contactPoints.create"]['output']>;
    },
    contactPointsDelete(input, options) {
      return invoker.invokeOperation("clients.contactPoints.delete", input, options) as Promise<ClientsContractMap["clients.contactPoints.delete"]['output']>;
    },
    contactPointsPrimaryUpdate(input, options) {
      return invoker.invokeOperation("clients.contactPoints.primary.update", input, options) as Promise<ClientsContractMap["clients.contactPoints.primary.update"]['output']>;
    },
    contactPointsUpdate(input, options) {
      return invoker.invokeOperation("clients.contactPoints.update", input, options) as Promise<ClientsContractMap["clients.contactPoints.update"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("clients.create", input, options) as Promise<ClientsContractMap["clients.create"]['output']>;
    },
    customFieldsArchive(input, options) {
      return invoker.invokeOperation("clients.customFields.archive", input, options) as Promise<ClientsContractMap["clients.customFields.archive"]['output']>;
    },
    customFieldsList(input = {}, options) {
      return invoker.invokeOperation("clients.customFields.list", input, options) as Promise<ClientsContractMap["clients.customFields.list"]['output']>;
    },
    customFieldsUnarchive(input, options) {
      return invoker.invokeOperation("clients.customFields.unarchive", input, options) as Promise<ClientsContractMap["clients.customFields.unarchive"]['output']>;
    },
    customFieldsUpdate(input, options) {
      return invoker.invokeOperation("clients.customFields.update", input, options) as Promise<ClientsContractMap["clients.customFields.update"]['output']>;
    },
    customFieldValuesUpdate(input, options) {
      return invoker.invokeOperation("clients.customFieldValues.update", input, options) as Promise<ClientsContractMap["clients.customFieldValues.update"]['output']>;
    },
    delete(input, options) {
      return invoker.invokeOperation("clients.delete", input, options) as Promise<ClientsContractMap["clients.delete"]['output']>;
    },
    detailSummaryGet(input, options) {
      return invoker.invokeOperation("clients.detailSummary.get", input, options) as Promise<ClientsContractMap["clients.detailSummary.get"]['output']>;
    },
    duplicatesDismissalsCreate(input, options) {
      return invoker.invokeOperation("clients.duplicates.dismissals.create", input, options) as Promise<ClientsContractMap["clients.duplicates.dismissals.create"]['output']>;
    },
    duplicatesList(input = {}, options) {
      return invoker.invokeOperation("clients.duplicates.list", input, options) as Promise<ClientsContractMap["clients.duplicates.list"]['output']>;
    },
    duplicatesMatchesList(input = {}, options) {
      return invoker.invokeOperation("clients.duplicates.matches.list", input, options) as Promise<ClientsContractMap["clients.duplicates.matches.list"]['output']>;
    },
    editPolicyGet(input = {}, options) {
      return invoker.invokeOperation("clients.editPolicy.get", input, options) as Promise<ClientsContractMap["clients.editPolicy.get"]['output']>;
    },
    editPolicyUpdate(input, options) {
      return invoker.invokeOperation("clients.editPolicy.update", input, options) as Promise<ClientsContractMap["clients.editPolicy.update"]['output']>;
    },
    followUpsComplete(input = {}, options) {
      return invoker.invokeOperation("clients.followUps.complete", input, options) as Promise<ClientsContractMap["clients.followUps.complete"]['output']>;
    },
    followUpsCreate(input, options) {
      return invoker.invokeOperation("clients.followUps.create", input, options) as Promise<ClientsContractMap["clients.followUps.create"]['output']>;
    },
    followUpsDelete(input, options) {
      return invoker.invokeOperation("clients.followUps.delete", input, options) as Promise<ClientsContractMap["clients.followUps.delete"]['output']>;
    },
    followUpsDueList(input, options) {
      return invoker.invokeOperation("clients.followUps.due.list", input, options) as Promise<ClientsContractMap["clients.followUps.due.list"]['output']>;
    },
    followUpsImport(input, options) {
      return invoker.invokeOperation("clients.followUps.import", input, options) as Promise<ClientsContractMap["clients.followUps.import"]['output']>;
    },
    followUpsList(input = {}, options) {
      return invoker.invokeOperation("clients.followUps.list", input, options) as Promise<ClientsContractMap["clients.followUps.list"]['output']>;
    },
    followUpsManagerTransferOwnership(input, options) {
      return invoker.invokeOperation("clients.followUps.manager.transferOwnership", input, options) as Promise<ClientsContractMap["clients.followUps.manager.transferOwnership"]['output']>;
    },
    followUpsOccurrencesUpdate(input, options) {
      return invoker.invokeOperation("clients.followUps.occurrences.update", input, options) as Promise<ClientsContractMap["clients.followUps.occurrences.update"]['output']>;
    },
    followUpsOwnerCountsList(input = {}, options) {
      return invoker.invokeOperation("clients.followUps.ownerCounts.list", input, options) as Promise<ClientsContractMap["clients.followUps.ownerCounts.list"]['output']>;
    },
    followUpsRestore(input, options) {
      return invoker.invokeOperation("clients.followUps.restore", input, options) as Promise<ClientsContractMap["clients.followUps.restore"]['output']>;
    },
    followUpsUpdate(input = {}, options) {
      return invoker.invokeOperation("clients.followUps.update", input, options) as Promise<ClientsContractMap["clients.followUps.update"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("clients.get", input, options) as Promise<ClientsContractMap["clients.get"]['output']>;
    },
    importDocumentAttachmentsCreate(input, options) {
      return invoker.invokeOperation("clients.import.documentAttachments.create", input, options) as Promise<ClientsContractMap["clients.import.documentAttachments.create"]['output']>;
    },
    importJobsGet(input = {}, options) {
      return invoker.invokeOperation("clients.import.jobs.get", input, options) as Promise<ClientsContractMap["clients.import.jobs.get"]['output']>;
    },
    importRevertsCreate(input, options) {
      return invoker.invokeOperation("clients.import.reverts.create", input, options) as Promise<ClientsContractMap["clients.import.reverts.create"]['output']>;
    },
    importRowExportsGet(input, options) {
      return invoker.invokeOperation("clients.import.rowExports.get", input, options) as Promise<ClientsContractMap["clients.import.rowExports.get"]['output']>;
    },
    importRowsGet(input, options) {
      return invoker.invokeOperation("clients.import.rows.get", input, options) as Promise<ClientsContractMap["clients.import.rows.get"]['output']>;
    },
    inboundAssignmentGet(input = {}, options) {
      return invoker.invokeOperation("clients.inboundAssignment.get", input, options) as Promise<ClientsContractMap["clients.inboundAssignment.get"]['output']>;
    },
    inboundAssignmentUpdate(input, options) {
      return invoker.invokeOperation("clients.inboundAssignment.update", input, options) as Promise<ClientsContractMap["clients.inboundAssignment.update"]['output']>;
    },
    lifecycleBlocksCreate(input, options) {
      return invoker.invokeOperation("clients.lifecycle.blocks.create", input, options) as Promise<ClientsContractMap["clients.lifecycle.blocks.create"]['output']>;
    },
    lifecycleBlocksDelete(input, options) {
      return invoker.invokeOperation("clients.lifecycle.blocks.delete", input, options) as Promise<ClientsContractMap["clients.lifecycle.blocks.delete"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("clients.list", input, options) as Promise<ClientsContractMap["clients.list"]['output']>;
    },
    mergePreviewsGet(input, options) {
      return invoker.invokeOperation("clients.mergePreviews.get", input, options) as Promise<ClientsContractMap["clients.mergePreviews.get"]['output']>;
    },
    mergesCreate(input, options) {
      return invoker.invokeOperation("clients.merges.create", input, options) as Promise<ClientsContractMap["clients.merges.create"]['output']>;
    },
    notesBatchGet(input, options) {
      return invoker.invokeOperation("clients.notes.batchGet", input, options) as Promise<ClientsContractMap["clients.notes.batchGet"]['output']>;
    },
    notesCreate(input, options) {
      return invoker.invokeOperation("clients.notes.create", input, options) as Promise<ClientsContractMap["clients.notes.create"]['output']>;
    },
    notesDelete(input, options) {
      return invoker.invokeOperation("clients.notes.delete", input, options) as Promise<ClientsContractMap["clients.notes.delete"]['output']>;
    },
    notesGet(input, options) {
      return invoker.invokeOperation("clients.notes.get", input, options) as Promise<ClientsContractMap["clients.notes.get"]['output']>;
    },
    notesList(input, options) {
      return invoker.invokeOperation("clients.notes.list", input, options) as Promise<ClientsContractMap["clients.notes.list"]['output']>;
    },
    notesUpdate(input, options) {
      return invoker.invokeOperation("clients.notes.update", input, options) as Promise<ClientsContractMap["clients.notes.update"]['output']>;
    },
    ownerBatchUpdate(input, options) {
      return invoker.invokeOperation("clients.owner.batchUpdate", input, options) as Promise<ClientsContractMap["clients.owner.batchUpdate"]['output']>;
    },
    ownerBulkJobsCreate(input, options) {
      return invoker.invokeOperation("clients.owner.bulkJobs.create", input, options) as Promise<ClientsContractMap["clients.owner.bulkJobs.create"]['output']>;
    },
    ownerBulkJobsGet(input, options) {
      return invoker.invokeOperation("clients.owner.bulkJobs.get", input, options) as Promise<ClientsContractMap["clients.owner.bulkJobs.get"]['output']>;
    },
    publicCheckoutOtpsCreate(input, options) {
      return invoker.invokeOperation("clients.public.checkoutOtps.create", input, options) as Promise<ClientsContractMap["clients.public.checkoutOtps.create"]['output']>;
    },
    publicCheckoutOtpsVerify(input, options) {
      return invoker.invokeOperation("clients.public.checkoutOtps.verify", input, options) as Promise<ClientsContractMap["clients.public.checkoutOtps.verify"]['output']>;
    },
    recipientsGet(input, options) {
      return invoker.invokeOperation("clients.recipients.get", input, options) as Promise<ClientsContractMap["clients.recipients.get"]['output']>;
    },
    restore(input, options) {
      return invoker.invokeOperation("clients.restore", input, options) as Promise<ClientsContractMap["clients.restore"]['output']>;
    },
    revenueJourneyGet(input, options) {
      return invoker.invokeOperation("clients.revenueJourney.get", input, options) as Promise<ClientsContractMap["clients.revenueJourney.get"]['output']>;
    },
    statusBatchUpdate(input, options) {
      return invoker.invokeOperation("clients.status.batchUpdate", input, options) as Promise<ClientsContractMap["clients.status.batchUpdate"]['output']>;
    },
    tagsBatchCreate(input, options) {
      return invoker.invokeOperation("clients.tags.batchCreate", input, options) as Promise<ClientsContractMap["clients.tags.batchCreate"]['output']>;
    },
    tagsBatchDelete(input, options) {
      return invoker.invokeOperation("clients.tags.batchDelete", input, options) as Promise<ClientsContractMap["clients.tags.batchDelete"]['output']>;
    },
    tagsBulkJobsCreate(input, options) {
      return invoker.invokeOperation("clients.tags.bulkJobs.create", input, options) as Promise<ClientsContractMap["clients.tags.bulkJobs.create"]['output']>;
    },
    tagsBulkJobsEstimate(input = {}, options) {
      return invoker.invokeOperation("clients.tags.bulkJobs.estimate", input, options) as Promise<ClientsContractMap["clients.tags.bulkJobs.estimate"]['output']>;
    },
    tagsBulkJobsGet(input, options) {
      return invoker.invokeOperation("clients.tags.bulkJobs.get", input, options) as Promise<ClientsContractMap["clients.tags.bulkJobs.get"]['output']>;
    },
    tagsColorUpdate(input, options) {
      return invoker.invokeOperation("clients.tags.color.update", input, options) as Promise<ClientsContractMap["clients.tags.color.update"]['output']>;
    },
    tagsDelete(input, options) {
      return invoker.invokeOperation("clients.tags.delete", input, options) as Promise<ClientsContractMap["clients.tags.delete"]['output']>;
    },
    tagsList(input = {}, options) {
      return invoker.invokeOperation("clients.tags.list", input, options) as Promise<ClientsContractMap["clients.tags.list"]['output']>;
    },
    tagsMergesCreate(input, options) {
      return invoker.invokeOperation("clients.tags.merges.create", input, options) as Promise<ClientsContractMap["clients.tags.merges.create"]['output']>;
    },
    tagsNameUpdate(input, options) {
      return invoker.invokeOperation("clients.tags.name.update", input, options) as Promise<ClientsContractMap["clients.tags.name.update"]['output']>;
    },
    tagsUpdate(input, options) {
      return invoker.invokeOperation("clients.tags.update", input, options) as Promise<ClientsContractMap["clients.tags.update"]['output']>;
    },
    touchpointsGet(input, options) {
      return invoker.invokeOperation("clients.touchpoints.get", input, options) as Promise<ClientsContractMap["clients.touchpoints.get"]['output']>;
    },
    touchpointsList(input, options) {
      return invoker.invokeOperation("clients.touchpoints.list", input, options) as Promise<ClientsContractMap["clients.touchpoints.list"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("clients.update", input, options) as Promise<ClientsContractMap["clients.update"]['output']>;
    },
    uploadLinksShareLinksCreate(input, options) {
      return invoker.invokeOperation("clients.uploadLinks.shareLinks.create", input, options) as Promise<ClientsContractMap["clients.uploadLinks.shareLinks.create"]['output']>;
    },
    uploadLinksShareLinksDelete(input, options) {
      return invoker.invokeOperation("clients.uploadLinks.shareLinks.delete", input, options) as Promise<ClientsContractMap["clients.uploadLinks.shareLinks.delete"]['output']>;
    },
    uploadLinksShareLinksGet(input, options) {
      return invoker.invokeOperation("clients.uploadLinks.shareLinks.get", input, options) as Promise<ClientsContractMap["clients.uploadLinks.shareLinks.get"]['output']>;
    },
    uploadLinksShareLinksUpdate(input, options) {
      return invoker.invokeOperation("clients.uploadLinks.shareLinks.update", input, options) as Promise<ClientsContractMap["clients.uploadLinks.shareLinks.update"]['output']>;
    },
    websiteJourneyGet(input, options) {
      return invoker.invokeOperation("clients.websiteJourney.get", input, options) as Promise<ClientsContractMap["clients.websiteJourney.get"]['output']>;
    },
  };
}
