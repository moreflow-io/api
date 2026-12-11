// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, CommunicationsConversationsCreateOutput, CommunicationsMessagesScheduledCancelOutput, CommunicationsMessagesScheduledCreateInputTemplate, CommunicationsReplyClassificationsCreateOutputDecision } from '../shared-types.generated.js';

export type CommunicationsContractMap = {
  "communications.conversations.create": {
    input: { channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); clientId?: ApiClientId | undefined; providerAccountId?: string | undefined; externalThreadId?: string | undefined; chatId?: string | undefined; subject?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: CommunicationsConversationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "communications.conversations.delete": {
    input: { conversationId: string; } & { confirm?: true | undefined; };
    output: CommunicationsConversationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("CONVERSATION_SUPPORT_CASE_THREAD")>;
  };
  "communications.conversations.list": {
    input: { channel?: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app") | ("chatbot") | undefined; channels?: Array<("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app") | ("chatbot")> | undefined; scope?: ("chats") | ("inbox") | undefined; conversationId?: string | undefined; clientId?: ApiClientId | undefined; state?: ("unread") | ("open") | ("done") | undefined; assignee?: (("me") | ("unassigned")) | (string) | undefined; snoozed?: ("exclude") | ("include") | ("only") | undefined; trashed?: ("exclude") | ("include") | ("only") | undefined; query?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<CommunicationsConversationsCreateOutput>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("INVALID_CURSOR")>;
  };
  "communications.conversations.restore": {
    input: { conversationId: string; } & { confirm?: true | undefined; };
    output: CommunicationsConversationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "communications.conversations.unreadCount.get": {
    input: { scope?: ("chats") | ("inbox") | undefined; channels?: Array<("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app") | ("chatbot")> | undefined; };
    output: { id: "unread_count"; unreadCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "communications.conversations.update": {
    input: { conversationId: string; clientId?: ApiClientId | undefined; read?: boolean | undefined; done?: boolean | undefined; status?: string | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; assignedUserId?: (string) | (null) | undefined; snoozedUntilAt?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: CommunicationsConversationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("DEPENDENCY_UNAVAILABLE") | ("CONVERSATION_ASSIGNEE_NOT_MEMBER") | ("CONVERSATION_SNOOZE_IN_PAST")>;
  };
  "communications.emailAccounts.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; senderUserId?: string | undefined; };
    output: { items: Array<{ id: string; imapHost: (string) | (null); imapPort: (number) | (null); imapEncryption: (("ssl") | ("tls") | ("none")) | (null); smtpHost: (string) | (null); smtpPort: (number) | (null); smtpEncryption: (("ssl") | ("tls") | ("none")) | (null); username: (string) | (null); googleUserEmail: (string) | (null); type: ("imap") | ("google") | ("microsoft"); fromName: string; fromEmail: string; connectionStatus: ("connected") | ("error") | ("disconnected"); microsoftUserEmail: (string) | (null); microsoftMailboxId: (string) | (null); inboxSync: boolean; lastSyncAt: (string) | (null); syncErrorCode: (string) | (null); reconnectRequired: boolean; syncBacklog: (boolean) | (null); syncRetryAt: (string) | (null); canManage: (boolean) | (null); visibility: ("private") | ("general"); canChangeVisibility: (boolean) | (null); canSend: (boolean) | (null); needsReconnectToSend: (boolean) | (null); defaultSender: (boolean) | (null); dailySendLimit: (number) | (null); minSendSpacingSeconds: (number) | (null); sentToday: (number) | (null); remainingToday: (number) | (null); canChangeSendLimits: (boolean) | (null); createdAt: string; updatedAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "communications.emailAccounts.sendLimits.update": {
    input: { id: string; dailySendLimit?: (number) | (null) | undefined; minSendSpacingSeconds?: (number) | (null) | undefined; };
    output: { id: string; dailySendLimit: (number) | (null); minSendSpacingSeconds: (number) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "communications.emailAccounts.visibility.update": {
    input: { id: string; visibility: ("private") | ("general"); };
    output: { id: string; visibility: ("private") | ("general"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "communications.emailDraft.generate": {
    input: { clientId: ApiClientId; prompt: string; currentBodyText?: string | undefined; existingSubject?: string | undefined; } & { confirm?: true | undefined; };
    output: { bodyText: string; suggestedSubject: (string) | (null); id: string; newSubject: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("PROVIDER_ERROR") | ("RATE_LIMIT") | ("AI_QUOTA_EXCEEDED")>;
  };
  "communications.messages.get": {
    input: { messageId: string; };
    output: { id: string; conversationId: (string) | (null); clientId: (ApiClientId) | (null); channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); direction: ("inbound") | ("outbound"); status: ("queued") | ("sent") | ("delivered") | ("failed") | ("read") | ("received"); toAddress: (string) | (null); fromAddress: (string) | (null); subject: (string) | (null); bodyPreview: (string) | (null); bodyText: (string) | (null); sentAt: (string) | (null); deliveredAt: (string) | (null); failedAt: (string) | (null); createdAt: string; updatedAt: string; sentBy: ({ id: string; displayName: string; }) | (null); bounce: ({ kind: ("permanent") | ("transient") | ("undetermined") | ("rejected") | ("rendering_failure"); subType: (string) | (null); smtpStatus: (string) | (null); diagnosticCode: (string) | (null); suppressed: boolean; retryable: boolean; }) | (null); inboundReply: ({ source: "ses_inbound_reply"; authentication: ("passed") | ("failed") | ("unverified"); senderMatchesClient: boolean; }) | (null); replyTriage: ({ needsHumanResponse: boolean; urgency: ("low") | ("normal") | ("high"); }) | (null); emailTracking: (("tracked") | ("untracked")) | (null); forwardedFromMessageId: (string) | (null); bodyHtml: (string) | (null); bodyComplete: boolean; attachments: Array<{ id: string; fileName: string; contentType: (string) | (null); size: (number) | (null); forwardable: boolean; }>; recipients: ({ to: Array<string>; cc: Array<string>; }) | (null); replyAll: ({ to: Array<string>; cc: Array<string>; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "communications.messages.list": {
    input: { conversationId?: string | undefined; clientId?: ApiClientId | undefined; channel?: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app") | undefined; direction?: ("inbound") | ("outbound") | undefined; participant?: (("me") | ("automation")) | (string) | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; conversationId: (string) | (null); clientId: (ApiClientId) | (null); channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); direction: ("inbound") | ("outbound"); status: ("queued") | ("sent") | ("delivered") | ("failed") | ("read") | ("received"); toAddress: (string) | (null); fromAddress: (string) | (null); subject: (string) | (null); bodyPreview: (string) | (null); bodyText: (string) | (null); sentAt: (string) | (null); deliveredAt: (string) | (null); failedAt: (string) | (null); createdAt: string; updatedAt: string; sentBy: ({ id: string; displayName: string; }) | (null); bounce: ({ kind: ("permanent") | ("transient") | ("undetermined") | ("rejected") | ("rendering_failure"); subType: (string) | (null); smtpStatus: (string) | (null); diagnosticCode: (string) | (null); suppressed: boolean; retryable: boolean; }) | (null); inboundReply: ({ source: "ses_inbound_reply"; authentication: ("passed") | ("failed") | ("unverified"); senderMatchesClient: boolean; }) | (null); replyTriage: ({ needsHumanResponse: boolean; urgency: ("low") | ("normal") | ("high"); }) | (null); emailTracking: (("tracked") | ("untracked")) | (null); forwardedFromMessageId: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("AUTH_ERROR")>;
  };
  "communications.messages.scheduled.cancel": {
    input: { scheduledMessageId: string; } & { confirm?: true | undefined; };
    output: CommunicationsMessagesScheduledCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN") | ("INVALID_STATE") | ("VALIDATION_ERROR") | ("DEPENDENCY_UNAVAILABLE")>;
  };
  "communications.messages.scheduled.create": {
    input: { replyToMessageId?: string | undefined; conversationId?: string | undefined; clientId?: ApiClientId | undefined; providerAccountId?: string | undefined; senderPhoneNumberId?: string | undefined; senderDomainId?: string | undefined; channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); toAddress?: (string) | (Array<string>) | undefined; cc?: (string) | (Array<string>) | undefined; bcc?: (string) | (Array<string>) | undefined; fromAddress?: string | undefined; subject?: string | undefined; bodyHtml?: string | undefined; bodyText?: string | undefined; bodyPreview?: string | undefined; emailComponents?: Array<{ id?: string | undefined; type: string; props?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; }> | undefined; emailTemplateId?: string | undefined; /** @deprecated attachments was removed: upload each file with storage.uploads.start and storage.uploads.complete, then pass the storage object ids as attachmentStorageObjectIds. */ attachments?: never | undefined; attachmentStorageObjectIds?: Array<string> | undefined; /** @deprecated flowAttachment was removed: pass produced Flow artifacts as flowArtifactAttachments, or uploaded files as attachmentStorageObjectIds. */ flowAttachment?: never | undefined; flowArtifactAttachments?: Array<({ source: "flow_artifact"; artifactId: string; runId: string; fileName?: string | undefined; }) | ({ source: "storage_object"; storageObjectId: string; fileName?: string | undefined; })> | undefined; forwardedFromMessageId?: string | undefined; forwardedAttachmentIds?: Array<string> | undefined; disableTracking?: boolean | undefined; media?: { type: ("image") | ("video") | ("audio") | ("document"); storageObjectId: string; caption?: string | undefined; } | undefined; replyToProviderMessageId?: string | undefined; previewUrl?: boolean | undefined; template?: CommunicationsMessagesScheduledCreateInputTemplate | undefined; scheduledAt: string; } & { confirm?: true | undefined; };
    output: CommunicationsMessagesScheduledCancelOutput;
    error: ApiOperationError<("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_BLOCKED") | ("VALIDATION_ERROR") | ("INVALID_STATE") | ("AUTH_ERROR") | ("DEPENDENCY_UNAVAILABLE")>;
  };
  "communications.messages.scheduled.get": {
    input: { scheduledMessageId: string; };
    output: CommunicationsMessagesScheduledCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_CURSOR") | ("DEPENDENCY_UNAVAILABLE")>;
  };
  "communications.messages.scheduled.list": {
    input: { clientId?: ApiClientId | undefined; conversationId?: string | undefined; status?: Array<("scheduled") | ("sending") | ("sent") | ("failed") | ("cancelled")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<CommunicationsMessagesScheduledCancelOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_CURSOR") | ("DEPENDENCY_UNAVAILABLE")>;
  };
  "communications.messages.scheduled.update": {
    input: { scheduledMessageId: string; scheduledAt?: string | undefined; subject?: string | undefined; bodyText?: string | undefined; bodyHtml?: string | undefined; } & { confirm?: true | undefined; };
    output: CommunicationsMessagesScheduledCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN") | ("INVALID_STATE") | ("VALIDATION_ERROR") | ("DEPENDENCY_UNAVAILABLE")>;
  };
  "communications.messages.send": {
    input: { replyToMessageId?: string | undefined; conversationId?: string | undefined; clientId?: ApiClientId | undefined; providerAccountId?: string | undefined; senderPhoneNumberId?: string | undefined; senderDomainId?: string | undefined; channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); toAddress?: (string) | (Array<string>) | undefined; cc?: (string) | (Array<string>) | undefined; bcc?: (string) | (Array<string>) | undefined; fromAddress?: string | undefined; subject?: string | undefined; bodyHtml?: string | undefined; bodyText?: string | undefined; bodyPreview?: string | undefined; emailComponents?: Array<{ id?: string | undefined; type: string; props?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; }> | undefined; emailTemplateId?: string | undefined; /** @deprecated attachments was removed: upload each file with storage.uploads.start and storage.uploads.complete, then pass the storage object ids as attachmentStorageObjectIds. */ attachments?: never | undefined; attachmentStorageObjectIds?: Array<string> | undefined; /** @deprecated flowAttachment was removed: pass produced Flow artifacts as flowArtifactAttachments, or uploaded files as attachmentStorageObjectIds. */ flowAttachment?: never | undefined; flowArtifactAttachments?: Array<({ source: "flow_artifact"; artifactId: string; runId: string; fileName?: string | undefined; }) | ({ source: "storage_object"; storageObjectId: string; fileName?: string | undefined; })> | undefined; forwardedFromMessageId?: string | undefined; forwardedAttachmentIds?: Array<string> | undefined; disableTracking?: boolean | undefined; media?: { type: ("image") | ("video") | ("audio") | ("document"); storageObjectId: string; caption?: string | undefined; } | undefined; replyToProviderMessageId?: string | undefined; previewUrl?: boolean | undefined; template?: CommunicationsMessagesScheduledCreateInputTemplate | undefined; } & { confirm?: true | undefined; };
    output: { id: string; conversationId: (string) | (null); clientId: (ApiClientId) | (null); channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); direction: ("inbound") | ("outbound"); status: ("queued") | ("sent") | ("delivered") | ("failed") | ("read") | ("received"); toAddress: (string) | (null); fromAddress: (string) | (null); subject: (string) | (null); bodyPreview: (string) | (null); bodyText: (string) | (null); sentAt: (string) | (null); deliveredAt: (string) | (null); failedAt: (string) | (null); createdAt: string; updatedAt: string; conversation: (CommunicationsConversationsCreateOutput) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("DEPENDENCY_UNAVAILABLE") | ("CLIENT_BLOCKED") | ("FORBIDDEN") | ("FLOW_ATTACHMENT_RESOLVER_UNAVAILABLE") | ("FLOW_ATTACHMENT_INVALID") | ("PROVIDER_ERROR") | ("MAILBOX_REAUTHENTICATION_REQUIRED") | ("IDEMPOTENCY_CONFLICT") | ("CONFLICT") | ("UPGRADE_REQUIRED") | ("OUTBOUND_GOVERNOR_BLOCKED")>;
  };
  "communications.messaging.capabilities.get": {
    input: { clientId?: ApiClientId | undefined; phoneNumber?: string | undefined; conversationId?: string | undefined; channels?: Array<("sms") | ("whatsapp")> | undefined; };
    output: { id: "capabilities"; recipient: { clientId: (ApiClientId) | (null); phoneNumber: (string) | (null); blocked: (boolean) | (null); }; channels: Array<{ channel: ("sms") | ("whatsapp"); canSend: boolean; reasons: Array<{ code: ("client_not_found") | ("client_blocked") | ("client_phone_missing") | ("client_phone_invalid") | ("recipient_opted_out") | ("conversation_not_found") | ("crm_unavailable") | ("recipient_blocked_by_environment") | ("no_active_sender") | ("provider_not_connected") | ("provider_not_configured") | ("allowance_exhausted") | ("no_thread") | ("channel_not_supported"); message: string; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); }>; senders: Array<{ id: string; provider: ("smtp") | ("google_email") | ("microsoft_email") | ("resend") | ("amazon_ses") | ("twilio") | ("meta_whatsapp"); phoneNumber: (string) | (null); label: string; default: boolean; providerAccountId: (string) | (null); }>; defaultSenderId: (string) | (null); requiresTemplate: (boolean) | (null); conversationId: (string) | (null); window: ({ open: boolean; expiresAt: (string) | (null); }) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "communications.outboundGovernor.get": {
    input: Record<string, never>;
    output: { id: "outbound_governor"; policy: { paused: boolean; channels: { email: { perHour: number; perDay: number; recipientPerDay: number; recipientPerWeek: number; quietHoursStart: string; quietHoursEnd: string; }; sms: { perHour: number; perDay: number; recipientPerDay: number; recipientPerWeek: number; quietHoursStart: string; quietHoursEnd: string; }; whatsapp: { perHour: number; perDay: number; recipientPerDay: number; recipientPerWeek: number; quietHoursStart: string; quietHoursEnd: string; }; }; createdAt: string; updatedAt: string; }; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "communications.portalLinks.send": {
    input: { clientId: ApiClientId; recipient?: { contactPointId: string; } | undefined; } & { confirm?: true | undefined; };
    output: { id: string; conversationId: (string) | (null); clientId: (ApiClientId) | (null); channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); direction: ("inbound") | ("outbound"); status: ("queued") | ("sent") | ("delivered") | ("failed") | ("read") | ("received"); toAddress: (string) | (null); fromAddress: (string) | (null); subject: (string) | (null); bodyPreview: (string) | (null); bodyText: (string) | (null); sentAt: (string) | (null); deliveredAt: (string) | (null); failedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_BLOCKED") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND") | ("CLIENT_NO_EMAIL") | ("ACCOUNT_SLUG_MISSING") | ("CONFIGURATION_ERROR") | ("PROVIDER_ERROR") | ("IDEMPOTENCY_CONFLICT") | ("CONFLICT") | ("UPGRADE_REQUIRED") | ("OUTBOUND_GOVERNOR_BLOCKED")>;
  };
  "communications.replyClassifications.create": {
    input: { messageId: string; } & { confirm?: true | undefined; };
    output: { intent: ("interested") | ("question") | ("objection") | ("unsubscribe") | ("out_of_office") | ("booking_intent") | ("wrong_person") | ("other"); confidence: number; source: ("ai") | ("deterministic_opt_out"); classifiedAt: string; suggestedNext: { operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); }; needsHumanResponse: (boolean) | (null); urgency: (("low") | ("normal") | ("high")) | (null); decision: (CommunicationsReplyClassificationsCreateOutputDecision) | (null); suppression: { status: ("not_applicable") | ("recorded"); email: (string) | (null); channel: (("sms") | ("whatsapp")) | (null); phoneE164: (string) | (null); }; id: string; messageId: string; conversationId: (string) | (null); clientId: (ApiClientId) | (null); channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEPENDENCY_UNAVAILABLE")>;
  };
  "communications.templates.list": {
    input: { channel?: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app") | undefined; providerAccountId?: string | undefined; status?: ("draft") | ("active") | ("archived") | undefined; providerManaged?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; providerAccountId: (string) | (null); channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app"); name: string; externalTemplateId: (string) | (null); locale: (string) | (null); body: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; status: string; createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "communications.templates.rendered.get": {
    input: { clientId: ApiClientId; templateId?: string | undefined; text?: string | undefined; subject?: string | undefined; };
    output: { id: string; text: string; subject: (string) | (null); missingPlaceholders: Array<("firstName") | ("lastName") | ("fullName") | ("company") | ("email") | ("accountName") | ("senderName") | ("bookingLink")>; unknownPlaceholders: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "communications.whatsapp.clientThread.get": {
    input: { clientId: ApiClientId; phoneNumberId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { id: string; clientId: ApiClientId; messages: Array<{ id: string; providerMessageId: (string) | (null); contextMessageId: (string) | (null); direction: ("inbound") | ("outbound"); messageType: ("text") | ("image") | ("video") | ("audio") | ("document") | ("template") | ("sticker") | ("location") | ("reaction") | ("interactive") | ("button"); textBody: (string) | (null); caption: (string) | (null); status: ("pending") | ("sent") | ("delivered") | ("read") | ("failed"); sentAt: string; sentBy: ({ id: string; displayName: string; }) | (null); templateName: (string) | (null); mediaMimeType: (string) | (null); mediaFileName: (string) | (null); reactions: Array<{ emoji: string; sender: string; reactedAt: string; direction: (("inbound") | ("outbound")) | (null); }>; interactive: (({ type: "button"; header: ({ type: "text"; text: string; }) | (null); body: string; footer: (string) | (null); buttons: Array<{ id: string; title: string; }>; }) | ({ type: "list"; header: ({ type: "text"; text: string; }) | (null); body: string; footer: (string) | (null); buttonText: string; sections: Array<{ title: (string) | (null); rows: Array<{ id: string; title: string; description: (string) | (null); }>; }>; }) | ({ type: "cta_url"; header: ({ type: "text"; text: string; }) | (null); body: string; footer: (string) | (null); displayText: string; url: string; })) | (null); interactiveReply: (({ type: "button_reply"; id: (string) | (null); title: (string) | (null); }) | ({ type: "list_reply"; id: (string) | (null); title: (string) | (null); description: (string) | (null); }) | ({ type: "nfm_reply"; name: (string) | (null); body: (string) | (null); responseJson: (string) | (null); }) | ({ type: "button"; title: (string) | (null); payload: (string) | (null); })) | (null); }>; nextCursor: (string) | (null); conversation: (CommunicationsConversationsCreateOutput) | (null); capabilities: { canSaveMediaToFiles: boolean; }; calling: ({ waId: (string) | (null); canCall: boolean; canRequestPermission: boolean; blockReasonCode: (("WHATSAPP_NOT_CONNECTED") | ("CALLING_NOT_ENABLED") | ("ELIGIBILITY_MISSING") | ("MESSAGING_LIMIT_TOO_LOW") | ("NOT_A_WHATSAPP_NUMBER") | ("COUNTRY_NOT_SUPPORTED") | ("WHATSAPP_CALL_PERMISSION_REQUIRED") | ("PERMISSION_REQUEST_LIMIT_REACHED") | ("PERMISSION_TEMPLATE_MISSING") | ("DAILY_CALL_LIMIT_REACHED") | ("WHATSAPP_CALL_ACTIVE") | ("WHATSAPP_CALL_ALREADY_ANSWERED") | ("WHATSAPP_CALL_NOT_ACTIVE") | ("WHATSAPP_RECORDING_NOT_ALLOWED") | ("WHATSAPP_RECORDING_PURPOSE_REQUIRED") | ("WHATSAPP_RECORDING_PURPOSE_TOO_LONG") | ("WHATSAPP_RECORDING_ANNOUNCEMENT_LANGUAGE_REQUIRED")) | (null); nextAllowedAt: (string) | (null); warnings: Array<("unanswered_calls_reconsider") | ("next_unanswered_call_revokes_permission")>; permission: { status: ("no_permission") | ("temporary") | ("permanent"); expiresAt: (string) | (null); grantedBy: (("client_call") | ("permission_request")) | (null); }; callsRemaining24h: (number) | (null); recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); }) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("INVALID_STATE")>;
  };
  "communications.whatsapp.connection.get": {
    input: Record<string, never>;
    output: { id: "connection"; status: ("ready") | ("missing_provider_account") | ("missing_integration") | ("missing_waba") | ("missing_credential") | ("ambiguous_credential"); capabilities: { canSyncTemplates: boolean; canCreateTemplates: boolean; canManagePhoneNumbers: boolean; }; configuration: { metaAppId: (string) | (null); embeddedSignupConfigId: (string) | (null); graphApiVersion: string; }; providerAccountIds: Array<string>; phoneNumbers: Array<{ id: string; displayPhoneNumber: string; displayName: (string) | (null); verifiedName: (string) | (null); qualityRating: (string) | (null); registrationStatus: (("registered") | ("pending")) | (null); registrationError: ({ code: (number) | (null); subcode: (number) | (null); message: (string) | (null); }) | (null); default: boolean; }>; recovery: ({ operation: string; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "communications.whatsapp.templates.list": {
    input: { providerAccountId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; language: string; category: string; bodyText: string; variableCount: number; header: ({ format: ("text") | ("image") | ("video") | ("document"); text: (string) | (null); variableCount: number; }) | (null); buttons: Array<{ index: number; type: string; text: string; url: (string) | (null); parameterized: boolean; }>; providerAccountId: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
};

export type CommunicationsOperationId = keyof CommunicationsContractMap;

export const communicationsOperationIds = [
  "communications.conversations.create",
  "communications.conversations.delete",
  "communications.conversations.list",
  "communications.conversations.restore",
  "communications.conversations.unreadCount.get",
  "communications.conversations.update",
  "communications.emailAccounts.list",
  "communications.emailAccounts.sendLimits.update",
  "communications.emailAccounts.visibility.update",
  "communications.emailDraft.generate",
  "communications.messages.get",
  "communications.messages.list",
  "communications.messages.scheduled.cancel",
  "communications.messages.scheduled.create",
  "communications.messages.scheduled.get",
  "communications.messages.scheduled.list",
  "communications.messages.scheduled.update",
  "communications.messages.send",
  "communications.messaging.capabilities.get",
  "communications.outboundGovernor.get",
  "communications.portalLinks.send",
  "communications.replyClassifications.create",
  "communications.templates.list",
  "communications.templates.rendered.get",
  "communications.whatsapp.clientThread.get",
  "communications.whatsapp.connection.get",
  "communications.whatsapp.templates.list",
] as const satisfies readonly CommunicationsOperationId[];

export const communicationsOperationMetadata: Readonly<Record<CommunicationsOperationId, PublicApiOperationMetadata>> = {
  "communications.conversations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsConversationsCreate",
    contractUri: "moreflow://operations/communications.conversations.create/contract",
    outputSchemaUri: "moreflow://operations/communications.conversations.create/output-schema",
    get errors() {
      return declaredErrors("communications.conversations.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "communications.conversations.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsConversationsDelete",
    contractUri: "moreflow://operations/communications.conversations.delete/contract",
    outputSchemaUri: "moreflow://operations/communications.conversations.delete/output-schema",
    get errors() {
      return declaredErrors("communications.conversations.delete", [22,25,16,1,2,3,4,6,7,8,9,10,11,363,364,365]);
    }
  },
  "communications.conversations.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "communicationsConversationsList",
    contractUri: "moreflow://operations/communications.conversations.list/contract",
    outputSchemaUri: "moreflow://operations/communications.conversations.list/output-schema",
    get errors() {
      return declaredErrors("communications.conversations.list", [25,16,0,2,3,4,7,8,9,10,11,366,367]);
    }
  },
  "communications.conversations.restore": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsConversationsRestore",
    contractUri: "moreflow://operations/communications.conversations.restore/contract",
    outputSchemaUri: "moreflow://operations/communications.conversations.restore/output-schema",
    get errors() {
      return declaredErrors("communications.conversations.restore", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,363]);
    }
  },
  "communications.conversations.unreadCount.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "communicationsConversationsUnreadCountGet",
    contractUri: "moreflow://operations/communications.conversations.unreadCount.get/contract",
    outputSchemaUri: "moreflow://operations/communications.conversations.unreadCount.get/output-schema",
    get errors() {
      return declaredErrors("communications.conversations.unreadCount.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "communications.conversations.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsConversationsUpdate",
    contractUri: "moreflow://operations/communications.conversations.update/contract",
    outputSchemaUri: "moreflow://operations/communications.conversations.update/output-schema",
    get errors() {
      return declaredErrors("communications.conversations.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,368,369,370,371]);
    }
  },
  "communications.emailAccounts.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "communicationsEmailAccountsList",
    contractUri: "moreflow://operations/communications.emailAccounts.list/contract",
    outputSchemaUri: "moreflow://operations/communications.emailAccounts.list/output-schema",
    get errors() {
      return declaredErrors("communications.emailAccounts.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "communications.emailAccounts.sendLimits.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsEmailAccountsSendLimitsUpdate",
    contractUri: "moreflow://operations/communications.emailAccounts.sendLimits.update/contract",
    outputSchemaUri: "moreflow://operations/communications.emailAccounts.sendLimits.update/output-schema",
    get errors() {
      return declaredErrors("communications.emailAccounts.sendLimits.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "communications.emailAccounts.visibility.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsEmailAccountsVisibilityUpdate",
    contractUri: "moreflow://operations/communications.emailAccounts.visibility.update/contract",
    outputSchemaUri: "moreflow://operations/communications.emailAccounts.visibility.update/output-schema",
    get errors() {
      return declaredErrors("communications.emailAccounts.visibility.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "communications.emailDraft.generate": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsEmailDraftGenerate",
    contractUri: "moreflow://operations/communications.emailDraft.generate/contract",
    outputSchemaUri: "moreflow://operations/communications.emailDraft.generate/output-schema",
    get errors() {
      return declaredErrors("communications.emailDraft.generate", [22,25,16,1,3,4,6,7,8,9,10,11,372,373,374,375,376]);
    }
  },
  "communications.messages.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "communicationsMessagesGet",
    contractUri: "moreflow://operations/communications.messages.get/contract",
    outputSchemaUri: "moreflow://operations/communications.messages.get/output-schema",
    get errors() {
      return declaredErrors("communications.messages.get", [22,25,16,2,3,4,7,8,9,10,11,377]);
    }
  },
  "communications.messages.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "communicationsMessagesList",
    contractUri: "moreflow://operations/communications.messages.list/contract",
    outputSchemaUri: "moreflow://operations/communications.messages.list/output-schema",
    get errors() {
      return declaredErrors("communications.messages.list", [25,16,0,2,3,4,7,8,9,10,11,378,379]);
    }
  },
  "communications.messages.scheduled.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsMessagesScheduledCancel",
    contractUri: "moreflow://operations/communications.messages.scheduled.cancel/contract",
    outputSchemaUri: "moreflow://operations/communications.messages.scheduled.cancel/output-schema",
    get errors() {
      return declaredErrors("communications.messages.scheduled.cancel", [22,1,2,3,4,6,7,8,9,10,11,380,381,382,383,384]);
    }
  },
  "communications.messages.scheduled.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsMessagesScheduledCreate",
    contractUri: "moreflow://operations/communications.messages.scheduled.create/contract",
    outputSchemaUri: "moreflow://operations/communications.messages.scheduled.create/output-schema",
    get errors() {
      return declaredErrors("communications.messages.scheduled.create", [25,1,2,3,4,6,7,8,9,10,11,385,386,387,388,389,390]);
    }
  },
  "communications.messages.scheduled.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "communicationsMessagesScheduledGet",
    contractUri: "moreflow://operations/communications.messages.scheduled.get/contract",
    outputSchemaUri: "moreflow://operations/communications.messages.scheduled.get/output-schema",
    get errors() {
      return declaredErrors("communications.messages.scheduled.get", [22,25,16,2,3,4,7,8,9,10,11,380,391,384]);
    }
  },
  "communications.messages.scheduled.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "communicationsMessagesScheduledList",
    contractUri: "moreflow://operations/communications.messages.scheduled.list/contract",
    outputSchemaUri: "moreflow://operations/communications.messages.scheduled.list/output-schema",
    get errors() {
      return declaredErrors("communications.messages.scheduled.list", [22,25,16,2,3,4,7,8,9,10,11,392,393,384]);
    }
  },
  "communications.messages.scheduled.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsMessagesScheduledUpdate",
    contractUri: "moreflow://operations/communications.messages.scheduled.update/contract",
    outputSchemaUri: "moreflow://operations/communications.messages.scheduled.update/output-schema",
    get errors() {
      return declaredErrors("communications.messages.scheduled.update", [22,1,2,3,4,6,7,8,9,10,11,380,381,382,394,384]);
    }
  },
  "communications.messages.send": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsMessagesSend",
    contractUri: "moreflow://operations/communications.messages.send/contract",
    outputSchemaUri: "moreflow://operations/communications.messages.send/output-schema",
    get errors() {
      return declaredErrors("communications.messages.send", [22,16,1,2,4,6,8,9,10,11,385,395,396,386,397,398,399,400,401,402,403,404,405]);
    }
  },
  "communications.messaging.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "communicationsMessagingCapabilitiesGet",
    contractUri: "moreflow://operations/communications.messaging.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/communications.messaging.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("communications.messaging.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "communications.outboundGovernor.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "communicationsOutboundGovernorGet",
    contractUri: "moreflow://operations/communications.outboundGovernor.get/contract",
    outputSchemaUri: "moreflow://operations/communications.outboundGovernor.get/output-schema",
    get errors() {
      return declaredErrors("communications.outboundGovernor.get", [22,25,16,0,2,3,4,7,8,9,10,11,406]);
    }
  },
  "communications.portalLinks.send": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsPortalLinksSend",
    contractUri: "moreflow://operations/communications.portalLinks.send/contract",
    outputSchemaUri: "moreflow://operations/communications.portalLinks.send/output-schema",
    get errors() {
      return declaredErrors("communications.portalLinks.send", [22,25,16,1,2,4,5,6,8,9,10,11,330,407,408,409,410,411,412,400,402,403,404,405]);
    }
  },
  "communications.replyClassifications.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "communicationsReplyClassificationsCreate",
    contractUri: "moreflow://operations/communications.replyClassifications.create/contract",
    outputSchemaUri: "moreflow://operations/communications.replyClassifications.create/output-schema",
    get errors() {
      return declaredErrors("communications.replyClassifications.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,413]);
    }
  },
  "communications.templates.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "communicationsTemplatesList",
    contractUri: "moreflow://operations/communications.templates.list/contract",
    outputSchemaUri: "moreflow://operations/communications.templates.list/output-schema",
    get errors() {
      return declaredErrors("communications.templates.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "communications.templates.rendered.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "communicationsTemplatesRenderedGet",
    contractUri: "moreflow://operations/communications.templates.rendered.get/contract",
    outputSchemaUri: "moreflow://operations/communications.templates.rendered.get/output-schema",
    get errors() {
      return declaredErrors("communications.templates.rendered.get", [22,25,16,2,3,4,7,8,9,10,11,414,415]);
    }
  },
  "communications.whatsapp.clientThread.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "communicationsWhatsappClientThreadGet",
    contractUri: "moreflow://operations/communications.whatsapp.clientThread.get/contract",
    outputSchemaUri: "moreflow://operations/communications.whatsapp.clientThread.get/output-schema",
    get errors() {
      return declaredErrors("communications.whatsapp.clientThread.get", [22,25,16,0,2,3,4,7,8,9,10,11,416,417]);
    }
  },
  "communications.whatsapp.connection.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "communicationsWhatsappConnectionGet",
    contractUri: "moreflow://operations/communications.whatsapp.connection.get/contract",
    outputSchemaUri: "moreflow://operations/communications.whatsapp.connection.get/output-schema",
    get errors() {
      return declaredErrors("communications.whatsapp.connection.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "communications.whatsapp.templates.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: true,
    method: "communicationsWhatsappTemplatesList",
    contractUri: "moreflow://operations/communications.whatsapp.templates.list/contract",
    outputSchemaUri: "moreflow://operations/communications.whatsapp.templates.list/output-schema",
    get errors() {
      return declaredErrors("communications.whatsapp.templates.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
};

/** `client.communications` and `createCommunicationsClient()`: methods named without the `communications` prefix. */
export interface CommunicationsModuleClient {
  /**
   * Create communications conversation.
   *
   * Looks up the conversation matching channel plus the optional clientId, providerAccountId,
   * externalThreadId, or chatId and creates it when none exists, optionally seeding a subject and
   * metadata. Idempotent for the same identifiers, so it is safe to call before
   * communications.messages.send; a newly created empty conversation can simply be left alone. A new
   * thread for a client defaults to the owner of that client when the owner is an active member; an
   * existing thread keeps its assignee. Returns the conversation with its id and state.
   *
   * Operation `communications.conversations.create` (mutation, beta, contract v2).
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
   * @example Open the email thread with a client before sending
   * ```ts
   * await moreflow.communications.conversationsCreate({
   *   channel: "email",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   subject: "Angebot Nordlicht Consulting GmbH"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversationsCreate(
    input: CommunicationsContractMap["communications.conversations.create"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.create"]['output']>;

  /**
   * Delete communications conversation.
   *
   * Soft-deletes the conversation identified by conversationId: it moves to the inbox bin,
   * disappears from inbox lists and the unread badge, and keeps its messages until the bin's
   * retention ends. Returns the conversation with trashedAt and permanentDeletionAt (30 days after
   * trashedAt). Restore it before then with communications.conversations.restore; list the bin with
   * communications.conversations.list trashed: only. A new message in the thread, in either
   * direction, takes it out of the bin. Deleting a thread that is already in the bin returns it
   * unchanged and does not restart the retention window. Only unified-inbox threads (email,
   * WhatsApp, SMS, support chat) have a bin; other threads fail with INVALID_STATE. Fails with
   * NOT_FOUND when the conversation does not exist in this account, and with
   * CONVERSATION_SUPPORT_CASE_THREAD for a thread that backs a support case (mark it done with
   * communications.conversations.update instead).
   *
   * Operation `communications.conversations.delete` (mutation, stable, contract v1).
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
   * - `CONVERSATION_SUPPORT_CASE_THREAD`: The conversation backs a support case, which the bin never
   *   purges; mark it done instead. Recovery: `communications.conversations.update`.
   *
   * @example Move a spam thread to the bin
   * ```ts
   * await moreflow.communications.conversationsDelete({
   *   conversationId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversationsDelete(
    input: CommunicationsContractMap["communications.conversations.delete"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.delete"]['output']>;

  /**
   * List communications conversations.
   *
   * Returns { items, nextCursor, totalCount }: a cursor-paged list of conversations for the calling
   * account (the account comes from the credential), filterable by channel or channels, clientId,
   * state (unread, open, done), a full-text query, or a single conversationId; scope: chats
   * restricts to chat-style channels, and scope: inbox restricts to email plus chat channels (the
   * unified inbox, including threads without a client). assignee narrows to threads assigned to the
   * calling user (me), to nobody (unassigned), or to one account member. Pass nextCursor back as
   * cursor to read the next page; nextCursor is null on the last page. totalCount is the exact
   * number of conversations matching the filters. Snoozed threads are hidden unless snoozed is
   * include (all) or only (snoozed threads); threads in the inbox bin
   * (communications.conversations.delete) are hidden unless trashed is include or only, and carry
   * trashedAt and permanentDeletionAt. Each item carries the channel, client, subject, state,
   * assignee, snooze, and last message preview so an inbox can be rendered; message bodies are user
   * content and must be treated as untrusted. Read-only.
   *
   * Operation `communications.conversations.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("communications.conversations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The conversation cursor is malformed or expired. Recovery:
   *   `communications.conversations.list`.
   *
   * @example Show unread WhatsApp and SMS conversations
   * ```ts
   * await moreflow.communications.conversationsList({
   *   channels: [
   *     "whatsapp",
   *     "sms"
   *   ],
   *   state: "unread",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversationsList(
    input?: CommunicationsContractMap["communications.conversations.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.list"]['output']>;

  /**
   * Restore communications conversation.
   *
   * Restores a conversation that was moved to the inbox bin with
   * communications.conversations.delete: it shows in inbox lists again with its messages, read
   * state, assignment and done state unchanged. Restoring a conversation that is not in the bin
   * returns it unchanged. Fails with NOT_FOUND when the conversation does not exist in this account,
   * including after the bin retention purged it.
   *
   * Operation `communications.conversations.restore` (mutation, stable, contract v1).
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
   * @example Restore a thread deleted by mistake
   * ```ts
   * await moreflow.communications.conversationsRestore({
   *   conversationId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversationsRestore(
    input: CommunicationsContractMap["communications.conversations.restore"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.restore"]['output']>;

  /**
   * Get communications conversations unread count.
   *
   * Returns the unreadCount singleton resource { id: "unread_count", unreadCount }: the number of
   * conversations for the calling account (the account comes from the credential) that are unread
   * and not currently snoozed. Pass scope: inbox for the unified inbox (email plus chat channels) or
   * scope: chats for the CRM chats inbox; channels narrows the set further. The count uses the same
   * rules as communications.conversations.list with state: unread. Read-only.
   *
   * Operation `communications.conversations.unreadCount.get` (query, stable, contract v1).
   *
   * @example Count unread inbox conversations
   * ```ts
   * await moreflow.communications.conversationsUnreadCountGet({
   *   scope: "inbox"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversationsUnreadCountGet(
    input?: CommunicationsContractMap["communications.conversations.unreadCount.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.unreadCount.get"]['output']>;

  /**
   * Update communications conversation.
   *
   * Updates the conversation identified by conversationId: set read or done flags, a free-form
   * status, extra metadata, or attach it to an existing clientId (validated against the CRM). Flags
   * can be flipped back with another call, but a client link replaces the previous one. Linking a
   * client also attributes the unattributed messages of this thread to that client so they appear on
   * its timeline; messages already attributed to another client are not changed. assignedUserId
   * assigns the thread to an active account member (null unassigns) and notifies that member when
   * someone else assigns it to them. snoozedUntilAt hides the thread from the inbox until that
   * future instant (null clears the snooze); a new inbound message clears it. Every account member
   * may assign and snooze. Marking a WhatsApp thread read also sends a best-effort read receipt to
   * Meta for its latest inbound message (once per message; a Meta failure never fails the update).
   * Returns the updated conversation; fails with NOT_FOUND when the conversation or client does not
   * exist, CONVERSATION_ASSIGNEE_NOT_MEMBER for an assignee outside the account, and
   * CONVERSATION_SNOOZE_IN_PAST for a snooze that does not end in the future.
   *
   * Operation `communications.conversations.update` (mutation, stable, contract v1).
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
   * - `DEPENDENCY_UNAVAILABLE`: The CRM is unavailable, so the clientId link cannot be verified.
   *   Recovery: `communications.conversations.update`.
   * - `CONVERSATION_ASSIGNEE_NOT_MEMBER`: The assignedUserId is not an active member of this account.
   *   Recovery: `users.memberships.list`.
   * - `CONVERSATION_SNOOZE_IN_PAST`: snoozedUntilAt does not end in the future. Recovery:
   *   `communications.conversations.update`.
   *
   * @example Mark a thread as handled and attach it to the client
   * ```ts
   * await moreflow.communications.conversationsUpdate({
   *   conversationId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   read: true,
   *   done: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversationsUpdate(
    input: CommunicationsContractMap["communications.conversations.update"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.update"]['output']>;

  /**
   * List communications email accounts.
   *
   * Returns active IMAP/SMTP, Google, Microsoft, and Amazon SES email accounts, plus Microsoft
   * mailboxes requiring reconnection. Each account includes sender identity, safe sync health, and
   * server-owned canManage, canSend, needsReconnectToSend and defaultSender capabilities: visibility
   * is private (only the user who connected it can send from it) or general (every member can);
   * canSend is resolved for the requesting user (or for senderUserId when given),
   * needsReconnectToSend marks a Gmail or Microsoft mailbox they could send from once it is
   * reconnected, and defaultSender marks the mailbox clients preselect: a private mailbox of the
   * requesting user, then a general one, otherwise none and the email goes through moreflow.
   * canChangeVisibility tells whether communications.emailAccounts.visibility.update is open to
   * them. dailySendLimit and minSendSpacingSeconds pace automated sending from the mailbox,
   * sentToday and remainingToday count today in the account time zone (in-flight sends included),
   * and canChangeSendLimits tells whether communications.emailAccounts.sendLimits.update is open to
   * them. Credentials are never returned.
   *
   * Operation `communications.emailAccounts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("communications.emailAccounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `communications.emailAccounts.list`.
   *
   * @example Populate the from-address picker
   * ```ts
   * await moreflow.communications.emailAccountsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailAccountsList(
    input?: CommunicationsContractMap["communications.emailAccounts.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.emailAccounts.list"]['output']>;

  /**
   * Update communications email accounts send limit.
   *
   * Paces automated sending (sales cadences) from one mailbox to protect its reputation:
   * dailySendLimit caps sends per local day of the account time zone, minSendSpacingSeconds keeps
   * sends apart. Omitted fields keep their value; null removes a limit. A private mailbox can only
   * be paced by its owner; a general one by its owner or an account administrator. Anyone else gets
   * FORBIDDEN with a recovery to communications.emailAccounts.list, whose canChangeSendLimits tells
   * this up front. Today's usage shows there as sentToday and remainingToday.
   *
   * Operation `communications.emailAccounts.sendLimits.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Cap a cold-outreach inbox at 40 emails a day, three minutes apart
   * ```ts
   * await moreflow.communications.emailAccountsSendLimitsUpdate({
   *   id: "3f2a1b6c-8d4e-4f7a-9c1b-5e6d7f8a9b0c",
   *   dailySendLimit: 40,
   *   minSendSpacingSeconds: 180
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailAccountsSendLimitsUpdate(
    input: CommunicationsContractMap["communications.emailAccounts.sendLimits.update"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.emailAccounts.sendLimits.update"]['output']>;

  /**
   * Update communications email accounts visibility.
   *
   * Only the owner of a mailbox can change it, so an administrator cannot open a private mailbox to
   * the account; a mailbox without an owner can be changed by an account owner or administrator, and
   * making it private gives it to them. Anyone else gets FORBIDDEN with a recovery to
   * communications.emailAccounts.list, whose canChangeVisibility tells this up front. Applies to
   * later sends only; a message already sent stays sent, and a scheduled one from a mailbox its
   * author can no longer use fails with MAILBOX_PRIVATE. Incoming mail keeps linking to clients
   * either way.
   *
   * Operation `communications.emailAccounts.visibility.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Share info@ with the whole account
   * ```ts
   * await moreflow.communications.emailAccountsVisibilityUpdate({
   *   id: "3f2a1b6c-8d4e-4f7a-9c1b-5e6d7f8a9b0c",
   *   visibility: "general"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailAccountsVisibilityUpdate(
    input: CommunicationsContractMap["communications.emailAccounts.visibility.update"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.emailAccounts.visibility.update"]['output']>;

  /**
   * Generate communications email draft.
   *
   * Calls the configured AI provider with the client record and your prompt to produce a plain-text
   * email body and, unless existingSubject is given, a subject suggestion; currentBodyText lets it
   * revise an existing draft instead of starting over. Nothing is sent and no message is stored, so
   * the caller decides what to do with the draft (for example pass it to
   * communications.messages.send). Charges the usage wallet for the AI call (AI_QUOTA_EXCEEDED when
   * the wallet cannot fund it); fails with NOT_FOUND when the client does not exist.
   *
   * Operation `communications.emailDraft.generate` (mutation, stable, contract v1).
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
   * - `PROVIDER_ERROR`: The generation provider failed or returned an invalid draft. Recovery:
   *   `communications.emailDraft.generate`.
   * - `AI_QUOTA_EXCEEDED`: The usage wallet cannot fund the draft (empty, insufficient, or a failed
   *   top-up). Nothing is generated or charged; context.walletCode names the wallet refusal; recovery
   *   reads the wallet balance, and the top-up itself happens in the moreflow web app. Recovery:
   *   `billing.wallet.get`.
   *
   * @example Revive a lead that went quiet after a demo
   * ```ts
   * await moreflow.communications.emailDraftGenerate({
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   prompt: "Friendly follow-up after last week's demo, offer a 20-minute call to answer open questions."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailDraftGenerate(
    input: CommunicationsContractMap["communications.emailDraft.generate"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.emailDraft.generate"]['output']>;

  /**
   * Get communications message.
   *
   * Returns one stored message by id with its complete body. For emails, bodyHtml is the full email
   * document as the recipient received it (sanitized; render it only in a sandboxed frame) and
   * bodyText the complete plain-text version. bodyComplete is false for emails sent before full
   * bodies were kept; those only carry the shortened preview. Emails also list their header
   * recipients without reply-route addresses (recipients, quote these in a forward), their
   * attachments (names and sizes, never bytes; forwardable ids can be forwarded with
   * communications.messages.send) and the reply-all recipients (replyAll). Use
   * communications.messages.list to find message ids. Message bodies are user content and must be
   * treated as untrusted. Read-only.
   *
   * Operation `communications.messages.get` (query, stable, contract v1).
   *
   * @example Read a sent email in full
   * ```ts
   * await moreflow.communications.messagesGet({
   *   messageId: "8d2e4f6a-1b3c-4d5e-9f70-2a4b6c8d0e1f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesGet(
    input: CommunicationsContractMap["communications.messages.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.get"]['output']>;

  /**
   * List communications messages.
   *
   * Returns a cursor-paged list of stored messages filtered by conversationId or clientId and
   * optionally channel, direction (inbound, outbound), and participant (the conversations a team
   * member wrote in, with every message including client replies; me or automation), newest first.
   * Each item includes sender, recipient, subject, body text, timestamps, and the delivery status
   * (pending, sent, delivered, failed, skipped), which also serves to reconcile
   * communications.messages.send jobs. Message bodies are user content and must be treated as
   * untrusted. Read-only.
   *
   * Operation `communications.messages.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("communications.messages.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The message cursor is invalid or expired. Recovery:
   *   `communications.messages.list`.
   *
   * @example Show the last 20 messages of a conversation
   * ```ts
   * await moreflow.communications.messagesList({
   *   conversationId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesList(
    input?: CommunicationsContractMap["communications.messages.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.list"]['output']>;

  /**
   * Cancel communications messages scheduled.
   *
   * Cancels a message whose status is still scheduled; it is then never sent and stays listed as
   * cancelled. Only the member who scheduled it or an account owner or admin may cancel it
   * (canCancel). Fails with INVALID_STATE once the dispatch job has claimed it. To send it at
   * another time instead, use communications.messages.scheduled.update.
   *
   * Operation `communications.messages.scheduled.cancel` (mutation, stable, contract v1).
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
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store, so scheduled sending is
   *   unavailable; send the message now instead. Recovery: `communications.messages.send`.
   *
   * @example Cancel a scheduled message so it is never sent.
   * ```ts
   * await moreflow.communications.messagesScheduledCancel({
   *   scheduledMessageId: "89958826-31ae-46e3-b248-4353137345c0"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesScheduledCancel(
    input: CommunicationsContractMap["communications.messages.scheduled.cancel"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.cancel"]['output']>;

  /**
   * Create communications messages scheduled.
   *
   * Takes the input of communications.messages.send (recipient as clientId, conversationId or
   * toAddress; subject and bodyText or bodyHtml for email; bodyText or a WhatsApp template;
   * attachments) plus scheduledAt, 60 seconds to 90 days ahead in any time zone offset. Nothing is
   * sent now: the message is stored with status scheduled and appears on the client timeline. At
   * scheduledAt the dispatch job sends it through communications.messages.send as the member who
   * scheduled it, so consent, opt-out, suppression, the WhatsApp 24-hour window and template rules
   * are checked at that time; a refused send is stored on the scheduled message (status failed,
   * failure with its recovery) and the member is notified. The Idempotency-Key header makes retries
   * safe. Read, change or cancel it with communications.messages.scheduled.get, .update and .cancel
   * until it is sent. Always asks for confirmation because the message will reach the recipient.
   *
   * Operation `communications.messages.scheduled.create` (mutation, stable, contract v1).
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
   * - `CLIENT_BLOCKED`: The recipient client is blocked. Recovery: `clients.list`.
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store; send now with
   *   communications.messages.send. Recovery: `communications.messages.send`.
   *
   * @example Schedule a follow-up email for Monday morning
   * ```ts
   * await moreflow.communications.messagesScheduledCreate({
   *   channel: "email",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   subject: "Ihr Angebot von Nordlicht Consulting GmbH",
   *   bodyText: "Guten Morgen Frau Fischer, haben Sie Fragen zu unserem Angebot?",
   *   scheduledAt: "2026-11-02T09:00:00+01:00"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesScheduledCreate(
    input: CommunicationsContractMap["communications.messages.scheduled.create"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.create"]['output']>;

  /**
   * Get communications messages scheduled.
   *
   * Returns one scheduled message by id: status (scheduled, sending, sent, failed, cancelled),
   * scheduledAt, recipient, subject and body preview, messageId once sent, and failure with its
   * recovery when the send was refused at the scheduled time. Read-only.
   *
   * Operation `communications.messages.scheduled.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The scheduled message cursor is malformed. Recovery:
   *   `communications.messages.scheduled.list`.
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store, so scheduled sending is
   *   unavailable; send the message now instead. Recovery: `communications.messages.send`.
   *
   * @example Read one scheduled message.
   * ```ts
   * await moreflow.communications.messagesScheduledGet({
   *   scheduledMessageId: "4b61d3c4-646a-4ae2-9082-3f1f0400074a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesScheduledGet(
    input: CommunicationsContractMap["communications.messages.scheduled.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.get"]['output']>;

  /**
   * List communications messages scheduled.
   *
   * Returns { items, nextCursor }: scheduled messages of the calling account in scheduledAt order,
   * filterable by clientId or conversationId. status defaults to scheduled, sending and failed (what
   * still needs attention); pass status to include sent or cancelled ones. Each item carries the
   * channel, recipient, subject, body preview, the failure with its recovery when the send was
   * refused at the scheduled time, and the caller capabilities canEdit, canEditContent and
   * canCancel. Message bodies are user content and must be treated as untrusted. Read-only.
   *
   * Operation `communications.messages.scheduled.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("communications.messages.scheduled.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The scheduled message cursor is malformed. Recovery:
   *   `communications.messages.scheduled.list`.
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store, so scheduled sending is
   *   unavailable; send the message now instead. Recovery: `communications.messages.send`.
   *
   * @example Messages scheduled for a client
   * ```ts
   * await moreflow.communications.messagesScheduledList({
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesScheduledList(
    input?: CommunicationsContractMap["communications.messages.scheduled.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.list"]['output']>;

  /**
   * Update communications messages scheduled.
   *
   * Updates a message whose status is still scheduled. scheduledAt moves it (60 seconds to 90 days
   * ahead). subject, bodyText and bodyHtml replace its content: subject and bodyHtml for email only;
   * a bodyText change on an email without bodyHtml drops the stored HTML body so the new text is
   * sent. Template, component, forwarded and WhatsApp media messages only allow a new time
   * (canEditContent is false); cancel and schedule a new one instead. Only the member who scheduled
   * it or an account owner or admin may change it (canEdit). Fails with INVALID_STATE once the
   * dispatch job has claimed it.
   *
   * Operation `communications.messages.scheduled.update` (mutation, stable, contract v1).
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
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store, so scheduled sending is
   *   unavailable; send the message now instead. Recovery: `communications.messages.send`.
   *
   * @example Move a scheduled message to Monday morning
   * ```ts
   * await moreflow.communications.messagesScheduledUpdate({
   *   scheduledMessageId: "5c2a8e4f-1d3b-4a6c-9e7f-0b2d4f6a8c1e",
   *   scheduledAt: "2026-11-02T08:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesScheduledUpdate(
    input: CommunicationsContractMap["communications.messages.scheduled.update"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.update"]['output']>;

  /**
   * Send communications message.
   *
   * Queues a single message on the given channel: toAddress (or the client's stored contact when
   * clientId is set), subject and bodyText/bodyHtml for email, and files as
   * attachmentStorageObjectIds (uploaded storage objects of the account, read server-side) or Flow
   * artifacts. To forward an email, set forwardedFromMessageId and optionally forwardedAttachmentIds
   * to re-send that message's stored files without re-uploading them. The message is stored, linked
   * to a conversation, and handed to the provider, then its status moves from pending to sent,
   * delivered, failed, or skipped (poll with communications.messages.list). Select providerAccountId
   * for a connected Gmail or Microsoft mailbox the caller may use (a private mailbox of someone else
   * gives MAILBOX_PRIVATE) or senderDomainId for a verified sending domain. Microsoft replies use
   * replyToMessageId from an imported message in the same mailbox; for email, conversationId keeps
   * the message in that existing thread. Graph acceptance or uncertainty remains queued until Sent
   * Items confirms submission; an uncertain attempt must not be resent. Always asks for confirmation
   * because a delivered message cannot be taken back.
   *
   * Operation `communications.messages.send` (mutation, stable, contract v1).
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
   * - `DEPENDENCY_UNAVAILABLE`: Recipient or attachment verification dependencies are unavailable.
   *   Recovery: `communications.messages.send`.
   * - `CLIENT_BLOCKED`: The recipient client is blocked. Recovery: `clients.list`.
   * - `FLOW_ATTACHMENT_RESOLVER_UNAVAILABLE`: Flow artifact attachments cannot be resolved. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_ATTACHMENT_INVALID`: An artifact or combined attachment set violates delivery limits.
   *   Recovery: `communications.messages.send`.
   * - `PROVIDER_ERROR`: The delivery provider refused or failed the send. Recovery:
   *   `communications.messages.list`.
   * - `MAILBOX_REAUTHENTICATION_REQUIRED`: The selected Gmail or Microsoft mailbox lost its sign-in or
   *   send permission; reason names the provider code. Reconnect the mailbox, or omit
   *   providerAccountId to send through moreflow. Recovery: `communications.emailAccounts.list`.
   * - `CONFLICT`: The email send is already in flight. Recovery: `communications.messages.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: Account send caps, recipient frequency limits, a pause or quiet
   *   hours prevent this delivery. Recovery: `communications.messages.list`.
   *
   * @example Email a proposal follow-up to a client
   * ```ts
   * await moreflow.communications.messagesSend({
   *   channel: "email",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   toAddress: "lena.fischer@example.com",
   *   subject: "Ihr Angebot von Nordlicht Consulting GmbH",
   *   bodyText: "Guten Tag Frau Fischer, anbei die besprochenen Konditionen. Passt Ihnen ein kurzes Gespräch am Donnerstag?"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesSend(
    input: CommunicationsContractMap["communications.messages.send"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.send"]['output']>;

  /**
   * Get communications messaging capabilities.
   *
   * Resolves the recipient from clientId, phoneNumber, or conversationId and asks each requested
   * channel adapter (default: all configured) whether it can deliver right now, returning
   * per-channel availability with the blocking reason (no number, channel not connected, outside the
   * WhatsApp session window, and so on). Call it before communications.messages.send to pick a
   * channel that will succeed.
   *
   * Operation `communications.messaging.capabilities.get` (query, beta, contract v2).
   *
   * @example Can we reach this client on WhatsApp or SMS
   * ```ts
   * await moreflow.communications.messagingCapabilitiesGet({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   channels: [
   *     "whatsapp",
   *     "sms"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagingCapabilitiesGet(
    input?: CommunicationsContractMap["communications.messaging.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messaging.capabilities.get"]['output']>;

  /**
   * Get communications outbound governor.
   *
   * Returns the account-level outbound governor policy that limits how many messages may be sent,
   * how often a contact may be reached, and during which quiet hours sends are held back. The
   * response includes capabilities.canManage (owners and admins) so callers know whether the policy
   * may be configured in outbound governor settings in the moreflow app. Fails with
   * OUTBOUND_GOVERNOR_NOT_CONFIGURED when the governor is not wired up. Read-only.
   *
   * Operation `communications.outboundGovernor.get` (query, beta, contract v1).
   *
   * @example Check the sending limits before a campaign
   * ```ts
   * await moreflow.communications.outboundGovernorGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outboundGovernorGet(
    input?: CommunicationsContractMap["communications.outboundGovernor.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.outboundGovernor.get"]['output']>;

  /**
   * Send client portal link.
   *
   * Sends the account's client-portal link to one of the client's saved e-mail addresses:
   * recipient.contactPointId when given, otherwise the primary e-mail. Free-form addresses are
   * rejected with RECIPIENT_NOT_ON_CLIENT (recovery clients.contactPoints.create). The server
   * resolves the account slug and the portal URL; the message log records the address used. Fails
   * with CLIENT_NO_EMAIL, CLIENT_BLOCKED, or ACCOUNT_SLUG_MISSING, each with a recovery operation.
   * Returns the queued message; follow its status with communications.messages.list.
   *
   * Operation `communications.portalLinks.send` (mutation, beta, contract v2).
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
   * - `CLIENT_BLOCKED`: The client is blocked or archived. Recovery: `clients.list`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The chosen address is not a saved e-mail contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The chosen contact point is not an e-mail address. Recovery:
   *   `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no e-mail address. Recovery: `clients.contactPoints.create`.
   * - `ACCOUNT_SLUG_MISSING`: The account has no public slug, so no portal URL exists yet; set it in
   *   the moreflow web app account settings. Recovery: `operations.discovery.get`.
   * - `CONFIGURATION_ERROR`: The public app URL is not configured on this server.
   * - `PROVIDER_ERROR`: The delivery provider refused or failed the send. Recovery:
   *   `communications.messages.list`.
   * - `CONFLICT`: The email send is already in flight. Recovery: `communications.messages.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: Account send caps, recipient frequency limits, a pause or quiet
   *   hours prevent this delivery. Recovery: `communications.messages.list`.
   *
   * @example Send the portal link to the client's primary e-mail
   * ```ts
   * await moreflow.communications.portalLinksSend({
   *   clientId: "20000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  portalLinksSend(
    input: CommunicationsContractMap["communications.portalLinks.send"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.portalLinks.send"]['output']>;

  /**
   * Create communications reply classification.
   *
   * Runs AI classification on one stored inbound message (intent such as interested, not interested,
   * question, out of office, unsubscribe), persists the label on the message, records account e-mail
   * or channel suppression for explicit opt-outs, and dispatches the inbound_reply_classified
   * automation trigger. Returns the classification with confidence, whether a person must answer the
   * reply (needsHumanResponse), its urgency (low, normal, high), and a recommended follow-up
   * operation plus arguments that is safe to call next; no outbound message is sent.
   *
   * Operation `communications.replyClassifications.create` (mutation, beta, contract v2).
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
   * - `DEPENDENCY_UNAVAILABLE`: The AI reply classification service is unavailable in this runtime.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Classify a fresh WhatsApp reply
   * ```ts
   * await moreflow.communications.replyClassificationsCreate({
   *   messageId: "c3a7e9d1-4b2f-4e6a-9d8c-1f0b2a3c4d57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  replyClassificationsCreate(
    input: CommunicationsContractMap["communications.replyClassifications.create"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.replyClassifications.create"]['output']>;

  /**
   * List communications templates.
   *
   * Returns the account’s communication templates with name, channel, status, locale, provider
   * linkage, and body. Filter by channel (email, sms, whatsapp, phone, in_app), providerAccountId,
   * or status; providerManaged true returns only provider-managed templates (Meta-approved WhatsApp
   * templates, linked by externalTemplateId), false only templates kept in moreflow (WhatsApp saved
   * replies, email templates); limit caps the result (default 50, max 200).
   *
   * Operation `communications.templates.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("communications.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `communications.templates.list`.
   *
   * @example Find active email templates for a campaign
   * ```ts
   * await moreflow.communications.templatesList({
   *   channel: "email",
   *   status: "active",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesList(
    input?: CommunicationsContractMap["communications.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.templates.list"]['output']>;

  /**
   * Get communications templates rendered.
   *
   * Provide clientId plus either templateId (a saved template of the account) or text (raw text).
   * Placeholders are {{firstName}}, {{lastName}}, {{fullName}}, {{company}}, {{email}},
   * {{accountName}}, {{senderName}}, and {{bookingLink}}; the snake_case aliases (for example
   * {{first_name}}) work too. Values come from the client record, the workspace profile, the
   * signed-in user, and the public booking list. A placeholder without a value renders as an empty
   * string and is listed in missingPlaceholders; a name that is not in the catalog is listed in
   * unknownPlaceholders. An optional subject is rendered too; for a template it overrides the
   * template subject. Read-only. Use it to preview a saved reply before inserting it into a message.
   *
   * Operation `communications.templates.rendered.get` (query, stable, contract v1).
   *
   * @example Preview a saved reply for a client
   * ```ts
   * await moreflow.communications.templatesRenderedGet({
   *   clientId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46",
   *   templateId: "2f8e6d4c-1a3b-4c5d-9e7f-0a1b2c3d4e5f"
   * });
   * ```
   *
   * @example Fill raw text for a client
   * ```ts
   * await moreflow.communications.templatesRenderedGet({
   *   clientId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46",
   *   text: "Hallo {{first_name}}, hier ist der Termin: {{booking_link}}",
   *   subject: "Ihr Termin bei {{accountName}}"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesRenderedGet(
    input: CommunicationsContractMap["communications.templates.rendered.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.templates.rendered.get"]['output']>;

  /**
   * Get communications whatsapp client thread.
   *
   * Returns the WhatsApp conversation between the account and one client (conversation metadata, the
   * 24-hour customer-service window state, and up to limit most recent inbound and outbound messages
   * with delivery status and media references). When the account sends from several numbers,
   * phoneNumberId selects the thread of one sender number. Returns an empty thread when no messages
   * exist. Read-only.
   *
   * Operation `communications.whatsapp.clientThread.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The thread message cursor is invalid or expired. Recovery:
   *   `communications.whatsapp.clientThread.get`.
   *
   * @example Open the WhatsApp thread of a client before replying
   * ```ts
   * await moreflow.communications.whatsappClientThreadGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  whatsappClientThreadGet(
    input: CommunicationsContractMap["communications.whatsapp.clientThread.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.whatsapp.clientThread.get"]['output']>;

  /**
   * Get communications whatsapp connection.
   *
   * Read the active Meta WhatsApp connection state, eligible sender-number details, server-enforced
   * phone-management capability, template-management capabilities, and public Embedded Signup client
   * configuration without returning credentials.
   *
   * Operation `communications.whatsapp.connection.get` (query, beta, contract v1).
   *
   * @example Review the WhatsApp connection
   * ```ts
   * await moreflow.communications.whatsappConnectionGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  whatsappConnectionGet(
    input?: CommunicationsContractMap["communications.whatsapp.connection.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.whatsapp.connection.get"]['output']>;

  /**
   * List communications whatsapp templates.
   *
   * Returns the Meta-approved message templates available to the account (id, name, language,
   * category, body with numbered variable placeholders, header/button components) in the shape the
   * composer and communications.messages.send expect. Templates are required to start a conversation
   * outside the 24-hour window. providerAccountId narrows to one connected WhatsApp Business
   * Account. Read-only.
   *
   * Operation `communications.whatsapp.templates.list` (query, beta, contract v4).
   * Cursor-paginated: `iterate("communications.whatsapp.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `communications.whatsapp.templates.list`.
   *
   * @example Pick a template to re-open a conversation
   * ```ts
   * await moreflow.communications.whatsappTemplatesList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  whatsappTemplatesList(
    input?: CommunicationsContractMap["communications.whatsapp.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.whatsapp.templates.list"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface CommunicationsFlatMethods {
  /**
   * Create communications conversation.
   *
   * Looks up the conversation matching channel plus the optional clientId, providerAccountId,
   * externalThreadId, or chatId and creates it when none exists, optionally seeding a subject and
   * metadata. Idempotent for the same identifiers, so it is safe to call before
   * communications.messages.send; a newly created empty conversation can simply be left alone. A new
   * thread for a client defaults to the owner of that client when the owner is an active member; an
   * existing thread keeps its assignee. Returns the conversation with its id and state.
   *
   * Operation `communications.conversations.create` (mutation, beta, contract v2).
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
   * @example Open the email thread with a client before sending
   * ```ts
   * await moreflow.communicationsConversationsCreate({
   *   channel: "email",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   subject: "Angebot Nordlicht Consulting GmbH"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsConversationsCreate(
    input: CommunicationsContractMap["communications.conversations.create"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.create"]['output']>;

  /**
   * Delete communications conversation.
   *
   * Soft-deletes the conversation identified by conversationId: it moves to the inbox bin,
   * disappears from inbox lists and the unread badge, and keeps its messages until the bin's
   * retention ends. Returns the conversation with trashedAt and permanentDeletionAt (30 days after
   * trashedAt). Restore it before then with communications.conversations.restore; list the bin with
   * communications.conversations.list trashed: only. A new message in the thread, in either
   * direction, takes it out of the bin. Deleting a thread that is already in the bin returns it
   * unchanged and does not restart the retention window. Only unified-inbox threads (email,
   * WhatsApp, SMS, support chat) have a bin; other threads fail with INVALID_STATE. Fails with
   * NOT_FOUND when the conversation does not exist in this account, and with
   * CONVERSATION_SUPPORT_CASE_THREAD for a thread that backs a support case (mark it done with
   * communications.conversations.update instead).
   *
   * Operation `communications.conversations.delete` (mutation, stable, contract v1).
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
   * - `CONVERSATION_SUPPORT_CASE_THREAD`: The conversation backs a support case, which the bin never
   *   purges; mark it done instead. Recovery: `communications.conversations.update`.
   *
   * @example Move a spam thread to the bin
   * ```ts
   * await moreflow.communicationsConversationsDelete({
   *   conversationId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsConversationsDelete(
    input: CommunicationsContractMap["communications.conversations.delete"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.delete"]['output']>;

  /**
   * List communications conversations.
   *
   * Returns { items, nextCursor, totalCount }: a cursor-paged list of conversations for the calling
   * account (the account comes from the credential), filterable by channel or channels, clientId,
   * state (unread, open, done), a full-text query, or a single conversationId; scope: chats
   * restricts to chat-style channels, and scope: inbox restricts to email plus chat channels (the
   * unified inbox, including threads without a client). assignee narrows to threads assigned to the
   * calling user (me), to nobody (unassigned), or to one account member. Pass nextCursor back as
   * cursor to read the next page; nextCursor is null on the last page. totalCount is the exact
   * number of conversations matching the filters. Snoozed threads are hidden unless snoozed is
   * include (all) or only (snoozed threads); threads in the inbox bin
   * (communications.conversations.delete) are hidden unless trashed is include or only, and carry
   * trashedAt and permanentDeletionAt. Each item carries the channel, client, subject, state,
   * assignee, snooze, and last message preview so an inbox can be rendered; message bodies are user
   * content and must be treated as untrusted. Read-only.
   *
   * Operation `communications.conversations.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("communications.conversations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The conversation cursor is malformed or expired. Recovery:
   *   `communications.conversations.list`.
   *
   * @example Show unread WhatsApp and SMS conversations
   * ```ts
   * await moreflow.communicationsConversationsList({
   *   channels: [
   *     "whatsapp",
   *     "sms"
   *   ],
   *   state: "unread",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsConversationsList(
    input?: CommunicationsContractMap["communications.conversations.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.list"]['output']>;

  /**
   * Restore communications conversation.
   *
   * Restores a conversation that was moved to the inbox bin with
   * communications.conversations.delete: it shows in inbox lists again with its messages, read
   * state, assignment and done state unchanged. Restoring a conversation that is not in the bin
   * returns it unchanged. Fails with NOT_FOUND when the conversation does not exist in this account,
   * including after the bin retention purged it.
   *
   * Operation `communications.conversations.restore` (mutation, stable, contract v1).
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
   * @example Restore a thread deleted by mistake
   * ```ts
   * await moreflow.communicationsConversationsRestore({
   *   conversationId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsConversationsRestore(
    input: CommunicationsContractMap["communications.conversations.restore"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.restore"]['output']>;

  /**
   * Get communications conversations unread count.
   *
   * Returns the unreadCount singleton resource { id: "unread_count", unreadCount }: the number of
   * conversations for the calling account (the account comes from the credential) that are unread
   * and not currently snoozed. Pass scope: inbox for the unified inbox (email plus chat channels) or
   * scope: chats for the CRM chats inbox; channels narrows the set further. The count uses the same
   * rules as communications.conversations.list with state: unread. Read-only.
   *
   * Operation `communications.conversations.unreadCount.get` (query, stable, contract v1).
   *
   * @example Count unread inbox conversations
   * ```ts
   * await moreflow.communicationsConversationsUnreadCountGet({
   *   scope: "inbox"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsConversationsUnreadCountGet(
    input?: CommunicationsContractMap["communications.conversations.unreadCount.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.unreadCount.get"]['output']>;

  /**
   * Update communications conversation.
   *
   * Updates the conversation identified by conversationId: set read or done flags, a free-form
   * status, extra metadata, or attach it to an existing clientId (validated against the CRM). Flags
   * can be flipped back with another call, but a client link replaces the previous one. Linking a
   * client also attributes the unattributed messages of this thread to that client so they appear on
   * its timeline; messages already attributed to another client are not changed. assignedUserId
   * assigns the thread to an active account member (null unassigns) and notifies that member when
   * someone else assigns it to them. snoozedUntilAt hides the thread from the inbox until that
   * future instant (null clears the snooze); a new inbound message clears it. Every account member
   * may assign and snooze. Marking a WhatsApp thread read also sends a best-effort read receipt to
   * Meta for its latest inbound message (once per message; a Meta failure never fails the update).
   * Returns the updated conversation; fails with NOT_FOUND when the conversation or client does not
   * exist, CONVERSATION_ASSIGNEE_NOT_MEMBER for an assignee outside the account, and
   * CONVERSATION_SNOOZE_IN_PAST for a snooze that does not end in the future.
   *
   * Operation `communications.conversations.update` (mutation, stable, contract v1).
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
   * - `DEPENDENCY_UNAVAILABLE`: The CRM is unavailable, so the clientId link cannot be verified.
   *   Recovery: `communications.conversations.update`.
   * - `CONVERSATION_ASSIGNEE_NOT_MEMBER`: The assignedUserId is not an active member of this account.
   *   Recovery: `users.memberships.list`.
   * - `CONVERSATION_SNOOZE_IN_PAST`: snoozedUntilAt does not end in the future. Recovery:
   *   `communications.conversations.update`.
   *
   * @example Mark a thread as handled and attach it to the client
   * ```ts
   * await moreflow.communicationsConversationsUpdate({
   *   conversationId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   read: true,
   *   done: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsConversationsUpdate(
    input: CommunicationsContractMap["communications.conversations.update"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.conversations.update"]['output']>;

  /**
   * List communications email accounts.
   *
   * Returns active IMAP/SMTP, Google, Microsoft, and Amazon SES email accounts, plus Microsoft
   * mailboxes requiring reconnection. Each account includes sender identity, safe sync health, and
   * server-owned canManage, canSend, needsReconnectToSend and defaultSender capabilities: visibility
   * is private (only the user who connected it can send from it) or general (every member can);
   * canSend is resolved for the requesting user (or for senderUserId when given),
   * needsReconnectToSend marks a Gmail or Microsoft mailbox they could send from once it is
   * reconnected, and defaultSender marks the mailbox clients preselect: a private mailbox of the
   * requesting user, then a general one, otherwise none and the email goes through moreflow.
   * canChangeVisibility tells whether communications.emailAccounts.visibility.update is open to
   * them. dailySendLimit and minSendSpacingSeconds pace automated sending from the mailbox,
   * sentToday and remainingToday count today in the account time zone (in-flight sends included),
   * and canChangeSendLimits tells whether communications.emailAccounts.sendLimits.update is open to
   * them. Credentials are never returned.
   *
   * Operation `communications.emailAccounts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("communications.emailAccounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `communications.emailAccounts.list`.
   *
   * @example Populate the from-address picker
   * ```ts
   * await moreflow.communicationsEmailAccountsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsEmailAccountsList(
    input?: CommunicationsContractMap["communications.emailAccounts.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.emailAccounts.list"]['output']>;

  /**
   * Update communications email accounts send limit.
   *
   * Paces automated sending (sales cadences) from one mailbox to protect its reputation:
   * dailySendLimit caps sends per local day of the account time zone, minSendSpacingSeconds keeps
   * sends apart. Omitted fields keep their value; null removes a limit. A private mailbox can only
   * be paced by its owner; a general one by its owner or an account administrator. Anyone else gets
   * FORBIDDEN with a recovery to communications.emailAccounts.list, whose canChangeSendLimits tells
   * this up front. Today's usage shows there as sentToday and remainingToday.
   *
   * Operation `communications.emailAccounts.sendLimits.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Cap a cold-outreach inbox at 40 emails a day, three minutes apart
   * ```ts
   * await moreflow.communicationsEmailAccountsSendLimitsUpdate({
   *   id: "3f2a1b6c-8d4e-4f7a-9c1b-5e6d7f8a9b0c",
   *   dailySendLimit: 40,
   *   minSendSpacingSeconds: 180
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsEmailAccountsSendLimitsUpdate(
    input: CommunicationsContractMap["communications.emailAccounts.sendLimits.update"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.emailAccounts.sendLimits.update"]['output']>;

  /**
   * Update communications email accounts visibility.
   *
   * Only the owner of a mailbox can change it, so an administrator cannot open a private mailbox to
   * the account; a mailbox without an owner can be changed by an account owner or administrator, and
   * making it private gives it to them. Anyone else gets FORBIDDEN with a recovery to
   * communications.emailAccounts.list, whose canChangeVisibility tells this up front. Applies to
   * later sends only; a message already sent stays sent, and a scheduled one from a mailbox its
   * author can no longer use fails with MAILBOX_PRIVATE. Incoming mail keeps linking to clients
   * either way.
   *
   * Operation `communications.emailAccounts.visibility.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Share info@ with the whole account
   * ```ts
   * await moreflow.communicationsEmailAccountsVisibilityUpdate({
   *   id: "3f2a1b6c-8d4e-4f7a-9c1b-5e6d7f8a9b0c",
   *   visibility: "general"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsEmailAccountsVisibilityUpdate(
    input: CommunicationsContractMap["communications.emailAccounts.visibility.update"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.emailAccounts.visibility.update"]['output']>;

  /**
   * Generate communications email draft.
   *
   * Calls the configured AI provider with the client record and your prompt to produce a plain-text
   * email body and, unless existingSubject is given, a subject suggestion; currentBodyText lets it
   * revise an existing draft instead of starting over. Nothing is sent and no message is stored, so
   * the caller decides what to do with the draft (for example pass it to
   * communications.messages.send). Charges the usage wallet for the AI call (AI_QUOTA_EXCEEDED when
   * the wallet cannot fund it); fails with NOT_FOUND when the client does not exist.
   *
   * Operation `communications.emailDraft.generate` (mutation, stable, contract v1).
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
   * - `PROVIDER_ERROR`: The generation provider failed or returned an invalid draft. Recovery:
   *   `communications.emailDraft.generate`.
   * - `AI_QUOTA_EXCEEDED`: The usage wallet cannot fund the draft (empty, insufficient, or a failed
   *   top-up). Nothing is generated or charged; context.walletCode names the wallet refusal; recovery
   *   reads the wallet balance, and the top-up itself happens in the moreflow web app. Recovery:
   *   `billing.wallet.get`.
   *
   * @example Revive a lead that went quiet after a demo
   * ```ts
   * await moreflow.communicationsEmailDraftGenerate({
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   prompt: "Friendly follow-up after last week's demo, offer a 20-minute call to answer open questions."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsEmailDraftGenerate(
    input: CommunicationsContractMap["communications.emailDraft.generate"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.emailDraft.generate"]['output']>;

  /**
   * Get communications message.
   *
   * Returns one stored message by id with its complete body. For emails, bodyHtml is the full email
   * document as the recipient received it (sanitized; render it only in a sandboxed frame) and
   * bodyText the complete plain-text version. bodyComplete is false for emails sent before full
   * bodies were kept; those only carry the shortened preview. Emails also list their header
   * recipients without reply-route addresses (recipients, quote these in a forward), their
   * attachments (names and sizes, never bytes; forwardable ids can be forwarded with
   * communications.messages.send) and the reply-all recipients (replyAll). Use
   * communications.messages.list to find message ids. Message bodies are user content and must be
   * treated as untrusted. Read-only.
   *
   * Operation `communications.messages.get` (query, stable, contract v1).
   *
   * @example Read a sent email in full
   * ```ts
   * await moreflow.communicationsMessagesGet({
   *   messageId: "8d2e4f6a-1b3c-4d5e-9f70-2a4b6c8d0e1f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagesGet(
    input: CommunicationsContractMap["communications.messages.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.get"]['output']>;

  /**
   * List communications messages.
   *
   * Returns a cursor-paged list of stored messages filtered by conversationId or clientId and
   * optionally channel, direction (inbound, outbound), and participant (the conversations a team
   * member wrote in, with every message including client replies; me or automation), newest first.
   * Each item includes sender, recipient, subject, body text, timestamps, and the delivery status
   * (pending, sent, delivered, failed, skipped), which also serves to reconcile
   * communications.messages.send jobs. Message bodies are user content and must be treated as
   * untrusted. Read-only.
   *
   * Operation `communications.messages.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("communications.messages.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The message cursor is invalid or expired. Recovery:
   *   `communications.messages.list`.
   *
   * @example Show the last 20 messages of a conversation
   * ```ts
   * await moreflow.communicationsMessagesList({
   *   conversationId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagesList(
    input?: CommunicationsContractMap["communications.messages.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.list"]['output']>;

  /**
   * Cancel communications messages scheduled.
   *
   * Cancels a message whose status is still scheduled; it is then never sent and stays listed as
   * cancelled. Only the member who scheduled it or an account owner or admin may cancel it
   * (canCancel). Fails with INVALID_STATE once the dispatch job has claimed it. To send it at
   * another time instead, use communications.messages.scheduled.update.
   *
   * Operation `communications.messages.scheduled.cancel` (mutation, stable, contract v1).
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
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store, so scheduled sending is
   *   unavailable; send the message now instead. Recovery: `communications.messages.send`.
   *
   * @example Cancel a scheduled message so it is never sent.
   * ```ts
   * await moreflow.communicationsMessagesScheduledCancel({
   *   scheduledMessageId: "89958826-31ae-46e3-b248-4353137345c0"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagesScheduledCancel(
    input: CommunicationsContractMap["communications.messages.scheduled.cancel"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.cancel"]['output']>;

  /**
   * Create communications messages scheduled.
   *
   * Takes the input of communications.messages.send (recipient as clientId, conversationId or
   * toAddress; subject and bodyText or bodyHtml for email; bodyText or a WhatsApp template;
   * attachments) plus scheduledAt, 60 seconds to 90 days ahead in any time zone offset. Nothing is
   * sent now: the message is stored with status scheduled and appears on the client timeline. At
   * scheduledAt the dispatch job sends it through communications.messages.send as the member who
   * scheduled it, so consent, opt-out, suppression, the WhatsApp 24-hour window and template rules
   * are checked at that time; a refused send is stored on the scheduled message (status failed,
   * failure with its recovery) and the member is notified. The Idempotency-Key header makes retries
   * safe. Read, change or cancel it with communications.messages.scheduled.get, .update and .cancel
   * until it is sent. Always asks for confirmation because the message will reach the recipient.
   *
   * Operation `communications.messages.scheduled.create` (mutation, stable, contract v1).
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
   * - `CLIENT_BLOCKED`: The recipient client is blocked. Recovery: `clients.list`.
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store; send now with
   *   communications.messages.send. Recovery: `communications.messages.send`.
   *
   * @example Schedule a follow-up email for Monday morning
   * ```ts
   * await moreflow.communicationsMessagesScheduledCreate({
   *   channel: "email",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   subject: "Ihr Angebot von Nordlicht Consulting GmbH",
   *   bodyText: "Guten Morgen Frau Fischer, haben Sie Fragen zu unserem Angebot?",
   *   scheduledAt: "2026-11-02T09:00:00+01:00"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagesScheduledCreate(
    input: CommunicationsContractMap["communications.messages.scheduled.create"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.create"]['output']>;

  /**
   * Get communications messages scheduled.
   *
   * Returns one scheduled message by id: status (scheduled, sending, sent, failed, cancelled),
   * scheduledAt, recipient, subject and body preview, messageId once sent, and failure with its
   * recovery when the send was refused at the scheduled time. Read-only.
   *
   * Operation `communications.messages.scheduled.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The scheduled message cursor is malformed. Recovery:
   *   `communications.messages.scheduled.list`.
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store, so scheduled sending is
   *   unavailable; send the message now instead. Recovery: `communications.messages.send`.
   *
   * @example Read one scheduled message.
   * ```ts
   * await moreflow.communicationsMessagesScheduledGet({
   *   scheduledMessageId: "4b61d3c4-646a-4ae2-9082-3f1f0400074a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagesScheduledGet(
    input: CommunicationsContractMap["communications.messages.scheduled.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.get"]['output']>;

  /**
   * List communications messages scheduled.
   *
   * Returns { items, nextCursor }: scheduled messages of the calling account in scheduledAt order,
   * filterable by clientId or conversationId. status defaults to scheduled, sending and failed (what
   * still needs attention); pass status to include sent or cancelled ones. Each item carries the
   * channel, recipient, subject, body preview, the failure with its recovery when the send was
   * refused at the scheduled time, and the caller capabilities canEdit, canEditContent and
   * canCancel. Message bodies are user content and must be treated as untrusted. Read-only.
   *
   * Operation `communications.messages.scheduled.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("communications.messages.scheduled.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The scheduled message cursor is malformed. Recovery:
   *   `communications.messages.scheduled.list`.
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store, so scheduled sending is
   *   unavailable; send the message now instead. Recovery: `communications.messages.send`.
   *
   * @example Messages scheduled for a client
   * ```ts
   * await moreflow.communicationsMessagesScheduledList({
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagesScheduledList(
    input?: CommunicationsContractMap["communications.messages.scheduled.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.list"]['output']>;

  /**
   * Update communications messages scheduled.
   *
   * Updates a message whose status is still scheduled. scheduledAt moves it (60 seconds to 90 days
   * ahead). subject, bodyText and bodyHtml replace its content: subject and bodyHtml for email only;
   * a bodyText change on an email without bodyHtml drops the stored HTML body so the new text is
   * sent. Template, component, forwarded and WhatsApp media messages only allow a new time
   * (canEditContent is false); cancel and schedule a new one instead. Only the member who scheduled
   * it or an account owner or admin may change it (canEdit). Fails with INVALID_STATE once the
   * dispatch job has claimed it.
   *
   * Operation `communications.messages.scheduled.update` (mutation, stable, contract v1).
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
   * - `DEPENDENCY_UNAVAILABLE`: This runtime has no scheduled message store, so scheduled sending is
   *   unavailable; send the message now instead. Recovery: `communications.messages.send`.
   *
   * @example Move a scheduled message to Monday morning
   * ```ts
   * await moreflow.communicationsMessagesScheduledUpdate({
   *   scheduledMessageId: "5c2a8e4f-1d3b-4a6c-9e7f-0b2d4f6a8c1e",
   *   scheduledAt: "2026-11-02T08:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagesScheduledUpdate(
    input: CommunicationsContractMap["communications.messages.scheduled.update"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.scheduled.update"]['output']>;

  /**
   * Send communications message.
   *
   * Queues a single message on the given channel: toAddress (or the client's stored contact when
   * clientId is set), subject and bodyText/bodyHtml for email, and files as
   * attachmentStorageObjectIds (uploaded storage objects of the account, read server-side) or Flow
   * artifacts. To forward an email, set forwardedFromMessageId and optionally forwardedAttachmentIds
   * to re-send that message's stored files without re-uploading them. The message is stored, linked
   * to a conversation, and handed to the provider, then its status moves from pending to sent,
   * delivered, failed, or skipped (poll with communications.messages.list). Select providerAccountId
   * for a connected Gmail or Microsoft mailbox the caller may use (a private mailbox of someone else
   * gives MAILBOX_PRIVATE) or senderDomainId for a verified sending domain. Microsoft replies use
   * replyToMessageId from an imported message in the same mailbox; for email, conversationId keeps
   * the message in that existing thread. Graph acceptance or uncertainty remains queued until Sent
   * Items confirms submission; an uncertain attempt must not be resent. Always asks for confirmation
   * because a delivered message cannot be taken back.
   *
   * Operation `communications.messages.send` (mutation, stable, contract v1).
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
   * - `DEPENDENCY_UNAVAILABLE`: Recipient or attachment verification dependencies are unavailable.
   *   Recovery: `communications.messages.send`.
   * - `CLIENT_BLOCKED`: The recipient client is blocked. Recovery: `clients.list`.
   * - `FLOW_ATTACHMENT_RESOLVER_UNAVAILABLE`: Flow artifact attachments cannot be resolved. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_ATTACHMENT_INVALID`: An artifact or combined attachment set violates delivery limits.
   *   Recovery: `communications.messages.send`.
   * - `PROVIDER_ERROR`: The delivery provider refused or failed the send. Recovery:
   *   `communications.messages.list`.
   * - `MAILBOX_REAUTHENTICATION_REQUIRED`: The selected Gmail or Microsoft mailbox lost its sign-in or
   *   send permission; reason names the provider code. Reconnect the mailbox, or omit
   *   providerAccountId to send through moreflow. Recovery: `communications.emailAccounts.list`.
   * - `CONFLICT`: The email send is already in flight. Recovery: `communications.messages.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: Account send caps, recipient frequency limits, a pause or quiet
   *   hours prevent this delivery. Recovery: `communications.messages.list`.
   *
   * @example Email a proposal follow-up to a client
   * ```ts
   * await moreflow.communicationsMessagesSend({
   *   channel: "email",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   toAddress: "lena.fischer@example.com",
   *   subject: "Ihr Angebot von Nordlicht Consulting GmbH",
   *   bodyText: "Guten Tag Frau Fischer, anbei die besprochenen Konditionen. Passt Ihnen ein kurzes Gespräch am Donnerstag?"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagesSend(
    input: CommunicationsContractMap["communications.messages.send"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messages.send"]['output']>;

  /**
   * Get communications messaging capabilities.
   *
   * Resolves the recipient from clientId, phoneNumber, or conversationId and asks each requested
   * channel adapter (default: all configured) whether it can deliver right now, returning
   * per-channel availability with the blocking reason (no number, channel not connected, outside the
   * WhatsApp session window, and so on). Call it before communications.messages.send to pick a
   * channel that will succeed.
   *
   * Operation `communications.messaging.capabilities.get` (query, beta, contract v2).
   *
   * @example Can we reach this client on WhatsApp or SMS
   * ```ts
   * await moreflow.communicationsMessagingCapabilitiesGet({
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   channels: [
   *     "whatsapp",
   *     "sms"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsMessagingCapabilitiesGet(
    input?: CommunicationsContractMap["communications.messaging.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.messaging.capabilities.get"]['output']>;

  /**
   * Get communications outbound governor.
   *
   * Returns the account-level outbound governor policy that limits how many messages may be sent,
   * how often a contact may be reached, and during which quiet hours sends are held back. The
   * response includes capabilities.canManage (owners and admins) so callers know whether the policy
   * may be configured in outbound governor settings in the moreflow app. Fails with
   * OUTBOUND_GOVERNOR_NOT_CONFIGURED when the governor is not wired up. Read-only.
   *
   * Operation `communications.outboundGovernor.get` (query, beta, contract v1).
   *
   * @example Check the sending limits before a campaign
   * ```ts
   * await moreflow.communicationsOutboundGovernorGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsOutboundGovernorGet(
    input?: CommunicationsContractMap["communications.outboundGovernor.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.outboundGovernor.get"]['output']>;

  /**
   * Send client portal link.
   *
   * Sends the account's client-portal link to one of the client's saved e-mail addresses:
   * recipient.contactPointId when given, otherwise the primary e-mail. Free-form addresses are
   * rejected with RECIPIENT_NOT_ON_CLIENT (recovery clients.contactPoints.create). The server
   * resolves the account slug and the portal URL; the message log records the address used. Fails
   * with CLIENT_NO_EMAIL, CLIENT_BLOCKED, or ACCOUNT_SLUG_MISSING, each with a recovery operation.
   * Returns the queued message; follow its status with communications.messages.list.
   *
   * Operation `communications.portalLinks.send` (mutation, beta, contract v2).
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
   * - `CLIENT_BLOCKED`: The client is blocked or archived. Recovery: `clients.list`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The chosen address is not a saved e-mail contact point of this
   *   client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The chosen contact point is not an e-mail address. Recovery:
   *   `clients.contactPoints.create`.
   * - `CLIENT_NO_EMAIL`: The client has no e-mail address. Recovery: `clients.contactPoints.create`.
   * - `ACCOUNT_SLUG_MISSING`: The account has no public slug, so no portal URL exists yet; set it in
   *   the moreflow web app account settings. Recovery: `operations.discovery.get`.
   * - `CONFIGURATION_ERROR`: The public app URL is not configured on this server.
   * - `PROVIDER_ERROR`: The delivery provider refused or failed the send. Recovery:
   *   `communications.messages.list`.
   * - `CONFLICT`: The email send is already in flight. Recovery: `communications.messages.list`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: Account send caps, recipient frequency limits, a pause or quiet
   *   hours prevent this delivery. Recovery: `communications.messages.list`.
   *
   * @example Send the portal link to the client's primary e-mail
   * ```ts
   * await moreflow.communicationsPortalLinksSend({
   *   clientId: "20000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsPortalLinksSend(
    input: CommunicationsContractMap["communications.portalLinks.send"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.portalLinks.send"]['output']>;

  /**
   * Create communications reply classification.
   *
   * Runs AI classification on one stored inbound message (intent such as interested, not interested,
   * question, out of office, unsubscribe), persists the label on the message, records account e-mail
   * or channel suppression for explicit opt-outs, and dispatches the inbound_reply_classified
   * automation trigger. Returns the classification with confidence, whether a person must answer the
   * reply (needsHumanResponse), its urgency (low, normal, high), and a recommended follow-up
   * operation plus arguments that is safe to call next; no outbound message is sent.
   *
   * Operation `communications.replyClassifications.create` (mutation, beta, contract v2).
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
   * - `DEPENDENCY_UNAVAILABLE`: The AI reply classification service is unavailable in this runtime.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Classify a fresh WhatsApp reply
   * ```ts
   * await moreflow.communicationsReplyClassificationsCreate({
   *   messageId: "c3a7e9d1-4b2f-4e6a-9d8c-1f0b2a3c4d57"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsReplyClassificationsCreate(
    input: CommunicationsContractMap["communications.replyClassifications.create"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.replyClassifications.create"]['output']>;

  /**
   * List communications templates.
   *
   * Returns the account’s communication templates with name, channel, status, locale, provider
   * linkage, and body. Filter by channel (email, sms, whatsapp, phone, in_app), providerAccountId,
   * or status; providerManaged true returns only provider-managed templates (Meta-approved WhatsApp
   * templates, linked by externalTemplateId), false only templates kept in moreflow (WhatsApp saved
   * replies, email templates); limit caps the result (default 50, max 200).
   *
   * Operation `communications.templates.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("communications.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `communications.templates.list`.
   *
   * @example Find active email templates for a campaign
   * ```ts
   * await moreflow.communicationsTemplatesList({
   *   channel: "email",
   *   status: "active",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsTemplatesList(
    input?: CommunicationsContractMap["communications.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.templates.list"]['output']>;

  /**
   * Get communications templates rendered.
   *
   * Provide clientId plus either templateId (a saved template of the account) or text (raw text).
   * Placeholders are {{firstName}}, {{lastName}}, {{fullName}}, {{company}}, {{email}},
   * {{accountName}}, {{senderName}}, and {{bookingLink}}; the snake_case aliases (for example
   * {{first_name}}) work too. Values come from the client record, the workspace profile, the
   * signed-in user, and the public booking list. A placeholder without a value renders as an empty
   * string and is listed in missingPlaceholders; a name that is not in the catalog is listed in
   * unknownPlaceholders. An optional subject is rendered too; for a template it overrides the
   * template subject. Read-only. Use it to preview a saved reply before inserting it into a message.
   *
   * Operation `communications.templates.rendered.get` (query, stable, contract v1).
   *
   * @example Preview a saved reply for a client
   * ```ts
   * await moreflow.communicationsTemplatesRenderedGet({
   *   clientId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46",
   *   templateId: "2f8e6d4c-1a3b-4c5d-9e7f-0a1b2c3d4e5f"
   * });
   * ```
   *
   * @example Fill raw text for a client
   * ```ts
   * await moreflow.communicationsTemplatesRenderedGet({
   *   clientId: "6b3f9a2d-4e17-4c85-a9d2-8f1c5e7b3d46",
   *   text: "Hallo {{first_name}}, hier ist der Termin: {{booking_link}}",
   *   subject: "Ihr Termin bei {{accountName}}"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsTemplatesRenderedGet(
    input: CommunicationsContractMap["communications.templates.rendered.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.templates.rendered.get"]['output']>;

  /**
   * Get communications whatsapp client thread.
   *
   * Returns the WhatsApp conversation between the account and one client (conversation metadata, the
   * 24-hour customer-service window state, and up to limit most recent inbound and outbound messages
   * with delivery status and media references). When the account sends from several numbers,
   * phoneNumberId selects the thread of one sender number. Returns an empty thread when no messages
   * exist. Read-only.
   *
   * Operation `communications.whatsapp.clientThread.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The thread message cursor is invalid or expired. Recovery:
   *   `communications.whatsapp.clientThread.get`.
   *
   * @example Open the WhatsApp thread of a client before replying
   * ```ts
   * await moreflow.communicationsWhatsappClientThreadGet({
   *   clientId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsWhatsappClientThreadGet(
    input: CommunicationsContractMap["communications.whatsapp.clientThread.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.whatsapp.clientThread.get"]['output']>;

  /**
   * Get communications whatsapp connection.
   *
   * Read the active Meta WhatsApp connection state, eligible sender-number details, server-enforced
   * phone-management capability, template-management capabilities, and public Embedded Signup client
   * configuration without returning credentials.
   *
   * Operation `communications.whatsapp.connection.get` (query, beta, contract v1).
   *
   * @example Review the WhatsApp connection
   * ```ts
   * await moreflow.communicationsWhatsappConnectionGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsWhatsappConnectionGet(
    input?: CommunicationsContractMap["communications.whatsapp.connection.get"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.whatsapp.connection.get"]['output']>;

  /**
   * List communications whatsapp templates.
   *
   * Returns the Meta-approved message templates available to the account (id, name, language,
   * category, body with numbered variable placeholders, header/button components) in the shape the
   * composer and communications.messages.send expect. Templates are required to start a conversation
   * outside the 24-hour window. providerAccountId narrows to one connected WhatsApp Business
   * Account. Read-only.
   *
   * Operation `communications.whatsapp.templates.list` (query, beta, contract v4).
   * Cursor-paginated: `iterate("communications.whatsapp.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `communications.whatsapp.templates.list`.
   *
   * @example Pick a template to re-open a conversation
   * ```ts
   * await moreflow.communicationsWhatsappTemplatesList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  communicationsWhatsappTemplatesList(
    input?: CommunicationsContractMap["communications.whatsapp.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<CommunicationsContractMap["communications.whatsapp.templates.list"]['output']>;
}

export const communicationsMethodEntries: ReadonlyArray<readonly [method: string, operationId: CommunicationsOperationId]> = [
  ["communicationsConversationsCreate", "communications.conversations.create"],
  ["communicationsConversationsDelete", "communications.conversations.delete"],
  ["communicationsConversationsList", "communications.conversations.list"],
  ["communicationsConversationsRestore", "communications.conversations.restore"],
  ["communicationsConversationsUnreadCountGet", "communications.conversations.unreadCount.get"],
  ["communicationsConversationsUpdate", "communications.conversations.update"],
  ["communicationsEmailAccountsList", "communications.emailAccounts.list"],
  ["communicationsEmailAccountsSendLimitsUpdate", "communications.emailAccounts.sendLimits.update"],
  ["communicationsEmailAccountsVisibilityUpdate", "communications.emailAccounts.visibility.update"],
  ["communicationsEmailDraftGenerate", "communications.emailDraft.generate"],
  ["communicationsMessagesGet", "communications.messages.get"],
  ["communicationsMessagesList", "communications.messages.list"],
  ["communicationsMessagesScheduledCancel", "communications.messages.scheduled.cancel"],
  ["communicationsMessagesScheduledCreate", "communications.messages.scheduled.create"],
  ["communicationsMessagesScheduledGet", "communications.messages.scheduled.get"],
  ["communicationsMessagesScheduledList", "communications.messages.scheduled.list"],
  ["communicationsMessagesScheduledUpdate", "communications.messages.scheduled.update"],
  ["communicationsMessagesSend", "communications.messages.send"],
  ["communicationsMessagingCapabilitiesGet", "communications.messaging.capabilities.get"],
  ["communicationsOutboundGovernorGet", "communications.outboundGovernor.get"],
  ["communicationsPortalLinksSend", "communications.portalLinks.send"],
  ["communicationsReplyClassificationsCreate", "communications.replyClassifications.create"],
  ["communicationsTemplatesList", "communications.templates.list"],
  ["communicationsTemplatesRenderedGet", "communications.templates.rendered.get"],
  ["communicationsWhatsappClientThreadGet", "communications.whatsapp.clientThread.get"],
  ["communicationsWhatsappConnectionGet", "communications.whatsapp.connection.get"],
  ["communicationsWhatsappTemplatesList", "communications.whatsapp.templates.list"],
];

export function createCommunicationsModuleClient(invoker: OperationInvoker): CommunicationsModuleClient {
  return {
    conversationsCreate(input, options) {
      return invoker.invokeOperation("communications.conversations.create", input, options) as Promise<CommunicationsContractMap["communications.conversations.create"]['output']>;
    },
    conversationsDelete(input, options) {
      return invoker.invokeOperation("communications.conversations.delete", input, options) as Promise<CommunicationsContractMap["communications.conversations.delete"]['output']>;
    },
    conversationsList(input = {}, options) {
      return invoker.invokeOperation("communications.conversations.list", input, options) as Promise<CommunicationsContractMap["communications.conversations.list"]['output']>;
    },
    conversationsRestore(input, options) {
      return invoker.invokeOperation("communications.conversations.restore", input, options) as Promise<CommunicationsContractMap["communications.conversations.restore"]['output']>;
    },
    conversationsUnreadCountGet(input = {}, options) {
      return invoker.invokeOperation("communications.conversations.unreadCount.get", input, options) as Promise<CommunicationsContractMap["communications.conversations.unreadCount.get"]['output']>;
    },
    conversationsUpdate(input, options) {
      return invoker.invokeOperation("communications.conversations.update", input, options) as Promise<CommunicationsContractMap["communications.conversations.update"]['output']>;
    },
    emailAccountsList(input = {}, options) {
      return invoker.invokeOperation("communications.emailAccounts.list", input, options) as Promise<CommunicationsContractMap["communications.emailAccounts.list"]['output']>;
    },
    emailAccountsSendLimitsUpdate(input, options) {
      return invoker.invokeOperation("communications.emailAccounts.sendLimits.update", input, options) as Promise<CommunicationsContractMap["communications.emailAccounts.sendLimits.update"]['output']>;
    },
    emailAccountsVisibilityUpdate(input, options) {
      return invoker.invokeOperation("communications.emailAccounts.visibility.update", input, options) as Promise<CommunicationsContractMap["communications.emailAccounts.visibility.update"]['output']>;
    },
    emailDraftGenerate(input, options) {
      return invoker.invokeOperation("communications.emailDraft.generate", input, options) as Promise<CommunicationsContractMap["communications.emailDraft.generate"]['output']>;
    },
    messagesGet(input, options) {
      return invoker.invokeOperation("communications.messages.get", input, options) as Promise<CommunicationsContractMap["communications.messages.get"]['output']>;
    },
    messagesList(input = {}, options) {
      return invoker.invokeOperation("communications.messages.list", input, options) as Promise<CommunicationsContractMap["communications.messages.list"]['output']>;
    },
    messagesScheduledCancel(input, options) {
      return invoker.invokeOperation("communications.messages.scheduled.cancel", input, options) as Promise<CommunicationsContractMap["communications.messages.scheduled.cancel"]['output']>;
    },
    messagesScheduledCreate(input, options) {
      return invoker.invokeOperation("communications.messages.scheduled.create", input, options) as Promise<CommunicationsContractMap["communications.messages.scheduled.create"]['output']>;
    },
    messagesScheduledGet(input, options) {
      return invoker.invokeOperation("communications.messages.scheduled.get", input, options) as Promise<CommunicationsContractMap["communications.messages.scheduled.get"]['output']>;
    },
    messagesScheduledList(input = {}, options) {
      return invoker.invokeOperation("communications.messages.scheduled.list", input, options) as Promise<CommunicationsContractMap["communications.messages.scheduled.list"]['output']>;
    },
    messagesScheduledUpdate(input, options) {
      return invoker.invokeOperation("communications.messages.scheduled.update", input, options) as Promise<CommunicationsContractMap["communications.messages.scheduled.update"]['output']>;
    },
    messagesSend(input, options) {
      return invoker.invokeOperation("communications.messages.send", input, options) as Promise<CommunicationsContractMap["communications.messages.send"]['output']>;
    },
    messagingCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("communications.messaging.capabilities.get", input, options) as Promise<CommunicationsContractMap["communications.messaging.capabilities.get"]['output']>;
    },
    outboundGovernorGet(input = {}, options) {
      return invoker.invokeOperation("communications.outboundGovernor.get", input, options) as Promise<CommunicationsContractMap["communications.outboundGovernor.get"]['output']>;
    },
    portalLinksSend(input, options) {
      return invoker.invokeOperation("communications.portalLinks.send", input, options) as Promise<CommunicationsContractMap["communications.portalLinks.send"]['output']>;
    },
    replyClassificationsCreate(input, options) {
      return invoker.invokeOperation("communications.replyClassifications.create", input, options) as Promise<CommunicationsContractMap["communications.replyClassifications.create"]['output']>;
    },
    templatesList(input = {}, options) {
      return invoker.invokeOperation("communications.templates.list", input, options) as Promise<CommunicationsContractMap["communications.templates.list"]['output']>;
    },
    templatesRenderedGet(input, options) {
      return invoker.invokeOperation("communications.templates.rendered.get", input, options) as Promise<CommunicationsContractMap["communications.templates.rendered.get"]['output']>;
    },
    whatsappClientThreadGet(input, options) {
      return invoker.invokeOperation("communications.whatsapp.clientThread.get", input, options) as Promise<CommunicationsContractMap["communications.whatsapp.clientThread.get"]['output']>;
    },
    whatsappConnectionGet(input = {}, options) {
      return invoker.invokeOperation("communications.whatsapp.connection.get", input, options) as Promise<CommunicationsContractMap["communications.whatsapp.connection.get"]['output']>;
    },
    whatsappTemplatesList(input = {}, options) {
      return invoker.invokeOperation("communications.whatsapp.templates.list", input, options) as Promise<CommunicationsContractMap["communications.whatsapp.templates.list"]['output']>;
    },
  };
}
