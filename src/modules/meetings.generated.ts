// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, ApiClientId, ApiAccountId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, MeetingsAttendanceUpdateOutput, MeetingsAvailabilityDaysListOutputCalendarIssue, MeetingsAvailabilityRulesListOutputItems, MeetingsContextGetOutputHandoff, MeetingsGroupSessionsCancellationsCreateOutputSession, MeetingsGroupSessionsEngagementGetOutputAttendee, MeetingsGroupSessionsWaitlistEntriesCreateOutput, MeetingsParticipantsDeleteOutput, MeetingsPublicBookingsCancelOutput, MeetingsPublicBookingsCancelOutputMeetingType, MeetingsRoomsAgentCreateOutputSession, MeetingsTypesArchiveOutput, MeetingsWebinarFunnelsArchiveOutput, MeetingsWebinarFunnelsArchiveOutputCtas, MeetingsWorkbenchGetOutputItems } from '../shared-types.generated.js';

export type MeetingsContractMap = {
  "meetings.attendance.update": {
    input: { meetingId: string; attended: (boolean) | (null); } & { confirm?: true | undefined; };
    output: MeetingsAttendanceUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_OUTCOME_TRANSITION_REJECTED")>;
  };
  "meetings.availability.days.list": {
    input: { meetingTypeId: string; excludeMeetingId?: string | undefined; calendarId?: string | undefined; startDate: string; endDate: string; mode?: ("optimized") | ("all") | undefined; intervalMinutes?: number | undefined; bufferBeforeMinutes?: number | undefined; bufferAfterMinutes?: number | undefined; blockAllDayEvents?: boolean | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ availabilityDate: string; slots: Array<string>; timezone: string; degraded: boolean; availabilitySources: { externalCalendar: ("available") | ("degraded") | ("not_required"); }; calendarIssue: (MeetingsAvailabilityDaysListOutputCalendarIssue) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("PROVIDER_AUTH_ERROR") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "meetings.availability.get": {
    input: { meetingTypeId: string; excludeMeetingId?: string | undefined; calendarId?: string | undefined; availabilityDate: string; mode?: ("optimized") | ("all") | undefined; intervalMinutes?: number | undefined; bufferBeforeMinutes?: number | undefined; bufferAfterMinutes?: number | undefined; blockAllDayEvents?: boolean | undefined; };
    output: { timezone: string; slots: Array<string>; degraded: boolean; availabilitySources: { externalCalendar: ("available") | ("degraded") | ("not_required"); }; availabilityWindows: number; blockingMeetings: number; blockingReservations: number; blockingExternalEvents: number; slotSeats: (Record<string, number>) | (null); id: string; availabilityDate: string; slotStartsAt: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("PROVIDER_AUTH_ERROR") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE")>;
  };
  "meetings.availability.nextSlot.get": {
    input: { meetingTypeId: string; excludeMeetingId?: string | undefined; calendarId?: string | undefined; fromDate: string; mode?: ("optimized") | ("all") | undefined; bufferBeforeMinutes?: number | undefined; bufferAfterMinutes?: number | undefined; blockAllDayEvents?: boolean | undefined; limit?: number | undefined; };
    output: { id: string; suggestions: Array<{ availabilityDate: string; time: string; startsAt: string; }>; windowEndDate: string; timezone: string; degraded: boolean; calendarIssue: (MeetingsAvailabilityDaysListOutputCalendarIssue) | (null); partial: boolean; scannedThroughDate: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("PROVIDER_AUTH_ERROR") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE")>;
  };
  "meetings.availabilityRules.delete": {
    input: { availabilityRuleId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "meetings.availabilityRules.list": {
    input: { meetingTypeId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<MeetingsAvailabilityRulesListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.availabilityRules.update": {
    input: { availabilityRuleId?: string | undefined; meetingTypeId?: string | undefined; timezone?: string | undefined; weeklyWindows?: Array<{ day: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); start: string; end: string; available: boolean; }> | undefined; dateOverrides?: Array<{ date: string; available: boolean; start?: string | undefined; end?: string | undefined; }> | undefined; metadata?: { name?: string | undefined; default?: boolean | undefined; global?: boolean | undefined; } | undefined; } & { confirm?: true | undefined; };
    output: MeetingsAvailabilityRulesListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("VALIDATION_ERROR")>;
  };
  "meetings.bookingDomains.get": {
    input: Record<string, never>;
    output: { id: string; allowedDomains: Array<string>; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.bookingDomains.update": {
    input: { domains: Array<string>; };
    output: { id: string; allowedDomains: Array<string>; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("BOOKING_DOMAIN_INVALID") | ("BOOKING_DOMAIN_LIMIT_REACHED")>;
  };
  "meetings.calendars.events.list": {
    input: { calendarId: string; providerCalendarIds: Array<string>; startsAt: string; endsAt: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; providerCalendarId: string; status: (string) | (null); summary: (string) | (null); startsAt: (string) | (null); endsAt: (string) | (null); timezone: (string) | (null); allDay: boolean; transparency: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.calendars.health.get": {
    input: Record<string, never>;
    output: { id: string; items: Array<{ calendarId: string; provider: ("google") | ("outlook") | ("apple"); status: ("connected") | ("reconnect_required") | ("unavailable"); issue: (MeetingsAvailabilityDaysListOutputCalendarIssue) | (null); }>; checkedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_AUTH_ERROR") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE")>;
  };
  "meetings.calendars.list": {
    input: { ownerUserId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; provider: ("google") | ("outlook") | ("manual") | ("apple"); displayName: string; timezone: string; selected: boolean; createdAt: string; updatedAt: string; microsoftAccountKind: (("business") | ("personal") | ("unknown")) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.calendars.update": {
    input: { calendarId?: string | undefined; provider: ("google") | ("outlook") | ("manual") | ("apple"); displayName: string; timezone: string; selected?: boolean | undefined; };
    output: { id: string; provider: ("google") | ("outlook") | ("manual") | ("apple"); displayName: string; timezone: string; selected: boolean; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.cancel": {
    input: { meetingId: string; cancellationReason?: string | undefined; } & { confirm?: true | undefined; };
    output: MeetingsAttendanceUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "meetings.capabilities.get": {
    input: { meetingId?: string | undefined; };
    output: { id: "capabilities"; canManage: boolean; canManageParticipants: (boolean) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM")>;
  };
  "meetings.context.get": {
    input: { meetingId: string; };
    output: { meeting: { id: string; meetingTypeId: (string) | (null); calendarId: (string) | (null); clientId: (ApiClientId) | (null); dealId: (string) | (null); title: string; status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show"); startsAt: string; endsAt: string; timezone: string; locationType: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room"); location: (string) | (null); meetingLink: (string) | (null); notes: (string) | (null); guestEmail: (string) | (null); guestName: (string) | (null); cancellationReason: (string) | (null); flowAssistant: (("off") | ("host_adds") | ("auto_join")) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; hostUserId: (string) | (null); createdAt: string; updatedAt: string; groupSessionId: (string) | (null); canCancel: boolean; canReschedule: boolean; }; client: ({ id: string; firstName: string; lastName: string; displayName: string; email: (string) | (null); phoneNumber: (string) | (null); company: (string) | (null); status: string; blocked: boolean; }) | (null); meetingType: ({ id: string; title: string; slug: string; durationMinutes: number; timezone: string; status: ("draft") | ("published") | ("archived"); paymentRequired: boolean; }) | (null); calendar: ({ id: string; provider: ("google") | ("outlook") | ("manual") | ("apple"); displayName: string; timezone: string; selected: boolean; }) | (null); activeFollowUp: ({ id: string; clientId: ApiClientId; followUpAt: string; note: (string) | (null); completed: boolean; assignedToUserIds: Array<string>; }) | (null); latestContract: ({ id: string; clientId: ApiClientId; status: string; title: string; amountGrossCents: number; currency: string; sentAt: (string) | (null); signedAt: (string) | (null); createdAt: string; }) | (null); handoff: MeetingsContextGetOutputHandoff; id: string; recentFollowUps: Array<{ id: string; clientId: ApiClientId; followUpAt: string; note: (string) | (null); completed: boolean; assignedToUserIds: Array<string>; }>; relatedContracts: Array<{ id: string; clientId: ApiClientId; status: string; title: string; amountGrossCents: number; currency: string; sentAt: (string) | (null); signedAt: (string) | (null); createdAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "meetings.create": {
    input: { meetingTypeId: string; calendarId?: string | undefined; clientId?: ApiClientId | undefined; paymentId?: string | undefined; title?: string | undefined; startsAt: string; endsAt?: string | undefined; timezone?: string | undefined; locationType?: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room") | undefined; guestEmail?: string | undefined; recipient?: { contactPointId: string; } | undefined; guestName?: string | undefined; providerEventId?: string | undefined; reservationId?: string | undefined; flowAssistant?: ("off") | ("host_adds") | ("auto_join") | undefined; metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; meetingTypeId: (string) | (null); calendarId: (string) | (null); clientId: (ApiClientId) | (null); dealId: (string) | (null); title: string; status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show"); startsAt: string; endsAt: string; timezone: string; locationType: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room"); location: (string) | (null); meetingLink: (string) | (null); notes: (string) | (null); guestEmail: (string) | (null); guestName: (string) | (null); cancellationReason: (string) | (null); flowAssistant: (("off") | ("host_adds") | ("auto_join")) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; hostUserId: (string) | (null); createdAt: string; updatedAt: string; groupSessionId: (string) | (null); effects: { clientStatus: ("completed") | ("failed") | ("not_applicable") | ("recipient_gate_blocked"); fahrplan: ("completed") | ("failed") | ("not_applicable") | ("recipient_gate_blocked"); bookingConfirmation: ("completed") | ("failed") | ("not_applicable") | ("recipient_gate_blocked"); internalBookingNotification: ("completed") | ("failed") | ("not_applicable") | ("recipient_gate_blocked"); activity: ("completed") | ("failed") | ("not_applicable") | ("recipient_gate_blocked"); conversion: ("completed") | ("failed") | ("not_applicable") | ("recipient_gate_blocked"); automation: ("completed") | ("failed") | ("not_applicable") | ("recipient_gate_blocked"); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("CLIENT_BLOCKED") | ("CALENDAR_CONNECTION_REQUIRED") | ("INVALID_STATE") | ("NOT_FOUND") | ("SESSION_FULL") | ("CONFLICT") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR") | ("PROVIDER_AUTH_ERROR") | ("INTERNAL_ERROR") | ("RECIPIENT_NOT_ON_CLIENT") | ("RECIPIENT_WRONG_KIND")>;
  };
  "meetings.events.create": {
    input: { title: string; startsAt: string; endsAt: string; timezone?: string | undefined; clientId?: ApiClientId | undefined; dealId?: string | undefined; calendarId?: string | undefined; locationType?: ("physical") | ("phone") | ("custom_link") | ("google_meet") | ("microsoft_teams") | undefined; location?: string | undefined; meetingLink?: string | undefined; notes?: string | undefined; guestEmail?: string | undefined; guestName?: string | undefined; } & { confirm?: true | undefined; };
    output: MeetingsAttendanceUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_BLOCKED") | ("VALIDATION_ERROR") | ("INVALID_STATE") | ("PROVIDER_ERROR") | ("PROVIDER_AUTH_ERROR")>;
  };
  "meetings.events.update": {
    input: { meetingId: string; title?: string | undefined; clientId?: (ApiClientId) | (null) | undefined; dealId?: (string) | (null) | undefined; location?: (string) | (null) | undefined; meetingLink?: (string) | (null) | undefined; notes?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: MeetingsAttendanceUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_BLOCKED") | ("VALIDATION_ERROR") | ("INVALID_STATE") | ("PROVIDER_ERROR")>;
  };
  "meetings.get": {
    input: { meetingId: string; };
    output: MeetingsAttendanceUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "meetings.groupSessions.attendanceImports.create": {
    input: { sessionId: string; apply?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; sessionId: string; provider: string; apply: boolean; proposals: Array<{ meetingId: string; name: string; currentAttendance: ("attended") | ("no_show") | ("unmarked"); attendance: ("attended") | ("no_show") | ("unmatched"); matchedBy: ("email") | ("name") | ("none"); participantDisplayName: (string) | (null); outcome: ("proposed") | ("applied") | ("skipped_marked") | ("unmatched") | ("failed"); failureCode: (string) | (null); failureMessage: (string) | (null); }>; unmatchedParticipants: Array<{ email: (string) | (null); displayName: string; attendedSeconds: (number) | (null); }>; summary: { proposed: number; applied: number; skippedMarked: number; unmatched: number; failed: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MISSING_SCOPES") | ("NO_MEETING_LINK") | ("NOT_CONNECTED") | ("PROVIDER_ERROR") | ("PROVIDER_UNAVAILABLE") | ("UNSUPPORTED_PROVIDER")>;
  };
  "meetings.groupSessions.attendeeNotifications.create": {
    input: { sessionId: string; subject: string; body: string; audience?: ("all") | ("attended") | ("no_show") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; sent: number; recipients: Array<{ meetingId: string; status: ("sent") | ("failed") | ("skipped_no_email"); code: (string) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PROVIDER_UNAVAILABLE") | ("RECIPIENT_LIMIT_EXCEEDED")>;
  };
  "meetings.groupSessions.attendeeRemovals.create": {
    input: { groupSessionId: string; meetingId: string; } & { confirm?: true | undefined; };
    output: { id: string; groupSessionId: string; meetingId: string; removedAt: string; changed: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORBIDDEN") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.groupSessions.cancellations.create": {
    input: { sessionId: string; cancellationReason?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; session: MeetingsGroupSessionsCancellationsCreateOutputSession; alreadyCancelled: boolean; cancelledAttendeeIds: Array<string>; failedAttendees: Array<{ meetingId: string; code: string; message: string; }>; organiserEventCancelled: boolean; paidAttendees: Array<{ meetingId: string; paymentId: string; paymentStatus: (string) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.groupSessions.clientEngagement.list": {
    input: { clientId: ApiClientId; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ meetingId: string; groupSessionId: string; webinar: { meetingTypeId: string; title: string; }; startsAt: string; endsAt: string; status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show"); engagement: ({ firstJoinedAt: (string) | (null); lastSeenAt: (string) | (null); watchedSeconds: number; watchedRatio: number; milestonesReached: Array<number>; chatCount: number; offerClickedAt: (string) | (null); offerPurchasedAt: (string) | (null); joinClickCount: number; joinFirstClickedAt: (string) | (null); joinLastClickedAt: (string) | (null); finalizedAt: (string) | (null); }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.groupSessions.create": {
    input: { meetingTypeId: string; startsAt: string; capacity?: number | undefined; title?: string | undefined; description?: string | undefined; } & { confirm?: true | undefined; };
    output: MeetingsGroupSessionsCancellationsCreateOutputSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("WEBINAR_LIMIT_EXCEEDED")>;
  };
  "meetings.groupSessions.delete": {
    input: { sessionId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "meetings.groupSessions.engagement.get": {
    input: { groupSessionId: string; limit?: number | undefined; cursor?: string | undefined; meetingId: string; };
    output: { id: string; attendee: MeetingsGroupSessionsEngagementGetOutputAttendee; segments: Array<{ id: string; source: ("live") | ("premiere") | ("replay"); origin: ("heartbeat") | ("provider_webhook"); startedAt: string; endedAt: (string) | (null); lastSeenAt: string; mediaFromSeconds: (number) | (null); mediaToSeconds: (number) | (null); }>; pollAnswers: Array<{ pollId: string; question: string; optionLabels: Array<string>; answeredAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "meetings.groupSessions.engagement.list": {
    input: { groupSessionId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MeetingsGroupSessionsEngagementGetOutputAttendee>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "meetings.groupSessions.engagement.summary.get": {
    input: { groupSessionId: string; };
    output: { id: string; session: { startsAt: string; endsAt: string; status: ("scheduled") | ("cancelled"); delivery: ("external_link") | ("live_room") | ("premiere"); }; totals: { registered: number; joined: number; averageWatchedRatio: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.groupSessions.funnel.get": {
    input: { fromAt: string; toAt: string; meetingTypeId?: string | undefined; sessionId?: string | undefined; conversionWindowDays?: number | undefined; };
    output: { id: string; sessions: Array<{ sessionId: string; meetingTypeId: string; meetingTypeName: string; startsAt: string; status: ("scheduled") | ("cancelled"); capacity: number; delivery: ("external_link") | ("live_room") | ("premiere"); registrations: number; cancellations: number; active: number; attended: number; noShow: number; unmarked: number; becameClient: number; gotDeal: number; paid: number; converted: number; offerClicked: number; offerPurchased: number; attendeeClients: number; conversionRate: (number) | (null); averageWatchedRatio: (number) | (null); joinClicked: (number) | (null); }>; meetingTypes: Array<{ meetingTypeId: string; meetingTypeName: string; delivery: ("external_link") | ("live_room") | ("premiere"); sessions: number; registrations: number; cancellations: number; active: number; attended: number; noShow: number; unmarked: number; becameClient: number; gotDeal: number; paid: number; converted: number; offerClicked: number; offerPurchased: number; attendeeClients: number; conversionRate: (number) | (null); averageWatchedRatio: (number) | (null); joinClicked: (number) | (null); }>; totals: { sessions: number; registrations: number; cancellations: number; active: number; attended: number; noShow: number; unmarked: number; becameClient: number; gotDeal: number; paid: number; converted: number; offerClicked: number; offerPurchased: number; attendeeClients: number; conversionRate: (number) | (null); averageWatchedRatio: (number) | (null); joinClicked: (number) | (null); }; window: { conversionWindowDays: number; }; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.groupSessions.get": {
    input: { sessionId: string; };
    output: { id: string; meetingTypeId: string; meetingTypeName: string; startsAt: string; endsAt: string; status: ("scheduled") | ("cancelled"); origin: ("availability") | ("scheduled"); capacity: number; capacityOverride: (number) | (null); booked: number; seatsRemaining: number; attendedCount: number; noShowCount: number; title: (string) | (null); description: (string) | (null); meetingLink: (string) | (null); waitingCount: number; offeredCount: number; canMove: boolean; canCancel: boolean; canDelete: boolean; attendees: Array<{ meetingId: string; name: string; email: (string) | (null); clientId: (ApiClientId) | (null); paymentStatus: (("pending") | ("requires_action") | ("succeeded") | ("failed") | ("refunded") | ("cancelled") | ("voided")) | (null); bookingStatus: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show"); attendance: ("attended") | ("no_show") | ("unmarked"); }>; capabilities: { canManage: boolean; canMarkAttendance: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.groupSessions.list": {
    input: { fromAt: string; toAt: string; meetingTypeId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; meetingTypeId: string; meetingTypeName: string; startsAt: string; endsAt: string; status: ("scheduled") | ("cancelled"); origin: ("availability") | ("scheduled"); capacity: number; capacityOverride: (number) | (null); booked: number; seatsRemaining: number; attendedCount: number; noShowCount: number; title: (string) | (null); description: (string) | (null); meetingLink: (string) | (null); waitingCount: number; offeredCount: number; canMove: boolean; canCancel: boolean; canDelete: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.groupSessions.moves.create": {
    input: { sessionId: string; startsAt: string; } & { confirm?: true | undefined; };
    output: { id: string; session: MeetingsGroupSessionsCancellationsCreateOutputSession; movedAttendeeIds: Array<string>; organiserEventMoved: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "meetings.groupSessions.update": {
    input: { sessionId: string; capacity?: (number) | (null) | undefined; title?: (string) | (null) | undefined; description?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: MeetingsGroupSessionsCancellationsCreateOutputSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("WEBINAR_LIMIT_EXCEEDED")>;
  };
  "meetings.groupSessions.waitlistEntries.create": {
    input: { sessionId: string; clientId?: ApiClientId | undefined; guestName?: string | undefined; guestEmail?: string | undefined; language: ("de") | ("en"); position?: number | undefined; } & { confirm?: true | undefined; };
    output: MeetingsGroupSessionsWaitlistEntriesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "meetings.groupSessions.waitlistEntries.delete": {
    input: { entryId: string; notifyGuest?: boolean | undefined; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.groupSessions.waitlistEntries.list": {
    input: { sessionId: string; includeClosed?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MeetingsGroupSessionsWaitlistEntriesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.groupSessions.waitlistEntries.position.update": {
    input: { entryId: string; beforeEntryId?: string | undefined; afterEntryId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; entries: Array<MeetingsGroupSessionsWaitlistEntriesCreateOutput>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.groupSessions.waitlistSeatOffers.create": {
    input: { entryId: string; } & { confirm?: true | undefined; };
    output: { id: string; outcome: ("booked") | ("offered"); meetingId: (string) | (null); offerExpiresAt: (string) | (null); entries: Array<MeetingsGroupSessionsWaitlistEntriesCreateOutput>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "meetings.list": {
    input: { hostUserId?: string | undefined; calendarId?: string | undefined; meetingTypeId?: string | undefined; clientId?: ApiClientId | undefined; startsStartAt?: string | undefined; startsEndAt?: string | undefined; endsStartAt?: string | undefined; status?: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show") | undefined; excludeStatus?: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show") | undefined; cursor?: string | undefined; orderBy?: ("startsAt asc") | ("startsAt desc") | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; meetingTypeId: (string) | (null); calendarId: (string) | (null); clientId: (ApiClientId) | (null); dealId: (string) | (null); title: string; status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show"); startsAt: string; endsAt: string; timezone: string; locationType: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room"); location: (string) | (null); meetingLink: (string) | (null); notes: (string) | (null); guestEmail: (string) | (null); guestName: (string) | (null); cancellationReason: (string) | (null); flowAssistant: (("off") | ("host_adds") | ("auto_join")) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; hostUserId: (string) | (null); createdAt: string; updatedAt: string; groupSessionId: ((string) | (null)) | (null); canCancel: boolean; canReschedule: boolean; }>; totalCount: number; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.memberSettings.get": {
    input: Record<string, never>;
    output: { id: string; flowAutoJoin: boolean; updatedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.memberSettings.update": {
    input: { flowAutoJoin: boolean; };
    output: { id: string; flowAutoJoin: boolean; updatedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.participants.create": {
    input: ({ meetingId: string; kind: "member"; userId: ApiUserId; role?: ("host") | ("participant") | undefined; }) | ({ meetingId: string; kind: "external"; email?: string | undefined; displayName?: string | undefined; clientId?: ApiClientId | undefined; delivery?: ("link") | ("email") | undefined; }) & { confirm?: true | undefined; };
    output: { id: string; meetingId: string; kind: ("member") | ("external") | ("agent"); role: ("host") | ("participant"); origin: ("organizer") | ("booking") | ("invited") | ("joined"); userId: (ApiUserId) | (null); clientId: (ApiClientId) | (null); email: (string) | (null); displayName: (string) | (null); linkIssuedAt: (string) | (null); removedAt: (string) | (null); createdAt: string; created: boolean; joinUrl: (string) | (null); invitationEmail: ("completed") | ("failed") | ("not_applicable") | ("recipient_gate_blocked"); };
    error: ApiOperationError<("AUTH_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN") | ("INVALID_STATE") | ("VALIDATION_ERROR") | ("PROVIDER_ERROR")>;
  };
  "meetings.participants.delete": {
    input: { meetingId: string; participantId: string; } & { confirm?: true | undefined; };
    output: MeetingsParticipantsDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN") | ("LAST_HOST") | ("BOOKING_GUEST_NOT_REMOVABLE") | ("INVALID_STATE") | ("PROVIDER_ERROR")>;
  };
  "meetings.participants.list": {
    input: { meetingId: string; includeRemoved?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; meetingId: string; kind: ("member") | ("external") | ("agent"); role: ("host") | ("participant"); origin: ("organizer") | ("booking") | ("invited") | ("joined"); userId: (ApiUserId) | (null); clientId: (ApiClientId) | (null); email: (string) | (null); displayName: (string) | (null); linkIssuedAt: (string) | (null); removedAt: (string) | (null); createdAt: string; presence: { inRoom: boolean; lastJoinedAt: (string) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("INVALID_CURSOR")>;
  };
  "meetings.participants.rotateLink": {
    input: { meetingId: string; participantId: string; } & { confirm?: true | undefined; };
    output: { id: string; meetingId: string; kind: ("member") | ("external") | ("agent"); role: ("host") | ("participant"); origin: ("organizer") | ("booking") | ("invited") | ("joined"); userId: (ApiUserId) | (null); clientId: (ApiClientId) | (null); email: (string) | (null); displayName: (string) | (null); linkIssuedAt: (string) | (null); removedAt: (string) | (null); createdAt: string; joinUrl: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN") | ("VALIDATION_ERROR")>;
  };
  "meetings.participants.update": {
    input: { meetingId: string; participantId: string; role: ("host") | ("participant"); } & { confirm?: true | undefined; };
    output: MeetingsParticipantsDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN") | ("LAST_HOST") | ("VALIDATION_ERROR") | ("INVALID_STATE")>;
  };
  "meetings.public.bookings.cancel": {
    input: { token: string; reason?: string | undefined; } & { confirm?: true | undefined; };
    output: MeetingsPublicBookingsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT")>;
  };
  "meetings.public.bookings.complete": {
    input: { paymentId?: string | undefined; providerPaymentId?: string | undefined; reservationId?: string | undefined; visit?: { eventId: string; at: string; } | undefined; } & { confirm?: true | undefined; };
    output: { id: string; reservationId: string; reservationExpiresAt: string; guestEmail: string; clientId: (ApiClientId) | (null); assignedHost: ({ firstName: (string) | (null); lastName: (string) | (null); avatarUrl: (string) | (null); }) | (null); startsAt: string; endsAt: string; timezone: string; rescheduleUrl: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PAID_BOOKING_PAYMENT_PENDING") | ("RESERVATION_UNAVAILABLE") | ("VALIDATION_ERROR")>;
  };
  "meetings.public.bookings.create": {
    input: { meetingTypeId: string; calendarId?: string | undefined; reservationId?: string | undefined; startsAt: string; endsAt: string; timezone: string; guest: { firstName: string; lastName: string; email: string; phoneNumber?: string | undefined; }; additionalGuests?: Array<{ email: string; name: string; }> | undefined; meetingName?: string | undefined; locationType?: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room") | undefined; locationAddress?: { street: string; postal: string; city: string; state?: string | undefined; country: string; } | undefined; billingAddress?: { street: string; postal: string; city: string; state?: string | undefined; country: string; } | undefined; customCheckboxes?: Array<{ id: string; checked: boolean; required: boolean; text: { en: string; de: string; }; }> | undefined; privacyConsent?: boolean | undefined; marketingConsent?: boolean | undefined; locale?: ("en") | ("de") | undefined; gclid?: string | undefined; fbclid?: string | undefined; fbp?: string | undefined; fbc?: string | undefined; ttclid?: string | undefined; ttp?: string | undefined; tiktokEventId?: string | undefined; oppref?: string | undefined; attribution?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; experimentVariants?: Array<{ siteKey?: string | undefined; experiment: string; variant: string; }> | undefined; visit?: { eventId: string; at: string; } | undefined; checkoutVerificationToken?: string | undefined; origin?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; reservationId: string; reservationExpiresAt: string; guestEmail: string; clientId: (ApiClientId) | (null); assignedHost: ({ firstName: (string) | (null); lastName: (string) | (null); avatarUrl: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("SLOT_BOOKED") | ("RESERVATION_UNAVAILABLE") | ("RESERVATION_EXPIRED") | ("BOOKING_PHONE_REQUIRED") | ("ORIGIN_NOT_ALLOWED") | ("PAYMENT_REQUIRED")>;
  };
  "meetings.public.bookings.get": {
    input: { token: string; };
    output: MeetingsPublicBookingsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "meetings.public.bookings.reschedule": {
    input: { token: string; startsAt: string; endsAt: string; } & { confirm?: true | undefined; };
    output: MeetingsPublicBookingsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("SESSION_FULL")>;
  };
  "meetings.public.reservations.cancel": {
    input: { reservationId: string; };
    output: { id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "meetings.public.reservations.create": {
    input: { meetingTypeId: string; calendarId?: string | undefined; startsAt: string; endsAt: string; timezone: string; guest?: { email: string; firstName?: string | undefined; lastName?: string | undefined; phoneNumber?: string | undefined; } | undefined; additionalGuests?: Array<{ email: string; name: string; }> | undefined; notes?: string | undefined; meetingName?: string | undefined; locationType?: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room") | undefined; locationAddress?: { street: string; postal: string; city: string; state?: string | undefined; country: string; } | undefined; billingAddress?: { street: string; postal: string; city: string; state?: string | undefined; country: string; } | undefined; customCheckboxes?: Array<{ id: string; checked: boolean; required: boolean; text: { en: string; de: string; }; }> | undefined; privacyConsent?: boolean | undefined; marketingConsent?: boolean | undefined; locale?: ("en") | ("de") | undefined; gclid?: string | undefined; fbclid?: string | undefined; fbp?: string | undefined; fbc?: string | undefined; ttclid?: string | undefined; ttp?: string | undefined; oppref?: string | undefined; attribution?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; experimentVariants?: Array<{ siteKey?: string | undefined; experiment: string; variant: string; }> | undefined; visit?: { eventId: string; at: string; } | undefined; origin?: string | undefined; };
    output: { id: string; meetingTypeId: string; calendarId: (string) | (null); startsAt: string; endsAt: string; timezone: string; status: ("held") | ("closed") | ("payment_succeeded_unlinked"); expiresAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT") | ("VALIDATION_ERROR") | ("SESSION_FULL") | ("GROUP_HOLD_LIMIT_REACHED") | ("ORIGIN_NOT_ALLOWED") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR") | ("PROVIDER_AUTH_ERROR")>;
  };
  "meetings.public.reservations.get": {
    input: { reservationId: string; };
    output: { id: string; active: boolean; status: ("held") | ("closed") | ("payment_succeeded_unlinked"); expiresAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.public.slots.days.list": {
    input: { meetingTypeId: string; timeZone?: string | undefined; mode?: ("optimized") | ("all") | undefined; intervalMinutes?: number | undefined; startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ date: string; timezone: string; slotCount: number; degraded: boolean; externalCalendarAvailability: ("available") | ("degraded") | ("not_required"); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "meetings.public.slots.list": {
    input: { meetingTypeId: string; date: string; timeZone?: string | undefined; mode?: ("optimized") | ("all") | undefined; intervalMinutes?: number | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ startsAt: string; seatsAvailable: (number) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "meetings.public.slots.summary.get": {
    input: { meetingTypeId: string; date: string; timeZone?: string | undefined; mode?: ("optimized") | ("all") | undefined; intervalMinutes?: number | undefined; };
    output: { id: "summary"; meetingTypeId: string; date: string; timezone: string; slotCount: number; degraded: boolean; externalCalendarAvailability: ("available") | ("degraded") | ("not_required"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "meetings.public.types.availability.get": {
    input: { meetingTypeId: string; };
    output: { id: string; accountId: ApiAccountId; availabilityRuleId: (string) | (null); timezone: string; weeklyWindows: Array<{ day: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); available: boolean; start: string; end: string; breaks: Array<{ start: string; end: string; }>; }>; availability: Array<{ day: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); available: boolean; start: string; end: string; breaks: Array<{ start: string; end: string; }>; }>; dateOverrides: Array<{ calendarDate: string; available: boolean; start: (string) | (null); end: (string) | (null); }>; bufferBeforeMinutes: number; bufferAfterMinutes: number; blockAllDayEvents: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "meetings.public.types.calendar.get": {
    input: { meetingTypeId: string; };
    output: { id: string; accountId: ApiAccountId; provider: string; name: string; timezone: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "meetings.public.types.get": {
    input: { meetingTypeId?: string | undefined; accountSlug?: string | undefined; meetingSlug?: string | undefined; visitorKey?: string | undefined; };
    output: { id: string; accountId: ApiAccountId; name: string; description: (string) | (null); slug: string; durationMinutes: number; maxAttendees: number; color: (string) | (null); timezone: string; paymentRequired: boolean; bufferBeforeMinutes: number; bufferAfterMinutes: number; calendarId: (string) | (null); locationType: (("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room")) | (null); locationAddress: ({ street: string; postal: string; city: string; state: (string) | (null); country: string; }) | (null); assignedUser: ({ firstName: (string) | (null); lastName: (string) | (null); avatarUrl: (string) | (null); }) | (null); hostAssignmentMode: ("single") | ("round_robin"); hosts: Array<{ firstName: (string) | (null); lastName: (string) | (null); avatarUrl: (string) | (null); }>; customBookingCheckboxes: Array<{ id: string; text: { en: string; de: string; }; required: boolean; }>; bookingPhoneField: (("required") | ("optional") | ("hidden")) | (null); previewDays: (number) | (null); blockAllDayEvents: boolean; products: Array<{ id: string; name: string; description: (string) | (null); priceGrossCents: number; priceNetCents: number; vatPercentage: number; currency: (string) | (null); }>; totalAmountGrossCents: (number) | (null); totalAmountNetCents: (number) | (null); currency: (string) | (null); experiment: ({ key: string; variant: string; }) | (null); analyticsSiteKey: (string) | (null); analyticsTrackerUrl: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "meetings.public.types.list": {
    input: { accountSlug: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MeetingsPublicBookingsCancelOutputMeetingType>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.reschedule": {
    input: { meetingId: string; startsAt: string; endsAt: string; } & { confirm?: true | undefined; };
    output: { id: string; meetingTypeId: (string) | (null); calendarId: (string) | (null); clientId: (ApiClientId) | (null); dealId: (string) | (null); title: string; status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show"); startsAt: string; endsAt: string; timezone: string; locationType: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room"); location: (string) | (null); meetingLink: (string) | (null); notes: (string) | (null); guestEmail: (string) | (null); guestName: (string) | (null); cancellationReason: (string) | (null); flowAssistant: (("off") | ("host_adds") | ("auto_join")) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; hostUserId: (string) | (null); createdAt: string; updatedAt: string; groupSessionId: (string) | (null); previousStartsAt: string; previousEndsAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("NOT_FOUND") | ("INVALID_STATE") | ("CONFLICT") | ("SESSION_FULL") | ("PROVIDER_UNAVAILABLE") | ("PROVIDER_ERROR") | ("PROVIDER_AUTH_ERROR") | ("INTERNAL_ERROR")>;
  };
  "meetings.rooms.agent.create": {
    input: { meetingId: string; consentNoticeAcknowledged: true; language?: ("de") | ("en") | ("multi") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; session: MeetingsRoomsAgentCreateOutputSession; created: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN") | ("LIVE_ROOM_AGENT_NOT_CONFIGURED") | ("LIVE_ROOM_AGENT_DISABLED") | ("INVALID_STATE") | ("FLOW_AI_OWNER_RISK_CONSENT_REQUIRED") | ("ROOM_NOT_OPEN") | ("ROOM_CLOSED") | ("LIVE_ROOM_NOT_CONFIGURED") | ("PROVIDER_AUTH_ERROR") | ("PROVIDER_RATE_LIMITED") | ("PROVIDER_UNAVAILABLE") | ("SEAT_CANCELLED")>;
  };
  "meetings.rooms.agent.delete": {
    input: { meetingId: string; };
    output: { id: string; session: (MeetingsRoomsAgentCreateOutputSession) | (null); removed: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN")>;
  };
  "meetings.rooms.agent.get": {
    input: { meetingId: string; };
    output: { id: string; session: (MeetingsRoomsAgentCreateOutputSession) | (null); canManage: boolean; flowAssistant: { mode: ("off") | ("host_adds") | ("auto_join"); source: ("meeting") | ("meeting_type") | ("member_setting"); }; aiNoticeRequired: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM")>;
  };
  "meetings.rooms.agent.mode.update": {
    input: { meetingId: string; flowAssistant: (("off") | ("host_adds") | ("auto_join")) | (null); };
    output: { id: string; flowAssistant: (("off") | ("host_adds") | ("auto_join")) | (null); effective: { mode: ("off") | ("host_adds") | ("auto_join"); source: ("meeting") | ("meeting_type") | ("member_setting"); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN")>;
  };
  "meetings.rooms.create": {
    input: { title: string; startsAt?: string | undefined; durationMinutes?: number | undefined; timezone?: string | undefined; clientId?: ApiClientId | undefined; calendarId?: string | undefined; flowAssistant?: ("off") | ("host_adds") | ("auto_join") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; meeting: MeetingsAttendanceUpdateOutput; organizer: MeetingsParticipantsDeleteOutput; hostUrl: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CLIENT_BLOCKED") | ("VALIDATION_ERROR") | ("INVALID_STATE") | ("PROVIDER_ERROR")>;
  };
  "meetings.rooms.notes.get": {
    input: { meetingId: string; };
    output: { id: string; notes: ({ meetingId: string; status: ("pending") | ("processing") | ("completed") | ("failed") | ("skipped"); source: (("live_transcript") | ("recording")) | (null); summary: (string) | (null); keyPoints: Array<string>; decisions: Array<string>; actionItems: Array<{ text: string; owner: (string) | (null); dueHint: (string) | (null); dueDate: (string) | (null); followUpId: (string) | (null); }>; language: (string) | (null); recordingId: (string) | (null); errorCode: (string) | (null); retryable: boolean; skipReason: ("no_source") | (null); roomEndedAt: string; completedAt: (string) | (null); updatedAt: string; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN") | ("LIVE_ROOM_NOT_CONFIGURED")>;
  };
  "meetings.rooms.recording.get": {
    input: { owner: ({ kind: "group_session"; id: string; }) | ({ kind: "meeting"; id: string; }); };
    output: { id: string; active: boolean; recording: ({ id: string; ownerKind: ("group_session") | ("meeting"); groupSessionId: (string) | (null); meetingId: (string) | (null); status: ("starting") | ("recording") | ("stopping") | ("uploaded") | ("copying") | ("stored") | ("failed"); consentNoticeAt: string; startedAt: (string) | (null); stoppedAt: (string) | (null); providerDurationSeconds: (number) | (null); hostedVideoId: (string) | (null); failureReason: (string) | (null); providerCopyRetainedUntilAt: (string) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("LIVE_ROOM_NOT_CONFIGURED") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("RECORDING_UNSUPPORTED") | ("SESSION_CANCELLED")>;
  };
  "meetings.rooms.recording.transcript.get": {
    input: { recordingId: string; };
    output: { id: string; recordingId: string; status: ("pending") | ("processing") | ("completed") | ("failed"); language: (string) | (null); text: (string) | (null); segments: Array<{ start: number; end: number; text: string; }>; summary: (string) | (null); actionItems: Array<string>; summaryModel: (string) | (null); durationSeconds: (number) | (null); attempts: number; retryable: boolean; errorCode: (string) | (null); error: (string) | (null); completedAt: (string) | (null); updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("RECORDING_NOT_FOUND") | ("NOT_FOUND") | ("FORBIDDEN") | ("LIVE_ROOM_NOT_CONFIGURED")>;
  };
  "meetings.rooms.stop": {
    input: { meetingId: string; } & { confirm?: true | undefined; };
    output: { id: string; endedAt: string; alreadyEnded: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN") | ("INVALID_STATE") | ("LIVE_ROOM_NOT_CONFIGURED") | ("PROVIDER_AUTH_ERROR") | ("PROVIDER_RATE_LIMITED") | ("PROVIDER_UNAVAILABLE")>;
  };
  "meetings.rooms.transcript.list": {
    input: { meetingId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; agentSessionId: string; speaker: { peerId: string; participantId: (string) | (null); customParticipantId: (string) | (null); displayName: (string) | (null); }; text: string; startedAt: (string) | (null); endedAt: string; confidence: (number) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_NOT_A_ROOM") | ("FORBIDDEN") | ("LIVE_ROOM_AGENT_NOT_CONFIGURED") | ("INVALID_CURSOR")>;
  };
  "meetings.setupHealth.get": {
    input: { ownerUserId?: string | undefined; };
    output: { id: string; ready: boolean; checks: { calendarConnected: ({ ready: true; }) | ({ ready: false; reason: string; recovery: { operation: string; }; }); selectedCalendar: ({ ready: true; }) | ({ ready: false; reason: string; recovery: { operation: string; }; }); activeMeetingType: ({ ready: true; }) | ({ ready: false; reason: string; recovery: { operation: string; }; }); availabilityRules: ({ ready: true; }) | ({ ready: false; reason: string; recovery: { operation: string; }; }); publicBooking: ({ ready: true; }) | ({ ready: false; reason: string; recovery: { operation: string; }; }); }; counts: { calendars: number; selectedCalendars: number; activeMeetingTypes: number; availabilityRules: number; }; recoveryHints: Array<{ code: string; operation: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "meetings.status.update": {
    input: { meetingId: string; status: ("completed") | ("no_show"); } & { confirm?: true | undefined; };
    output: MeetingsAttendanceUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("MEETING_OUTCOME_TRANSITION_REJECTED")>;
  };
  "meetings.types.archive": {
    input: { meetingTypeId: string; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("MEETING_TYPE_LAST_TYPE") | ("MEETING_TYPE_LAST_DEFAULT")>;
  };
  "meetings.types.bookingForm.update": {
    input: { meetingTypeId: string; customBookingCheckboxes?: Array<{ id: string; text: { en: string; de: string; }; required: boolean; }> | undefined; bookingPhoneField?: ("required") | ("optional") | ("hidden") | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.bookingPagePreview.get": {
    input: { meetingTypeId: string; };
    output: { id: string; meetingType: { id: string; name: string; description: (string) | (null); slug: string; durationMinutes: number; maxAttendees: number; color: (string) | (null); timezone: string; paymentRequired: boolean; bufferBeforeMinutes: number; bufferAfterMinutes: number; calendarId: (string) | (null); locationType: (("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room")) | (null); locationAddress: ({ street: string; postal: string; city: string; state: (string) | (null); country: string; }) | (null); assignedUser: ({ firstName: (string) | (null); lastName: (string) | (null); avatarUrl: (string) | (null); }) | (null); hostAssignmentMode: ("single") | ("round_robin"); hosts: Array<{ firstName: (string) | (null); lastName: (string) | (null); avatarUrl: (string) | (null); }>; customBookingCheckboxes: Array<{ id: string; text: { en: string; de: string; }; required: boolean; }>; bookingPhoneField: (("required") | ("optional") | ("hidden")) | (null); previewDays: (number) | (null); blockAllDayEvents: boolean; products: Array<{ id: string; name: string; description: (string) | (null); priceGrossCents: number; priceNetCents: number; vatPercentage: number; currency: (string) | (null); }>; totalAmountGrossCents: (number) | (null); totalAmountNetCents: (number) | (null); currency: (string) | (null); experiment: ({ key: string; variant: string; }) | (null); analyticsSiteKey: (string) | (null); analyticsTrackerUrl: (string) | (null); }; availability: ({ id: string; availabilityRuleId: (string) | (null); timezone: string; weeklyWindows: Array<{ day: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); available: boolean; start: string; end: string; breaks: Array<{ start: string; end: string; }>; }>; availability: Array<{ day: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); available: boolean; start: string; end: string; breaks: Array<{ start: string; end: string; }>; }>; dateOverrides: Array<{ calendarDate: string; available: boolean; start: (string) | (null); end: (string) | (null); }>; bufferBeforeMinutes: number; bufferAfterMinutes: number; blockAllDayEvents: boolean; }) | (null); calendar: ({ id: string; provider: string; name: string; timezone: string; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.calendarSync.update": {
    input: { meetingTypeId: string; calendarId?: (string) | (null) | undefined; idsToCheck?: Array<string> | undefined; idToWrite?: (string) | (null) | undefined; hostCalendars?: Array<{ userId: ApiUserId; calendarId?: (string) | (null) | undefined; idsToCheck?: Array<string> | undefined; idToWrite?: (string) | (null) | undefined; }> | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("NOT_FOUND") | ("CALENDAR_NOT_FOUND") | ("MEETING_TYPE_LOCATION_INCOMPATIBLE") | ("MEETING_TYPE_SETTINGS_CHANGED")>;
  };
  "meetings.types.confirmationEmail.update": {
    input: { meetingTypeId: string; confirmationEmailSubject: (string) | (null); confirmationEmailBody: (string) | (null); } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.create": {
    input: { title: string; format?: ("one_on_one") | ("group") | undefined; seats?: number | undefined; groupSessionMode?: ("weekly_and_scheduled") | ("scheduled_only") | undefined; webinarDelivery?: ("external_link") | ("live_room") | ("premiere") | undefined; webinarVideoId?: (string) | (null) | undefined; webinarAutoPublishReplay?: boolean | undefined; webinarAutoPublishMode?: ("session_replay") | ("evergreen") | undefined; durationMinutes?: number | undefined; timezone: string; slug?: string | undefined; description?: string | undefined; location?: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room") | undefined; locationUrl?: string | undefined; status?: ("draft") | ("published") | undefined; publicVisible?: boolean | undefined; paymentRequired?: boolean | undefined; type?: ("setting") | ("closing") | ("consulting") | ("team") | undefined; color?: string | undefined; default?: boolean | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_SLUG_TAKEN") | ("MEETING_TYPE_SLUG_INVALID") | ("MEETING_TYPE_LOCATION_URL_REQUIRED") | ("WEBINAR_LIMIT_EXCEEDED") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("MEETING_TYPE_NOT_READY")>;
  };
  "meetings.types.details.update": {
    input: { meetingTypeId: string; title?: string | undefined; description?: (string) | (null) | undefined; slug?: string | undefined; format?: ("one_on_one") | ("group") | undefined; durationMinutes?: number | undefined; maxAttendees?: number | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("MEETING_TYPE_SLUG_TAKEN") | ("MEETING_TYPE_SLUG_INVALID") | ("MEETING_TYPE_NOT_GROUP") | ("CAPACITY_BELOW_BOOKINGS") | ("WEBINAR_LIMIT_EXCEEDED")>;
  };
  "meetings.types.duplicate": {
    input: { meetingTypeId: string; title?: string | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.get": {
    input: { meetingTypeId: string; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.hostLocation.update": {
    input: { meetingTypeId: string; assignedUserId?: (string) | (null) | undefined; location?: (("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("fahrplan") | ("custom_link") | ("moreflow_room")) | (null) | undefined; locationAddress?: ({ street?: string | undefined; postal?: string | undefined; city?: string | undefined; state?: string | undefined; country?: string | undefined; }) | (null) | undefined; locationUrl?: (string) | (null) | undefined; flowAssistant?: ("off") | ("host_adds") | ("auto_join") | undefined; hostAssignmentMode?: ("single") | ("round_robin") | undefined; hosts?: Array<{ userId: ApiUserId; position: number; calendarId?: (string) | (null) | undefined; calendarAvailabilityId?: (string) | (null) | undefined; idsToCheck?: (Array<string>) | (null) | undefined; idToWrite?: (string) | (null) | undefined; active?: boolean | undefined; }> | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("ASSIGNED_USER_NOT_MEMBER") | ("MEETING_TYPE_LOCATION_URL_REQUIRED") | ("MEETING_TYPE_LOCATION_INCOMPATIBLE") | ("MEETING_TYPE_SETTINGS_CHANGED")>;
  };
  "meetings.types.internalSettings.update": {
    input: { meetingTypeId: string; type?: (("setting") | ("closing") | ("consulting") | ("team")) | (null) | undefined; color?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.list": {
    input: { ownerUserId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<MeetingsTypesArchiveOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("INVALID_CURSOR")>;
  };
  "meetings.types.payment.update": {
    input: { meetingTypeId: string; productIds: Array<string>; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("NOT_FOUND")>;
  };
  "meetings.types.publish": {
    input: { meetingTypeId: string; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("MEETING_TYPE_NOT_READY")>;
  };
  "meetings.types.readiness.get": {
    input: { meetingTypeId: string; };
    output: { id: string; meetingTypeId: string; ready: boolean; requirements: Array<{ key: ("details") | ("format") | ("webinar_video") | ("host_location") | ("schedule") | ("booking_calendar") | ("payment"); done: boolean; hostUserIds: Array<string>; message: string; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.schedule.update": {
    input: { meetingTypeId: string; calendarAvailabilityId?: (string) | (null) | undefined; bufferBeforeMinutes?: number | undefined; bufferAfterMinutes?: number | undefined; guestManageCutoffMinutes?: (0) | (120) | (1440) | (2880) | undefined; previewDays?: (number) | (null) | undefined; blockAllDayEvents?: boolean | undefined; groupSessionMode?: ("weekly_and_scheduled") | ("scheduled_only") | undefined; fixedWeeklyTime?: { weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); startTime: string; } | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("NOT_FOUND") | ("AVAILABILITY_NOT_FOUND") | ("MEETING_TYPE_NOT_GROUP") | ("FIXED_WEEKLY_TIME_DOES_NOT_FIT") | ("FIXED_WEEKLY_TIME_NEEDS_AVAILABILITY")>;
  };
  "meetings.types.testConfirmationEmails.create": {
    input: { meetingTypeId: string; confirmationEmailSubject?: (string) | (null) | undefined; confirmationEmailBody?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; sentTo: string; subject: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("PROVIDER_NOT_CONFIGURED") | ("USER_EMAIL_MISSING") | ("RECIPIENT_SUPPRESSED")>;
  };
  "meetings.types.unarchive": {
    input: { meetingTypeId: string; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.unpublish": {
    input: { meetingTypeId: string; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.visibility.update": {
    input: { meetingTypeId: string; publicVisible: boolean; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND")>;
  };
  "meetings.types.waitlist.update": {
    input: { meetingTypeId: string; waitlistEnabled?: boolean | undefined; waitlistMaxEntries?: (number) | (null) | undefined; waitlistCutoffMinutes?: number | undefined; existingWaitlist?: ("keep") | ("close") | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("VALIDATION_ERROR") | ("WAITLIST_HAS_ENTRIES")>;
  };
  "meetings.types.webinar.update": {
    input: { meetingTypeId: string; webinarDelivery?: ("external_link") | ("live_room") | ("premiere") | undefined; webinarVideoId?: (string) | (null) | undefined; webinarReplayEnabled?: boolean | undefined; webinarReplayAvailableHours?: (number) | (null) | undefined; webinarAttendanceMinimumSeconds?: number | undefined; webinarOffers?: Array<{ offerId?: string | undefined; productId?: string | undefined; appearAtSeconds?: (number) | (null) | undefined; }> | undefined; webinarAutoPublishReplay?: boolean | undefined; webinarAutoPublishMode?: ("session_replay") | ("evergreen") | undefined; } & { confirm?: true | undefined; };
    output: MeetingsTypesArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MEETING_TYPE_NOT_FOUND") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("WEBINAR_VIDEO_REQUIRED")>;
  };
  "meetings.types.webinarLimits.get": {
    input: Record<string, never>;
    output: { id: string; webinarEntitlement: { roomSize: number; maxSessionMinutes: number; maxHosts: number; }; pricingPlanId: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_LIMIT_EXCEEDED")>;
  };
  "meetings.webinarFunnels.analytics.get": {
    input: { funnelId: string; };
    output: { id: string; funnelId: string; totalRegistrations: number; started: number; milestoneCounts: { at25Percent: number; at50Percent: number; at75Percent: number; at100Percent: number; }; averageWatchedPercent: number; ctaClicks: number; attributedPurchases: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_FUNNELS_NOT_CONFIGURED") | ("NOT_FOUND") | ("FORBIDDEN")>;
  };
  "meetings.webinarFunnels.archive": {
    input: { funnelId: string; } & { confirm?: true | undefined; };
    output: MeetingsWebinarFunnelsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_FUNNELS_NOT_CONFIGURED") | ("NOT_FOUND")>;
  };
  "meetings.webinarFunnels.create": {
    input: { mode: ("session_replay") | ("evergreen"); hostedVideoId: string; groupSessionId?: string | undefined; meetingTypeId?: string | undefined; slug: string; title: string; description?: (string) | (null) | undefined; status?: ("draft") | ("published") | undefined; gate?: { requireName: boolean; requirePrivacyConsent: boolean; } | undefined; expiryHours?: (number) | (null) | undefined; expiresAt?: (string) | (null) | undefined; ctas?: Array<MeetingsWebinarFunnelsArchiveOutputCtas> | undefined; handouts?: Array<({ title: string; url: string; }) | ({ title: string; storageObjectId: string; })> | undefined; captionLanguage?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: MeetingsWebinarFunnelsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_FUNNELS_NOT_CONFIGURED") | ("HOSTED_VIDEO_NOT_READY") | ("FUNNEL_SLUG_TAKEN") | ("FORBIDDEN") | ("WEBINAR_REPLAY_EXISTS") | ("GROUP_SESSION_NOT_FINISHED") | ("MEETING_TYPE_NOT_FOUND") | ("NOT_FOUND")>;
  };
  "meetings.webinarFunnels.get": {
    input: { funnelId: string; };
    output: MeetingsWebinarFunnelsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_FUNNELS_NOT_CONFIGURED") | ("NOT_FOUND")>;
  };
  "meetings.webinarFunnels.list": {
    input: { meetingTypeId?: string | undefined; groupSessionId?: string | undefined; mode?: ("session_replay") | ("evergreen") | undefined; status?: ("draft") | ("published") | ("expired") | ("archived") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MeetingsWebinarFunnelsArchiveOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_FUNNELS_NOT_CONFIGURED") | ("INVALID_CURSOR")>;
  };
  "meetings.webinarFunnels.registrations.list": {
    input: { funnelId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; funnelId: string; clientId: (ApiClientId) | (null); email: string; name: (string) | (null); privacyConsentAt: (string) | (null); attribution: { utmSource: (string) | (null); utmMedium: (string) | (null); utmCampaign: (string) | (null); utmContent: (string) | (null); utmTerm: (string) | (null); referrer: (string) | (null); }; watchedSeconds: number; maxWatchedPercent: number; reachedMilestones: Array<number>; lastWatchedAt: (string) | (null); ctaInteractions: { clicks: number; purchases: number; }; createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_FUNNELS_NOT_CONFIGURED") | ("NOT_FOUND") | ("FORBIDDEN") | ("INVALID_CURSOR")>;
  };
  "meetings.webinarFunnels.unarchive": {
    input: { funnelId: string; } & { confirm?: true | undefined; };
    output: MeetingsWebinarFunnelsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_FUNNELS_NOT_CONFIGURED") | ("NOT_FOUND")>;
  };
  "meetings.webinarFunnels.update": {
    input: { funnelId: string; title?: string | undefined; description?: (string) | (null) | undefined; slug?: string | undefined; mode?: ("session_replay") | ("evergreen") | undefined; groupSessionId?: string | undefined; status?: ("draft") | ("published") | ("archived") | undefined; hostedVideoId?: string | undefined; expiryHours?: (number) | (null) | undefined; expiresAt?: (string) | (null) | undefined; gate?: { requireName: boolean; requirePrivacyConsent: boolean; } | undefined; ctas?: Array<MeetingsWebinarFunnelsArchiveOutputCtas> | undefined; handouts?: Array<({ title: string; url: string; }) | ({ title: string; storageObjectId: string; })> | undefined; captionLanguage?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: MeetingsWebinarFunnelsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEBINAR_FUNNELS_NOT_CONFIGURED") | ("HOSTED_VIDEO_NOT_READY") | ("FUNNEL_SLUG_TAKEN") | ("FORBIDDEN") | ("WEBINAR_REPLAY_EXISTS") | ("GROUP_SESSION_NOT_FINISHED") | ("NOT_FOUND") | ("INVALID_STATE_TRANSITION")>;
  };
  "meetings.workbench.get": {
    input: { calendarId?: string | undefined; meetingTypeId?: string | undefined; nowAt: string; timezone?: string | undefined; pastWindowStartAt?: string | undefined; upcomingWindowEndAt?: string | undefined; includeQueues?: Array<("needs_outcome") | ("today") | ("upcoming") | ("no_shows") | ("recently_completed") | ("all")> | undefined; limit?: number | undefined; };
    output: { id: string; queues: { needsOutcome: { id: ("needs_outcome") | ("today") | ("upcoming") | ("no_shows") | ("recently_completed") | ("all"); totalCount: number; items: Array<MeetingsWorkbenchGetOutputItems>; }; today: { id: ("needs_outcome") | ("today") | ("upcoming") | ("no_shows") | ("recently_completed") | ("all"); totalCount: number; items: Array<MeetingsWorkbenchGetOutputItems>; }; upcoming: { id: ("needs_outcome") | ("today") | ("upcoming") | ("no_shows") | ("recently_completed") | ("all"); totalCount: number; items: Array<MeetingsWorkbenchGetOutputItems>; }; noShows: { id: ("needs_outcome") | ("today") | ("upcoming") | ("no_shows") | ("recently_completed") | ("all"); totalCount: number; items: Array<MeetingsWorkbenchGetOutputItems>; }; recentlyCompleted: { id: ("needs_outcome") | ("today") | ("upcoming") | ("no_shows") | ("recently_completed") | ("all"); totalCount: number; items: Array<MeetingsWorkbenchGetOutputItems>; }; all: { id: ("needs_outcome") | ("today") | ("upcoming") | ("no_shows") | ("recently_completed") | ("all"); totalCount: number; items: Array<MeetingsWorkbenchGetOutputItems>; }; }; generatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type MeetingsOperationId = keyof MeetingsContractMap;

export const meetingsOperationIds = [
  "meetings.attendance.update",
  "meetings.availability.days.list",
  "meetings.availability.get",
  "meetings.availability.nextSlot.get",
  "meetings.availabilityRules.delete",
  "meetings.availabilityRules.list",
  "meetings.availabilityRules.update",
  "meetings.bookingDomains.get",
  "meetings.bookingDomains.update",
  "meetings.calendars.events.list",
  "meetings.calendars.health.get",
  "meetings.calendars.list",
  "meetings.calendars.update",
  "meetings.cancel",
  "meetings.capabilities.get",
  "meetings.context.get",
  "meetings.create",
  "meetings.events.create",
  "meetings.events.update",
  "meetings.get",
  "meetings.groupSessions.attendanceImports.create",
  "meetings.groupSessions.attendeeNotifications.create",
  "meetings.groupSessions.attendeeRemovals.create",
  "meetings.groupSessions.cancellations.create",
  "meetings.groupSessions.clientEngagement.list",
  "meetings.groupSessions.create",
  "meetings.groupSessions.delete",
  "meetings.groupSessions.engagement.get",
  "meetings.groupSessions.engagement.list",
  "meetings.groupSessions.engagement.summary.get",
  "meetings.groupSessions.funnel.get",
  "meetings.groupSessions.get",
  "meetings.groupSessions.list",
  "meetings.groupSessions.moves.create",
  "meetings.groupSessions.update",
  "meetings.groupSessions.waitlistEntries.create",
  "meetings.groupSessions.waitlistEntries.delete",
  "meetings.groupSessions.waitlistEntries.list",
  "meetings.groupSessions.waitlistEntries.position.update",
  "meetings.groupSessions.waitlistSeatOffers.create",
  "meetings.list",
  "meetings.memberSettings.get",
  "meetings.memberSettings.update",
  "meetings.participants.create",
  "meetings.participants.delete",
  "meetings.participants.list",
  "meetings.participants.rotateLink",
  "meetings.participants.update",
  "meetings.public.bookings.cancel",
  "meetings.public.bookings.complete",
  "meetings.public.bookings.create",
  "meetings.public.bookings.get",
  "meetings.public.bookings.reschedule",
  "meetings.public.reservations.cancel",
  "meetings.public.reservations.create",
  "meetings.public.reservations.get",
  "meetings.public.slots.days.list",
  "meetings.public.slots.list",
  "meetings.public.slots.summary.get",
  "meetings.public.types.availability.get",
  "meetings.public.types.calendar.get",
  "meetings.public.types.get",
  "meetings.public.types.list",
  "meetings.reschedule",
  "meetings.rooms.agent.create",
  "meetings.rooms.agent.delete",
  "meetings.rooms.agent.get",
  "meetings.rooms.agent.mode.update",
  "meetings.rooms.create",
  "meetings.rooms.notes.get",
  "meetings.rooms.recording.get",
  "meetings.rooms.recording.transcript.get",
  "meetings.rooms.stop",
  "meetings.rooms.transcript.list",
  "meetings.setupHealth.get",
  "meetings.status.update",
  "meetings.types.archive",
  "meetings.types.bookingForm.update",
  "meetings.types.bookingPagePreview.get",
  "meetings.types.calendarSync.update",
  "meetings.types.confirmationEmail.update",
  "meetings.types.create",
  "meetings.types.details.update",
  "meetings.types.duplicate",
  "meetings.types.get",
  "meetings.types.hostLocation.update",
  "meetings.types.internalSettings.update",
  "meetings.types.list",
  "meetings.types.payment.update",
  "meetings.types.publish",
  "meetings.types.readiness.get",
  "meetings.types.schedule.update",
  "meetings.types.testConfirmationEmails.create",
  "meetings.types.unarchive",
  "meetings.types.unpublish",
  "meetings.types.visibility.update",
  "meetings.types.waitlist.update",
  "meetings.types.webinar.update",
  "meetings.types.webinarLimits.get",
  "meetings.webinarFunnels.analytics.get",
  "meetings.webinarFunnels.archive",
  "meetings.webinarFunnels.create",
  "meetings.webinarFunnels.get",
  "meetings.webinarFunnels.list",
  "meetings.webinarFunnels.registrations.list",
  "meetings.webinarFunnels.unarchive",
  "meetings.webinarFunnels.update",
  "meetings.workbench.get",
] as const satisfies readonly MeetingsOperationId[];

export const meetingsOperationMetadata: Readonly<Record<MeetingsOperationId, PublicApiOperationMetadata>> = {
  "meetings.attendance.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsAttendanceUpdate",
    contractUri: "moreflow://operations/meetings.attendance.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.attendance.update/output-schema",
    get errors() {
      return declaredErrors("meetings.attendance.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1056,1057]);
    }
  },
  "meetings.availability.days.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsAvailabilityDaysList",
    contractUri: "moreflow://operations/meetings.availability.days.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.availability.days.list/output-schema",
    get errors() {
      return declaredErrors("meetings.availability.days.list", [22,25,16,2,3,4,7,8,9,10,11,1058,1059,1060,1061,1062,1063]);
    }
  },
  "meetings.availability.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsAvailabilityGet",
    contractUri: "moreflow://operations/meetings.availability.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.availability.get/output-schema",
    get errors() {
      return declaredErrors("meetings.availability.get", [22,25,16,2,3,4,7,8,9,10,11,1058,1059,1060,1061,1064]);
    }
  },
  "meetings.availability.nextSlot.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsAvailabilityNextSlotGet",
    contractUri: "moreflow://operations/meetings.availability.nextSlot.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.availability.nextSlot.get/output-schema",
    get errors() {
      return declaredErrors("meetings.availability.nextSlot.get", [22,25,16,2,3,4,7,8,9,10,11,1058,1059,1060,1061,1062]);
    }
  },
  "meetings.availabilityRules.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsAvailabilityRulesDelete",
    contractUri: "moreflow://operations/meetings.availabilityRules.delete/contract",
    outputSchemaUri: "moreflow://operations/meetings.availabilityRules.delete/output-schema",
    get errors() {
      return declaredErrors("meetings.availabilityRules.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1065]);
    }
  },
  "meetings.availabilityRules.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsAvailabilityRulesList",
    contractUri: "moreflow://operations/meetings.availabilityRules.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.availabilityRules.list/output-schema",
    get errors() {
      return declaredErrors("meetings.availabilityRules.list", [22,25,0,2,3,4,7,8,9,10,11,1066,17]);
    }
  },
  "meetings.availabilityRules.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsAvailabilityRulesUpdate",
    contractUri: "moreflow://operations/meetings.availabilityRules.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.availabilityRules.update/output-schema",
    get errors() {
      return declaredErrors("meetings.availabilityRules.update", [22,25,0,1,2,3,4,5,6,7,8,9,10,11,1067,1068]);
    }
  },
  "meetings.bookingDomains.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsBookingDomainsGet",
    contractUri: "moreflow://operations/meetings.bookingDomains.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.bookingDomains.get/output-schema",
    get errors() {
      return declaredErrors("meetings.bookingDomains.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "meetings.bookingDomains.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsBookingDomainsUpdate",
    contractUri: "moreflow://operations/meetings.bookingDomains.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.bookingDomains.update/output-schema",
    get errors() {
      return declaredErrors("meetings.bookingDomains.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1069,1070]);
    }
  },
  "meetings.calendars.events.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsCalendarsEventsList",
    contractUri: "moreflow://operations/meetings.calendars.events.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.calendars.events.list/output-schema",
    get errors() {
      return declaredErrors("meetings.calendars.events.list", [22,25,0,2,3,4,7,8,9,10,11,1071,1072]);
    }
  },
  "meetings.calendars.health.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsCalendarsHealthGet",
    contractUri: "moreflow://operations/meetings.calendars.health.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.calendars.health.get/output-schema",
    get errors() {
      return declaredErrors("meetings.calendars.health.get", [22,25,16,0,2,3,4,7,8,9,10,11,1073,1074,1075,1076]);
    }
  },
  "meetings.calendars.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsCalendarsList",
    contractUri: "moreflow://operations/meetings.calendars.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.calendars.list/output-schema",
    get errors() {
      return declaredErrors("meetings.calendars.list", [22,25,0,2,3,4,7,8,9,10,11,1077,17]);
    }
  },
  "meetings.calendars.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsCalendarsUpdate",
    contractUri: "moreflow://operations/meetings.calendars.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.calendars.update/output-schema",
    get errors() {
      return declaredErrors("meetings.calendars.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "meetings.cancel": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsCancel",
    contractUri: "moreflow://operations/meetings.cancel/contract",
    outputSchemaUri: "moreflow://operations/meetings.cancel/output-schema",
    get errors() {
      return declaredErrors("meetings.cancel", [22,25,16,1,2,3,4,6,7,8,9,10,11,1056,1078,1079]);
    }
  },
  "meetings.capabilities.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsCapabilitiesGet",
    contractUri: "moreflow://operations/meetings.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("meetings.capabilities.get", [22,25,16,2,3,4,7,8,9,10,11,1080,1081]);
    }
  },
  "meetings.context.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsContextGet",
    contractUri: "moreflow://operations/meetings.context.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.context.get/output-schema",
    get errors() {
      return declaredErrors("meetings.context.get", [22,25,16,2,3,4,7,8,9,10,11,1056]);
    }
  },
  "meetings.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsCreate",
    contractUri: "moreflow://operations/meetings.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.create/output-schema",
    get errors() {
      return declaredErrors("meetings.create", [22,25,16,1,2,3,4,6,7,8,9,10,1082,1083,1084,1085,1086,1087,1088,1089,1060,1090,1091,1092]);
    }
  },
  "meetings.events.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsEventsCreate",
    contractUri: "moreflow://operations/meetings.events.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.events.create/output-schema",
    get errors() {
      return declaredErrors("meetings.events.create", [22,25,1,2,3,4,6,7,8,9,10,11,1093,1094,1095,1096,1097,1060]);
    }
  },
  "meetings.events.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsEventsUpdate",
    contractUri: "moreflow://operations/meetings.events.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.events.update/output-schema",
    get errors() {
      return declaredErrors("meetings.events.update", [22,25,1,2,3,4,6,7,8,9,10,11,1098,1094,1099,1100,1101]);
    }
  },
  "meetings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsGet",
    contractUri: "moreflow://operations/meetings.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.get/output-schema",
    get errors() {
      return declaredErrors("meetings.get", [22,25,16,2,3,4,7,8,9,10,11,1056]);
    }
  },
  "meetings.groupSessions.attendanceImports.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsAttendanceImportsCreate",
    contractUri: "moreflow://operations/meetings.groupSessions.attendanceImports.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.attendanceImports.create/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.attendanceImports.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1102,1103,1104,1105,1106,1107]);
    }
  },
  "meetings.groupSessions.attendeeNotifications.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsAttendeeNotificationsCreate",
    contractUri: "moreflow://operations/meetings.groupSessions.attendeeNotifications.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.attendeeNotifications.create/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.attendeeNotifications.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1108,1109]);
    }
  },
  "meetings.groupSessions.attendeeRemovals.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsAttendeeRemovalsCreate",
    contractUri: "moreflow://operations/meetings.groupSessions.attendeeRemovals.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.attendeeRemovals.create/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.attendeeRemovals.create", [22,16,1,2,3,4,5,6,7,8,9,10,11,1110,1111,1112]);
    }
  },
  "meetings.groupSessions.cancellations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsCancellationsCreate",
    contractUri: "moreflow://operations/meetings.groupSessions.cancellations.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.cancellations.create/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.cancellations.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "meetings.groupSessions.clientEngagement.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsGroupSessionsClientEngagementList",
    contractUri: "moreflow://operations/meetings.groupSessions.clientEngagement.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.clientEngagement.list/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.clientEngagement.list", [22,25,16,0,2,3,4,7,8,9,10,11,1113]);
    }
  },
  "meetings.groupSessions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsCreate",
    contractUri: "moreflow://operations/meetings.groupSessions.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.create/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1114,1115]);
    }
  },
  "meetings.groupSessions.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsDelete",
    contractUri: "moreflow://operations/meetings.groupSessions.delete/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.delete/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1116]);
    }
  },
  "meetings.groupSessions.engagement.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsGroupSessionsEngagementGet",
    contractUri: "moreflow://operations/meetings.groupSessions.engagement.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.engagement.get/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.engagement.get", [22,25,16,0,2,3,4,7,8,9,10,11,1112,1117]);
    }
  },
  "meetings.groupSessions.engagement.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsGroupSessionsEngagementList",
    contractUri: "moreflow://operations/meetings.groupSessions.engagement.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.engagement.list/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.engagement.list", [22,25,16,0,2,3,4,7,8,9,10,11,1112,1118]);
    }
  },
  "meetings.groupSessions.engagement.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsGroupSessionsEngagementSummaryGet",
    contractUri: "moreflow://operations/meetings.groupSessions.engagement.summary.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.engagement.summary.get/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.engagement.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11,1112]);
    }
  },
  "meetings.groupSessions.funnel.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsGroupSessionsFunnelGet",
    contractUri: "moreflow://operations/meetings.groupSessions.funnel.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.funnel.get/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.funnel.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "meetings.groupSessions.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsGroupSessionsGet",
    contractUri: "moreflow://operations/meetings.groupSessions.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.get/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "meetings.groupSessions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsGroupSessionsList",
    contractUri: "moreflow://operations/meetings.groupSessions.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.list/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.list", [22,25,16,0,2,3,4,7,8,9,10,11,1119]);
    }
  },
  "meetings.groupSessions.moves.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsMovesCreate",
    contractUri: "moreflow://operations/meetings.groupSessions.moves.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.moves.create/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.moves.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1120]);
    }
  },
  "meetings.groupSessions.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsUpdate",
    contractUri: "moreflow://operations/meetings.groupSessions.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.update/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1121,1122]);
    }
  },
  "meetings.groupSessions.waitlistEntries.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsWaitlistEntriesCreate",
    contractUri: "moreflow://operations/meetings.groupSessions.waitlistEntries.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.waitlistEntries.create/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.waitlistEntries.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1123]);
    }
  },
  "meetings.groupSessions.waitlistEntries.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsWaitlistEntriesDelete",
    contractUri: "moreflow://operations/meetings.groupSessions.waitlistEntries.delete/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.waitlistEntries.delete/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.waitlistEntries.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "meetings.groupSessions.waitlistEntries.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsGroupSessionsWaitlistEntriesList",
    contractUri: "moreflow://operations/meetings.groupSessions.waitlistEntries.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.waitlistEntries.list/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.waitlistEntries.list", [22,25,16,0,2,3,4,7,8,9,10,11,1124]);
    }
  },
  "meetings.groupSessions.waitlistEntries.position.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsWaitlistEntriesPositionUpdate",
    contractUri: "moreflow://operations/meetings.groupSessions.waitlistEntries.position.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.waitlistEntries.position.update/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.waitlistEntries.position.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "meetings.groupSessions.waitlistSeatOffers.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsGroupSessionsWaitlistSeatOffersCreate",
    contractUri: "moreflow://operations/meetings.groupSessions.waitlistSeatOffers.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.groupSessions.waitlistSeatOffers.create/output-schema",
    get errors() {
      return declaredErrors("meetings.groupSessions.waitlistSeatOffers.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1125]);
    }
  },
  "meetings.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsList",
    contractUri: "moreflow://operations/meetings.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.list/output-schema",
    get errors() {
      return declaredErrors("meetings.list", [22,25,0,2,3,4,7,8,9,10,11,1126,17]);
    }
  },
  "meetings.memberSettings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsMemberSettingsGet",
    contractUri: "moreflow://operations/meetings.memberSettings.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.memberSettings.get/output-schema",
    get errors() {
      return declaredErrors("meetings.memberSettings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "meetings.memberSettings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsMemberSettingsUpdate",
    contractUri: "moreflow://operations/meetings.memberSettings.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.memberSettings.update/output-schema",
    get errors() {
      return declaredErrors("meetings.memberSettings.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "meetings.participants.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsParticipantsCreate",
    contractUri: "moreflow://operations/meetings.participants.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.participants.create/output-schema",
    get errors() {
      return declaredErrors("meetings.participants.create", [22,1,2,3,4,6,7,8,9,10,11,1127,1081,1128,1129,1130,1131]);
    }
  },
  "meetings.participants.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsParticipantsDelete",
    contractUri: "moreflow://operations/meetings.participants.delete/contract",
    outputSchemaUri: "moreflow://operations/meetings.participants.delete/output-schema",
    get errors() {
      return declaredErrors("meetings.participants.delete", [22,16,1,2,3,4,6,7,8,9,10,11,1127,1081,1128,1132,1133,1134,1131]);
    }
  },
  "meetings.participants.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsParticipantsList",
    contractUri: "moreflow://operations/meetings.participants.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.participants.list/output-schema",
    get errors() {
      return declaredErrors("meetings.participants.list", [22,25,16,2,3,4,7,8,9,10,11,1127,1081,1135]);
    }
  },
  "meetings.participants.rotateLink": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsParticipantsRotateLink",
    contractUri: "moreflow://operations/meetings.participants.rotateLink/contract",
    outputSchemaUri: "moreflow://operations/meetings.participants.rotateLink/output-schema",
    get errors() {
      return declaredErrors("meetings.participants.rotateLink", [22,1,2,3,4,5,6,7,8,9,10,11,1127,1081,1128,1136]);
    }
  },
  "meetings.participants.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsParticipantsUpdate",
    contractUri: "moreflow://operations/meetings.participants.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.participants.update/output-schema",
    get errors() {
      return declaredErrors("meetings.participants.update", [22,1,2,3,4,6,7,8,9,10,11,1127,1081,1128,1137,1138,1134]);
    }
  },
  "meetings.public.bookings.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsPublicBookingsCancel",
    contractUri: "moreflow://operations/meetings.public.bookings.cancel/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.bookings.cancel/output-schema",
    get errors() {
      return declaredErrors("meetings.public.bookings.cancel", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,1139,1140]);
    }
  },
  "meetings.public.bookings.complete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsPublicBookingsComplete",
    contractUri: "moreflow://operations/meetings.public.bookings.complete/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.bookings.complete/output-schema",
    get errors() {
      return declaredErrors("meetings.public.bookings.complete", [22,25,0,1,2,3,4,5,6,7,8,9,10,11,1141,1142,1143]);
    }
  },
  "meetings.public.bookings.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsPublicBookingsCreate",
    contractUri: "moreflow://operations/meetings.public.bookings.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.bookings.create/output-schema",
    get errors() {
      return declaredErrors("meetings.public.bookings.create", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1144,1145,1146,1147,1148,1149,1150,1151]);
    }
  },
  "meetings.public.bookings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsPublicBookingsGet",
    contractUri: "moreflow://operations/meetings.public.bookings.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.bookings.get/output-schema",
    get errors() {
      return declaredErrors("meetings.public.bookings.get", [22,25,16,2,3,4,7,8,9,10,11,1152]);
    }
  },
  "meetings.public.bookings.reschedule": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsPublicBookingsReschedule",
    contractUri: "moreflow://operations/meetings.public.bookings.reschedule/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.bookings.reschedule/output-schema",
    get errors() {
      return declaredErrors("meetings.public.bookings.reschedule", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,1139,1153,1154]);
    }
  },
  "meetings.public.reservations.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsPublicReservationsCancel",
    contractUri: "moreflow://operations/meetings.public.reservations.cancel/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.reservations.cancel/output-schema",
    get errors() {
      return declaredErrors("meetings.public.reservations.cancel", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1155]);
    }
  },
  "meetings.public.reservations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsPublicReservationsCreate",
    contractUri: "moreflow://operations/meetings.public.reservations.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.reservations.create/output-schema",
    get errors() {
      return declaredErrors("meetings.public.reservations.create", [22,25,2,3,4,5,6,7,8,9,10,11,1144,1156,1157,1158,1159,1150,1160,1161,1162]);
    }
  },
  "meetings.public.reservations.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsPublicReservationsGet",
    contractUri: "moreflow://operations/meetings.public.reservations.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.reservations.get/output-schema",
    get errors() {
      return declaredErrors("meetings.public.reservations.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "meetings.public.slots.days.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsPublicSlotsDaysList",
    contractUri: "moreflow://operations/meetings.public.slots.days.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.slots.days.list/output-schema",
    get errors() {
      return declaredErrors("meetings.public.slots.days.list", [22,25,16,2,3,4,7,8,9,10,11,1144,1063]);
    }
  },
  "meetings.public.slots.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsPublicSlotsList",
    contractUri: "moreflow://operations/meetings.public.slots.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.slots.list/output-schema",
    get errors() {
      return declaredErrors("meetings.public.slots.list", [22,25,16,2,3,4,7,8,9,10,11,1144,1163]);
    }
  },
  "meetings.public.slots.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsPublicSlotsSummaryGet",
    contractUri: "moreflow://operations/meetings.public.slots.summary.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.slots.summary.get/output-schema",
    get errors() {
      return declaredErrors("meetings.public.slots.summary.get", [22,25,16,2,3,4,7,8,9,10,11,1144]);
    }
  },
  "meetings.public.types.availability.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsPublicTypesAvailabilityGet",
    contractUri: "moreflow://operations/meetings.public.types.availability.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.types.availability.get/output-schema",
    get errors() {
      return declaredErrors("meetings.public.types.availability.get", [22,25,16,2,3,4,7,8,9,10,11,1144]);
    }
  },
  "meetings.public.types.calendar.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsPublicTypesCalendarGet",
    contractUri: "moreflow://operations/meetings.public.types.calendar.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.types.calendar.get/output-schema",
    get errors() {
      return declaredErrors("meetings.public.types.calendar.get", [22,25,16,2,3,4,7,8,9,10,11,1164]);
    }
  },
  "meetings.public.types.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsPublicTypesGet",
    contractUri: "moreflow://operations/meetings.public.types.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.types.get/output-schema",
    get errors() {
      return declaredErrors("meetings.public.types.get", [22,25,16,2,3,4,7,8,9,10,11,1144]);
    }
  },
  "meetings.public.types.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsPublicTypesList",
    contractUri: "moreflow://operations/meetings.public.types.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.public.types.list/output-schema",
    get errors() {
      return declaredErrors("meetings.public.types.list", [22,25,16,0,2,3,4,7,8,9,10,11,1165]);
    }
  },
  "meetings.reschedule": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsReschedule",
    contractUri: "moreflow://operations/meetings.reschedule/contract",
    outputSchemaUri: "moreflow://operations/meetings.reschedule/output-schema",
    get errors() {
      return declaredErrors("meetings.reschedule", [22,25,16,1,2,3,4,6,7,8,9,10,1166,1167,1168,1169,1088,1170,1060,1090]);
    }
  },
  "meetings.rooms.agent.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsRoomsAgentCreate",
    contractUri: "moreflow://operations/meetings.rooms.agent.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.agent.create/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.agent.create", [22,16,1,2,3,4,6,7,8,9,10,11,1056,1081,1128,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181]);
    }
  },
  "meetings.rooms.agent.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsRoomsAgentDelete",
    contractUri: "moreflow://operations/meetings.rooms.agent.delete/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.agent.delete/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.agent.delete", [22,16,2,3,4,5,6,7,8,9,10,11,1056,1081,1128]);
    }
  },
  "meetings.rooms.agent.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsRoomsAgentGet",
    contractUri: "moreflow://operations/meetings.rooms.agent.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.agent.get/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.agent.get", [22,25,16,2,3,4,7,8,9,10,11,1056,1081]);
    }
  },
  "meetings.rooms.agent.mode.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsRoomsAgentModeUpdate",
    contractUri: "moreflow://operations/meetings.rooms.agent.mode.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.agent.mode.update/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.agent.mode.update", [22,16,2,3,4,5,6,7,8,9,10,11,1056,1081,1128]);
    }
  },
  "meetings.rooms.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsRoomsCreate",
    contractUri: "moreflow://operations/meetings.rooms.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.create/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.create", [22,25,1,2,3,4,6,7,8,9,10,11,1182,1094,1183,1184,1185]);
    }
  },
  "meetings.rooms.notes.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsRoomsNotesGet",
    contractUri: "moreflow://operations/meetings.rooms.notes.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.notes.get/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.notes.get", [22,16,2,3,4,7,8,9,10,11,1056,1081,1186,1187]);
    }
  },
  "meetings.rooms.recording.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsRoomsRecordingGet",
    contractUri: "moreflow://operations/meetings.rooms.recording.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.recording.get/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.recording.get", [22,16,2,3,4,7,8,9,10,11,1188,1189,1190,1191,1192,1193]);
    }
  },
  "meetings.rooms.recording.transcript.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsRoomsRecordingTranscriptGet",
    contractUri: "moreflow://operations/meetings.rooms.recording.transcript.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.recording.transcript.get/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.recording.transcript.get", [22,16,2,3,4,7,8,9,10,11,1194,1195,1188,1196]);
    }
  },
  "meetings.rooms.stop": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsRoomsStop",
    contractUri: "moreflow://operations/meetings.rooms.stop/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.stop/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.stop", [22,16,1,2,3,4,6,7,8,9,10,11,1056,1081,1128,1197,1198,1178,1199,1200]);
    }
  },
  "meetings.rooms.transcript.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsRoomsTranscriptList",
    contractUri: "moreflow://operations/meetings.rooms.transcript.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.rooms.transcript.list/output-schema",
    get errors() {
      return declaredErrors("meetings.rooms.transcript.list", [22,16,2,3,4,7,8,9,10,11,1056,1081,1186,1201,1135]);
    }
  },
  "meetings.setupHealth.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsSetupHealthGet",
    contractUri: "moreflow://operations/meetings.setupHealth.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.setupHealth.get/output-schema",
    get errors() {
      return declaredErrors("meetings.setupHealth.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "meetings.status.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsStatusUpdate",
    contractUri: "moreflow://operations/meetings.status.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.status.update/output-schema",
    get errors() {
      return declaredErrors("meetings.status.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1056,1057]);
    }
  },
  "meetings.types.archive": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesArchive",
    contractUri: "moreflow://operations/meetings.types.archive/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.archive/output-schema",
    get errors() {
      return declaredErrors("meetings.types.archive", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1202,1203,1204]);
    }
  },
  "meetings.types.bookingForm.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesBookingFormUpdate",
    contractUri: "moreflow://operations/meetings.types.bookingForm.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.bookingForm.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.bookingForm.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205]);
    }
  },
  "meetings.types.bookingPagePreview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsTypesBookingPagePreviewGet",
    contractUri: "moreflow://operations/meetings.types.bookingPagePreview.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.bookingPagePreview.get/output-schema",
    get errors() {
      return declaredErrors("meetings.types.bookingPagePreview.get", [22,25,16,0,2,3,4,7,8,9,10,11,1205]);
    }
  },
  "meetings.types.calendarSync.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesCalendarSyncUpdate",
    contractUri: "moreflow://operations/meetings.types.calendarSync.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.calendarSync.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.calendarSync.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1205,1206,1207,1208,1209]);
    }
  },
  "meetings.types.confirmationEmail.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesConfirmationEmailUpdate",
    contractUri: "moreflow://operations/meetings.types.confirmationEmail.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.confirmationEmail.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.confirmationEmail.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205]);
    }
  },
  "meetings.types.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesCreate",
    contractUri: "moreflow://operations/meetings.types.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.create/output-schema",
    get errors() {
      return declaredErrors("meetings.types.create", [22,25,1,2,3,4,5,6,7,8,9,10,11,1210,1211,1212,1213,1214,1206,1215]);
    }
  },
  "meetings.types.details.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesDetailsUpdate",
    contractUri: "moreflow://operations/meetings.types.details.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.details.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.details.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205,1216,1217,1218,1219,1220]);
    }
  },
  "meetings.types.duplicate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesDuplicate",
    contractUri: "moreflow://operations/meetings.types.duplicate/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.duplicate/output-schema",
    get errors() {
      return declaredErrors("meetings.types.duplicate", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1202]);
    }
  },
  "meetings.types.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsTypesGet",
    contractUri: "moreflow://operations/meetings.types.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.get/output-schema",
    get errors() {
      return declaredErrors("meetings.types.get", [22,25,16,0,2,3,4,7,8,9,10,11,1205]);
    }
  },
  "meetings.types.hostLocation.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesHostLocationUpdate",
    contractUri: "moreflow://operations/meetings.types.hostLocation.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.hostLocation.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.hostLocation.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205,1221,1222,1223,1209]);
    }
  },
  "meetings.types.internalSettings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesInternalSettingsUpdate",
    contractUri: "moreflow://operations/meetings.types.internalSettings.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.internalSettings.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.internalSettings.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205]);
    }
  },
  "meetings.types.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsTypesList",
    contractUri: "moreflow://operations/meetings.types.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.list/output-schema",
    get errors() {
      return declaredErrors("meetings.types.list", [22,25,0,2,3,4,7,8,9,10,11,1224,17]);
    }
  },
  "meetings.types.payment.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesPaymentUpdate",
    contractUri: "moreflow://operations/meetings.types.payment.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.payment.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.payment.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1205,1206]);
    }
  },
  "meetings.types.publish": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesPublish",
    contractUri: "moreflow://operations/meetings.types.publish/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.publish/output-schema",
    get errors() {
      return declaredErrors("meetings.types.publish", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205,1225]);
    }
  },
  "meetings.types.readiness.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsTypesReadinessGet",
    contractUri: "moreflow://operations/meetings.types.readiness.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.readiness.get/output-schema",
    get errors() {
      return declaredErrors("meetings.types.readiness.get", [22,25,16,0,2,3,4,7,8,9,10,11,1205]);
    }
  },
  "meetings.types.schedule.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesScheduleUpdate",
    contractUri: "moreflow://operations/meetings.types.schedule.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.schedule.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.schedule.update", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1205,1206,1226,1227,1228,1229]);
    }
  },
  "meetings.types.testConfirmationEmails.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesTestConfirmationEmailsCreate",
    contractUri: "moreflow://operations/meetings.types.testConfirmationEmails.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.testConfirmationEmails.create/output-schema",
    get errors() {
      return declaredErrors("meetings.types.testConfirmationEmails.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205,1230,1231,1232]);
    }
  },
  "meetings.types.unarchive": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesUnarchive",
    contractUri: "moreflow://operations/meetings.types.unarchive/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.unarchive/output-schema",
    get errors() {
      return declaredErrors("meetings.types.unarchive", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1202]);
    }
  },
  "meetings.types.unpublish": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesUnpublish",
    contractUri: "moreflow://operations/meetings.types.unpublish/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.unpublish/output-schema",
    get errors() {
      return declaredErrors("meetings.types.unpublish", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205]);
    }
  },
  "meetings.types.visibility.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesVisibilityUpdate",
    contractUri: "moreflow://operations/meetings.types.visibility.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.visibility.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.visibility.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1205]);
    }
  },
  "meetings.types.waitlist.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesWaitlistUpdate",
    contractUri: "moreflow://operations/meetings.types.waitlist.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.waitlist.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.waitlist.update", [22,25,0,1,2,3,4,5,6,7,8,9,10,11,1205,1233,1234]);
    }
  },
  "meetings.types.webinar.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsTypesWebinarUpdate",
    contractUri: "moreflow://operations/meetings.types.webinar.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.webinar.update/output-schema",
    get errors() {
      return declaredErrors("meetings.types.webinar.update", [22,25,1,2,3,4,5,6,7,8,9,10,11,1205,1206,1235,1236]);
    }
  },
  "meetings.types.webinarLimits.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsTypesWebinarLimitsGet",
    contractUri: "moreflow://operations/meetings.types.webinarLimits.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.types.webinarLimits.get/output-schema",
    get errors() {
      return declaredErrors("meetings.types.webinarLimits.get", [22,25,16,0,2,3,4,7,8,9,10,11,1237]);
    }
  },
  "meetings.webinarFunnels.analytics.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsWebinarFunnelsAnalyticsGet",
    contractUri: "moreflow://operations/meetings.webinarFunnels.analytics.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.webinarFunnels.analytics.get/output-schema",
    get errors() {
      return declaredErrors("meetings.webinarFunnels.analytics.get", [22,16,2,3,4,7,8,9,10,11,1238,1239,1240]);
    }
  },
  "meetings.webinarFunnels.archive": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsWebinarFunnelsArchive",
    contractUri: "moreflow://operations/meetings.webinarFunnels.archive/contract",
    outputSchemaUri: "moreflow://operations/meetings.webinarFunnels.archive/output-schema",
    get errors() {
      return declaredErrors("meetings.webinarFunnels.archive", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1238,1239]);
    }
  },
  "meetings.webinarFunnels.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsWebinarFunnelsCreate",
    contractUri: "moreflow://operations/meetings.webinarFunnels.create/contract",
    outputSchemaUri: "moreflow://operations/meetings.webinarFunnels.create/output-schema",
    get errors() {
      return declaredErrors("meetings.webinarFunnels.create", [22,16,1,2,3,4,5,6,7,8,9,10,11,1238,1241,1242,1240,1243,1244,1245,1246]);
    }
  },
  "meetings.webinarFunnels.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsWebinarFunnelsGet",
    contractUri: "moreflow://operations/meetings.webinarFunnels.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.webinarFunnels.get/output-schema",
    get errors() {
      return declaredErrors("meetings.webinarFunnels.get", [22,25,16,2,3,4,7,8,9,10,11,1238,1239]);
    }
  },
  "meetings.webinarFunnels.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsWebinarFunnelsList",
    contractUri: "moreflow://operations/meetings.webinarFunnels.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.webinarFunnels.list/output-schema",
    get errors() {
      return declaredErrors("meetings.webinarFunnels.list", [22,25,16,0,2,3,4,7,8,9,10,11,1247,1248]);
    }
  },
  "meetings.webinarFunnels.registrations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "meetingsWebinarFunnelsRegistrationsList",
    contractUri: "moreflow://operations/meetings.webinarFunnels.registrations.list/contract",
    outputSchemaUri: "moreflow://operations/meetings.webinarFunnels.registrations.list/output-schema",
    get errors() {
      return declaredErrors("meetings.webinarFunnels.registrations.list", [22,16,2,3,4,7,8,9,10,11,1238,1239,1240,1249]);
    }
  },
  "meetings.webinarFunnels.unarchive": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsWebinarFunnelsUnarchive",
    contractUri: "moreflow://operations/meetings.webinarFunnels.unarchive/contract",
    outputSchemaUri: "moreflow://operations/meetings.webinarFunnels.unarchive/output-schema",
    get errors() {
      return declaredErrors("meetings.webinarFunnels.unarchive", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,1238,1239]);
    }
  },
  "meetings.webinarFunnels.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "meetingsWebinarFunnelsUpdate",
    contractUri: "moreflow://operations/meetings.webinarFunnels.update/contract",
    outputSchemaUri: "moreflow://operations/meetings.webinarFunnels.update/output-schema",
    get errors() {
      return declaredErrors("meetings.webinarFunnels.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,1238,1241,1242,1240,1243,1244,1250,1251]);
    }
  },
  "meetings.workbench.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "meetingsWorkbenchGet",
    contractUri: "moreflow://operations/meetings.workbench.get/contract",
    outputSchemaUri: "moreflow://operations/meetings.workbench.get/output-schema",
    get errors() {
      return declaredErrors("meetings.workbench.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.meetings` and `createMeetingsClient()`: methods named without the `meetings` prefix. */
export interface MeetingsModuleClient {
  /**
   * Update meetings attendance.
   *
   * Boolean convenience over meetings.status.update: attended=true records the meeting as completed,
   * attended=false as no_show, then applies the meeting type's client outcome mapping, logs an
   * activity, and dispatches automation triggers. Repeating the same value is idempotent; the
   * opposite value overrides it. attended=null clears a recorded mark: the meeting returns to
   * scheduled, the CRM client status is left unchanged, and an activity is logged. Clearing an
   * unmarked meeting is idempotent.
   *
   * Operation `meetings.attendance.update` (mutation, beta, contract v2).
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
   * - `MEETING_OUTCOME_TRANSITION_REJECTED`: The meeting is too far in the future or its current
   *   status does not accept this outcome. Recovery: `meetings.get`.
   *
   * @example Client attended the kickoff
   * ```ts
   * await moreflow.meetings.attendanceUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   attended: true
   * });
   * ```
   *
   * @example Clear a no-show mark recorded by mistake
   * ```ts
   * await moreflow.meetings.attendanceUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   attended: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  attendanceUpdate(
    input: MeetingsContractMap["meetings.attendance.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.attendance.update"]['output']>;

  /**
   * List meetings availability days.
   *
   * Computes the free slots for every date from startDate to endDate (YYYY-MM-DD, inclusive, booking
   * timezone, at most 42 days) with one read of meetings and connected calendar events. Each date
   * follows the same rules as the single-date availability read; dates before today return no slots.
   * degraded true means the connected calendar could not be read and no date reports slots.
   * Read-only; book a slot with the meeting create operation.
   *
   * Operation `meetings.availability.days.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.availability.days.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: More than one connected credential matches the calendar (reason
   *   calendar_credentials_ambiguous); reconnect the intended calendar account. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   * - `PROVIDER_ERROR`: The calendar provider refused the busy-time request. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider did not answer; busy times cannot be verified.
   *   Retry later. Recovery: `meetings.availability.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.availability.days.list`.
   *
   * @example Free slots for the current week
   * ```ts
   * await moreflow.meetings.availabilityDaysList({
   *   meetingTypeId: "2c6e8a0b-4d1f-4b3e-a5c7-9e1f3a5b7c92",
   *   startDate: "2026-09-14",
   *   endDate: "2026-09-15",
   *   mode: "optimized"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  availabilityDaysList(
    input: MeetingsContractMap["meetings.availability.days.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availability.days.list"]['output']>;

  /**
   * Get meetings availability.
   *
   * Computes the free slots for the given meeting type on the given date (YYYY-MM-DD) from working
   * hours, existing meetings, and connected calendar events. mode optimized returns a compact set of
   * well-spaced slots, all returns every slot at the given interval; buffers and blockAllDayEvents
   * tighten availability, and excludeMeetingId frees the slot of a meeting being rescheduled.
   * Read-only; book a slot with the meeting create operation.
   *
   * Operation `meetings.availability.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: More than one connected credential matches the calendar (reason
   *   calendar_credentials_ambiguous); reconnect the intended calendar account. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   * - `PROVIDER_ERROR`: The calendar provider refused the busy-time request. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider did not answer; busy times cannot be verified.
   *   Retry later. Recovery: `meetings.availability.get`.
   *
   * @example Free slots for a 30-minute intro call
   * ```ts
   * await moreflow.meetings.availabilityGet({
   *   meetingTypeId: "2c6e8a0b-4d1f-4b3e-a5c7-9e1f3a5b7c92",
   *   availabilityDate: "2026-09-16",
   *   mode: "optimized"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  availabilityGet(
    input: MeetingsContractMap["meetings.availability.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availability.get"]['output']>;

  /**
   * Get meetings availability next slot.
   *
   * Searches forward from fromDate (YYYY-MM-DD, booking timezone, never before today) to the end of
   * the meeting type preview window (previewDays from today, 60 days when unset) and returns the
   * earliest free slot of each of the next limit days (default 3, at most 5) that have availability.
   * An empty suggestions list means nothing is free in the window. degraded true means the connected
   * calendar could not be read and no suggestion is made. The search reads the calendar in 42-day
   * windows and is bounded; partial true with scannedThrough means it stopped early, so continue
   * from the day after scannedThrough. Read-only; book a slot with the meeting create operation.
   *
   * Operation `meetings.availability.nextSlot.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: More than one connected credential matches the calendar (reason
   *   calendar_credentials_ambiguous); reconnect the intended calendar account. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   * - `PROVIDER_ERROR`: The calendar provider refused the busy-time request. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider did not answer; busy times cannot be verified.
   *   Retry later. Recovery: `meetings.availability.get`.
   *
   * @example Next free intro call after a fully booked day
   * ```ts
   * await moreflow.meetings.availabilityNextSlotGet({
   *   meetingTypeId: "2c6e8a0b-4d1f-4b3e-a5c7-9e1f3a5b7c92",
   *   fromDate: "2026-09-16",
   *   limit: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  availabilityNextSlotGet(
    input: MeetingsContractMap["meetings.availability.nextSlot.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availability.nextSlot.get"]['output']>;

  /**
   * Delete meetings availability rule.
   *
   * Deletes the availability rule identified by availabilityRuleId; the meeting type it belonged to
   * stops offering those booking windows immediately. Calendar templates cannot be deleted while
   * they are the default or the owner's only template: choose another default or create another
   * template first. Requires scheduling management rights and always asks for confirmation because
   * the deletion cannot be undone. Returns an empty object.
   *
   * Operation `meetings.availabilityRules.delete` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The availability rule is the owner default, the only template, or used by a
   *   published meeting type. Recovery: `meetings.availabilityRules.update`.
   *
   * @example Remove an outdated availability rule
   * ```ts
   * await moreflow.meetings.availabilityRulesDelete({
   *   availabilityRuleId: "e4a1d7b9-2c63-4f8a-b5d0-9e6c3a2f1b47"
   * });
   * ```
   *
   * @example Delete an availability rule
   * ```ts
   * await moreflow.meetings.availabilityRulesDelete({
   *   availabilityRuleId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  availabilityRulesDelete(
    input: MeetingsContractMap["meetings.availabilityRules.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availabilityRules.delete"]['output']>;

  /**
   * List meetings availability rules.
   *
   * Returns one page of availability rules of the account with their timezone, weeklyWindows, and
   * dateOverrides, optionally narrowed to one meetingTypeId or ownerUserId. Whether the caller may
   * manage availability rules: meetings.capabilities.get. Use limit (1–100, default 25) and
   * nextCursor to read subsequent pages. Read-only.
   *
   * Operation `meetings.availabilityRules.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.availabilityRules.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.availabilityRules.list`.
   *
   * @example Show the booking windows of one meeting type
   * ```ts
   * await moreflow.meetings.availabilityRulesList({
   *   meetingTypeId: "b2e7c4d1-58a3-4f9e-a6c2-7d0f3e9b1c58"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  availabilityRulesList(
    input?: MeetingsContractMap["meetings.availabilityRules.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availabilityRules.list"]['output']>;

  /**
   * Update meetings availability rule.
   *
   * Stores an availability rule: the timezone, the recurring weeklyWindows (entries like { day,
   * start, end, available }; available false keeps the day closed), and optional dateOverrides for
   * specific dates. Pass exactly one of meetingTypeId (create or replace the rule for that meeting
   * type) or availabilityRuleId (create with a fresh UUID or update an existing rule). Requires
   * scheduling management rights; omitted fields on an existing rule keep their stored values.
   * metadata.default true makes the template the only default of its owner in the same write;
   * turning off the only default of an owner is refused with CONFLICT availability_default_required.
   * The first template of an owner becomes their default. Returns the stored rule.
   *
   * Operation `meetings.availabilityRules.update` (mutation, beta, contract v3).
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
   * - `CONFLICT`: Turning off the only default availability template or reusing an existing
   *   availability rule id. Recovery: `meetings.availabilityRules.list`.
   *
   * @example Allow bookings Monday to Friday, 09:00 to 17:00 Berlin time
   * ```ts
   * await moreflow.meetings.availabilityRulesUpdate({
   *   meetingTypeId: "b2e7c4d1-58a3-4f9e-a6c2-7d0f3e9b1c58",
   *   timezone: "Europe/Berlin",
   *   weeklyWindows: [
   *     {
   *       day: "monday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     },
   *     {
   *       day: "tuesday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     },
   *     {
   *       day: "wednesday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     },
   *     {
   *       day: "thursday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     },
   *     {
   *       day: "friday",
   *       start: "09:00",
   *       end: "15:00",
   *       available: true
   *     }
   *   ],
   *   dateOverrides: [
   *     {
   *       date: "2026-10-03",
   *       available: false
   *     }
   *   ]
   * });
   * ```
   *
   * @example Update an availability rule
   * ```ts
   * await moreflow.meetings.availabilityRulesUpdate({
   *   availabilityRuleId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   timezone: "Europe/Berlin",
   *   weeklyWindows: [
   *     {
   *       day: "monday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     }
   *   ],
   *   dateOverrides: [
   *     {
   *       date: "2026-10-03",
   *       available: false
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  availabilityRulesUpdate(
    input?: MeetingsContractMap["meetings.availabilityRules.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availabilityRules.update"]['output']>;

  /**
   * Get meetings booking domain.
   *
   * Returns the account allowlist of websites that may register for webinar and group meeting types.
   * An empty allowlist means only moreflow's own booking page may register. Visible to every active
   * member; updating needs an owner or admin.
   *
   * Operation `meetings.bookingDomains.get` (query, beta, contract v1).
   *
   * @example Get allowed booking domains
   * ```ts
   * await moreflow.meetings.bookingDomainsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  bookingDomainsGet(
    input?: MeetingsContractMap["meetings.bookingDomains.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.bookingDomains.get"]['output']>;

  /**
   * Update meetings booking domain.
   *
   * Replaces the account allowlist of websites that may register for webinar and group meeting
   * types. Hostnames are normalized and must be bare, fully qualified names; an invalid one fails
   * with BOOKING_DOMAIN_INVALID and lists it. At most 50 distinct hostnames are allowed
   * (BOOKING_DOMAIN_LIMIT_REACHED otherwise). Requires an owner or admin.
   *
   * Operation `meetings.bookingDomains.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `BOOKING_DOMAIN_INVALID`: One or more submitted booking domains are not bare fully qualified
   *   hostnames. Recovery: `meetings.bookingDomains.update`.
   * - `BOOKING_DOMAIN_LIMIT_REACHED`: More than the maximum allowed number of distinct booking domains
   *   were submitted. Recovery: `meetings.bookingDomains.update`.
   *
   * @example Allow an events site to register for webinars
   * ```ts
   * await moreflow.meetings.bookingDomainsUpdate({
   *   domains: [
   *     "events.acme.test"
   *   ]
   * });
   * ```
   *
   * @example Update allowed booking domains
   * ```ts
   * await moreflow.meetings.bookingDomainsUpdate({
   *   domains: [
   *     "events.acme.test"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  bookingDomainsUpdate(
    input: MeetingsContractMap["meetings.bookingDomains.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.bookingDomains.update"]['output']>;

  /**
   * List meetings calendars events.
   *
   * Returns normalized events (summary, start, end, all-day flag, transparency) of one connected
   * Google, Outlook or Apple calendar within a time window, merged across its provider calendar ids
   * and paged by cursor. Read-only; use it to see what blocks availability.
   *
   * Operation `meetings.calendars.events.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.calendars.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.calendars.events.list`.
   *
   * @example List connected calendar events
   * ```ts
   * await moreflow.meetings.calendarsEventsList({
   *   calendarId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c",
   *   providerCalendarIds: [
   *     "primary"
   *   ],
   *   startsAt: "2026-10-01T00:00:00.000Z",
   *   endsAt: "2026-10-02T00:00:00.000Z",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  calendarsEventsList(
    input: MeetingsContractMap["meetings.calendars.events.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.calendars.events.list"]['output']>;

  /**
   * Get meetings calendars health.
   *
   * Checks each selected Google, Outlook or Apple calendar against its stored connection and returns
   * a per-calendar status, with a recovery step (reconnect) for any connection that was revoked or
   * expired. Read-only; run it when bookings stop syncing.
   *
   * Operation `meetings.calendars.health.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: A connected calendar credential or provider state conflicts with the health check.
   *   Recovery: `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The calendar provider rejected the stored credentials. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_ERROR`: The calendar provider returned an unexpected error. Recovery:
   *   `meetings.calendars.health.get`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider is temporarily unavailable. Recovery:
   *   `meetings.calendars.health.get`.
   *
   * @example Check calendar connection health
   * ```ts
   * await moreflow.meetings.calendarsHealthGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  calendarsHealthGet(
    input?: MeetingsContractMap["meetings.calendars.health.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.calendars.health.get"]['output']>;

  /**
   * List meetings calendars.
   *
   * Returns the calendars configured for scheduling in the account with their owner, provider
   * connection, and booking settings. Optional ownerUserId narrows the list to calendars owned by
   * one user. Whether the caller may create or change calendars: meetings.capabilities.get.
   *
   * Operation `meetings.calendars.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("meetings.calendars.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.calendars.list`.
   *
   * @example Show the calendars a sales rep can book into
   * ```ts
   * await moreflow.meetings.calendarsList({
   *   ownerUserId: "a1d2c3b4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  calendarsList(
    input?: MeetingsContractMap["meetings.calendars.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.calendars.list"]['output']>;

  /**
   * Update meetings calendar.
   *
   * Creates a new booking calendar or updates an existing calendar display name, timezone, provider,
   * or selection flag. Stored credential references are never accepted or returned by this
   * operation. Requires scheduling management rights.
   *
   * Operation `meetings.calendars.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Update a booking calendar
   * ```ts
   * await moreflow.meetings.calendarsUpdate({
   *   calendarId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c",
   *   provider: "google",
   *   displayName: "Primary Calendar",
   *   timezone: "Europe/Berlin",
   *   selected: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  calendarsUpdate(
    input: MeetingsContractMap["meetings.calendars.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.calendars.update"]['output']>;

  /**
   * Cancel meeting.
   *
   * Sets the meeting to cancelled with the optional cancellationReason, deletes or cancels the
   * provider calendar event, records a client activity, emits webhooks, and triggers automations.
   * Guests are informed, so confirmation is always required; the only recovery is booking a new
   * meeting with meetings.create.
   *
   * Operation `meetings.cancel` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The meeting changed before cancellation could be saved. Recovery: `meetings.list`.
   *
   * @example Cancel because the client postponed the project
   * ```ts
   * await moreflow.meetings.cancel({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   cancellationReason: "Client postponed the project to Q1 2027."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  cancel(
    input: MeetingsContractMap["meetings.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.cancel"]['output']>;

  /**
   * Get meetings capabilities.
   *
   * Returns canManage (calendars, meeting types, availability) and, with meetingId of a room
   * meeting, canManageParticipants (a host or a scheduling manager).
   *
   * Operation `meetings.capabilities.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Scheduling capabilities
   * ```ts
   * await moreflow.meetings.capabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  capabilitiesGet(
    input?: MeetingsContractMap["meetings.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.capabilities.get"]['output']>;

  /**
   * Get meetings context.
   *
   * Returns a meeting briefing: the meeting itself (type, time, status, outcome), the linked CRM
   * client with contact data and pipeline status, open follow-ups, the synced calendar event, and
   * any contracts tied to the client. Use it to prepare for or debrief a single appointment.
   *
   * Operation `meetings.context.get` (query, beta, contract v3).
   *
   * @example Brief before a discovery call
   * ```ts
   * await moreflow.meetings.contextGet({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  contextGet(
    input: MeetingsContractMap["meetings.context.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.context.get"]['output']>;

  /**
   * Create meeting.
   *
   * Creates a meeting of the given meetingTypeId from startsAt to endsAt (ISO 8601; omit endsAt to
   * use the meeting type's current duration), optionally linked to a client, calendar, payment, or
   * booking reservation, and returns the stored meeting plus the post-persist effects (calendar
   * event, guest invitation, reminders, automation triggers). It contacts the calendar provider and
   * the guest, so it always requires confirmation; undo it with meetings.cancel, which cannot recall
   * invitations already delivered. A blocked client fails with CLIENT_BLOCKED (recovery
   * clients.lifecycle.blocks.delete) and a taken slot with CONFLICT reason slot_unavailable
   * (recovery meetings.availability.get).
   *
   * Operation `meetings.create` (mutation, stable, contract v1).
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
   * - `CLIENT_BLOCKED`: The requested CRM client is blocked. Recovery: `clients.list`.
   * - `CALENDAR_CONNECTION_REQUIRED`: The account has no calendar to book the meeting into. Recovery:
   *   `meetings.calendars.health.get`.
   * - `SESSION_FULL`: No seat remains at the requested group session start. Recovery:
   *   `meetings.availability.get`.
   * - `CONFLICT`: A concurrent booking claimed the requested slot. Recovery:
   *   `meetings.availability.get`.
   * - `PROVIDER_UNAVAILABLE`: Connected calendar availability cannot be verified. Recovery:
   *   `meetings.availability.get`.
   * - `PROVIDER_ERROR`: The calendar provider refused event creation. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected confirmation address is not a saved contact point of
   *   this client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen confirmation
   *   channel. Recovery: `clients.contactPoints.create`.
   *
   * @example Book a 45-minute onboarding call
   * ```ts
   * await moreflow.meetings.create({
   *   meetingTypeId: "5b8c2d4e-6f7a-4b9c-8d1e-2f3a4b5c6d7e",
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   title: "Onboarding Nordlicht Consulting GmbH",
   *   startsAt: "2026-09-16T09:00:00.000Z",
   *   endsAt: "2026-09-16T09:45:00.000Z",
   *   timezone: "Europe/Berlin",
   *   locationType: "google_meet",
   *   guestEmail: "lena.fischer@example.com",
   *   guestName: "Lena Fischer"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: MeetingsContractMap["meetings.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.create"]['output']>;

  /**
   * Create meetings event.
   *
   * Creates a meeting without a meeting type from startsAt to endsAt: no availability check, booking
   * confirmation or reminder applies. clientId and dealId link it to the CRM (a deal alone lends its
   * client; a deal of another client fails with VALIDATION_ERROR). With calendarId on a connected
   * Google or Outlook calendar the provider event is written and the optional guest invited; without
   * it no provider event is written. A client activity is recorded when the event is about a client.
   * Move it with meetings.reschedule, change its details with meetings.events.update, cancel it with
   * meetings.cancel.
   *
   * Operation `meetings.events.create` (mutation, beta, contract v1).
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
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.lifecycle.blocks.delete`.
   * - `PROVIDER_ERROR`: The calendar provider refused the event; nothing was stored. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   *
   * @example Log an on-site visit about a deal
   * ```ts
   * await moreflow.meetings.eventsCreate({
   *   title: "Site visit Nordlicht",
   *   startsAt: "2026-09-16T09:00:00.000Z",
   *   endsAt: "2026-09-16T10:00:00.000Z",
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   dealId: "9e8d7c6b-5a4f-4e3d-8c2b-1a0f9e8d7c6b",
   *   location: "Hafenstraße 12, Hamburg"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eventsCreate(
    input: MeetingsContractMap["meetings.events.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.events.create"]['output']>;

  /**
   * Update meetings event.
   *
   * Updates the given fields of a meeting created with meetings.events.create: omitted fields keep
   * their value and null clears an optional one. A deal of another client than the event fails with
   * VALIDATION_ERROR. The provider calendar event is re-synced; when the provider refuses, the
   * change stays stored and PROVIDER_ERROR names the calendar. Booked meetings and rooms are refused
   * with INVALID_STATE. Move times with meetings.reschedule, cancel with meetings.cancel.
   *
   * Operation `meetings.events.update` (mutation, beta, contract v1).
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
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.lifecycle.blocks.delete`.
   * - `PROVIDER_ERROR`: The calendar provider refused the event update; the change is stored and the
   *   next change retries. Recovery: `meetings.calendars.list`.
   *
   * @example Link the event to a deal
   * ```ts
   * await moreflow.meetings.eventsUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   dealId: "9e8d7c6b-5a4f-4e3d-8c2b-1a0f9e8d7c6b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eventsUpdate(
    input: MeetingsContractMap["meetings.events.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.events.update"]['output']>;

  /**
   * Get meeting.
   *
   * Returns one stored meeting (title, status, start and end time, timezone, location, guest, and
   * linked client/calendar/meeting type). Fails with NOT_FOUND when the meeting does not exist in
   * the account. Read-only.
   *
   * Operation `meetings.get` (query, beta, contract v2).
   *
   * @example Read a meeting
   * ```ts
   * await moreflow.meetings.get({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: MeetingsContractMap["meetings.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.get"]['output']>;

  /**
   * Create meetings group sessions attendance import.
   *
   * Reads the participants of the session meeting through its calendar provider (the Google Meet
   * conference records of a Google calendar session or the Teams attendance report of the join link
   * of an Outlook calendar session) and matches them to the attendees: by e-mail address first, then
   * by a unique normalized name. The connected host is never an attendee. Only a matched attendee is
   * proposed attended (or no_show when the provider reports too little time); an attendee without a
   * match is outcome unmatched and stays unmarked, because a missing report entry does not prove
   * absence. Participants that match nobody are listed in unmatchedParticipants. With apply omitted
   * or false the call only previews. With apply=true the proposals are recorded through the same
   * path as meetings.attendance.update, but only for matched attendees with no mark yet; marked
   * attendees are reported as skipped_marked and never overwritten. Fails with INVALID_STATE
   * session_not_ended before the session ends, UNSUPPORTED_PROVIDER for sessions without a Google or
   * Outlook calendar (mark attendance manually with meetings.attendance.update), NO_MEETING_LINK
   * when the session has no link, NOT_CONNECTED when the calendar connection is missing (recovery:
   * connect it), MISSING_SCOPES while the connection lacks the provider attendance access (for
   * Google sessions the calendar owner reconnects to grant attendance access, while other schedulers
   * mark attendance manually; for Teams sessions mark attendance manually with
   * meetings.attendance.update because its calendar connection does not request attendance access),
   * and PROVIDER_ERROR with reason provider_forbidden when the provider refuses the read for a
   * reason other than a missing scope (for example, the connected account is not the meeting
   * organiser). Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.attendanceImports.create` (mutation, beta, contract v2).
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
   * - `MISSING_SCOPES`: The calendar connection lacks provider attendance-read scopes. Recovery:
   *   `operations.discovery.get`.
   * - `NO_MEETING_LINK`: The group session has no provider meeting link. Recovery:
   *   `operations.discovery.get`.
   * - `NOT_CONNECTED`: The calendar connection for the session is missing. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The calendar provider refused or failed the attendance read. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider attendance service is temporarily unavailable.
   *   Recovery: `operations.discovery.get`.
   * - `UNSUPPORTED_PROVIDER`: The session does not use a supported Google Meet or Teams calendar
   *   provider. Recovery: `operations.discovery.get`.
   *
   * @example Preview the attendance of an ended webinar
   * ```ts
   * await moreflow.meetings.groupSessionsAttendanceImportsCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b"
   * });
   * ```
   *
   * @example Record the attendance of an ended webinar
   * ```ts
   * await moreflow.meetings.groupSessionsAttendanceImportsCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   apply: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsAttendanceImportsCreate(
    input: MeetingsContractMap["meetings.groupSessions.attendanceImports.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.attendanceImports.create"]['output']>;

  /**
   * Create meetings group sessions attendee notification.
   *
   * Sends one plain-text email per attendee of a group session, for example when the join link
   * changed, the session starts soon, or the recording is available. audience selects all attendees
   * with a seat (default), only attended ones, or only no-shows. Attendees without an email address
   * are reported as skipped_no_email. Each attendee appears once even when several bookings share an
   * email. Each email is individually addressed; no attendee sees another address. Returns sent and
   * a per-attendee status without email addresses. Idempotent: calling again with the same
   * Idempotency-Key header (or the same subject, body and audience when omitted) does not send the
   * email again to the same attendee. Fails with RECIPIENT_LIMIT_EXCEEDED above 500 recipients,
   * VALIDATION_ERROR no_recipients when the audience is empty, and FORBIDDEN without scheduling
   * management rights. Limited to 10 calls per session per hour (RATE_LIMIT with retryAfterSeconds).
   *
   * Operation `meetings.groupSessions.attendeeNotifications.create` (mutation, beta, contract v2).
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
   * - `PROVIDER_UNAVAILABLE`: Email delivery is not configured. Recovery: `operations.discovery.get`.
   * - `RECIPIENT_LIMIT_EXCEEDED`: The selected audience exceeds 500 recipients. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Tell attendees the join link changed
   * ```ts
   * await moreflow.meetings.groupSessionsAttendeeNotificationsCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   subject: "Neuer Zugangslink zum Webinar",
   *   body: "Der Zugangslink zum Webinar hat sich geändert. Den neuen Link finden Sie unten.",
   *   audience: "all"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsAttendeeNotificationsCreate(
    input: MeetingsContractMap["meetings.groupSessions.attendeeNotifications.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.attendeeNotifications.create"]['output']>;

  /**
   * Create meetings group sessions attendee removal.
   *
   * Host moderation: requires scheduling management rights on the webinar meeting type. Marks the
   * seat removed (removedAt) and revokes its webinar tickets in one write; a running live room
   * disconnects the seat through the provider. From then on the guest join flow refuses the seat
   * with SEAT_REMOVED and its later session calls with TICKET_INVALID. The booking itself (payment,
   * calendar) is unchanged; meetings.cancel cancels it. Removing a removed seat keeps the first
   * removedAt (changed false) and disconnects it again. Find seats with
   * meetings.groupSessions.engagement.list. Refused: NOT_FOUND (session or seat of another session
   * or account), FORBIDDEN.
   *
   * Operation `meetings.groupSessions.attendeeRemovals.create` (mutation, beta, contract v2).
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
   * - `MEETING_TYPE_NOT_FOUND`: The webinar meeting type of the session does not exist or is not
   *   visible. Recovery: `operations.discovery.get`.
   *
   * @example Remove a disruptive viewer
   * ```ts
   * await moreflow.meetings.groupSessionsAttendeeRemovalsCreate({
   *   groupSessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsAttendeeRemovalsCreate(
    input: MeetingsContractMap["meetings.groupSessions.attendeeRemovals.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.attendeeRemovals.create"]['output']>;

  /**
   * Create meetings group sessions cancellation.
   *
   * Cancels the session for all attendees: the session is closed for new bookings at once, every
   * attendee meeting that can still be cancelled is cancelled (one cancellation e-mail with .ics
   * CANCEL each), and the organiser calendar event is removed once every attendee was cancelled.
   * Attendees that are completed or no-show are left as they are. A session that has started or
   * ended, or that is not scheduled, is refused with INVALID_STATE (reason session_started,
   * session_ended or session_not_scheduled). The result lists cancelledAttendeeIds (attendees this
   * call cancelled or whose cancellation e-mail it sent again), failedAttendees (each with code and
   * message), organiserEventCancelled, and paidAttendees: payments are never refunded here, so
   * refund them through the payment rules. Call the operation again with the same sessionId to
   * finish failedAttendees and to re-send the cancellation e-mail after a crash; each attendee gets
   * it once, because the e-mail key is stable per meeting. alreadyCancelled is true when an earlier
   * call already cancelled the session. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.cancellations.create` (mutation, beta, contract v2).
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
   * @example Cancel a webinar because the speaker is ill
   * ```ts
   * await moreflow.meetings.groupSessionsCancellationsCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   cancellationReason: "Der Referent ist erkrankt. Wir melden uns mit einem neuen Termin."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsCancellationsCreate(
    input: MeetingsContractMap["meetings.groupSessions.cancellations.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.cancellations.create"]['output']>;

  /**
   * List meetings group sessions client engagement.
   *
   * Read-only; any active member of the account may read it. Lists the webinar seats linked to the
   * client (meeting.clientId), newest session first, paged with limit (max 100) and nextCursor. A
   * seat registered by guest e-mail alone, without a linked client, is not listed. Each item has the
   * webinar title (its meeting type name), the session start and end (the session is authoritative),
   * and the seat status; a cancelled seat is listed with status cancelled. engagement has the same
   * summary as meetings.groupSessions.engagement.list (watch time, ratio, milestones, chat, offer
   * clicks and purchases, join clicks) and is null unless the caller has scheduling management
   * rights (canManage of meetings.capabilities.get) and the webinar meeting type is visible to the
   * caller. Seats of other accounts are never listed. Fails with NOT_FOUND (reason client_not_found,
   * recovery clients.list) when the client does not exist, is deleted, or belongs to another
   * account. For one webinar's attendees use meetings.groupSessions.engagement.list. The account
   * comes from the authenticated tenant.
   *
   * Operation `meetings.groupSessions.clientEngagement.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("meetings.groupSessions.clientEngagement.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.clientEngagement.list`.
   *
   * @example List a client’s webinar seats
   * ```ts
   * await moreflow.meetings.groupSessionsClientEngagementList({
   *   clientId: "30000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsClientEngagementList(
    input: MeetingsContractMap["meetings.groupSessions.clientEngagement.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.clientEngagement.list"]['output']>;

  /**
   * Create meetings group session.
   *
   * Creates a session of a group meeting type at startsAt (UTC, in the future, on a whole minute).
   * The session ends after the meeting type duration. Optional capacity overrides the meeting type
   * seats for this session only; title and description are shown on the public booking page. The
   * organiser event is written to the meeting type calendar immediately, so the join link exists
   * before the first registration. Without a calendar the session is stored without an event. Fails
   * with CONFLICT session_exists when a scheduled session already starts then (use
   * meetings.groupSessions.update), and with CONFLICT slot_unavailable when it overlaps another
   * session of the type. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: A scheduled session already starts at or overlaps startsAt. Recovery:
   *   `operations.discovery.get`.
   * - `WEBINAR_LIMIT_EXCEEDED`: The requested capacity or session duration exceeds the account webinar
   *   plan limits. Recovery: `operations.discovery.get`.
   *
   * @example Schedule a webinar on a specific date with 50 seats
   * ```ts
   * await moreflow.meetings.groupSessionsCreate({
   *   meetingTypeId: "b2e7c4d1-58a3-4f9e-a6c2-7d0f3e9b1c58",
   *   startsAt: "2026-11-05T17:00:00.000Z",
   *   capacity: 50,
   *   title: "Steuern für Selbstständige",
   *   description: "Fragerunde zum Jahresabschluss."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsCreate(
    input: MeetingsContractMap["meetings.groupSessions.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.create"]['output']>;

  /**
   * Delete meetings group session.
   *
   * Deletes one group session. A session that still holds seats is refused with CONFLICT
   * session_has_registrations; its recovery is meetings.groupSessions.cancellations.create, which
   * cancels the attendees. Otherwise the session row is removed first and then its organiser
   * calendar event is cancelled; if that provider cancel fails the provider error is returned, and
   * the event must then be removed in the calendar. Requires scheduling management rights and always
   * asks for confirmation. Returns { deleted: true, sessionId }.
   *
   * Operation `meetings.groupSessions.delete` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The session still holds active registrations; cancel it first. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Delete a webinar that was scheduled by mistake
   * ```ts
   * await moreflow.meetings.groupSessionsDelete({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsDelete(
    input: MeetingsContractMap["meetings.groupSessions.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.delete"]['output']>;

  /**
   * Get meetings group sessions engagement.
   *
   * Read-only; requires scheduling management rights on the webinar meeting type. Returns the same
   * attendee fields as meetings.groupSessions.engagement.list plus the seat's watch segments ordered
   * by startedAt. Segments are raw: an open segment has endedAt null, and a recorded segment carries
   * the media span it covered. pollAnswers lists the polls the seat answered, with the chosen option
   * labels. Fails with NOT_FOUND when the seat is not a seat of this session or the session belongs
   * to another account.
   *
   * Operation `meetings.groupSessions.engagement.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The webinar meeting type of the session does not exist or is not
   *   visible. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.engagement.get`.
   *
   * @example Engagement of one attendee
   * ```ts
   * await moreflow.meetings.groupSessionsEngagementGet({
   *   groupSessionId: "4a8e2c6f-1b3d-4f9a-8c7e-2d5b0f6a9c31",
   *   meetingId: "8e1b5d9f-2c4a-4b7e-9d3f-6a0c2e8b5f14"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsEngagementGet(
    input: MeetingsContractMap["meetings.groupSessions.engagement.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.engagement.get"]['output']>;

  /**
   * List meetings group sessions engagement.
   *
   * Read-only; requires scheduling management rights on the webinar meeting type. Lists every seat
   * of the session, cancelled seats included with their status (they are not counted in totals).
   * Seats with no watching yet show zeros and null times. watchedSeconds is live wall-clock time
   * plus distinct recorded media seconds; watchedRatio divides it by the session length (or the
   * video length for premieres and replays), capped at 1. Fails with NOT_FOUND for a session of
   * another account. For the session header and the totals over its registered seats use
   * meetings.groupSessions.engagement.summary.get; for one attendee with raw segments use
   * meetings.groupSessions.engagement.get.
   *
   * Operation `meetings.groupSessions.engagement.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.groupSessions.engagement.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The webinar meeting type of the session does not exist or is not
   *   visible. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.engagement.list`.
   *
   * @example Attendee engagement of a webinar
   * ```ts
   * await moreflow.meetings.groupSessionsEngagementList({
   *   groupSessionId: "4a8e2c6f-1b3d-4f9a-8c7e-2d5b0f6a9c31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsEngagementList(
    input: MeetingsContractMap["meetings.groupSessions.engagement.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.engagement.list"]['output']>;

  /**
   * Get meetings group sessions engagement summary.
   *
   * Read-only; requires scheduling management rights on the webinar meeting type. Returns the
   * session (startsAt, endsAt, status, delivery) and totals over its registered seats: registered
   * (seats not cancelled), joined (registered seats with a watch segment), averageWatchedRatio (mean
   * watchedRatio over registered seats, a seat that never joined counts as 0; the same definition as
   * meetings.groupSessions.funnel.get). Fails with NOT_FOUND for a session of another account. The
   * per-seat rows are meetings.groupSessions.engagement.list.
   *
   * Operation `meetings.groupSessions.engagement.summary.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The webinar meeting type of the session does not exist or is not
   *   visible. Recovery: `operations.discovery.get`.
   *
   * @example Engagement totals of a webinar
   * ```ts
   * await moreflow.meetings.groupSessionsEngagementSummaryGet({
   *   groupSessionId: "4a8e2c6f-1b3d-4f9a-8c7e-2d5b0f6a9c31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsEngagementSummaryGet(
    input: MeetingsContractMap["meetings.groupSessions.engagement.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.engagement.summary.get"]['output']>;

  /**
   * Get meetings group sessions funnel.
   *
   * Read-only. Covers the group sessions that start in [fromAt, toAt) (at most 92 days; optionally
   * one meetingTypeId or one sessionId) and counts every attendee meeting of each session.
   * registrations: all attendee meetings, cancelled included. cancellations: attendee meetings with
   * status cancelled. active: attendee meetings holding a seat (not cancelled). attended: active
   * attendees with status completed. noShow: active attendees with status no_show. unmarked: active
   * minus attended minus noShow. Conversion is counted per distinct client among the active
   * attendees of a session (a client is counted once per session). An attendee is linked to a client
   * by clientId, or, for a guest without clientId, by the guest email when exactly one CRM client
   * owns that email. Each conversion fact must fall within [session.startsAt, session.startsAt +
   * conversionWindowDays] (both ends inclusive; conversionWindowDays 1 to 365, default 30).
   * becameClient: the client's lifecycle status is a client-stage status (contract_sent,
   * contract_viewed, contract_signed, payment_reminder_sent, or paid) and the client record last
   * changed within the window. Public booking creates the client as appointment_scheduled, so a
   * registrant alone never counts; the client record keeps only its last update time, which
   * approximates when the status was reached. gotDeal: a CRM deal of the client was created in the
   * window. paid: a succeeded payment of the client was received in the window (receivedAt, else
   * createdAt), excluding booking payments of any group session (the payment of a group seat, or a
   * payment linked to a group seat). converted: gotDeal or paid, or a contract of the client with
   * signedAt in the window. offerClicked: distinct active seats with a first click on an offer shown
   * in the webinar. offerPurchased: distinct active seats whose checkout for such an offer was paid;
   * a payment of a group seat never counts. Neither uses the conversion window. attendeeClients:
   * distinct clients among the active seats; conversionRate: converted divided by attendeeClients
   * (null without attendee clients). delivery (session and meeting type rows): external_link,
   * live_room or premiere, from the meeting type. averageWatchedRatio: mean watched ratio over the
   * active seats (a seat without watch time counts as 0), hosted sessions only (live_room,
   * premiere); null for external_link. joinClicked: distinct active seats with a join click on the
   * external webinar link, external_link sessions only; null for hosted sessions. Neither
   * averageWatchedRatio nor joinClicked uses the conversion window. meetingTypes sum the counts of
   * their sessions; totals sum all sessions, so a client who attended two sessions is counted in
   * both. Totals and meeting types weight averageWatchedRatio by seat (the watch ratios of all
   * hosted active seats, averaged once) and sum joinClicked over external_link sessions; a group
   * with no hosted (or no external_link) session reports null. Fails with VALIDATION_ERROR when to
   * is not after from, the range exceeds 92 days, more than 200 sessions match (narrow from/to), or
   * more than 2000 distinct clients are involved. capabilities.canManage tells whether the caller
   * may change scheduling settings. Returns empty lists and zero totals when no session matches.
   *
   * Operation `meetings.groupSessions.funnel.get` (query, beta, contract v2).
   *
   * @example Webinar funnel for the last month, 30-day window
   * ```ts
   * await moreflow.meetings.groupSessionsFunnelGet({
   *   fromAt: "2026-09-01T00:00:00.000Z",
   *   toAt: "2026-10-01T00:00:00.000Z",
   *   conversionWindowDays: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsFunnelGet(
    input: MeetingsContractMap["meetings.groupSessions.funnel.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.funnel.get"]['output']>;

  /**
   * Get meetings group session.
   *
   * Returns one group session in the same shape as meetings.groupSessions.list plus its attendees:
   * every attendee meeting that is not cancelled, ordered by name, with meetingId, name, email,
   * clientId, paymentStatus (when the booking has a payment), bookingStatus, and attendance
   * (attended, no_show, or unmarked). Mark an attendee with meetings.attendance.update using the
   * attendee meetingId. Fails with NOT_FOUND for a session of another account.
   *
   * Operation `meetings.groupSessions.get` (query, beta, contract v2).
   *
   * @example Attendees of one webinar
   * ```ts
   * await moreflow.meetings.groupSessionsGet({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsGet(
    input: MeetingsContractMap["meetings.groupSessions.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.get"]['output']>;

  /**
   * List meetings group sessions.
   *
   * Returns the group sessions that start in [fromAt, toAt) (at most 92 days), optionally narrowed
   * to one group meeting type. Each session reports capacity, booked seats (cancelled attendees
   * excluded), seatsRemaining, attendedCount, noShowCount, its status, and meetingLink when the
   * organiser event exists. canMove, canCancel and canDelete tell which whole-session actions the
   * caller may take now (the same gates the mutations apply; a started or ended session cannot be
   * moved or cancelled). Cancelled sessions are listed only while they still hold attendees.
   * capabilities.canManage tells whether the caller may change scheduling settings.
   * capabilities.canMarkAttendance tells whether the caller may mark attendance (any active member,
   * matching meetings.attendance.update). Read-only; mark attendance per attendee with
   * meetings.attendance.set.
   *
   * Operation `meetings.groupSessions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.groupSessions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.list`.
   *
   * @example Webinars of the next two weeks
   * ```ts
   * await moreflow.meetings.groupSessionsList({
   *   fromAt: "2026-10-12T00:00:00.000Z",
   *   toAt: "2026-10-26T00:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsList(
    input: MeetingsContractMap["meetings.groupSessions.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.list"]['output']>;

  /**
   * Create meetings group sessions move.
   *
   * Moves the session and all its attendees to startsAt (UTC, in the future, on a whole minute); the
   * end follows the meeting type duration. The session row and the attendee meetings still at the
   * old start change in one transaction, so a seat is never counted twice or not at all. A session
   * that has started or ended cannot be moved: INVALID_STATE (reason session_started or
   * session_ended). The new start must be free: CONFLICT target_occupied when another session of the
   * type starts there or overlaps it, or when seats are held there by someone outside the session;
   * CONFLICT target_full when the attendees do not fit; CONFLICT pending_checkouts (retryable) while
   * a guest checkout still holds a seat at the current start (waitlist offers do not count);
   * VALIDATION_ERROR start_in_past; INVALID_STATE for a cancelled session. The organiser event moves
   * to the new start (or is recreated there when the calendar cannot update events). Each moved
   * attendee gets one reschedule e-mail with an updated .ics. Notifications after the move are
   * logged on failure and never undo it. The waitlist follows the session to its new start. The
   * result lists movedAttendeeIds and organiserEventMoved. Attendees already at the new start are
   * not moved again. Calling the operation again at the current start of the session re-sends the
   * reschedule e-mail to the attendees the earlier move left there and lists them in
   * movedAttendeeIds; the e-mail key is stable per attendee and update, so each attendee gets it
   * once. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.moves.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The target time is occupied, lacks capacity, or active checkouts hold seats.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Move a webinar one week later
   * ```ts
   * await moreflow.meetings.groupSessionsMovesCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   startsAt: "2026-11-12T17:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsMovesCreate(
    input: MeetingsContractMap["meetings.groupSessions.moves.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.moves.create"]['output']>;

  /**
   * Update meetings group session.
   *
   * Updates one group session: capacity (seats for this session only; null returns to the meeting
   * type seats), title and description (null clears them). Fields that are omitted stay as they are.
   * A capacity below the seats already held at that start, or (on null) below the meeting type
   * seats, is refused with CONFLICT capacity_below_booked, whose details give booked and requested.
   * A cancelled session cannot be changed (INVALID_STATE). A session that a booking created (not
   * scheduled by the host) loses its seat override, title and description when a later booking
   * reopens it after it emptied; the host sets them again after that. Requires scheduling management
   * rights. Returns the session summary.
   *
   * Operation `meetings.groupSessions.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The requested capacity is below the number of already booked seats. Recovery:
   *   `operations.discovery.get`.
   * - `WEBINAR_LIMIT_EXCEEDED`: The requested capacity exceeds the account webinar room-size limit.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Raise the seats of one webinar to 80
   * ```ts
   * await moreflow.meetings.groupSessionsUpdate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   capacity: 80
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsUpdate(
    input: MeetingsContractMap["meetings.groupSessions.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.update"]['output']>;

  /**
   * Create meetings group sessions waitlist entry.
   *
   * Adds a CRM client (clientId) or a free-text guest (guestName with guestEmail) to the waitlist of
   * one group session. Exactly one of the two forms is required. position is 1-based among the
   * active entries (it inserts before the entry there); omitted, the guest joins the tail. The
   * session must be scheduled, not started and before its waitlist cut-off (INVALID_STATE with
   * reason session_cancelled, session_started or cutoff_passed). A guest whose e-mail already holds
   * an active place gets CONFLICT with existingEntryId. While the session still has free seats the
   * call fails with INVALID_STATE reason seats_available and recovery to meetings.create. The
   * waitlist switch and its limit do not apply to host adds. A client without an e-mail address gets
   * VALIDATION_ERROR with recovery to clients.update. A waitlist e-mail with the leave link is sent
   * after the entry is stored. The CRM is not changed. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.waitlistEntries.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The guest e-mail already holds an active place on this waitlist. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Add a CRM client at the tail of a full webinar
   * ```ts
   * await moreflow.meetings.groupSessionsWaitlistEntriesCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   clientId: "5a7c9e1b-3d2f-4a6b-8c0d-1e3f5a7b9c2d",
   *   language: "de"
   * });
   * ```
   *
   * @example Add a free-text guest at the second place
   * ```ts
   * await moreflow.meetings.groupSessionsWaitlistEntriesCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   guestName: "Lena Berger",
   *   guestEmail: "lena@example.test",
   *   language: "en",
   *   position: 2
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsWaitlistEntriesCreate(
    input: MeetingsContractMap["meetings.groupSessions.waitlistEntries.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.create"]['output']>;

  /**
   * Delete meetings group sessions waitlist entry.
   *
   * Removes a waiting or offered entry from the waitlist of one group session: it closes as left
   * with closedReason removed_by_host, and a seat offer held for it is released so the next guest in
   * line gets it. notifyGuest (default true) e-mails the guest that they were removed. Returns the
   * removed entry and the active queue after the change. Fails with NOT_FOUND for an entry of
   * another account or an unknown entry, and INVALID_STATE reason entry_inactive (with
   * details.status) for an entry that already left, was promoted or expired. Requires scheduling
   * management rights.
   *
   * Operation `meetings.groupSessions.waitlistEntries.delete` (mutation, beta, contract v2).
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
   * @example Remove a waiting guest and tell them
   * ```ts
   * await moreflow.meetings.groupSessionsWaitlistEntriesDelete({
   *   entryId: "9d2e4f6a-8b0c-4d2e-9f1a-3b5c7d9e1f2a"
   * });
   * ```
   *
   * @example Remove a guest without an e-mail
   * ```ts
   * await moreflow.meetings.groupSessionsWaitlistEntriesDelete({
   *   entryId: "9d2e4f6a-8b0c-4d2e-9f1a-3b5c7d9e1f2a",
   *   notifyGuest: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsWaitlistEntriesDelete(
    input: MeetingsContractMap["meetings.groupSessions.waitlistEntries.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.delete"]['output']>;

  /**
   * List meetings group sessions waitlist entries.
   *
   * Returns the waitlist of one group session. Active entries come first in queue order with a
   * 1-based position, the guest name and email, language, status (waiting or offered),
   * offerExpiresAt for offers, and joinedAt. With includeClosed the promoted, expired and left
   * entries follow with position null, meetingId when a booking was made, and closedReason saying
   * why an entry closed (left, offer_expired, promotion_failed, session_cancelled, session_started,
   * disabled, limit_lowered or cutoff_passed). capabilities.canManage tells whether the caller may
   * change scheduling settings (the same gate meetings.groupSessions.list reports). Fails with
   * NOT_FOUND for a session of another account.
   *
   * Operation `meetings.groupSessions.waitlistEntries.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.groupSessions.waitlistEntries.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.waitlistEntries.list`.
   *
   * @example Active waitlist of one webinar
   * ```ts
   * await moreflow.meetings.groupSessionsWaitlistEntriesList({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsWaitlistEntriesList(
    input: MeetingsContractMap["meetings.groupSessions.waitlistEntries.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.list"]['output']>;

  /**
   * Update meetings group sessions waitlist entries position.
   *
   * Moves an active (waiting or offered) entry directly before (beforeEntryId) or after
   * (afterEntryId) another active entry of the same session. Exactly one anchor is required. Returns
   * the active queue after the move in order, with 1-based positions, so the result can be shown as
   * it is. Fails with NOT_FOUND for an entry or anchor of another account or session, INVALID_STATE
   * reason entry_inactive when the moved guest has already left, was promoted or expired, and
   * INVALID_STATE reason offer_open when an offered guest would end up behind a waiting guest while
   * its offer is open. Sends no e-mail. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.waitlistEntries.position.update` (mutation, beta, contract
   * v2).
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
   * @example Move a guest to the front of the queue
   * ```ts
   * await moreflow.meetings.groupSessionsWaitlistEntriesPositionUpdate({
   *   entryId: "9d2e4f6a-8b0c-4d2e-9f1a-3b5c7d9e1f2a",
   *   beforeEntryId: "1f3a5c7e-9b1d-4f3a-8c5e-7a9b1d3f5c7e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsWaitlistEntriesPositionUpdate(
    input: MeetingsContractMap["meetings.groupSessions.waitlistEntries.position.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.position.update"]['output']>;

  /**
   * Create meetings group sessions waitlist seat offer.
   *
   * Gives one waiting guest of a group session the next free seat, out of queue order. A free
   * meeting type books the guest at once (the booking e-mail follows) and returns outcome booked
   * with meetingId. A paid meeting type holds the seat for the guest for 60 minutes, never past the
   * session start, and e-mails the offer: outcome offered with offerExpiresAt. Fails with CONFLICT
   * reason no_free_seat (recovery meetings.groupSessions.update to raise the capacity) when the
   * session is full, INVALID_STATE reason entry_not_waiting (with details.status) for an entry that
   * is offered, promoted, expired or left, INVALID_STATE reason cutoff_passed when the waitlist
   * cut-off has passed, and INVALID_STATE reason session_not_open when the session is cancelled or
   * has started. A booking that fails returns the booking error. Requires scheduling management
   * rights.
   *
   * Operation `meetings.groupSessions.waitlistSeatOffers.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The session has no free seat to offer. Recovery: `operations.discovery.get`.
   *
   * @example Offer a seat to a waiting guest of a paid webinar
   * ```ts
   * await moreflow.meetings.groupSessionsWaitlistSeatOffersCreate({
   *   entryId: "9d2e4f6a-8b0c-4d2e-9f1a-3b5c7d9e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  groupSessionsWaitlistSeatOffersCreate(
    input: MeetingsContractMap["meetings.groupSessions.waitlistSeatOffers.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistSeatOffers.create"]['output']>;

  /**
   * List meetings.
   *
   * Returns a page of meetings with their status, start and end time, meeting type, client, and
   * calendar, plus the total match count (taken with the first page; cursor pages repeat it). Narrow
   * by startsStartAt (inclusive) and startsEndAt (exclusive) on the start time (add endsStartAt for
   * meetings overlapping a calendar window), one status (or excludeStatus), clientId, hostUserId
   * (calendar owner), calendarId, or meetingTypeId; order with orderBy startsAt asc or startsAt desc
   * and page with cursor.
   *
   * Operation `meetings.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("meetings.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.list`.
   *
   * @example Upcoming scheduled meetings this week
   * ```ts
   * await moreflow.meetings.list({
   *   startsStartAt: "2026-09-14T00:00:00.000Z",
   *   startsEndAt: "2026-09-20T23:59:59.000Z",
   *   status: "scheduled",
   *   orderBy: "startsAt asc",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: MeetingsContractMap["meetings.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.list"]['output']>;

  /**
   * Get meetings member settings.
   *
   * flowAutoJoin: Flow joins the member's meetings without a meeting type (meetings.rooms.create)
   * automatically when the first member enters. Off until the member turns it on. Typed meetings
   * follow their meeting type instead.
   *
   * Operation `meetings.memberSettings.get` (query, beta, contract v1).
   *
   * @example Does Flow join my meetings
   * ```ts
   * await moreflow.meetings.memberSettingsGet({});
   * ```
   *
   * @example Get member meeting settings
   * ```ts
   * await moreflow.meetings.memberSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  memberSettingsGet(
    input?: MeetingsContractMap["meetings.memberSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.memberSettings.get"]['output']>;

  /**
   * Update meetings member settings.
   *
   * flowAutoJoin true: Flow joins the member's meetings without a meeting type automatically on the
   * first member entry (joins then need aiNoticeAccepted; the wallet and Flow consent rules apply).
   * Only the member's own settings change. Returns the stored settings.
   *
   * Operation `meetings.memberSettings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Let Flow join my meetings
   * ```ts
   * await moreflow.meetings.memberSettingsUpdate({
   *   flowAutoJoin: true
   * });
   * ```
   *
   * @example Update member meeting settings
   * ```ts
   * await moreflow.meetings.memberSettingsUpdate({
   *   flowAutoJoin: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  memberSettingsUpdate(
    input: MeetingsContractMap["meetings.memberSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.memberSettings.update"]['output']>;

  /**
   * Create meetings participant.
   *
   * kind member adds a user of the account (role participant by default, or host); they enter via
   * the room host page in the moreflow web app and appear as attendees of the organizer's calendar
   * event when the meeting has one. A member added by someone else is notified in-app, and by e-mail
   * unless the organizer's calendar event already invites them. kind external adds a person by
   * e-mail and/or name, optionally linked to a CRM client (name and e-mail default from the client);
   * the response carries their personal joinUrl once for opening the guest room link. delivery link
   * (default) e-mails nothing; delivery email also sends them an invitation with the link and a
   * calendar file (invitationEmail reports the outcome), and later reschedules and cancellations
   * reach them by e-mail too. A member or e-mail that already takes part returns the existing
   * participant with created false and no link; with delivery email an invited external participant
   * is sent a new link instead (the previous one stops working). Host or scheduling manager only.
   * Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN, INVALID_STATE for a cancelled meeting or a
   * user who is not an active member, VALIDATION_ERROR for delivery email without an address.
   *
   * Operation `meetings.participants.create` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `PROVIDER_ERROR`: The participant change is saved, but the connected calendar refused the event
   *   update. Recovery: `meetings.calendars.list`.
   *
   * @example Invite a partner
   * ```ts
   * await moreflow.meetings.participantsCreate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   kind: "external",
   *   email: "lena.fischer@example.com",
   *   displayName: "Lena Fischer",
   *   delivery: "email"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  participantsCreate(
    input: MeetingsContractMap["meetings.participants.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.create"]['output']>;

  /**
   * Delete meetings participant.
   *
   * Marks the participant removed (returned with removedAt): their personal link answers
   * INVITE_REVOKED, their room tickets are revoked and a running room disconnects them. An invited
   * external participant with an e-mail address gets a withdrawal e-mail whose calendar file removes
   * the meeting; a member leaves the attendees of the organizer's calendar event and, when someone
   * else removed them, is notified in-app, and by e-mail unless that calendar event already tells
   * them. Removing a removed participant changes nothing. The booking guest cannot be removed
   * (BOOKING_GUEST_NOT_REMOVABLE, recovery meetings.cancel), nor the only host (LAST_HOST). Host or
   * scheduling manager only. Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.participants.delete` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LAST_HOST`: The participant is the only host of the meeting. Recovery:
   *   `meetings.participants.update`.
   * - `BOOKING_GUEST_NOT_REMOVABLE`: The participant is the guest of the booking; cancel the meeting
   *   instead. Recovery: `meetings.cancel`.
   * - `PROVIDER_ERROR`: The participant change is saved, but the connected calendar refused the event
   *   update. Recovery: `meetings.calendars.list`.
   *
   * @example Remove an invitee
   * ```ts
   * await moreflow.meetings.participantsDelete({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   participantId: "3b5d7f9a-1c2e-4a4b-8c6d-8e0f2a4b6c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  participantsDelete(
    input: MeetingsContractMap["meetings.participants.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.delete"]['output']>;

  /**
   * List meetings participants.
   *
   * Returns every participant of the meeting (hosts first): members with their userId, external
   * invitees with e-mail and name, each with role, origin and live room presence. Removed
   * participants only with includeRemoved. meetings.capabilities.get with meetingId tells whether
   * the caller may change them (a host or a scheduling manager). Personal links are never listed;
   * meetings.participants.rotateLink issues a new one. Refused: NOT_FOUND, MEETING_NOT_A_ROOM.
   *
   * Operation `meetings.participants.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.participants.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.participants.list`.
   *
   * @example Who is in the weekly sync
   * ```ts
   * await moreflow.meetings.participantsList({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  participantsList(
    input: MeetingsContractMap["meetings.participants.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.list"]['output']>;

  /**
   * Rotate meetings participant link.
   *
   * Mints a new link for an external participant and returns it once as joinUrl. The previous link
   * no longer resolves (NOT_FOUND), its room tickets are revoked and a running room disconnects the
   * participant. For the booking guest, the booking confirmation link answers INVITE_REVOKED in the
   * room (the manage link keeps working). Members have no link (VALIDATION_ERROR). Host or
   * scheduling manager only. Refused: NOT_FOUND (also for a removed participant),
   * MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.participants.rotateLink` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Replace a forwarded link
   * ```ts
   * await moreflow.meetings.participantsRotateLink({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   participantId: "3b5d7f9a-1c2e-4a4b-8c6d-8e0f2a4b6c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  participantsRotateLink(
    input: MeetingsContractMap["meetings.participants.rotateLink"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.rotateLink"]['output']>;

  /**
   * Update meetings participant.
   *
   * Sets role host or participant. Only members can host (VALIDATION_ERROR for an external
   * participant). Demoting the only host fails with LAST_HOST (recovery: make another member host
   * first). Takes effect at the participant's next join; demoting a host also ends their room
   * tickets at once (the room event stream answers TICKET_INVALID until they join again). Host or
   * scheduling manager only. Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.participants.update` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LAST_HOST`: The change would leave the meeting without a host. Recovery:
   *   `meetings.participants.update`.
   *
   * @example Make a colleague host
   * ```ts
   * await moreflow.meetings.participantsUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   participantId: "3b5d7f9a-1c2e-4a4b-8c6d-8e0f2a4b6c8d",
   *   role: "host"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  participantsUpdate(
    input: MeetingsContractMap["meetings.participants.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.update"]['output']>;

  /**
   * Cancel meetings public booking.
   *
   * Anonymous with the manage token. Requires an Idempotency-Key. Frees the slot (or group seat) and
   * sends the cancellation email; a repeated cancel fails with CONFLICT.
   *
   * Operation `meetings.public.bookings.cancel` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The booking is already cancelled or can no longer be cancelled, or the meeting type
   *   guest change cutoff has passed (reason guest_manage_cutoff_passed: contact the host). Recovery:
   *   `meetings.public.bookings.get`.
   *
   * @example Cancel a booking
   * ```ts
   * await moreflow.meetings.publicBookingsCancel({
   *   token: "f3b1c7e2a9d84e6b9c0d1a2b3c4d5e6f",
   *   reason: "Something came up."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicBookingsCancel(
    input: MeetingsContractMap["meetings.public.bookings.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.cancel"]['output']>;

  /**
   * Complete meetings public booking.
   *
   * Anonymous. After booking checkout payment succeeded, books the held slot from the recorded
   * payment and reservation; the guest details come from the hold, never from this call. Requires an
   * Idempotency-Key; repeated calls return the same booking. PAID_BOOKING_PAYMENT_PENDING means the
   * provider has not confirmed the payment yet: retry.
   *
   * Operation `meetings.public.bookings.complete` (mutation, beta, contract v2).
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
   * - `PAID_BOOKING_PAYMENT_PENDING`: The payment is not recorded as succeeded yet. Retry after the
   *   provider confirmed it. Recovery: `meetings.public.bookings.complete`.
   * - `RESERVATION_UNAVAILABLE`: The paid hold is gone; the payment is refunded or reconciled by the
   *   account. Recovery: `operations.discovery.get`.
   *
   * @example Complete a paid booking
   * ```ts
   * await moreflow.meetings.publicBookingsComplete({
   *   paymentId: "68000000-0000-4000-8000-000000000001",
   *   reservationId: "65000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicBookingsComplete(
    input?: MeetingsContractMap["meetings.public.bookings.complete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.complete"]['output']>;

  /**
   * Create meetings public booking.
   *
   * Anonymous. Books a slot of a free public meeting type, ideally after holding it with
   * meetings.public.reservations.create (pass its reservationId). Requires an Idempotency-Key: a
   * retry with the same key returns the same booking. Sends the confirmation email. Paid meeting
   * types require completing payment checkout first before booking with
   * meetings.public.bookings.complete.
   *
   * Operation `meetings.public.bookings.create` (mutation, beta, contract v3).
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
   * - `CONFLICT`: The slot is no longer available. Pick another slot. Recovery:
   *   `meetings.public.slots.list`.
   * - `SLOT_BOOKED`: Another booking took the slot. Pick another slot. Recovery:
   *   `meetings.public.slots.list`.
   * - `RESERVATION_UNAVAILABLE`: The hold was released or belongs to another slot. Hold the slot
   *   again. Recovery: `meetings.public.reservations.create`.
   * - `RESERVATION_EXPIRED`: The hold expired. Hold the slot again. Recovery:
   *   `meetings.public.reservations.create`.
   * - `BOOKING_PHONE_REQUIRED`: The meeting type requires the guest phone number. Recovery:
   *   `operations.discovery.get`.
   * - `ORIGIN_NOT_ALLOWED`: A group or webinar registration came from a website outside the account
   *   booking domains. Recovery: `operations.discovery.get`.
   * - `PAYMENT_REQUIRED`: The meeting type is paid. Complete payment checkout first, then book with
   *   meetings.public.bookings.complete. Recovery: `operations.discovery.get`.
   *
   * @example Book a held slot
   * ```ts
   * await moreflow.meetings.publicBookingsCreate({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   calendarId: "64000000-0000-4000-8000-000000000001",
   *   reservationId: "65000000-0000-4000-8000-000000000001",
   *   startsAt: "2026-12-01T09:00:00.000Z",
   *   endsAt: "2026-12-01T09:30:00.000Z",
   *   timezone: "Europe/Berlin",
   *   guest: {
   *     firstName: "Alex",
   *     lastName: "Guest",
   *     email: "guest@example.test"
   *   },
   *   privacyConsent: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicBookingsCreate(
    input: MeetingsContractMap["meetings.public.bookings.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.create"]['output']>;

  /**
   * Get meetings public booking.
   *
   * Anonymous. The token from the confirmation email is the capability. canReschedule and canCancel
   * say whether meetings.public.bookings.reschedule and .cancel are allowed in the booking’s state;
   * inside the meeting type’s guestManageCutoffMinutes before the start both are false and
   * blockedByCutoff is true, and the guest contacts the host. NOT_FOUND for an unknown or expired
   * token.
   *
   * Operation `meetings.public.bookings.get` (query, beta, contract v1).
   *
   * @example Read my booking
   * ```ts
   * await moreflow.meetings.publicBookingsGet({
   *   token: "f3b1c7e2a9d84e6b9c0d1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicBookingsGet(
    input: MeetingsContractMap["meetings.public.bookings.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.get"]['output']>;

  /**
   * Reschedule meetings public booking.
   *
   * Anonymous with the manage token. Pick the new time from meetings.public.slots.list. Requires an
   * Idempotency-Key. The guest receives the updated calendar invitation.
   *
   * Operation `meetings.public.bookings.reschedule` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The new time is no longer free, the booking can no longer be rescheduled, or the
   *   meeting type guest change cutoff has passed (reason guest_manage_cutoff_passed: contact the
   *   host). Recovery: `meetings.public.bookings.get`.
   * - `SESSION_FULL`: Every seat of the target group session is taken. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Move a booking
   * ```ts
   * await moreflow.meetings.publicBookingsReschedule({
   *   token: "f3b1c7e2a9d84e6b9c0d1a2b3c4d5e6f",
   *   startsAt: "2026-12-02T09:00:00.000Z",
   *   endsAt: "2026-12-02T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicBookingsReschedule(
    input: MeetingsContractMap["meetings.public.bookings.reschedule"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.reschedule"]['output']>;

  /**
   * Cancel meetings public reservation.
   *
   * Anonymous. Releases the hold so the slot is bookable again. Requires an Idempotency-Key.
   * Unknown, expired and already released holds succeed alike. Refused with CONFLICT when the hold
   * was booked or paid; read it with meetings.public.reservations.get to complete the paid booking.
   *
   * Operation `meetings.public.reservations.cancel` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The reservation was booked or paid and can no longer be released. Recovery:
   *   `meetings.public.reservations.get`.
   *
   * @example Release a hold
   * ```ts
   * await moreflow.meetings.publicReservationsCancel({
   *   reservationId: "65000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicReservationsCancel(
    input: MeetingsContractMap["meetings.public.reservations.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.reservations.cancel"]['output']>;

  /**
   * Create meetings public reservation.
   *
   * Anonymous. Holds the slot until expiresAt so the visitor can finish the booking or pay. Requires
   * an Idempotency-Key per hold: a retry with the same key returns the same hold. The returned id is
   * the visitor’s bearer capability for meetings.public.reservations.get and .cancel. Refused:
   * NOT_FOUND (not publicly bookable), CONFLICT (slot taken, not an offered slot of the meeting
   * type, or guest refused), VALIDATION_ERROR (end before start), SESSION_FULL,
   * GROUP_HOLD_LIMIT_REACHED, ORIGIN_NOT_ALLOWED.
   *
   * Operation `meetings.public.reservations.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The slot is taken, outside the availability, or not the meeting type duration. Pick
   *   another slot. Recovery: `meetings.public.slots.list`.
   * - `SESSION_FULL`: Every seat of the group session is taken. Recovery:
   *   `meetings.public.slots.list`.
   * - `GROUP_HOLD_LIMIT_REACHED`: The visitor already holds the maximum number of seats for this
   *   session. Recovery: `meetings.public.reservations.cancel`.
   * - `ORIGIN_NOT_ALLOWED`: A group or webinar registration came from a website outside the account
   *   booking domains. Recovery: `operations.discovery.get`.
   * - `PROVIDER_UNAVAILABLE`: The host calendar could not be reached to verify the slot (retry in a
   *   moment or pick another slot), or the meeting type is paid and the account has no connected
   *   payment provider (the guest contacts the host). Nothing is held. Recovery:
   *   `meetings.public.slots.list`.
   * - `PROVIDER_ERROR`: The host calendar provider refused the availability check; nothing is held.
   *   Retry in a moment or pick another slot. Recovery: `meetings.public.slots.list`.
   * - `PROVIDER_AUTH_ERROR`: The host calendar connection has expired, so the slot cannot be verified;
   *   nothing is held. The host must reconnect the calendar. Recovery: `meetings.public.slots.list`.
   *
   * @example Hold a 30 minute slot
   * ```ts
   * await moreflow.meetings.publicReservationsCreate({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   calendarId: "64000000-0000-4000-8000-000000000001",
   *   startsAt: "2026-12-01T09:00:00.000Z",
   *   endsAt: "2026-12-01T09:30:00.000Z",
   *   timezone: "Europe/Berlin",
   *   guest: {
   *     email: "guest@example.test",
   *     firstName: "Alex",
   *     lastName: "Guest"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicReservationsCreate(
    input: MeetingsContractMap["meetings.public.reservations.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.reservations.create"]['output']>;

  /**
   * Get meetings public reservation.
   *
   * Anonymous. Reads the hold created by meetings.public.reservations.create. Unknown, released,
   * expired and booked holds all read as active false with status closed, so the read reveals
   * nothing about other visitors. status payment_succeeded_unlinked means the payment succeeded and
   * the booking still has to be completed.
   *
   * Operation `meetings.public.reservations.get` (query, beta, contract v1).
   *
   * @example An active hold
   * ```ts
   * await moreflow.meetings.publicReservationsGet({
   *   reservationId: "65000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicReservationsGet(
    input: MeetingsContractMap["meetings.public.reservations.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.reservations.get"]['output']>;

  /**
   * List meetings public slots days.
   *
   * Anonymous. One meetings.public.slots.summary.get per day from startDate to endDate (inclusive,
   * at most 40 days, in timeZone when given, otherwise the meeting type time zone), computed with
   * one read of meetings, holds and connected calendars. degraded true on a day means a calendar
   * read failed, so it offers no slots (retry later). List a day's times with
   * meetings.public.slots.list.
   *
   * Operation `meetings.public.slots.days.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.public.slots.days.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.public.slots.days.list`.
   *
   * @example Days of one week
   * ```ts
   * await moreflow.meetings.publicSlotsDaysList({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   startDate: "2026-12-01",
   *   endDate: "2026-12-02"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicSlotsDaysList(
    input: MeetingsContractMap["meetings.public.slots.days.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.slots.days.list"]['output']>;

  /**
   * List meetings public slots.
   *
   * Anonymous. The free slot starts of one day (date in the meeting type time zone, or in timeZone
   * to read a viewer's own day across meeting type days) after meetings, holds and connected
   * calendars are subtracted, as RFC 3339 UTC instants to render in the viewer's time zone. An empty
   * day may be a degraded calendar read: meetings.public.slots.summary.get says why. Hold a slot
   * with meetings.public.reservations.create.
   *
   * Operation `meetings.public.slots.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.public.slots.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.public.slots.list`.
   *
   * @example Slots of one day
   * ```ts
   * await moreflow.meetings.publicSlotsList({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   date: "2026-12-01",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicSlotsList(
    input: MeetingsContractMap["meetings.public.slots.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.slots.list"]['output']>;

  /**
   * Get meetings public slots summary.
   *
   * Anonymous. How many slots meetings.public.slots.list offers for the day and whether the
   * connected calendars could be read: degraded true means a calendar read failed, so the day offers
   * no slots (retry later). Takes the same day inputs as meetings.public.slots.list.
   *
   * Operation `meetings.public.slots.summary.get` (query, beta, contract v2).
   *
   * @example Summary of one day
   * ```ts
   * await moreflow.meetings.publicSlotsSummaryGet({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   date: "2026-12-01"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicSlotsSummaryGet(
    input: MeetingsContractMap["meetings.public.slots.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.slots.summary.get"]['output']>;

  /**
   * Get meetings public types availability.
   *
   * Anonymous. The weekly windows, date overrides and buffers a booking calendar uses to grey out
   * days; meetings.public.slots.list returns the bookable times of one day. id is the meeting type
   * id.
   *
   * Operation `meetings.public.types.availability.get` (query, beta, contract v1).
   *
   * @example Read the weekly availability rules of a publicly bookable meeting type.
   * ```ts
   * await moreflow.meetings.publicTypesAvailabilityGet({
   *   meetingTypeId: "5b79a3c6-2403-492a-a944-0bbb4abf8fff"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicTypesAvailabilityGet(
    input: MeetingsContractMap["meetings.public.types.availability.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.types.availability.get"]['output']>;

  /**
   * Get meetings public types calendar.
   *
   * Anonymous. The calendar id, name and time zone a booking of this type goes to;
   * meetings.public.bookings.create takes its id as calendarId. A round-robin type books into the
   * assigned host's calendar, so it has none here (NOT_FOUND).
   *
   * Operation `meetings.public.types.calendar.get` (query, beta, contract v1).
   *
   * @example Read the calendar a publicly bookable meeting type books into.
   * ```ts
   * await moreflow.meetings.publicTypesCalendarGet({
   *   meetingTypeId: "c0e0d222-2c4e-415d-aa3c-45c66d636193"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicTypesCalendarGet(
    input: MeetingsContractMap["meetings.public.types.calendar.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.types.calendar.get"]['output']>;

  /**
   * Get meetings public type.
   *
   * Anonymous. Pass meetingTypeId, or accountSlug with meetingSlug (the booking page path). With
   * visitorKey the visitor is assigned to a running booking page experiment and the type reads under
   * that variant (experiment says which). NOT_FOUND when the type is not public.
   *
   * Operation `meetings.public.types.get` (query, beta, contract v1).
   *
   * @example Read a booking page
   * ```ts
   * await moreflow.meetings.publicTypesGet({
   *   accountSlug: "acme",
   *   meetingSlug: "intro"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicTypesGet(
    input?: MeetingsContractMap["meetings.public.types.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.types.get"]['output']>;

  /**
   * List meetings public types.
   *
   * Anonymous. Lists the active, publicly visible meeting types of the account with this public
   * slug, with their checkout products. An unknown slug lists none.
   *
   * Operation `meetings.public.types.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("meetings.public.types.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.public.types.list`.
   *
   * @example List bookable types
   * ```ts
   * await moreflow.meetings.publicTypesList({
   *   accountSlug: "acme",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicTypesList(
    input: MeetingsContractMap["meetings.public.types.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.types.list"]['output']>;

  /**
   * Reschedule meeting.
   *
   * Updates startsAt and endsAt (ISO 8601) of an existing meeting, re-syncs the provider calendar
   * event, and re-sends the updated invitation to the guest. Because guests are contacted, it always
   * requires confirmation; rescheduling back to the previous slot is the compensation, but
   * notifications already sent cannot be recalled.
   *
   * Operation `meetings.reschedule` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The meeting changed concurrently or the requested slot is occupied. Recovery:
   *   `meetings.availability.get`.
   * - `SESSION_FULL`: The requested group session has no free seats. Recovery:
   *   `meetings.availability.get`.
   * - `PROVIDER_UNAVAILABLE`: Connected calendar availability cannot be verified. Recovery:
   *   `meetings.availability.get`.
   * - `PROVIDER_ERROR`: The connected calendar refused the event update. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   *
   * @example Push a call back by one hour
   * ```ts
   * await moreflow.meetings.reschedule({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   startsAt: "2026-09-16T10:00:00.000Z",
   *   endsAt: "2026-09-16T10:45:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reschedule(
    input: MeetingsContractMap["meetings.reschedule"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.reschedule"]['output']>;

  /**
   * Create meetings rooms agent.
   *
   * Host or scheduling manager only; Flow acts on behalf of the calling member.
   * consentNoticeAcknowledged must be true: the notice room.agent_joined is published to the room
   * first, people already in the room rejoin with aiNoticeAccepted true to be transcribed, and new
   * joins must accept it (LIVE_ROOM_AI_NOTICE_REQUIRED). Then the room transcription language is set
   * (language de, en or multi; default the account language), Flow is added with the moreflow_agent
   * preset under the name "Flow", appears in meetings.participants.list as kind agent, and the
   * live_room_agent worker connects it. Idempotent: while Flow is in or joining the room the
   * existing stay is returned with created false. The wallet is checked on every add (a running stay
   * is never cut off). Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN, LIVE_ROOM_AGENT_DISABLED
   * (the meeting's Flow setting is off; meetings.rooms.agent.mode.update), INVALID_STATE with the
   * wallet refusal, FLOW_AI_OWNER_RISK_CONSENT_REQUIRED, ROOM_NOT_OPEN, ROOM_CLOSED,
   * LIVE_ROOM_AGENT_NOT_CONFIGURED, and provider errors.
   *
   * Operation `meetings.rooms.agent.create` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LIVE_ROOM_AGENT_NOT_CONFIGURED`: The live room provider, the live_room_agent worker or the Flow
   *   policy is not configured here. Recovery: `operations.discovery.get`.
   * - `LIVE_ROOM_AGENT_DISABLED`: The meeting's Flow setting is off. Recovery:
   *   `meetings.rooms.agent.mode.update`.
   * - `FLOW_AI_OWNER_RISK_CONSENT_REQUIRED`: The account owner has not accepted the Flow AI consent.
   *   Recovery: `operations.discovery.get`.
   * - `ROOM_NOT_OPEN`: The room window has not opened yet. Recovery: `operations.discovery.get`.
   * - `ROOM_CLOSED`: The room window closed or the room ended. Recovery: `operations.discovery.get`.
   * - `LIVE_ROOM_NOT_CONFIGURED`: Live rooms are not configured in this environment, so the room
   *   cannot be opened. Recovery: `operations.discovery.get`.
   * - `PROVIDER_AUTH_ERROR`: The live room provider rejected the configured credentials; an operator
   *   must fix the configuration. Recovery: `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The live room provider is rate limiting requests; retry in a moment.
   *   Recovery: `meetings.rooms.agent.create`.
   * - `PROVIDER_UNAVAILABLE`: The live room provider did not complete the request; retry in a moment.
   *   Recovery: `meetings.rooms.agent.create`.
   * - `SEAT_CANCELLED`: The meeting was cancelled, so there is no room. Recovery: `meetings.list`.
   *
   * @example Flow joins the weekly sync
   * ```ts
   * await moreflow.meetings.roomsAgentCreate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   consentNoticeAcknowledged: true,
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsAgentCreate(
    input: MeetingsContractMap["meetings.rooms.agent.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.agent.create"]['output']>;

  /**
   * Delete meetings rooms agent.
   *
   * Host or scheduling manager only. The live_room_agent worker is told to leave and the provider
   * participant is removed at once, so participant-hours and transcription stop; room.agent_left is
   * published and clients rejoin with presets that are not transcribed. Idempotent: without Flow in
   * the room it returns removed false. Flow can be added again with meetings.rooms.agent.create.
   * Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.rooms.agent.delete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Flow leaves the call
   * ```ts
   * await moreflow.meetings.roomsAgentDelete({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsAgentDelete(
    input: MeetingsContractMap["meetings.rooms.agent.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.agent.delete"]['output']>;

  /**
   * Get meetings rooms agent.
   *
   * Returns the open stay (else the latest one, else null), canManage (whether the caller may add or
   * remove Flow), the effective flowAssistant mode with its source (meeting, meeting_type or
   * member_setting), and aiNoticeRequired (joins must send aiNoticeAccepted). Every member of the
   * account may read it. Refused: NOT_FOUND, MEETING_NOT_A_ROOM.
   *
   * Operation `meetings.rooms.agent.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Is Flow in the call
   * ```ts
   * await moreflow.meetings.roomsAgentGet({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsAgentGet(
    input: MeetingsContractMap["meetings.rooms.agent.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.agent.get"]['output']>;

  /**
   * Update meetings rooms agent mode.
   *
   * flowAssistant off: Flow cannot join; host_adds: a host adds Flow with
   * meetings.rooms.agent.create; auto_join: Flow joins when the first host or member enters the room
   * (joins then need aiNoticeAccepted). null follows the meeting type's setting, or for a meeting
   * without a type its creator's member setting. Changing it never removes a Flow that is already in
   * the room (meetings.rooms.agent.delete does). Host or scheduling manager only. Returns the stored
   * and the effective setting. Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.rooms.agent.mode.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Let Flow join automatically
   * ```ts
   * await moreflow.meetings.roomsAgentModeUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   flowAssistant: "auto_join"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsAgentModeUpdate(
    input: MeetingsContractMap["meetings.rooms.agent.mode.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.agent.mode.update"]['output']>;

  /**
   * Create meetings room.
   *
   * Creates a meeting in a moreflow room without a meeting type. Omit startsAt to start now (the
   * room opens at once); durationMinutes defaults to 60 and is at most 240; timezone defaults to the
   * account time zone. The caller becomes the host participant. Returns the meeting, the organizer
   * participant and the host page URL; invitees join with their link from
   * meetings.participants.create while members open the room host page in the moreflow web app. With
   * calendarId on a connected Google or Outlook calendar, the organizer's calendar event links the
   * host page and lists the member participants (no conference link is generated); without it no
   * calendar event is written. No e-mail or booking confirmation is sent. Refused: NOT_FOUND for an
   * unknown client or calendar, CLIENT_BLOCKED for a blocked client (recovery
   * clients.lifecycle.blocks.delete), VALIDATION_ERROR when the meeting would already be over, and
   * for an instant meeting the live video wallet refusal when the account wallet is empty. Undo with
   * meetings.cancel.
   *
   * Operation `meetings.rooms.create` (mutation, beta, contract v3).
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
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.lifecycle.blocks.delete`.
   * - `PROVIDER_ERROR`: The provider calendar refused the event; nothing was stored. Recovery:
   *   `meetings.calendars.list`.
   *
   * @example Start a team call now
   * ```ts
   * await moreflow.meetings.roomsCreate({
   *   title: "Weekly sync",
   *   durationMinutes: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsCreate(
    input: MeetingsContractMap["meetings.rooms.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.create"]['output']>;

  /**
   * Get meetings rooms note.
   *
   * Written a few minutes after the last person left the room by the meeting notes job (rewritten
   * over every session when the room is entered again within its window) from Flow's live transcript
   * when it covers at least 80% of Flow's time in the room, otherwise from the recording transcript
   * (when the meeting was recorded), always with the room chat. Each action item becomes a follow-up
   * for the host on the meeting's client (followUpId); a meeting without a client keeps them here
   * only. The meeting summary activity on the clients' timelines carries the same summary. notes is
   * null until the room ended; status tells whether they are ready. Members who take part in the
   * meeting and scheduling managers may read them. Refused: NOT_FOUND, MEETING_NOT_A_ROOM,
   * FORBIDDEN.
   *
   * Operation `meetings.rooms.notes.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LIVE_ROOM_NOT_CONFIGURED`: Meeting notes are not configured in this environment. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Notes of the sync
   * ```ts
   * await moreflow.meetings.roomsNotesGet({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsNotesGet(
    input: MeetingsContractMap["meetings.rooms.notes.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.notes.get"]['output']>;

  /**
   * Get meetings rooms recording.
   *
   * Host only. Returns active and the current recording, or null when none runs. Participants learn
   * the state from the join answer (recording.active, recording.startedAt), not from this operation.
   *
   * Operation `meetings.rooms.recording.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `LIVE_ROOM_NOT_CONFIGURED`: Recording storage is not configured in this environment. Recovery:
   *   `operations.discovery.get`.
   * - `MEETING_NOT_A_ROOM`: The target meeting does not use a live room. Recovery: `meetings.get`.
   * - `RECORDING_UNSUPPORTED`: The live room provider does not support recording. Recovery:
   *   `operations.discovery.get`.
   * - `SESSION_CANCELLED`: The meeting or group session was cancelled. Recovery: `meetings.list`.
   *
   * @example Check active recording for a 1:1 room
   * ```ts
   * await moreflow.meetings.roomsRecordingGet({
   *   owner: {
   *     kind: "meeting",
   *     id: "50000000-0000-4000-8000-000000000001"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsRecordingGet(
    input: MeetingsContractMap["meetings.rooms.recording.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.recording.get"]['output']>;

  /**
   * Get meetings rooms recording transcript.
   *
   * Host only. Returns the transcript of a webinar or 1:1 room recording once it is stored, with its
   * status. Fails with NOT_FOUND until the recording is stored and its transcript started. status
   * failed carries errorCode and retryable: a retryable failure is retried automatically. Refused:
   * RECORDING_NOT_FOUND for a recording outside the account, FORBIDDEN without scheduling access,
   * LIVE_ROOM_NOT_CONFIGURED when recording storage is not wired.
   *
   * Operation `meetings.rooms.recording.transcript.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `RECORDING_NOT_FOUND`: The recording does not exist in this account. Recovery:
   *   `operations.discovery.get`.
   * - `LIVE_ROOM_NOT_CONFIGURED`: Recording or transcript storage is not configured in this
   *   environment. Recovery: `operations.discovery.get`.
   *
   * @example Read a recording transcript
   * ```ts
   * await moreflow.meetings.roomsRecordingTranscriptGet({
   *   recordingId: "5e9a2c7d-4b1f-4d3e-8a6c-1f7b3d9e2c50"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsRecordingTranscriptGet(
    input: MeetingsContractMap["meetings.rooms.recording.transcript.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.recording.transcript.get"]['output']>;

  /**
   * Stop meetings room.
   *
   * Host or scheduling manager only. Disconnects everyone in the call and closes the room for good:
   * later joins answer ROOM_CLOSED. Flow leaves, the meeting notes are requested
   * (meetings.rooms.notes.get shows them a few minutes later) and live video and live transcription
   * are settled from the wallet, as when the room ends on its own. Idempotent: a room that already
   * ended returns alreadyEnded true. Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN,
   * INVALID_STATE when nobody has entered the room yet (cancel the meeting with meetings.cancel
   * instead), LIVE_ROOM_NOT_CONFIGURED, and provider errors (the room stays open; retry).
   *
   * Operation `meetings.rooms.stop` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LIVE_ROOM_NOT_CONFIGURED`: Live rooms are not configured in this environment. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_AUTH_ERROR`: The live room provider rejected the configured credentials; an operator
   *   must fix the configuration. Recovery: `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The live room provider is rate limiting requests; retry in a moment.
   *   Recovery: `meetings.rooms.stop`.
   * - `PROVIDER_UNAVAILABLE`: The live room provider did not end the room; it stays open. Retry in a
   *   moment. Recovery: `meetings.rooms.stop`.
   *
   * @example End the weekly sync
   * ```ts
   * await moreflow.meetings.roomsStop({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @example End the weekly sync for everyone
   * ```ts
   * await moreflow.meetings.roomsStop({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsStop(
    input: MeetingsContractMap["meetings.rooms.stop"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.stop"]['output']>;

  /**
   * List meetings rooms transcript.
   *
   * Final transcript lines Flow received while it was in the room, oldest first (end time, then id),
   * with the speaker (provider ids, custom participant id participant:<meetingParticipantId>,
   * display name), text, timing and confidence. Only people who accepted the AI notice are
   * transcribed. Paginated: limit (default 100, at most 100) and cursor from nextCursor. Members who
   * take part in the meeting and scheduling managers may read it. Refused: NOT_FOUND,
   * MEETING_NOT_A_ROOM, FORBIDDEN, INVALID_CURSOR.
   *
   * Operation `meetings.rooms.transcript.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.rooms.transcript.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LIVE_ROOM_AGENT_NOT_CONFIGURED`: The live room provider, the live room agent worker or the Flow
   *   policy is not configured in this environment. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.rooms.transcript.list`.
   *
   * @example Transcript of the sync
   * ```ts
   * await moreflow.meetings.roomsTranscriptList({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  roomsTranscriptList(
    input: MeetingsContractMap["meetings.rooms.transcript.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.transcript.list"]['output']>;

  /**
   * Get meetings setup health.
   *
   * Read-only; requires account membership. Checks five setup steps (calendar connected, a calendar
   * selected, an active meeting type, availability rules, a public booking page with a slug and
   * matching availability) and returns ready per check, counts, and recoveryHints naming the
   * operation that fixes each missing step. Pass ownerUserId to count only the meeting types of one
   * host.
   *
   * Operation `meetings.setupHealth.get` (query, beta, contract v2).
   *
   * @example Check the account setup
   * ```ts
   * await moreflow.meetings.setupHealthGet({});
   * ```
   *
   * @example Check the setup of one host
   * ```ts
   * await moreflow.meetings.setupHealthGet({
   *   ownerUserId: "2f7b4d1e-9c3a-4e6b-8d5f-1a0c7e3b9d64"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  setupHealthGet(
    input?: MeetingsContractMap["meetings.setupHealth.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.setupHealth.get"]['output']>;

  /**
   * Update meetings status.
   *
   * Sets the meeting status to completed or no_show, updates the linked client according to the
   * meeting type's outcome mapping, writes a client activity, and dispatches automation triggers.
   * Setting the same status twice is idempotent; setting the other status afterwards overrides it.
   *
   * Operation `meetings.status.update` (mutation, beta, contract v2).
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
   * - `MEETING_OUTCOME_TRANSITION_REJECTED`: The meeting is too far in the future or its current
   *   status does not accept this outcome. Recovery: `meetings.get`.
   *
   * @example Mark a demo as a no-show
   * ```ts
   * await moreflow.meetings.statusUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   status: "no_show"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  statusUpdate(
    input: MeetingsContractMap["meetings.status.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.status.update"]['output']>;

  /**
   * Archive meetings type.
   *
   * Archives a meeting type the caller can see (their own or an account-global type). Drafts and
   * published types count; archived types and other users' private types do not.
   * MEETING_TYPE_LAST_TYPE points to meetings.types.create when this is the only visible type.
   * MEETING_TYPE_LAST_DEFAULT is returned when this is the last default (choose another default in
   * the moreflow web app first). Checks and archiving are atomic. Existing bookings, scheduled
   * sessions and all other settings are preserved. Requires scheduling management rights.
   *
   * Operation `meetings.types.archive` (mutation, beta, contract v2).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist or is not visible to the caller.
   *   Recovery: `meetings.types.list`.
   * - `MEETING_TYPE_LAST_TYPE`: The meeting type is the caller's only remaining visible meeting type.
   *   Recovery: `meetings.types.create`.
   * - `MEETING_TYPE_LAST_DEFAULT`: The meeting type is the caller's last default meeting type.
   *   Recovery: `meetings.types.list`.
   *
   * @example Archive a discovery call after choosing another default
   * ```ts
   * await moreflow.meetings.typesArchive({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @example Archive a meeting type
   * ```ts
   * await moreflow.meetings.typesArchive({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesArchive(
    input: MeetingsContractMap["meetings.types.archive"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.archive"]['output']>;

  /**
   * Update meetings types booking form.
   *
   * Replaces the custom booking checkboxes of one meeting type when given. Each checkbox has a
   * unique id, English and German text, and whether booking requires it; an empty list removes them
   * all. bookingPhoneField sets whether the form requires, offers, or hides the guest phone field
   * (omitted keeps it; phone-call types always require it). Other settings stay as they are.
   * Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.bookingForm.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Require consent to the privacy notice
   * ```ts
   * await moreflow.meetings.typesBookingFormUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   customBookingCheckboxes: [
   *     {
   *       id: "privacy",
   *       text: {
   *         en: "I agree to the privacy notice.",
   *         de: "Ich stimme der Datenschutzerklärung zu."
   *       },
   *       required: true
   *     }
   *   ]
   * });
   * ```
   *
   * @example Make the phone number optional
   * ```ts
   * await moreflow.meetings.typesBookingFormUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   bookingPhoneField: "optional"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesBookingFormUpdate(
    input: MeetingsContractMap["meetings.types.bookingForm.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.bookingForm.update"]['output']>;

  /**
   * Get meetings types booking page preview.
   *
   * Returns the booking-page projection a visitor would see once the meeting type is published, for
   * owners and admins only. Read-only; it never reserves or books.
   *
   * Operation `meetings.types.bookingPagePreview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Preview a draft meeting type booking page
   * ```ts
   * await moreflow.meetings.typesBookingPagePreviewGet({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesBookingPagePreviewGet(
    input: MeetingsContractMap["meetings.types.bookingPagePreview.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.bookingPagePreview.get"]['output']>;

  /**
   * Update meetings types calendar sync.
   *
   * Updates only the calendar sync of one meeting type; omitted fields keep their stored values.
   * calendarId is the connected calendar (meetings.calendars.list); idsToCheck are its provider
   * calendar ids checked for conflicts, and idToWrite is the provider calendar id that receives new
   * bookings. Changing calendarId without idsToCheck or idToWrite resets them, because provider ids
   * belong to one connection. The effective calendar must support the stored location: Google Meet
   * needs Google, Teams needs Outlook, and Fahrplan needs its connected integration. Incompatible
   * changes are refused without clearing any stored settings (MEETING_TYPE_LOCATION_INCOMPATIBLE;
   * update host location settings in the moreflow web app). hostCalendars sets the calendar sync of
   * round-robin pool hosts by userId (VALIDATION_ERROR host_not_in_pool for a user outside the pool;
   * NOT_FOUND unless the calendar is the host's own; INVALID_STATE when a published pool would stop
   * being bookable); for round robin every active host's calendar must support the location.
   * Requires scheduling management rights. Returns the stored meeting type; a repeated idempotency
   * key returns the first result.
   *
   * Operation `meetings.types.calendarSync.update` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `CALENDAR_NOT_FOUND`: calendarId is not a calendar connected in this account. Recovery:
   *   `meetings.calendars.list`.
   * - `MEETING_TYPE_LOCATION_INCOMPATIBLE`: The location does not work with the effective calendar
   *   (Google Meet needs Google, Teams needs Outlook). Recovery: `meetings.types.hostLocation.update`.
   * - `MEETING_TYPE_SETTINGS_CHANGED`: The location or calendar changed while saving; reload the
   *   meeting type before retrying. Recovery: `meetings.types.list`.
   *
   * @example Check two Google calendars and write bookings to the work calendar
   * ```ts
   * await moreflow.meetings.typesCalendarSyncUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   idsToCheck: [
   *     "team@example.com",
   *     "privat@example.com"
   *   ],
   *   idToWrite: "team@example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesCalendarSyncUpdate(
    input: MeetingsContractMap["meetings.types.calendarSync.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.calendarSync.update"]['output']>;

  /**
   * Update meetings types confirmation email.
   *
   * Sets the confirmation email bookers of one meeting type receive. Give both subject and body
   * (they may use {{variables}}) for a custom email, or null for both to restore the standard email.
   * Other settings stay as they are. Requires scheduling management rights. Returns the stored
   * meeting type.
   *
   * Operation `meetings.types.confirmationEmail.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Send a custom confirmation
   * ```ts
   * await moreflow.meetings.typesConfirmationEmailUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   confirmationEmailSubject: "Dein Termin am {{meeting.date}}",
   *   confirmationEmailBody: "Hallo {{client.first_name}}, wir freuen uns auf das Gespräch am {{meeting.date}} um {{meeting.time}}."
   * });
   * ```
   *
   * @example Restore the standard confirmation email
   * ```ts
   * await moreflow.meetings.typesConfirmationEmailUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   confirmationEmailSubject: null,
   *   confirmationEmailBody: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesConfirmationEmailUpdate(
    input: MeetingsContractMap["meetings.types.confirmationEmail.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.confirmationEmail.update"]['output']>;

  /**
   * Create meetings type.
   *
   * Creates a draft meeting type owned and hosted by the caller, with its description, location,
   * visibility and payment settings. Defaults: free (no products), listed on the booking page,
   * standard booking form and confirmation email, and the video meeting of the caller's connected
   * calendar provider as location. Only the schedule (meetings.types.schedule.update or group
   * session setup in the moreflow web app) and the booking calendar
   * (meetings.types.calendarSync.update) then remain before meetings.types.publish;
   * meetings.types.readiness.get lists them. status published is refused with
   * MEETING_TYPE_NOT_READY. format one_on_one books one person per slot; format group creates a
   * webinar where attendees book seats in sessions scheduled in the moreflow web app;
   * webinarDelivery picks external_link (default), live_room or premiere; a premiere may be created
   * without webinarVideoId and gets its video assigned in the moreflow web app before it can be
   * published. The slug is derived from the title and made unique within the account unless given.
   * The first meeting type, or one created with default true, becomes the caller's default. The
   * caller becomes the host, so the credential must act for a person (a session or an OAuth grant);
   * a static account token cannot create a meeting type. Requires scheduling management rights.
   * Returns the stored meeting type; a repeated idempotency key returns the first result.
   *
   * Operation `meetings.types.create` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_SLUG_TAKEN`: Another meeting type of the account already uses the requested slug;
   *   details carry a free suggestion. Recovery: `meetings.types.create`.
   * - `MEETING_TYPE_SLUG_INVALID`: The requested slug is not 3 to 50 lowercase letters, digits, and
   *   hyphens; omit slug to derive one from the title. Recovery: `meetings.types.create`.
   * - `MEETING_TYPE_LOCATION_URL_REQUIRED`: location custom_link was given without locationUrl.
   *   Recovery: `meetings.types.create`.
   * - `WEBINAR_LIMIT_EXCEEDED`: The plan does not allow another webinar, this many seats, or this
   *   duration; inspect current webinar limits with meetings.types.webinarLimits.get. Recovery:
   *   `meetings.types.webinarLimits.get`.
   * - `MEETING_TYPE_NOT_READY`: status published was requested; a new meeting type is never ready, so
   *   create a draft. Recovery: `meetings.types.create`.
   *
   * @example Create a webinar with 50 seats
   * ```ts
   * await moreflow.meetings.typesCreate({
   *   title: "Infoabend MPU",
   *   format: "group",
   *   seats: 50,
   *   timezone: "Europe/Berlin"
   * });
   * ```
   *
   * @example Create a webinar held in a Zoom meeting
   * ```ts
   * await moreflow.meetings.typesCreate({
   *   title: "Q&A Live",
   *   format: "group",
   *   webinarDelivery: "external_link",
   *   location: "custom_link",
   *   locationUrl: "https://zoom.us/j/1234567890",
   *   timezone: "Europe/Berlin"
   * });
   * ```
   *
   * @example Create a 30-minute one-to-one discovery call
   * ```ts
   * await moreflow.meetings.typesCreate({
   *   title: "Erstgespräch",
   *   format: "one_on_one",
   *   durationMinutes: 30,
   *   timezone: "Europe/Berlin"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesCreate(
    input: MeetingsContractMap["meetings.types.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.create"]['output']>;

  /**
   * Update meetings types details.
   *
   * Updates only the given details of one meeting type; omitted fields keep their stored values.
   * format one_on_one sets one seat per slot; format group makes a webinar with maxAttendees seats
   * (kept when already a group, else 20). The slug must be valid and unused by every other meeting
   * type of the account (MEETING_TYPE_SLUG_INVALID, MEETING_TYPE_SLUG_TAKEN with a suggestion).
   * Seats cannot drop below the bookings of a future session (CAPACITY_BELOW_BOOKINGS with the
   * minimum). Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.details.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `MEETING_TYPE_SLUG_TAKEN`: Another meeting type of the account already uses the requested slug;
   *   details carry a free suggestion. Recovery: `meetings.types.details.update`.
   * - `MEETING_TYPE_SLUG_INVALID`: The requested slug is not 3 to 50 lowercase letters, digits, and
   *   hyphens. Recovery: `meetings.types.details.update`.
   * - `MEETING_TYPE_NOT_GROUP`: maxAttendees was sent for a one-to-one meeting type without format
   *   group. Recovery: `meetings.types.details.update`.
   * - `CAPACITY_BELOW_BOOKINGS`: maxAttendees is lower than the bookings of an upcoming session.
   *   Recovery: `meetings.types.details.update`.
   * - `WEBINAR_LIMIT_EXCEEDED`: The plan does not allow this many seats or this webinar duration.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Turn a meeting type into a 90-minute webinar with 40 seats
   * ```ts
   * await moreflow.meetings.typesDetailsUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   title: "Infoabend MPU",
   *   format: "group",
   *   maxAttendees: 40,
   *   durationMinutes: 90
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesDetailsUpdate(
    input: MeetingsContractMap["meetings.types.details.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.details.update"]['output']>;

  /**
   * Duplicate meetings type.
   *
   * Copies a meeting type the caller can see into a new draft owned by the caller. The copy gets the
   * provided title or "<title> (Copy)" and a booking slug derived from the original slug
   * ("<slug>-copy", then "-2", "-3"), unique within the account. Scheduling, location, buffer, and
   * availability settings are copied; confirmation emails and custom booking checkboxes are not.
   * Becomes the caller's default only when the caller has no visible default yet. Requires
   * scheduling management rights.
   *
   * Operation `meetings.types.duplicate` (mutation, beta, contract v2).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist or is not visible to the caller.
   *   Recovery: `meetings.types.list`.
   *
   * @example Duplicate the discovery call
   * ```ts
   * await moreflow.meetings.typesDuplicate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @example Duplicate a meeting type
   * ```ts
   * await moreflow.meetings.typesDuplicate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   title: "Discovery Call (Copy)"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesDuplicate(
    input: MeetingsContractMap["meetings.types.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.duplicate"]['output']>;

  /**
   * Get meetings type.
   *
   * Returns one meeting type of the account (title, slug, duration, timezone, location, status,
   * visibility, schedule, and webinar settings). Fails with MEETING_TYPE_NOT_FOUND when missing,
   * archived, or not visible to the caller. Read-only.
   *
   * Operation `meetings.types.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Read a meeting type
   * ```ts
   * await moreflow.meetings.typesGet({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesGet(
    input: MeetingsContractMap["meetings.types.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.get"]['output']>;

  /**
   * Update meetings types host location.
   *
   * Updates only the host and location of one meeting type; omitted fields keep their stored values
   * and null removes them. assignedUserId must be an active member of the account
   * (ASSIGNED_USER_NOT_MEMBER points to users.memberships.list). location is physical, phone,
   * google_meet, microsoft_teams, fahrplan, custom_link, or moreflow_room; locationAddress holds the
   * physical address and locationUrl the video call link of custom_link (any provider such as Zoom;
   * every booking joins it). moreflow_room needs no provider or link: every booking joins a moreflow
   * video room whose guest link is sent with the confirmation. custom_link without a stored or sent
   * locationUrl fails with MEETING_TYPE_LOCATION_URL_REQUIRED. Google Meet requires the selected
   * calendar to be Google, Teams requires Outlook, and Fahrplan requires a connected integration.
   * The effective stored and requested settings are checked before writing
   * (MEETING_TYPE_LOCATION_INCOMPATIBLE points to calendar sync or a different location).
   * flowAssistant sets whether Flow, the AI assistant, takes part in the moreflow rooms of this
   * type's meetings: off (the default), host_adds (a host adds Flow with
   * meetings.rooms.agent.create) or auto_join (Flow joins on the first member entry); a meeting can
   * override it with meetings.rooms.agent.mode.update. hostAssignmentMode round_robin assigns each
   * booking to the next available active member of hosts (each an active account member, at most
   * once, with an optional own calendar and availability; omitted ones use the host's selected
   * calendar and default availability); hosts replaces the whole pool (ASSIGNED_USER_NOT_MEMBER for
   * a non-member, NOT_FOUND for a calendar or availability that is not the host's). For round robin
   * the location must work with every active host's calendar, and a published round-robin type must
   * keep at least one active host with a calendar and an availability (INVALID_STATE with the
   * missing requirements). Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.hostLocation.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `ASSIGNED_USER_NOT_MEMBER`: assignedUserId, or a userId in hosts, is not an active member of
   *   this account. Recovery: `users.memberships.list`.
   * - `MEETING_TYPE_LOCATION_URL_REQUIRED`: location custom_link was given without a stored or sent
   *   locationUrl. Recovery: `meetings.types.hostLocation.update`.
   * - `MEETING_TYPE_LOCATION_INCOMPATIBLE`: The location does not work with the effective calendar
   *   (Google Meet needs Google, Teams needs Outlook). Recovery: `meetings.types.hostLocation.update`.
   * - `MEETING_TYPE_SETTINGS_CHANGED`: The location or calendar changed while saving; reload the
   *   meeting type before retrying. Recovery: `meetings.types.list`.
   *
   * @example Hold the meeting at the office
   * ```ts
   * await moreflow.meetings.typesHostLocationUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   location: "physical",
   *   locationAddress: {
   *     street: "Hauptstraße 1",
   *     postal: "10115",
   *     city: "Berlin",
   *     state: "",
   *     country: "DE"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesHostLocationUpdate(
    input: MeetingsContractMap["meetings.types.hostLocation.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.hostLocation.update"]['output']>;

  /**
   * Update meetings types internal settings.
   *
   * Updates only the internal reporting category (setting, closing, consulting, team) and display
   * color of one meeting type; omitted fields keep their stored values and null removes them.
   * Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.internalSettings.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Mark as a closing call in green
   * ```ts
   * await moreflow.meetings.typesInternalSettingsUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   type: "closing",
   *   color: "#16A34A"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesInternalSettingsUpdate(
    input: MeetingsContractMap["meetings.types.internalSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.internalSettings.update"]['output']>;

  /**
   * List meetings types.
   *
   * Returns one page of meeting types of the account (title, slug, duration, timezone, location,
   * status, visibility), optionally restricted to a single ownerUserId. Whether the caller may
   * create, change, or archive meeting types: meetings.capabilities.get. Use limit (1–100, default
   * 25) and nextCursor to read subsequent pages. Read-only.
   *
   * Operation `meetings.types.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("meetings.types.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.types.list`.
   *
   * @example List all meeting types of an account
   * ```ts
   * await moreflow.meetings.typesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesList(
    input?: MeetingsContractMap["meetings.types.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.list"]['output']>;

  /**
   * Update meetings types payment.
   *
   * Replaces the products of one meeting type. A non-empty productIds list requires payment before a
   * booking is confirmed; an empty list makes the meeting type free. Other settings stay as they
   * are. Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.payment.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Charge for a paid consultation product
   * ```ts
   * await moreflow.meetings.typesPaymentUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   productIds: [
   *     "8b1c2d3e-4f5a-4b6c-8d7e-9f0a1b2c3d4e"
   *   ]
   * });
   * ```
   *
   * @example Make the meeting type free
   * ```ts
   * await moreflow.meetings.typesPaymentUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   productIds: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesPaymentUpdate(
    input: MeetingsContractMap["meetings.types.payment.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.payment.update"]['output']>;

  /**
   * Publish meetings type.
   *
   * Sets the meeting type to published after checking the same requirements as
   * meetings.types.readiness.get. When any is missing it fails with MEETING_TYPE_NOT_READY: recovery
   * fixes the first missing requirement and details.missing lists every missing one with its own
   * recovery. Publishing a published type again succeeds without change. Requires scheduling
   * management rights; undo with meetings.types.unpublish. Returns the stored meeting type; a
   * repeated idempotency key returns the first result.
   *
   * Operation `meetings.types.publish` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `MEETING_TYPE_NOT_READY`: A publish requirement is missing; details.missing lists each one with
   *   the operation that fixes it. Recovery: `meetings.types.readiness.get`.
   *
   * @example Publish the discovery call
   * ```ts
   * await moreflow.meetings.typesPublish({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesPublish(
    input: MeetingsContractMap["meetings.types.publish"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.publish"]['output']>;

  /**
   * Get meetings types readiness.
   *
   * Returns the publish checklist of a meeting type in order: details (name and booking link),
   * format (valid duration, seats for a group), webinarVideo (the recorded video of a premiere
   * webinar), hostLocation (assigned host and location), schedule (an availability for one-to-one; a
   * fixed weekly time or an upcoming scheduled session for a webinar; an upcoming scheduled session
   * for a scheduled-only webinar), and bookingCalendar (the calendar new bookings are added to).
   * Each missing requirement carries a recovery naming the operation and fields that fix it.
   * meetings.types.publish applies the same rule. Read-only.
   *
   * Operation `meetings.types.readiness.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Check whether the discovery call can be published
   * ```ts
   * await moreflow.meetings.typesReadinessGet({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesReadinessGet(
    input: MeetingsContractMap["meetings.types.readiness.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.readiness.get"]['output']>;

  /**
   * Update meetings types schedule.
   *
   * Updates only the scheduling settings of one meeting type; omitted fields keep their stored
   * values. calendarAvailabilityId must be an availability of the account. groupSessionMode and
   * fixedWeeklyTime apply to webinars only (changing format fails with MEETING_TYPE_NOT_GROUP;
   * configure format in the moreflow web app). fixedWeeklyTime writes one window of the meeting
   * duration to the meeting type's own availability, or creates a dedicated availability when the
   * selected one is shared, default, or global, and links it. Requires scheduling management rights.
   * Returns the stored meeting type; a repeated idempotency key returns the first result.
   *
   * Operation `meetings.types.schedule.update` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `AVAILABILITY_NOT_FOUND`: calendarAvailabilityId is not an availability of the account.
   *   Recovery: `meetings.availabilityRules.list`.
   * - `MEETING_TYPE_NOT_GROUP`: groupSessionMode or fixedWeeklyTime was sent for a one-to-one meeting
   *   type. Recovery: `meetings.types.details.update`.
   * - `FIXED_WEEKLY_TIME_DOES_NOT_FIT`: The fixed weekly time plus the meeting duration runs past the
   *   end of the day. Recovery: `meetings.types.schedule.update`.
   * - `FIXED_WEEKLY_TIME_NEEDS_AVAILABILITY`: A fixed weekly time needs an availability for its
   *   timezone; send calendarAvailabilityId with it. Recovery: `meetings.types.schedule.update`.
   *
   * @example Use an availability template with 10-minute buffers and a 30-day booking window
   * ```ts
   * await moreflow.meetings.typesScheduleUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   calendarAvailabilityId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   bufferBeforeMinutes: 10,
   *   bufferAfterMinutes: 10,
   *   previewDays: 30,
   *   blockAllDayEvents: true
   * });
   * ```
   *
   * @example Run a webinar every Tuesday at 18:00
   * ```ts
   * await moreflow.meetings.typesScheduleUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   groupSessionMode: "weekly_and_scheduled",
   *   fixedWeeklyTime: {
   *     weekday: "tuesday",
   *     startTime: "18:00"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesScheduleUpdate(
    input: MeetingsContractMap["meetings.types.schedule.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.schedule.update"]['output']>;

  /**
   * Create meetings types test confirmation email.
   *
   * Renders the confirmation email bookers of one meeting type receive, filled with a sample booking
   * tomorrow in the caller's name, and sends it to the calling user's own address with a [Test]
   * subject prefix. Pass confirmationEmailSubject and confirmationEmailBody to test unsaved text
   * (null for both tests the standard email); omit both to test the stored email. Nothing is stored.
   * Requires scheduling management rights.
   *
   * Operation `meetings.types.testConfirmationEmails.create` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `PROVIDER_NOT_CONFIGURED`: Email delivery is not configured in this environment. Recovery:
   *   `operations.discovery.get`.
   * - `USER_EMAIL_MISSING`: The calling user has no email address to send the test to. Recovery:
   *   `users.current.get`.
   * - `RECIPIENT_SUPPRESSED`: The caller email address is on the account suppression list. Recovery:
   *   `email.suppressions.list`.
   *
   * @example Test the stored confirmation email
   * ```ts
   * await moreflow.meetings.typesTestConfirmationEmailsCreate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @example Test a draft custom email before saving it
   * ```ts
   * await moreflow.meetings.typesTestConfirmationEmailsCreate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   confirmationEmailSubject: "Dein Termin am {{meeting.date}}",
   *   confirmationEmailBody: "Hallo {{client.first_name}}, wir freuen uns auf das Gespräch."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesTestConfirmationEmailsCreate(
    input: MeetingsContractMap["meetings.types.testConfirmationEmails.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.testConfirmationEmails.create"]['output']>;

  /**
   * Unarchive meetings type.
   *
   * Restores an archived meeting type owned by the caller or marked account-global back to draft
   * status so it can be edited or published again. If the meeting type is not archived, returns it
   * unchanged. Requires scheduling management rights.
   *
   * Operation `meetings.types.unarchive` (mutation, beta, contract v2).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist or is not visible to the caller.
   *   Recovery: `meetings.types.list`.
   *
   * @example Restore an archived discovery call
   * ```ts
   * await moreflow.meetings.typesUnarchive({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @example Restore an archived meeting type
   * ```ts
   * await moreflow.meetings.typesUnarchive({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesUnarchive(
    input: MeetingsContractMap["meetings.types.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.unarchive"]['output']>;

  /**
   * Unpublish meetings type.
   *
   * Sets the meeting type to draft. The booking link stops offering it, while existing bookings and
   * scheduled sessions are kept unchanged. Unpublishing a draft succeeds without change. Requires
   * scheduling management rights; publish again with meetings.types.publish. Returns the stored
   * meeting type; a repeated idempotency key returns the first result.
   *
   * Operation `meetings.types.unpublish` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Unpublish the discovery call
   * ```ts
   * await moreflow.meetings.typesUnpublish({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesUnpublish(
    input: MeetingsContractMap["meetings.types.unpublish"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.unpublish"]['output']>;

  /**
   * Update meetings types visibility.
   *
   * Sets whether the public booking page lists one meeting type. The default meeting type (shown
   * first) is configured in scheduling settings in the moreflow app. Other settings stay as they
   * are. Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.visibility.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Hide the meeting type from the booking page
   * ```ts
   * await moreflow.meetings.typesVisibilityUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   publicVisible: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesVisibilityUpdate(
    input: MeetingsContractMap["meetings.types.visibility.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.visibility.update"]['output']>;

  /**
   * Update meetings types waitlist.
   *
   * Updates only the waitlist settings of one webinar; omitted fields keep their stored values.
   * waitlistMaxEntries null is unlimited. waitlistCutoffMinutes is how long before a session starts
   * its waitlist closes (no promotions or joins after it). Switching the waitlist off, or lowering
   * waitlistMaxEntries below the guests waiting at an upcoming session, is refused with
   * WAITLIST_HAS_ENTRIES until existingWaitlist is given: keep leaves the guests queued (they still
   * move up, only new joins are blocked); close ends the waiting and offered guests the change no
   * longer admits (all of them when the waitlist is switched off, the waiting guests at the tail
   * when the limit is lowered, offers keep their hold) and e-mails each of them. Refused for
   * one-to-one meeting types (VALIDATION_ERROR points to meetings.types.details.update with format
   * group). Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.waitlist.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `WAITLIST_HAS_ENTRIES`: Guests are waiting at an upcoming session; pass existingWaitlist keep or
   *   close. Recovery: `meetings.types.waitlist.update`.
   *
   * @example Switch the waitlist of a webinar off and close the queue
   * ```ts
   * await moreflow.meetings.typesWaitlistUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   waitlistEnabled: false,
   *   existingWaitlist: "close"
   * });
   * ```
   *
   * @example Limit the queue to 10 guests and keep those already waiting
   * ```ts
   * await moreflow.meetings.typesWaitlistUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   waitlistMaxEntries: 10,
   *   existingWaitlist: "keep"
   * });
   * ```
   *
   * @example Close the waitlist one day before the start
   * ```ts
   * await moreflow.meetings.typesWaitlistUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   waitlistCutoffMinutes: 1440
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesWaitlistUpdate(
    input: MeetingsContractMap["meetings.types.waitlist.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.waitlist.update"]['output']>;

  /**
   * Update meetings types webinar.
   *
   * Updates only the webinar settings of one group meeting type; omitted fields keep their stored
   * values. A draft premiere may wait for its webinarVideoId (meetings.types.publish requires it); a
   * published premiere without one is refused with WEBINAR_VIDEO_REQUIRED. webinarVideoId null
   * clears the video. webinarReplayAvailableHours null is unlimited while webinarReplayEnabled is
   * true. webinarAttendanceMinimumSeconds is the watch time that counts an attendee as attended (300
   * by default). webinarOffers replaces the whole list (at most 10); each entry gives exactly one of
   * offerId or productId. webinarAutoPublishReplay turns a finished session recording into a gated
   * funnel of webinarAutoPublishMode (session_replay or evergreen) once its video is ready. Refused
   * for one-to-one meeting types (VALIDATION_ERROR points to meetings.types.details.update with
   * format group). Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.webinar.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `WEBINAR_VIDEO_REQUIRED`: A published premiere requires webinarVideoId. Recovery:
   *   `meetings.types.webinar.update`.
   *
   * @example Deliver a webinar as a premiere of a recorded video
   * ```ts
   * await moreflow.meetings.typesWebinarUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   webinarDelivery: "premiere",
   *   webinarVideoId: "76000000-0000-4000-8000-000000000101"
   * });
   * ```
   *
   * @example Keep the replay for three days and count 10 minutes as attended
   * ```ts
   * await moreflow.meetings.typesWebinarUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   webinarReplayEnabled: true,
   *   webinarReplayAvailableHours: 72,
   *   webinarAttendanceMinimumSeconds: 600
   * });
   * ```
   *
   * @example Back to the session meeting link, no offers
   * ```ts
   * await moreflow.meetings.typesWebinarUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   webinarDelivery: "external_link",
   *   webinarOffers: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesWebinarUpdate(
    input: MeetingsContractMap["meetings.types.webinar.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.webinar.update"]['output']>;

  /**
   * Get meetings types webinar limit.
   *
   * Returns the webinar entitlement the account may use: roomSize (plan value, capped by the
   * platform maximum), maxSessionMinutes and maxHosts (platform maxima). Group meeting types and
   * sessions above these values are refused with WEBINAR_LIMIT_EXCEEDED.
   *
   * Operation `meetings.types.webinarLimits.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_LIMIT_EXCEEDED`: A webinar size, session length or host count is above the account plan
   *   limit. Recovery: `billing.entitlements.get`.
   *
   * @example Read the webinar limits of an account
   * ```ts
   * await moreflow.meetings.typesWebinarLimitsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  typesWebinarLimitsGet(
    input?: MeetingsContractMap["meetings.types.webinarLimits.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.webinarLimits.get"]['output']>;

  /**
   * Get meetings webinar funnels analytics.
   *
   * Read-only; requires scheduling management rights. totalRegistrations counts leads; started
   * counts leads who watched at least one second; milestoneCounts counts leads per reached watch
   * percentage; averageWatchedPercent is the mean highest watched percent over all leads. ctaClicks
   * counts first clicks per lead and CTA; attributedPurchases counts purchases whose checkout
   * started from a replay CTA on the public funnel page.
   *
   * Operation `meetings.webinarFunnels.analytics.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   *
   * @example Funnel analytics
   * ```ts
   * await moreflow.meetings.webinarFunnelsAnalyticsGet({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webinarFunnelsAnalyticsGet(
    input: MeetingsContractMap["meetings.webinarFunnels.analytics.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.analytics.get"]['output']>;

  /**
   * Archive meetings webinar funnel.
   *
   * Requires scheduling management rights. Closes the public page for new registrations and playback
   * while keeping registrations and analytics readable; reopen with
   * meetings.webinarFunnels.unarchive. Archiving an archived funnel changes nothing and returns it.
   *
   * Operation `meetings.webinarFunnels.archive` (mutation, beta, contract v2).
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
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   *
   * @example Archive a funnel
   * ```ts
   * await moreflow.meetings.webinarFunnelsArchive({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webinarFunnelsArchive(
    input: MeetingsContractMap["meetings.webinarFunnels.archive"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.archive"]['output']>;

  /**
   * Create meetings webinar funnel.
   *
   * Requires scheduling management rights. mode session_replay replays one finished, not cancelled
   * group session (groupSessionId; GROUP_SESSION_NOT_FINISHED otherwise) and takes the meeting type
   * of that session; one session has at most one replay funnel (WEBINAR_REPLAY_EXISTS points to the
   * existing one). mode evergreen is an always-on funnel of any ready video, optionally tied to a
   * webinar meetingTypeId. hostedVideoId must be a video of the account (NOT_FOUND points to
   * videos.list) that is ready, not deleted and hosted as r2_hls (HOSTED_VIDEO_NOT_READY points to
   * videos.get). The slug must be free in the account (FUNNEL_SLUG_TAKEN). expiresAt defaults to the
   * session end plus expiryHours; an evergreen funnel never expires and rejects a non-null expiresAt
   * (VALIDATION_ERROR). CTAs are validated (unique keys, valid triggers), and each CTA target
   * (offerId, productId, bookingMeetingTypeId) must be a record of the account (NOT_FOUND points to
   * offers.list, products.list or meetings.types.list). Returns the funnel with its public URL and
   * readiness.
   *
   * Operation `meetings.webinarFunnels.create` (mutation, beta, contract v2).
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
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `HOSTED_VIDEO_NOT_READY`: The video is deleted, still processing, errored, or not hosted as
   *   r2_hls. Recovery: `operations.discovery.get`.
   * - `FUNNEL_SLUG_TAKEN`: Another funnel of the account already uses the slug. Recovery:
   *   `operations.discovery.get`.
   * - `WEBINAR_REPLAY_EXISTS`: The group session already has a replay funnel. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `GROUP_SESSION_NOT_FINISHED`: The group session has not ended yet or was cancelled. Recovery:
   *   `meetings.groupSessions.list`.
   * - `MEETING_TYPE_NOT_FOUND`: The evergreen meetingTypeId does not exist in the account. Recovery:
   *   `meetings.types.list`.
   *
   * @example Replay a finished webinar for three days
   * ```ts
   * await moreflow.meetings.webinarFunnelsCreate({
   *   mode: "session_replay",
   *   groupSessionId: "4a8e2c6f-1b3d-4f9a-8c7e-2d5b0f6a9c31",
   *   hostedVideoId: "76000000-0000-4000-8000-000000000101",
   *   slug: "masterclass-replay",
   *   title: "Masterclass replay",
   *   expiryHours: 72,
   *   status: "published"
   * });
   * ```
   *
   * @example Evergreen webinar with an offer at minute 40
   * ```ts
   * await moreflow.meetings.webinarFunnelsCreate({
   *   mode: "evergreen",
   *   hostedVideoId: "76000000-0000-4000-8000-000000000101",
   *   slug: "evergreen-masterclass",
   *   title: "Masterclass on demand",
   *   ctas: [
   *     {
   *       key: "offer:program",
   *       target: {
   *         kind: "offer",
   *         offerId: "8c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   *       },
   *       trigger: {
   *         kind: "at_seconds",
   *         appearAtSeconds: 2400
   *       },
   *       visibleForSeconds: null
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webinarFunnelsCreate(
    input: MeetingsContractMap["meetings.webinarFunnels.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.create"]['output']>;

  /**
   * Get meetings webinar funnel.
   *
   * Read-only; any active member of the account. publicUrl is <base>/<accountSlug>/w/<slug>.
   * readiness.effectiveStatus reads a published funnel past expiresAt as expired; readiness.problems
   * says what keeps it from serving visitors (draft, expired, video not ready). canManage tells
   * whether meetings.webinarFunnels.update, archive, registrations.list and analytics.get are
   * allowed.
   *
   * Operation `meetings.webinarFunnels.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   *
   * @example Read a funnel
   * ```ts
   * await moreflow.meetings.webinarFunnelsGet({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webinarFunnelsGet(
    input: MeetingsContractMap["meetings.webinarFunnels.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.get"]['output']>;

  /**
   * List meetings webinar funnels.
   *
   * Read-only; any active member. Filters: meetingTypeId, groupSessionId (its replay funnel), mode,
   * status (stored status; readiness.effectiveStatus shows expiry). Oldest first; limit 1 to 100
   * (default 25), pass nextCursor as cursor. Each item has its public URL, readiness,
   * registrationCount and canManage.
   *
   * Operation `meetings.webinarFunnels.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.webinarFunnels.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `INVALID_CURSOR`: The cursor is not valid for this list. Recovery: `operations.discovery.get`.
   *
   * @example Published evergreen funnels
   * ```ts
   * await moreflow.meetings.webinarFunnelsList({
   *   mode: "evergreen",
   *   status: "published"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webinarFunnelsList(
    input?: MeetingsContractMap["meetings.webinarFunnels.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.list"]['output']>;

  /**
   * List meetings webinar funnels registrations.
   *
   * Read-only; requires scheduling management rights. Oldest first; limit 1 to 100 (default 50),
   * pass nextCursor as cursor. clientId links the CRM client (clients.get). ctaInteractions counts
   * the first CTA clicks of the lead and the purchases attributed through a replay CTA checkout.
   *
   * Operation `meetings.webinarFunnels.registrations.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("meetings.webinarFunnels.registrations.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.webinarFunnels.registrations.list`.
   *
   * @example Leads of a funnel
   * ```ts
   * await moreflow.meetings.webinarFunnelsRegistrationsList({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webinarFunnelsRegistrationsList(
    input: MeetingsContractMap["meetings.webinarFunnels.registrations.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.registrations.list"]['output']>;

  /**
   * Unarchive meetings webinar funnel.
   *
   * Requires scheduling management rights. Restores an archived funnel to draft status and clears
   * archivedAt; unarchiving a non-archived funnel returns it unchanged.
   *
   * Operation `meetings.webinarFunnels.unarchive` (mutation, beta, contract v2).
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
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   *
   * @example Unarchive a funnel
   * ```ts
   * await moreflow.meetings.webinarFunnelsUnarchive({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webinarFunnelsUnarchive(
    input: MeetingsContractMap["meetings.webinarFunnels.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.unarchive"]['output']>;

  /**
   * Update meetings webinar funnel.
   *
   * Requires scheduling management rights. Omitted fields keep their values; ctas and handouts
   * replace the whole list. Switching mode to evergreen clears the group session and expiry, and an
   * evergreen funnel rejects a non-null expiresAt (VALIDATION_ERROR); switching to session_replay
   * needs a finished groupSessionId. A new hostedVideoId must be a video of the account (NOT_FOUND)
   * that is ready and hosted as r2_hls (HOSTED_VIDEO_NOT_READY); every CTA target must be an offer,
   * product or meeting type of the account (NOT_FOUND). Changing expiryHours recomputes expiresAt
   * from the session end unless expiresAt is given. status follows draft -> published|archived,
   * published -> draft|archived, expired -> published|archived (INVALID_STATE_TRANSITION otherwise);
   * publishing needs a ready video. An archived funnel cannot be changed. Returns the stored funnel.
   *
   * Operation `meetings.webinarFunnels.update` (mutation, beta, contract v2).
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
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `HOSTED_VIDEO_NOT_READY`: The video is deleted, still processing, errored, or not hosted as
   *   r2_hls. Recovery: `operations.discovery.get`.
   * - `FUNNEL_SLUG_TAKEN`: Another funnel of the account already uses the slug. Recovery:
   *   `operations.discovery.get`.
   * - `WEBINAR_REPLAY_EXISTS`: The group session already has a replay funnel. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `GROUP_SESSION_NOT_FINISHED`: The group session has not ended yet or was cancelled. Recovery:
   *   `meetings.groupSessions.list`.
   * - `INVALID_STATE_TRANSITION`: The funnel cannot move from its status to the requested one.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Publish a funnel
   * ```ts
   * await moreflow.meetings.webinarFunnelsUpdate({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42",
   *   status: "published"
   * });
   * ```
   *
   * @example Add a booking CTA at the end of the video
   * ```ts
   * await moreflow.meetings.webinarFunnelsUpdate({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42",
   *   ctas: [
   *     {
   *       key: "booking:call",
   *       target: {
   *         kind: "booking",
   *         bookingMeetingTypeId: "3c7a9e1b-5d2f-4b8a-9c6e-1f0d3b5a7c29"
   *       },
   *       trigger: {
   *         kind: "video_end"
   *       },
   *       visibleForSeconds: null
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webinarFunnelsUpdate(
    input: MeetingsContractMap["meetings.webinarFunnels.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.update"]['output']>;

  /**
   * Get meetings workbench.
   *
   * Groups the account's meetings into action queues relative to now: needsOutcome (past meetings
   * without a recorded result), today, upcoming, noShows, recentlyCompleted, or all. Each queue is
   * capped by limit and carries the meeting with its client. Narrow with calendarId or
   * meetingTypeId, pass timezone for day boundaries, and pick queues with includeQueues.
   *
   * Operation `meetings.workbench.get` (query, beta, contract v3).
   *
   * @example Meetings that still need an outcome plus today's schedule
   * ```ts
   * await moreflow.meetings.workbenchGet({
   *   nowAt: "2026-09-14T07:30:00.000Z",
   *   timezone: "Europe/Berlin",
   *   includeQueues: [
   *     "needs_outcome",
   *     "today"
   *   ],
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  workbenchGet(
    input: MeetingsContractMap["meetings.workbench.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.workbench.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface MeetingsFlatMethods {
  /**
   * Update meetings attendance.
   *
   * Boolean convenience over meetings.status.update: attended=true records the meeting as completed,
   * attended=false as no_show, then applies the meeting type's client outcome mapping, logs an
   * activity, and dispatches automation triggers. Repeating the same value is idempotent; the
   * opposite value overrides it. attended=null clears a recorded mark: the meeting returns to
   * scheduled, the CRM client status is left unchanged, and an activity is logged. Clearing an
   * unmarked meeting is idempotent.
   *
   * Operation `meetings.attendance.update` (mutation, beta, contract v2).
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
   * - `MEETING_OUTCOME_TRANSITION_REJECTED`: The meeting is too far in the future or its current
   *   status does not accept this outcome. Recovery: `meetings.get`.
   *
   * @example Client attended the kickoff
   * ```ts
   * await moreflow.meetingsAttendanceUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   attended: true
   * });
   * ```
   *
   * @example Clear a no-show mark recorded by mistake
   * ```ts
   * await moreflow.meetingsAttendanceUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   attended: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsAttendanceUpdate(
    input: MeetingsContractMap["meetings.attendance.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.attendance.update"]['output']>;

  /**
   * List meetings availability days.
   *
   * Computes the free slots for every date from startDate to endDate (YYYY-MM-DD, inclusive, booking
   * timezone, at most 42 days) with one read of meetings and connected calendar events. Each date
   * follows the same rules as the single-date availability read; dates before today return no slots.
   * degraded true means the connected calendar could not be read and no date reports slots.
   * Read-only; book a slot with the meeting create operation.
   *
   * Operation `meetings.availability.days.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.availability.days.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: More than one connected credential matches the calendar (reason
   *   calendar_credentials_ambiguous); reconnect the intended calendar account. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   * - `PROVIDER_ERROR`: The calendar provider refused the busy-time request. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider did not answer; busy times cannot be verified.
   *   Retry later. Recovery: `meetings.availability.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.availability.days.list`.
   *
   * @example Free slots for the current week
   * ```ts
   * await moreflow.meetingsAvailabilityDaysList({
   *   meetingTypeId: "2c6e8a0b-4d1f-4b3e-a5c7-9e1f3a5b7c92",
   *   startDate: "2026-09-14",
   *   endDate: "2026-09-15",
   *   mode: "optimized"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsAvailabilityDaysList(
    input: MeetingsContractMap["meetings.availability.days.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availability.days.list"]['output']>;

  /**
   * Get meetings availability.
   *
   * Computes the free slots for the given meeting type on the given date (YYYY-MM-DD) from working
   * hours, existing meetings, and connected calendar events. mode optimized returns a compact set of
   * well-spaced slots, all returns every slot at the given interval; buffers and blockAllDayEvents
   * tighten availability, and excludeMeetingId frees the slot of a meeting being rescheduled.
   * Read-only; book a slot with the meeting create operation.
   *
   * Operation `meetings.availability.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: More than one connected credential matches the calendar (reason
   *   calendar_credentials_ambiguous); reconnect the intended calendar account. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   * - `PROVIDER_ERROR`: The calendar provider refused the busy-time request. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider did not answer; busy times cannot be verified.
   *   Retry later. Recovery: `meetings.availability.get`.
   *
   * @example Free slots for a 30-minute intro call
   * ```ts
   * await moreflow.meetingsAvailabilityGet({
   *   meetingTypeId: "2c6e8a0b-4d1f-4b3e-a5c7-9e1f3a5b7c92",
   *   availabilityDate: "2026-09-16",
   *   mode: "optimized"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsAvailabilityGet(
    input: MeetingsContractMap["meetings.availability.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availability.get"]['output']>;

  /**
   * Get meetings availability next slot.
   *
   * Searches forward from fromDate (YYYY-MM-DD, booking timezone, never before today) to the end of
   * the meeting type preview window (previewDays from today, 60 days when unset) and returns the
   * earliest free slot of each of the next limit days (default 3, at most 5) that have availability.
   * An empty suggestions list means nothing is free in the window. degraded true means the connected
   * calendar could not be read and no suggestion is made. The search reads the calendar in 42-day
   * windows and is bounded; partial true with scannedThrough means it stopped early, so continue
   * from the day after scannedThrough. Read-only; book a slot with the meeting create operation.
   *
   * Operation `meetings.availability.nextSlot.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: More than one connected credential matches the calendar (reason
   *   calendar_credentials_ambiguous); reconnect the intended calendar account. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   * - `PROVIDER_ERROR`: The calendar provider refused the busy-time request. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider did not answer; busy times cannot be verified.
   *   Retry later. Recovery: `meetings.availability.get`.
   *
   * @example Next free intro call after a fully booked day
   * ```ts
   * await moreflow.meetingsAvailabilityNextSlotGet({
   *   meetingTypeId: "2c6e8a0b-4d1f-4b3e-a5c7-9e1f3a5b7c92",
   *   fromDate: "2026-09-16",
   *   limit: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsAvailabilityNextSlotGet(
    input: MeetingsContractMap["meetings.availability.nextSlot.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availability.nextSlot.get"]['output']>;

  /**
   * Delete meetings availability rule.
   *
   * Deletes the availability rule identified by availabilityRuleId; the meeting type it belonged to
   * stops offering those booking windows immediately. Calendar templates cannot be deleted while
   * they are the default or the owner's only template: choose another default or create another
   * template first. Requires scheduling management rights and always asks for confirmation because
   * the deletion cannot be undone. Returns an empty object.
   *
   * Operation `meetings.availabilityRules.delete` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The availability rule is the owner default, the only template, or used by a
   *   published meeting type. Recovery: `meetings.availabilityRules.update`.
   *
   * @example Remove an outdated availability rule
   * ```ts
   * await moreflow.meetingsAvailabilityRulesDelete({
   *   availabilityRuleId: "e4a1d7b9-2c63-4f8a-b5d0-9e6c3a2f1b47"
   * });
   * ```
   *
   * @example Delete an availability rule
   * ```ts
   * await moreflow.meetingsAvailabilityRulesDelete({
   *   availabilityRuleId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsAvailabilityRulesDelete(
    input: MeetingsContractMap["meetings.availabilityRules.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availabilityRules.delete"]['output']>;

  /**
   * List meetings availability rules.
   *
   * Returns one page of availability rules of the account with their timezone, weeklyWindows, and
   * dateOverrides, optionally narrowed to one meetingTypeId or ownerUserId. Whether the caller may
   * manage availability rules: meetings.capabilities.get. Use limit (1–100, default 25) and
   * nextCursor to read subsequent pages. Read-only.
   *
   * Operation `meetings.availabilityRules.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.availabilityRules.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.availabilityRules.list`.
   *
   * @example Show the booking windows of one meeting type
   * ```ts
   * await moreflow.meetingsAvailabilityRulesList({
   *   meetingTypeId: "b2e7c4d1-58a3-4f9e-a6c2-7d0f3e9b1c58"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsAvailabilityRulesList(
    input?: MeetingsContractMap["meetings.availabilityRules.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availabilityRules.list"]['output']>;

  /**
   * Update meetings availability rule.
   *
   * Stores an availability rule: the timezone, the recurring weeklyWindows (entries like { day,
   * start, end, available }; available false keeps the day closed), and optional dateOverrides for
   * specific dates. Pass exactly one of meetingTypeId (create or replace the rule for that meeting
   * type) or availabilityRuleId (create with a fresh UUID or update an existing rule). Requires
   * scheduling management rights; omitted fields on an existing rule keep their stored values.
   * metadata.default true makes the template the only default of its owner in the same write;
   * turning off the only default of an owner is refused with CONFLICT availability_default_required.
   * The first template of an owner becomes their default. Returns the stored rule.
   *
   * Operation `meetings.availabilityRules.update` (mutation, beta, contract v3).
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
   * - `CONFLICT`: Turning off the only default availability template or reusing an existing
   *   availability rule id. Recovery: `meetings.availabilityRules.list`.
   *
   * @example Allow bookings Monday to Friday, 09:00 to 17:00 Berlin time
   * ```ts
   * await moreflow.meetingsAvailabilityRulesUpdate({
   *   meetingTypeId: "b2e7c4d1-58a3-4f9e-a6c2-7d0f3e9b1c58",
   *   timezone: "Europe/Berlin",
   *   weeklyWindows: [
   *     {
   *       day: "monday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     },
   *     {
   *       day: "tuesday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     },
   *     {
   *       day: "wednesday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     },
   *     {
   *       day: "thursday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     },
   *     {
   *       day: "friday",
   *       start: "09:00",
   *       end: "15:00",
   *       available: true
   *     }
   *   ],
   *   dateOverrides: [
   *     {
   *       date: "2026-10-03",
   *       available: false
   *     }
   *   ]
   * });
   * ```
   *
   * @example Update an availability rule
   * ```ts
   * await moreflow.meetingsAvailabilityRulesUpdate({
   *   availabilityRuleId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   timezone: "Europe/Berlin",
   *   weeklyWindows: [
   *     {
   *       day: "monday",
   *       start: "09:00",
   *       end: "17:00",
   *       available: true
   *     }
   *   ],
   *   dateOverrides: [
   *     {
   *       date: "2026-10-03",
   *       available: false
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsAvailabilityRulesUpdate(
    input?: MeetingsContractMap["meetings.availabilityRules.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.availabilityRules.update"]['output']>;

  /**
   * Get meetings booking domain.
   *
   * Returns the account allowlist of websites that may register for webinar and group meeting types.
   * An empty allowlist means only moreflow's own booking page may register. Visible to every active
   * member; updating needs an owner or admin.
   *
   * Operation `meetings.bookingDomains.get` (query, beta, contract v1).
   *
   * @example Get allowed booking domains
   * ```ts
   * await moreflow.meetingsBookingDomainsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsBookingDomainsGet(
    input?: MeetingsContractMap["meetings.bookingDomains.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.bookingDomains.get"]['output']>;

  /**
   * Update meetings booking domain.
   *
   * Replaces the account allowlist of websites that may register for webinar and group meeting
   * types. Hostnames are normalized and must be bare, fully qualified names; an invalid one fails
   * with BOOKING_DOMAIN_INVALID and lists it. At most 50 distinct hostnames are allowed
   * (BOOKING_DOMAIN_LIMIT_REACHED otherwise). Requires an owner or admin.
   *
   * Operation `meetings.bookingDomains.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `BOOKING_DOMAIN_INVALID`: One or more submitted booking domains are not bare fully qualified
   *   hostnames. Recovery: `meetings.bookingDomains.update`.
   * - `BOOKING_DOMAIN_LIMIT_REACHED`: More than the maximum allowed number of distinct booking domains
   *   were submitted. Recovery: `meetings.bookingDomains.update`.
   *
   * @example Allow an events site to register for webinars
   * ```ts
   * await moreflow.meetingsBookingDomainsUpdate({
   *   domains: [
   *     "events.acme.test"
   *   ]
   * });
   * ```
   *
   * @example Update allowed booking domains
   * ```ts
   * await moreflow.meetingsBookingDomainsUpdate({
   *   domains: [
   *     "events.acme.test"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsBookingDomainsUpdate(
    input: MeetingsContractMap["meetings.bookingDomains.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.bookingDomains.update"]['output']>;

  /**
   * List meetings calendars events.
   *
   * Returns normalized events (summary, start, end, all-day flag, transparency) of one connected
   * Google, Outlook or Apple calendar within a time window, merged across its provider calendar ids
   * and paged by cursor. Read-only; use it to see what blocks availability.
   *
   * Operation `meetings.calendars.events.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.calendars.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.calendars.events.list`.
   *
   * @example List connected calendar events
   * ```ts
   * await moreflow.meetingsCalendarsEventsList({
   *   calendarId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c",
   *   providerCalendarIds: [
   *     "primary"
   *   ],
   *   startsAt: "2026-10-01T00:00:00.000Z",
   *   endsAt: "2026-10-02T00:00:00.000Z",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsCalendarsEventsList(
    input: MeetingsContractMap["meetings.calendars.events.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.calendars.events.list"]['output']>;

  /**
   * Get meetings calendars health.
   *
   * Checks each selected Google, Outlook or Apple calendar against its stored connection and returns
   * a per-calendar status, with a recovery step (reconnect) for any connection that was revoked or
   * expired. Read-only; run it when bookings stop syncing.
   *
   * Operation `meetings.calendars.health.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: A connected calendar credential or provider state conflicts with the health check.
   *   Recovery: `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The calendar provider rejected the stored credentials. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_ERROR`: The calendar provider returned an unexpected error. Recovery:
   *   `meetings.calendars.health.get`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider is temporarily unavailable. Recovery:
   *   `meetings.calendars.health.get`.
   *
   * @example Check calendar connection health
   * ```ts
   * await moreflow.meetingsCalendarsHealthGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsCalendarsHealthGet(
    input?: MeetingsContractMap["meetings.calendars.health.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.calendars.health.get"]['output']>;

  /**
   * List meetings calendars.
   *
   * Returns the calendars configured for scheduling in the account with their owner, provider
   * connection, and booking settings. Optional ownerUserId narrows the list to calendars owned by
   * one user. Whether the caller may create or change calendars: meetings.capabilities.get.
   *
   * Operation `meetings.calendars.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("meetings.calendars.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.calendars.list`.
   *
   * @example Show the calendars a sales rep can book into
   * ```ts
   * await moreflow.meetingsCalendarsList({
   *   ownerUserId: "a1d2c3b4-e5f6-4a7b-8c9d-0e1f2a3b4c5d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsCalendarsList(
    input?: MeetingsContractMap["meetings.calendars.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.calendars.list"]['output']>;

  /**
   * Update meetings calendar.
   *
   * Creates a new booking calendar or updates an existing calendar display name, timezone, provider,
   * or selection flag. Stored credential references are never accepted or returned by this
   * operation. Requires scheduling management rights.
   *
   * Operation `meetings.calendars.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Update a booking calendar
   * ```ts
   * await moreflow.meetingsCalendarsUpdate({
   *   calendarId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c",
   *   provider: "google",
   *   displayName: "Primary Calendar",
   *   timezone: "Europe/Berlin",
   *   selected: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsCalendarsUpdate(
    input: MeetingsContractMap["meetings.calendars.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.calendars.update"]['output']>;

  /**
   * Cancel meeting.
   *
   * Sets the meeting to cancelled with the optional cancellationReason, deletes or cancels the
   * provider calendar event, records a client activity, emits webhooks, and triggers automations.
   * Guests are informed, so confirmation is always required; the only recovery is booking a new
   * meeting with meetings.create.
   *
   * Operation `meetings.cancel` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The meeting changed before cancellation could be saved. Recovery: `meetings.list`.
   *
   * @example Cancel because the client postponed the project
   * ```ts
   * await moreflow.meetingsCancel({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   cancellationReason: "Client postponed the project to Q1 2027."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsCancel(
    input: MeetingsContractMap["meetings.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.cancel"]['output']>;

  /**
   * Get meetings capabilities.
   *
   * Returns canManage (calendars, meeting types, availability) and, with meetingId of a room
   * meeting, canManageParticipants (a host or a scheduling manager).
   *
   * Operation `meetings.capabilities.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Scheduling capabilities
   * ```ts
   * await moreflow.meetingsCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsCapabilitiesGet(
    input?: MeetingsContractMap["meetings.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.capabilities.get"]['output']>;

  /**
   * Get meetings context.
   *
   * Returns a meeting briefing: the meeting itself (type, time, status, outcome), the linked CRM
   * client with contact data and pipeline status, open follow-ups, the synced calendar event, and
   * any contracts tied to the client. Use it to prepare for or debrief a single appointment.
   *
   * Operation `meetings.context.get` (query, beta, contract v3).
   *
   * @example Brief before a discovery call
   * ```ts
   * await moreflow.meetingsContextGet({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsContextGet(
    input: MeetingsContractMap["meetings.context.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.context.get"]['output']>;

  /**
   * Create meeting.
   *
   * Creates a meeting of the given meetingTypeId from startsAt to endsAt (ISO 8601; omit endsAt to
   * use the meeting type's current duration), optionally linked to a client, calendar, payment, or
   * booking reservation, and returns the stored meeting plus the post-persist effects (calendar
   * event, guest invitation, reminders, automation triggers). It contacts the calendar provider and
   * the guest, so it always requires confirmation; undo it with meetings.cancel, which cannot recall
   * invitations already delivered. A blocked client fails with CLIENT_BLOCKED (recovery
   * clients.lifecycle.blocks.delete) and a taken slot with CONFLICT reason slot_unavailable
   * (recovery meetings.availability.get).
   *
   * Operation `meetings.create` (mutation, stable, contract v1).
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
   * - `CLIENT_BLOCKED`: The requested CRM client is blocked. Recovery: `clients.list`.
   * - `CALENDAR_CONNECTION_REQUIRED`: The account has no calendar to book the meeting into. Recovery:
   *   `meetings.calendars.health.get`.
   * - `SESSION_FULL`: No seat remains at the requested group session start. Recovery:
   *   `meetings.availability.get`.
   * - `CONFLICT`: A concurrent booking claimed the requested slot. Recovery:
   *   `meetings.availability.get`.
   * - `PROVIDER_UNAVAILABLE`: Connected calendar availability cannot be verified. Recovery:
   *   `meetings.availability.get`.
   * - `PROVIDER_ERROR`: The calendar provider refused event creation. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   * - `RECIPIENT_NOT_ON_CLIENT`: The selected confirmation address is not a saved contact point of
   *   this client. Recovery: `clients.contactPoints.create`.
   * - `RECIPIENT_WRONG_KIND`: The selected contact point does not support the chosen confirmation
   *   channel. Recovery: `clients.contactPoints.create`.
   *
   * @example Book a 45-minute onboarding call
   * ```ts
   * await moreflow.meetingsCreate({
   *   meetingTypeId: "5b8c2d4e-6f7a-4b9c-8d1e-2f3a4b5c6d7e",
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   title: "Onboarding Nordlicht Consulting GmbH",
   *   startsAt: "2026-09-16T09:00:00.000Z",
   *   endsAt: "2026-09-16T09:45:00.000Z",
   *   timezone: "Europe/Berlin",
   *   locationType: "google_meet",
   *   guestEmail: "lena.fischer@example.com",
   *   guestName: "Lena Fischer"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsCreate(
    input: MeetingsContractMap["meetings.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.create"]['output']>;

  /**
   * Create meetings event.
   *
   * Creates a meeting without a meeting type from startsAt to endsAt: no availability check, booking
   * confirmation or reminder applies. clientId and dealId link it to the CRM (a deal alone lends its
   * client; a deal of another client fails with VALIDATION_ERROR). With calendarId on a connected
   * Google or Outlook calendar the provider event is written and the optional guest invited; without
   * it no provider event is written. A client activity is recorded when the event is about a client.
   * Move it with meetings.reschedule, change its details with meetings.events.update, cancel it with
   * meetings.cancel.
   *
   * Operation `meetings.events.create` (mutation, beta, contract v1).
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
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.lifecycle.blocks.delete`.
   * - `PROVIDER_ERROR`: The calendar provider refused the event; nothing was stored. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   *
   * @example Log an on-site visit about a deal
   * ```ts
   * await moreflow.meetingsEventsCreate({
   *   title: "Site visit Nordlicht",
   *   startsAt: "2026-09-16T09:00:00.000Z",
   *   endsAt: "2026-09-16T10:00:00.000Z",
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   dealId: "9e8d7c6b-5a4f-4e3d-8c2b-1a0f9e8d7c6b",
   *   location: "Hafenstraße 12, Hamburg"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsEventsCreate(
    input: MeetingsContractMap["meetings.events.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.events.create"]['output']>;

  /**
   * Update meetings event.
   *
   * Updates the given fields of a meeting created with meetings.events.create: omitted fields keep
   * their value and null clears an optional one. A deal of another client than the event fails with
   * VALIDATION_ERROR. The provider calendar event is re-synced; when the provider refuses, the
   * change stays stored and PROVIDER_ERROR names the calendar. Booked meetings and rooms are refused
   * with INVALID_STATE. Move times with meetings.reschedule, cancel with meetings.cancel.
   *
   * Operation `meetings.events.update` (mutation, beta, contract v1).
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
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.lifecycle.blocks.delete`.
   * - `PROVIDER_ERROR`: The calendar provider refused the event update; the change is stored and the
   *   next change retries. Recovery: `meetings.calendars.list`.
   *
   * @example Link the event to a deal
   * ```ts
   * await moreflow.meetingsEventsUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   dealId: "9e8d7c6b-5a4f-4e3d-8c2b-1a0f9e8d7c6b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsEventsUpdate(
    input: MeetingsContractMap["meetings.events.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.events.update"]['output']>;

  /**
   * Get meeting.
   *
   * Returns one stored meeting (title, status, start and end time, timezone, location, guest, and
   * linked client/calendar/meeting type). Fails with NOT_FOUND when the meeting does not exist in
   * the account. Read-only.
   *
   * Operation `meetings.get` (query, beta, contract v2).
   *
   * @example Read a meeting
   * ```ts
   * await moreflow.meetingsGet({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGet(
    input: MeetingsContractMap["meetings.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.get"]['output']>;

  /**
   * Create meetings group sessions attendance import.
   *
   * Reads the participants of the session meeting through its calendar provider (the Google Meet
   * conference records of a Google calendar session or the Teams attendance report of the join link
   * of an Outlook calendar session) and matches them to the attendees: by e-mail address first, then
   * by a unique normalized name. The connected host is never an attendee. Only a matched attendee is
   * proposed attended (or no_show when the provider reports too little time); an attendee without a
   * match is outcome unmatched and stays unmarked, because a missing report entry does not prove
   * absence. Participants that match nobody are listed in unmatchedParticipants. With apply omitted
   * or false the call only previews. With apply=true the proposals are recorded through the same
   * path as meetings.attendance.update, but only for matched attendees with no mark yet; marked
   * attendees are reported as skipped_marked and never overwritten. Fails with INVALID_STATE
   * session_not_ended before the session ends, UNSUPPORTED_PROVIDER for sessions without a Google or
   * Outlook calendar (mark attendance manually with meetings.attendance.update), NO_MEETING_LINK
   * when the session has no link, NOT_CONNECTED when the calendar connection is missing (recovery:
   * connect it), MISSING_SCOPES while the connection lacks the provider attendance access (for
   * Google sessions the calendar owner reconnects to grant attendance access, while other schedulers
   * mark attendance manually; for Teams sessions mark attendance manually with
   * meetings.attendance.update because its calendar connection does not request attendance access),
   * and PROVIDER_ERROR with reason provider_forbidden when the provider refuses the read for a
   * reason other than a missing scope (for example, the connected account is not the meeting
   * organiser). Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.attendanceImports.create` (mutation, beta, contract v2).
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
   * - `MISSING_SCOPES`: The calendar connection lacks provider attendance-read scopes. Recovery:
   *   `operations.discovery.get`.
   * - `NO_MEETING_LINK`: The group session has no provider meeting link. Recovery:
   *   `operations.discovery.get`.
   * - `NOT_CONNECTED`: The calendar connection for the session is missing. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The calendar provider refused or failed the attendance read. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_UNAVAILABLE`: The calendar provider attendance service is temporarily unavailable.
   *   Recovery: `operations.discovery.get`.
   * - `UNSUPPORTED_PROVIDER`: The session does not use a supported Google Meet or Teams calendar
   *   provider. Recovery: `operations.discovery.get`.
   *
   * @example Preview the attendance of an ended webinar
   * ```ts
   * await moreflow.meetingsGroupSessionsAttendanceImportsCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b"
   * });
   * ```
   *
   * @example Record the attendance of an ended webinar
   * ```ts
   * await moreflow.meetingsGroupSessionsAttendanceImportsCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   apply: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsAttendanceImportsCreate(
    input: MeetingsContractMap["meetings.groupSessions.attendanceImports.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.attendanceImports.create"]['output']>;

  /**
   * Create meetings group sessions attendee notification.
   *
   * Sends one plain-text email per attendee of a group session, for example when the join link
   * changed, the session starts soon, or the recording is available. audience selects all attendees
   * with a seat (default), only attended ones, or only no-shows. Attendees without an email address
   * are reported as skipped_no_email. Each attendee appears once even when several bookings share an
   * email. Each email is individually addressed; no attendee sees another address. Returns sent and
   * a per-attendee status without email addresses. Idempotent: calling again with the same
   * Idempotency-Key header (or the same subject, body and audience when omitted) does not send the
   * email again to the same attendee. Fails with RECIPIENT_LIMIT_EXCEEDED above 500 recipients,
   * VALIDATION_ERROR no_recipients when the audience is empty, and FORBIDDEN without scheduling
   * management rights. Limited to 10 calls per session per hour (RATE_LIMIT with retryAfterSeconds).
   *
   * Operation `meetings.groupSessions.attendeeNotifications.create` (mutation, beta, contract v2).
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
   * - `PROVIDER_UNAVAILABLE`: Email delivery is not configured. Recovery: `operations.discovery.get`.
   * - `RECIPIENT_LIMIT_EXCEEDED`: The selected audience exceeds 500 recipients. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Tell attendees the join link changed
   * ```ts
   * await moreflow.meetingsGroupSessionsAttendeeNotificationsCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   subject: "Neuer Zugangslink zum Webinar",
   *   body: "Der Zugangslink zum Webinar hat sich geändert. Den neuen Link finden Sie unten.",
   *   audience: "all"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsAttendeeNotificationsCreate(
    input: MeetingsContractMap["meetings.groupSessions.attendeeNotifications.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.attendeeNotifications.create"]['output']>;

  /**
   * Create meetings group sessions attendee removal.
   *
   * Host moderation: requires scheduling management rights on the webinar meeting type. Marks the
   * seat removed (removedAt) and revokes its webinar tickets in one write; a running live room
   * disconnects the seat through the provider. From then on the guest join flow refuses the seat
   * with SEAT_REMOVED and its later session calls with TICKET_INVALID. The booking itself (payment,
   * calendar) is unchanged; meetings.cancel cancels it. Removing a removed seat keeps the first
   * removedAt (changed false) and disconnects it again. Find seats with
   * meetings.groupSessions.engagement.list. Refused: NOT_FOUND (session or seat of another session
   * or account), FORBIDDEN.
   *
   * Operation `meetings.groupSessions.attendeeRemovals.create` (mutation, beta, contract v2).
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
   * - `MEETING_TYPE_NOT_FOUND`: The webinar meeting type of the session does not exist or is not
   *   visible. Recovery: `operations.discovery.get`.
   *
   * @example Remove a disruptive viewer
   * ```ts
   * await moreflow.meetingsGroupSessionsAttendeeRemovalsCreate({
   *   groupSessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsAttendeeRemovalsCreate(
    input: MeetingsContractMap["meetings.groupSessions.attendeeRemovals.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.attendeeRemovals.create"]['output']>;

  /**
   * Create meetings group sessions cancellation.
   *
   * Cancels the session for all attendees: the session is closed for new bookings at once, every
   * attendee meeting that can still be cancelled is cancelled (one cancellation e-mail with .ics
   * CANCEL each), and the organiser calendar event is removed once every attendee was cancelled.
   * Attendees that are completed or no-show are left as they are. A session that has started or
   * ended, or that is not scheduled, is refused with INVALID_STATE (reason session_started,
   * session_ended or session_not_scheduled). The result lists cancelledAttendeeIds (attendees this
   * call cancelled or whose cancellation e-mail it sent again), failedAttendees (each with code and
   * message), organiserEventCancelled, and paidAttendees: payments are never refunded here, so
   * refund them through the payment rules. Call the operation again with the same sessionId to
   * finish failedAttendees and to re-send the cancellation e-mail after a crash; each attendee gets
   * it once, because the e-mail key is stable per meeting. alreadyCancelled is true when an earlier
   * call already cancelled the session. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.cancellations.create` (mutation, beta, contract v2).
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
   * @example Cancel a webinar because the speaker is ill
   * ```ts
   * await moreflow.meetingsGroupSessionsCancellationsCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   cancellationReason: "Der Referent ist erkrankt. Wir melden uns mit einem neuen Termin."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsCancellationsCreate(
    input: MeetingsContractMap["meetings.groupSessions.cancellations.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.cancellations.create"]['output']>;

  /**
   * List meetings group sessions client engagement.
   *
   * Read-only; any active member of the account may read it. Lists the webinar seats linked to the
   * client (meeting.clientId), newest session first, paged with limit (max 100) and nextCursor. A
   * seat registered by guest e-mail alone, without a linked client, is not listed. Each item has the
   * webinar title (its meeting type name), the session start and end (the session is authoritative),
   * and the seat status; a cancelled seat is listed with status cancelled. engagement has the same
   * summary as meetings.groupSessions.engagement.list (watch time, ratio, milestones, chat, offer
   * clicks and purchases, join clicks) and is null unless the caller has scheduling management
   * rights (canManage of meetings.capabilities.get) and the webinar meeting type is visible to the
   * caller. Seats of other accounts are never listed. Fails with NOT_FOUND (reason client_not_found,
   * recovery clients.list) when the client does not exist, is deleted, or belongs to another
   * account. For one webinar's attendees use meetings.groupSessions.engagement.list. The account
   * comes from the authenticated tenant.
   *
   * Operation `meetings.groupSessions.clientEngagement.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("meetings.groupSessions.clientEngagement.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.clientEngagement.list`.
   *
   * @example List a client’s webinar seats
   * ```ts
   * await moreflow.meetingsGroupSessionsClientEngagementList({
   *   clientId: "30000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsClientEngagementList(
    input: MeetingsContractMap["meetings.groupSessions.clientEngagement.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.clientEngagement.list"]['output']>;

  /**
   * Create meetings group session.
   *
   * Creates a session of a group meeting type at startsAt (UTC, in the future, on a whole minute).
   * The session ends after the meeting type duration. Optional capacity overrides the meeting type
   * seats for this session only; title and description are shown on the public booking page. The
   * organiser event is written to the meeting type calendar immediately, so the join link exists
   * before the first registration. Without a calendar the session is stored without an event. Fails
   * with CONFLICT session_exists when a scheduled session already starts then (use
   * meetings.groupSessions.update), and with CONFLICT slot_unavailable when it overlaps another
   * session of the type. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: A scheduled session already starts at or overlaps startsAt. Recovery:
   *   `operations.discovery.get`.
   * - `WEBINAR_LIMIT_EXCEEDED`: The requested capacity or session duration exceeds the account webinar
   *   plan limits. Recovery: `operations.discovery.get`.
   *
   * @example Schedule a webinar on a specific date with 50 seats
   * ```ts
   * await moreflow.meetingsGroupSessionsCreate({
   *   meetingTypeId: "b2e7c4d1-58a3-4f9e-a6c2-7d0f3e9b1c58",
   *   startsAt: "2026-11-05T17:00:00.000Z",
   *   capacity: 50,
   *   title: "Steuern für Selbstständige",
   *   description: "Fragerunde zum Jahresabschluss."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsCreate(
    input: MeetingsContractMap["meetings.groupSessions.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.create"]['output']>;

  /**
   * Delete meetings group session.
   *
   * Deletes one group session. A session that still holds seats is refused with CONFLICT
   * session_has_registrations; its recovery is meetings.groupSessions.cancellations.create, which
   * cancels the attendees. Otherwise the session row is removed first and then its organiser
   * calendar event is cancelled; if that provider cancel fails the provider error is returned, and
   * the event must then be removed in the calendar. Requires scheduling management rights and always
   * asks for confirmation. Returns { deleted: true, sessionId }.
   *
   * Operation `meetings.groupSessions.delete` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The session still holds active registrations; cancel it first. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Delete a webinar that was scheduled by mistake
   * ```ts
   * await moreflow.meetingsGroupSessionsDelete({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsDelete(
    input: MeetingsContractMap["meetings.groupSessions.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.delete"]['output']>;

  /**
   * Get meetings group sessions engagement.
   *
   * Read-only; requires scheduling management rights on the webinar meeting type. Returns the same
   * attendee fields as meetings.groupSessions.engagement.list plus the seat's watch segments ordered
   * by startedAt. Segments are raw: an open segment has endedAt null, and a recorded segment carries
   * the media span it covered. pollAnswers lists the polls the seat answered, with the chosen option
   * labels. Fails with NOT_FOUND when the seat is not a seat of this session or the session belongs
   * to another account.
   *
   * Operation `meetings.groupSessions.engagement.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The webinar meeting type of the session does not exist or is not
   *   visible. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.engagement.get`.
   *
   * @example Engagement of one attendee
   * ```ts
   * await moreflow.meetingsGroupSessionsEngagementGet({
   *   groupSessionId: "4a8e2c6f-1b3d-4f9a-8c7e-2d5b0f6a9c31",
   *   meetingId: "8e1b5d9f-2c4a-4b7e-9d3f-6a0c2e8b5f14"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsEngagementGet(
    input: MeetingsContractMap["meetings.groupSessions.engagement.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.engagement.get"]['output']>;

  /**
   * List meetings group sessions engagement.
   *
   * Read-only; requires scheduling management rights on the webinar meeting type. Lists every seat
   * of the session, cancelled seats included with their status (they are not counted in totals).
   * Seats with no watching yet show zeros and null times. watchedSeconds is live wall-clock time
   * plus distinct recorded media seconds; watchedRatio divides it by the session length (or the
   * video length for premieres and replays), capped at 1. Fails with NOT_FOUND for a session of
   * another account. For the session header and the totals over its registered seats use
   * meetings.groupSessions.engagement.summary.get; for one attendee with raw segments use
   * meetings.groupSessions.engagement.get.
   *
   * Operation `meetings.groupSessions.engagement.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.groupSessions.engagement.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The webinar meeting type of the session does not exist or is not
   *   visible. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.engagement.list`.
   *
   * @example Attendee engagement of a webinar
   * ```ts
   * await moreflow.meetingsGroupSessionsEngagementList({
   *   groupSessionId: "4a8e2c6f-1b3d-4f9a-8c7e-2d5b0f6a9c31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsEngagementList(
    input: MeetingsContractMap["meetings.groupSessions.engagement.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.engagement.list"]['output']>;

  /**
   * Get meetings group sessions engagement summary.
   *
   * Read-only; requires scheduling management rights on the webinar meeting type. Returns the
   * session (startsAt, endsAt, status, delivery) and totals over its registered seats: registered
   * (seats not cancelled), joined (registered seats with a watch segment), averageWatchedRatio (mean
   * watchedRatio over registered seats, a seat that never joined counts as 0; the same definition as
   * meetings.groupSessions.funnel.get). Fails with NOT_FOUND for a session of another account. The
   * per-seat rows are meetings.groupSessions.engagement.list.
   *
   * Operation `meetings.groupSessions.engagement.summary.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The webinar meeting type of the session does not exist or is not
   *   visible. Recovery: `operations.discovery.get`.
   *
   * @example Engagement totals of a webinar
   * ```ts
   * await moreflow.meetingsGroupSessionsEngagementSummaryGet({
   *   groupSessionId: "4a8e2c6f-1b3d-4f9a-8c7e-2d5b0f6a9c31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsEngagementSummaryGet(
    input: MeetingsContractMap["meetings.groupSessions.engagement.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.engagement.summary.get"]['output']>;

  /**
   * Get meetings group sessions funnel.
   *
   * Read-only. Covers the group sessions that start in [fromAt, toAt) (at most 92 days; optionally
   * one meetingTypeId or one sessionId) and counts every attendee meeting of each session.
   * registrations: all attendee meetings, cancelled included. cancellations: attendee meetings with
   * status cancelled. active: attendee meetings holding a seat (not cancelled). attended: active
   * attendees with status completed. noShow: active attendees with status no_show. unmarked: active
   * minus attended minus noShow. Conversion is counted per distinct client among the active
   * attendees of a session (a client is counted once per session). An attendee is linked to a client
   * by clientId, or, for a guest without clientId, by the guest email when exactly one CRM client
   * owns that email. Each conversion fact must fall within [session.startsAt, session.startsAt +
   * conversionWindowDays] (both ends inclusive; conversionWindowDays 1 to 365, default 30).
   * becameClient: the client's lifecycle status is a client-stage status (contract_sent,
   * contract_viewed, contract_signed, payment_reminder_sent, or paid) and the client record last
   * changed within the window. Public booking creates the client as appointment_scheduled, so a
   * registrant alone never counts; the client record keeps only its last update time, which
   * approximates when the status was reached. gotDeal: a CRM deal of the client was created in the
   * window. paid: a succeeded payment of the client was received in the window (receivedAt, else
   * createdAt), excluding booking payments of any group session (the payment of a group seat, or a
   * payment linked to a group seat). converted: gotDeal or paid, or a contract of the client with
   * signedAt in the window. offerClicked: distinct active seats with a first click on an offer shown
   * in the webinar. offerPurchased: distinct active seats whose checkout for such an offer was paid;
   * a payment of a group seat never counts. Neither uses the conversion window. attendeeClients:
   * distinct clients among the active seats; conversionRate: converted divided by attendeeClients
   * (null without attendee clients). delivery (session and meeting type rows): external_link,
   * live_room or premiere, from the meeting type. averageWatchedRatio: mean watched ratio over the
   * active seats (a seat without watch time counts as 0), hosted sessions only (live_room,
   * premiere); null for external_link. joinClicked: distinct active seats with a join click on the
   * external webinar link, external_link sessions only; null for hosted sessions. Neither
   * averageWatchedRatio nor joinClicked uses the conversion window. meetingTypes sum the counts of
   * their sessions; totals sum all sessions, so a client who attended two sessions is counted in
   * both. Totals and meeting types weight averageWatchedRatio by seat (the watch ratios of all
   * hosted active seats, averaged once) and sum joinClicked over external_link sessions; a group
   * with no hosted (or no external_link) session reports null. Fails with VALIDATION_ERROR when to
   * is not after from, the range exceeds 92 days, more than 200 sessions match (narrow from/to), or
   * more than 2000 distinct clients are involved. capabilities.canManage tells whether the caller
   * may change scheduling settings. Returns empty lists and zero totals when no session matches.
   *
   * Operation `meetings.groupSessions.funnel.get` (query, beta, contract v2).
   *
   * @example Webinar funnel for the last month, 30-day window
   * ```ts
   * await moreflow.meetingsGroupSessionsFunnelGet({
   *   fromAt: "2026-09-01T00:00:00.000Z",
   *   toAt: "2026-10-01T00:00:00.000Z",
   *   conversionWindowDays: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsFunnelGet(
    input: MeetingsContractMap["meetings.groupSessions.funnel.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.funnel.get"]['output']>;

  /**
   * Get meetings group session.
   *
   * Returns one group session in the same shape as meetings.groupSessions.list plus its attendees:
   * every attendee meeting that is not cancelled, ordered by name, with meetingId, name, email,
   * clientId, paymentStatus (when the booking has a payment), bookingStatus, and attendance
   * (attended, no_show, or unmarked). Mark an attendee with meetings.attendance.update using the
   * attendee meetingId. Fails with NOT_FOUND for a session of another account.
   *
   * Operation `meetings.groupSessions.get` (query, beta, contract v2).
   *
   * @example Attendees of one webinar
   * ```ts
   * await moreflow.meetingsGroupSessionsGet({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsGet(
    input: MeetingsContractMap["meetings.groupSessions.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.get"]['output']>;

  /**
   * List meetings group sessions.
   *
   * Returns the group sessions that start in [fromAt, toAt) (at most 92 days), optionally narrowed
   * to one group meeting type. Each session reports capacity, booked seats (cancelled attendees
   * excluded), seatsRemaining, attendedCount, noShowCount, its status, and meetingLink when the
   * organiser event exists. canMove, canCancel and canDelete tell which whole-session actions the
   * caller may take now (the same gates the mutations apply; a started or ended session cannot be
   * moved or cancelled). Cancelled sessions are listed only while they still hold attendees.
   * capabilities.canManage tells whether the caller may change scheduling settings.
   * capabilities.canMarkAttendance tells whether the caller may mark attendance (any active member,
   * matching meetings.attendance.update). Read-only; mark attendance per attendee with
   * meetings.attendance.set.
   *
   * Operation `meetings.groupSessions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.groupSessions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.list`.
   *
   * @example Webinars of the next two weeks
   * ```ts
   * await moreflow.meetingsGroupSessionsList({
   *   fromAt: "2026-10-12T00:00:00.000Z",
   *   toAt: "2026-10-26T00:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsList(
    input: MeetingsContractMap["meetings.groupSessions.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.list"]['output']>;

  /**
   * Create meetings group sessions move.
   *
   * Moves the session and all its attendees to startsAt (UTC, in the future, on a whole minute); the
   * end follows the meeting type duration. The session row and the attendee meetings still at the
   * old start change in one transaction, so a seat is never counted twice or not at all. A session
   * that has started or ended cannot be moved: INVALID_STATE (reason session_started or
   * session_ended). The new start must be free: CONFLICT target_occupied when another session of the
   * type starts there or overlaps it, or when seats are held there by someone outside the session;
   * CONFLICT target_full when the attendees do not fit; CONFLICT pending_checkouts (retryable) while
   * a guest checkout still holds a seat at the current start (waitlist offers do not count);
   * VALIDATION_ERROR start_in_past; INVALID_STATE for a cancelled session. The organiser event moves
   * to the new start (or is recreated there when the calendar cannot update events). Each moved
   * attendee gets one reschedule e-mail with an updated .ics. Notifications after the move are
   * logged on failure and never undo it. The waitlist follows the session to its new start. The
   * result lists movedAttendeeIds and organiserEventMoved. Attendees already at the new start are
   * not moved again. Calling the operation again at the current start of the session re-sends the
   * reschedule e-mail to the attendees the earlier move left there and lists them in
   * movedAttendeeIds; the e-mail key is stable per attendee and update, so each attendee gets it
   * once. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.moves.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The target time is occupied, lacks capacity, or active checkouts hold seats.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Move a webinar one week later
   * ```ts
   * await moreflow.meetingsGroupSessionsMovesCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   startsAt: "2026-11-12T17:00:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsMovesCreate(
    input: MeetingsContractMap["meetings.groupSessions.moves.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.moves.create"]['output']>;

  /**
   * Update meetings group session.
   *
   * Updates one group session: capacity (seats for this session only; null returns to the meeting
   * type seats), title and description (null clears them). Fields that are omitted stay as they are.
   * A capacity below the seats already held at that start, or (on null) below the meeting type
   * seats, is refused with CONFLICT capacity_below_booked, whose details give booked and requested.
   * A cancelled session cannot be changed (INVALID_STATE). A session that a booking created (not
   * scheduled by the host) loses its seat override, title and description when a later booking
   * reopens it after it emptied; the host sets them again after that. Requires scheduling management
   * rights. Returns the session summary.
   *
   * Operation `meetings.groupSessions.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The requested capacity is below the number of already booked seats. Recovery:
   *   `operations.discovery.get`.
   * - `WEBINAR_LIMIT_EXCEEDED`: The requested capacity exceeds the account webinar room-size limit.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Raise the seats of one webinar to 80
   * ```ts
   * await moreflow.meetingsGroupSessionsUpdate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   capacity: 80
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsUpdate(
    input: MeetingsContractMap["meetings.groupSessions.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.update"]['output']>;

  /**
   * Create meetings group sessions waitlist entry.
   *
   * Adds a CRM client (clientId) or a free-text guest (guestName with guestEmail) to the waitlist of
   * one group session. Exactly one of the two forms is required. position is 1-based among the
   * active entries (it inserts before the entry there); omitted, the guest joins the tail. The
   * session must be scheduled, not started and before its waitlist cut-off (INVALID_STATE with
   * reason session_cancelled, session_started or cutoff_passed). A guest whose e-mail already holds
   * an active place gets CONFLICT with existingEntryId. While the session still has free seats the
   * call fails with INVALID_STATE reason seats_available and recovery to meetings.create. The
   * waitlist switch and its limit do not apply to host adds. A client without an e-mail address gets
   * VALIDATION_ERROR with recovery to clients.update. A waitlist e-mail with the leave link is sent
   * after the entry is stored. The CRM is not changed. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.waitlistEntries.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The guest e-mail already holds an active place on this waitlist. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Add a CRM client at the tail of a full webinar
   * ```ts
   * await moreflow.meetingsGroupSessionsWaitlistEntriesCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   clientId: "5a7c9e1b-3d2f-4a6b-8c0d-1e3f5a7b9c2d",
   *   language: "de"
   * });
   * ```
   *
   * @example Add a free-text guest at the second place
   * ```ts
   * await moreflow.meetingsGroupSessionsWaitlistEntriesCreate({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b",
   *   guestName: "Lena Berger",
   *   guestEmail: "lena@example.test",
   *   language: "en",
   *   position: 2
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsWaitlistEntriesCreate(
    input: MeetingsContractMap["meetings.groupSessions.waitlistEntries.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.create"]['output']>;

  /**
   * Delete meetings group sessions waitlist entry.
   *
   * Removes a waiting or offered entry from the waitlist of one group session: it closes as left
   * with closedReason removed_by_host, and a seat offer held for it is released so the next guest in
   * line gets it. notifyGuest (default true) e-mails the guest that they were removed. Returns the
   * removed entry and the active queue after the change. Fails with NOT_FOUND for an entry of
   * another account or an unknown entry, and INVALID_STATE reason entry_inactive (with
   * details.status) for an entry that already left, was promoted or expired. Requires scheduling
   * management rights.
   *
   * Operation `meetings.groupSessions.waitlistEntries.delete` (mutation, beta, contract v2).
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
   * @example Remove a waiting guest and tell them
   * ```ts
   * await moreflow.meetingsGroupSessionsWaitlistEntriesDelete({
   *   entryId: "9d2e4f6a-8b0c-4d2e-9f1a-3b5c7d9e1f2a"
   * });
   * ```
   *
   * @example Remove a guest without an e-mail
   * ```ts
   * await moreflow.meetingsGroupSessionsWaitlistEntriesDelete({
   *   entryId: "9d2e4f6a-8b0c-4d2e-9f1a-3b5c7d9e1f2a",
   *   notifyGuest: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsWaitlistEntriesDelete(
    input: MeetingsContractMap["meetings.groupSessions.waitlistEntries.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.delete"]['output']>;

  /**
   * List meetings group sessions waitlist entries.
   *
   * Returns the waitlist of one group session. Active entries come first in queue order with a
   * 1-based position, the guest name and email, language, status (waiting or offered),
   * offerExpiresAt for offers, and joinedAt. With includeClosed the promoted, expired and left
   * entries follow with position null, meetingId when a booking was made, and closedReason saying
   * why an entry closed (left, offer_expired, promotion_failed, session_cancelled, session_started,
   * disabled, limit_lowered or cutoff_passed). capabilities.canManage tells whether the caller may
   * change scheduling settings (the same gate meetings.groupSessions.list reports). Fails with
   * NOT_FOUND for a session of another account.
   *
   * Operation `meetings.groupSessions.waitlistEntries.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.groupSessions.waitlistEntries.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.groupSessions.waitlistEntries.list`.
   *
   * @example Active waitlist of one webinar
   * ```ts
   * await moreflow.meetingsGroupSessionsWaitlistEntriesList({
   *   sessionId: "3e5f7a9b-1c2d-4e6f-8a0b-2c4d6e8f0a1b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsWaitlistEntriesList(
    input: MeetingsContractMap["meetings.groupSessions.waitlistEntries.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.list"]['output']>;

  /**
   * Update meetings group sessions waitlist entries position.
   *
   * Moves an active (waiting or offered) entry directly before (beforeEntryId) or after
   * (afterEntryId) another active entry of the same session. Exactly one anchor is required. Returns
   * the active queue after the move in order, with 1-based positions, so the result can be shown as
   * it is. Fails with NOT_FOUND for an entry or anchor of another account or session, INVALID_STATE
   * reason entry_inactive when the moved guest has already left, was promoted or expired, and
   * INVALID_STATE reason offer_open when an offered guest would end up behind a waiting guest while
   * its offer is open. Sends no e-mail. Requires scheduling management rights.
   *
   * Operation `meetings.groupSessions.waitlistEntries.position.update` (mutation, beta, contract
   * v2).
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
   * @example Move a guest to the front of the queue
   * ```ts
   * await moreflow.meetingsGroupSessionsWaitlistEntriesPositionUpdate({
   *   entryId: "9d2e4f6a-8b0c-4d2e-9f1a-3b5c7d9e1f2a",
   *   beforeEntryId: "1f3a5c7e-9b1d-4f3a-8c5e-7a9b1d3f5c7e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsWaitlistEntriesPositionUpdate(
    input: MeetingsContractMap["meetings.groupSessions.waitlistEntries.position.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.position.update"]['output']>;

  /**
   * Create meetings group sessions waitlist seat offer.
   *
   * Gives one waiting guest of a group session the next free seat, out of queue order. A free
   * meeting type books the guest at once (the booking e-mail follows) and returns outcome booked
   * with meetingId. A paid meeting type holds the seat for the guest for 60 minutes, never past the
   * session start, and e-mails the offer: outcome offered with offerExpiresAt. Fails with CONFLICT
   * reason no_free_seat (recovery meetings.groupSessions.update to raise the capacity) when the
   * session is full, INVALID_STATE reason entry_not_waiting (with details.status) for an entry that
   * is offered, promoted, expired or left, INVALID_STATE reason cutoff_passed when the waitlist
   * cut-off has passed, and INVALID_STATE reason session_not_open when the session is cancelled or
   * has started. A booking that fails returns the booking error. Requires scheduling management
   * rights.
   *
   * Operation `meetings.groupSessions.waitlistSeatOffers.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The session has no free seat to offer. Recovery: `operations.discovery.get`.
   *
   * @example Offer a seat to a waiting guest of a paid webinar
   * ```ts
   * await moreflow.meetingsGroupSessionsWaitlistSeatOffersCreate({
   *   entryId: "9d2e4f6a-8b0c-4d2e-9f1a-3b5c7d9e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsGroupSessionsWaitlistSeatOffersCreate(
    input: MeetingsContractMap["meetings.groupSessions.waitlistSeatOffers.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.groupSessions.waitlistSeatOffers.create"]['output']>;

  /**
   * List meetings.
   *
   * Returns a page of meetings with their status, start and end time, meeting type, client, and
   * calendar, plus the total match count (taken with the first page; cursor pages repeat it). Narrow
   * by startsStartAt (inclusive) and startsEndAt (exclusive) on the start time (add endsStartAt for
   * meetings overlapping a calendar window), one status (or excludeStatus), clientId, hostUserId
   * (calendar owner), calendarId, or meetingTypeId; order with orderBy startsAt asc or startsAt desc
   * and page with cursor.
   *
   * Operation `meetings.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("meetings.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.list`.
   *
   * @example Upcoming scheduled meetings this week
   * ```ts
   * await moreflow.meetingsList({
   *   startsStartAt: "2026-09-14T00:00:00.000Z",
   *   startsEndAt: "2026-09-20T23:59:59.000Z",
   *   status: "scheduled",
   *   orderBy: "startsAt asc",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsList(
    input?: MeetingsContractMap["meetings.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.list"]['output']>;

  /**
   * Get meetings member settings.
   *
   * flowAutoJoin: Flow joins the member's meetings without a meeting type (meetings.rooms.create)
   * automatically when the first member enters. Off until the member turns it on. Typed meetings
   * follow their meeting type instead.
   *
   * Operation `meetings.memberSettings.get` (query, beta, contract v1).
   *
   * @example Does Flow join my meetings
   * ```ts
   * await moreflow.meetingsMemberSettingsGet({});
   * ```
   *
   * @example Get member meeting settings
   * ```ts
   * await moreflow.meetingsMemberSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsMemberSettingsGet(
    input?: MeetingsContractMap["meetings.memberSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.memberSettings.get"]['output']>;

  /**
   * Update meetings member settings.
   *
   * flowAutoJoin true: Flow joins the member's meetings without a meeting type automatically on the
   * first member entry (joins then need aiNoticeAccepted; the wallet and Flow consent rules apply).
   * Only the member's own settings change. Returns the stored settings.
   *
   * Operation `meetings.memberSettings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Let Flow join my meetings
   * ```ts
   * await moreflow.meetingsMemberSettingsUpdate({
   *   flowAutoJoin: true
   * });
   * ```
   *
   * @example Update member meeting settings
   * ```ts
   * await moreflow.meetingsMemberSettingsUpdate({
   *   flowAutoJoin: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsMemberSettingsUpdate(
    input: MeetingsContractMap["meetings.memberSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.memberSettings.update"]['output']>;

  /**
   * Create meetings participant.
   *
   * kind member adds a user of the account (role participant by default, or host); they enter via
   * the room host page in the moreflow web app and appear as attendees of the organizer's calendar
   * event when the meeting has one. A member added by someone else is notified in-app, and by e-mail
   * unless the organizer's calendar event already invites them. kind external adds a person by
   * e-mail and/or name, optionally linked to a CRM client (name and e-mail default from the client);
   * the response carries their personal joinUrl once for opening the guest room link. delivery link
   * (default) e-mails nothing; delivery email also sends them an invitation with the link and a
   * calendar file (invitationEmail reports the outcome), and later reschedules and cancellations
   * reach them by e-mail too. A member or e-mail that already takes part returns the existing
   * participant with created false and no link; with delivery email an invited external participant
   * is sent a new link instead (the previous one stops working). Host or scheduling manager only.
   * Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN, INVALID_STATE for a cancelled meeting or a
   * user who is not an active member, VALIDATION_ERROR for delivery email without an address.
   *
   * Operation `meetings.participants.create` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `PROVIDER_ERROR`: The participant change is saved, but the connected calendar refused the event
   *   update. Recovery: `meetings.calendars.list`.
   *
   * @example Invite a partner
   * ```ts
   * await moreflow.meetingsParticipantsCreate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   kind: "external",
   *   email: "lena.fischer@example.com",
   *   displayName: "Lena Fischer",
   *   delivery: "email"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsParticipantsCreate(
    input: MeetingsContractMap["meetings.participants.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.create"]['output']>;

  /**
   * Delete meetings participant.
   *
   * Marks the participant removed (returned with removedAt): their personal link answers
   * INVITE_REVOKED, their room tickets are revoked and a running room disconnects them. An invited
   * external participant with an e-mail address gets a withdrawal e-mail whose calendar file removes
   * the meeting; a member leaves the attendees of the organizer's calendar event and, when someone
   * else removed them, is notified in-app, and by e-mail unless that calendar event already tells
   * them. Removing a removed participant changes nothing. The booking guest cannot be removed
   * (BOOKING_GUEST_NOT_REMOVABLE, recovery meetings.cancel), nor the only host (LAST_HOST). Host or
   * scheduling manager only. Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.participants.delete` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LAST_HOST`: The participant is the only host of the meeting. Recovery:
   *   `meetings.participants.update`.
   * - `BOOKING_GUEST_NOT_REMOVABLE`: The participant is the guest of the booking; cancel the meeting
   *   instead. Recovery: `meetings.cancel`.
   * - `PROVIDER_ERROR`: The participant change is saved, but the connected calendar refused the event
   *   update. Recovery: `meetings.calendars.list`.
   *
   * @example Remove an invitee
   * ```ts
   * await moreflow.meetingsParticipantsDelete({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   participantId: "3b5d7f9a-1c2e-4a4b-8c6d-8e0f2a4b6c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsParticipantsDelete(
    input: MeetingsContractMap["meetings.participants.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.delete"]['output']>;

  /**
   * List meetings participants.
   *
   * Returns every participant of the meeting (hosts first): members with their userId, external
   * invitees with e-mail and name, each with role, origin and live room presence. Removed
   * participants only with includeRemoved. meetings.capabilities.get with meetingId tells whether
   * the caller may change them (a host or a scheduling manager). Personal links are never listed;
   * meetings.participants.rotateLink issues a new one. Refused: NOT_FOUND, MEETING_NOT_A_ROOM.
   *
   * Operation `meetings.participants.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.participants.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.participants.list`.
   *
   * @example Who is in the weekly sync
   * ```ts
   * await moreflow.meetingsParticipantsList({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsParticipantsList(
    input: MeetingsContractMap["meetings.participants.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.list"]['output']>;

  /**
   * Rotate meetings participant link.
   *
   * Mints a new link for an external participant and returns it once as joinUrl. The previous link
   * no longer resolves (NOT_FOUND), its room tickets are revoked and a running room disconnects the
   * participant. For the booking guest, the booking confirmation link answers INVITE_REVOKED in the
   * room (the manage link keeps working). Members have no link (VALIDATION_ERROR). Host or
   * scheduling manager only. Refused: NOT_FOUND (also for a removed participant),
   * MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.participants.rotateLink` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Replace a forwarded link
   * ```ts
   * await moreflow.meetingsParticipantsRotateLink({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   participantId: "3b5d7f9a-1c2e-4a4b-8c6d-8e0f2a4b6c8d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsParticipantsRotateLink(
    input: MeetingsContractMap["meetings.participants.rotateLink"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.rotateLink"]['output']>;

  /**
   * Update meetings participant.
   *
   * Sets role host or participant. Only members can host (VALIDATION_ERROR for an external
   * participant). Demoting the only host fails with LAST_HOST (recovery: make another member host
   * first). Takes effect at the participant's next join; demoting a host also ends their room
   * tickets at once (the room event stream answers TICKET_INVALID until they join again). Host or
   * scheduling manager only. Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.participants.update` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LAST_HOST`: The change would leave the meeting without a host. Recovery:
   *   `meetings.participants.update`.
   *
   * @example Make a colleague host
   * ```ts
   * await moreflow.meetingsParticipantsUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   participantId: "3b5d7f9a-1c2e-4a4b-8c6d-8e0f2a4b6c8d",
   *   role: "host"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsParticipantsUpdate(
    input: MeetingsContractMap["meetings.participants.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.participants.update"]['output']>;

  /**
   * Cancel meetings public booking.
   *
   * Anonymous with the manage token. Requires an Idempotency-Key. Frees the slot (or group seat) and
   * sends the cancellation email; a repeated cancel fails with CONFLICT.
   *
   * Operation `meetings.public.bookings.cancel` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The booking is already cancelled or can no longer be cancelled, or the meeting type
   *   guest change cutoff has passed (reason guest_manage_cutoff_passed: contact the host). Recovery:
   *   `meetings.public.bookings.get`.
   *
   * @example Cancel a booking
   * ```ts
   * await moreflow.meetingsPublicBookingsCancel({
   *   token: "f3b1c7e2a9d84e6b9c0d1a2b3c4d5e6f",
   *   reason: "Something came up."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicBookingsCancel(
    input: MeetingsContractMap["meetings.public.bookings.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.cancel"]['output']>;

  /**
   * Complete meetings public booking.
   *
   * Anonymous. After booking checkout payment succeeded, books the held slot from the recorded
   * payment and reservation; the guest details come from the hold, never from this call. Requires an
   * Idempotency-Key; repeated calls return the same booking. PAID_BOOKING_PAYMENT_PENDING means the
   * provider has not confirmed the payment yet: retry.
   *
   * Operation `meetings.public.bookings.complete` (mutation, beta, contract v2).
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
   * - `PAID_BOOKING_PAYMENT_PENDING`: The payment is not recorded as succeeded yet. Retry after the
   *   provider confirmed it. Recovery: `meetings.public.bookings.complete`.
   * - `RESERVATION_UNAVAILABLE`: The paid hold is gone; the payment is refunded or reconciled by the
   *   account. Recovery: `operations.discovery.get`.
   *
   * @example Complete a paid booking
   * ```ts
   * await moreflow.meetingsPublicBookingsComplete({
   *   paymentId: "68000000-0000-4000-8000-000000000001",
   *   reservationId: "65000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicBookingsComplete(
    input?: MeetingsContractMap["meetings.public.bookings.complete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.complete"]['output']>;

  /**
   * Create meetings public booking.
   *
   * Anonymous. Books a slot of a free public meeting type, ideally after holding it with
   * meetings.public.reservations.create (pass its reservationId). Requires an Idempotency-Key: a
   * retry with the same key returns the same booking. Sends the confirmation email. Paid meeting
   * types require completing payment checkout first before booking with
   * meetings.public.bookings.complete.
   *
   * Operation `meetings.public.bookings.create` (mutation, beta, contract v3).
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
   * - `CONFLICT`: The slot is no longer available. Pick another slot. Recovery:
   *   `meetings.public.slots.list`.
   * - `SLOT_BOOKED`: Another booking took the slot. Pick another slot. Recovery:
   *   `meetings.public.slots.list`.
   * - `RESERVATION_UNAVAILABLE`: The hold was released or belongs to another slot. Hold the slot
   *   again. Recovery: `meetings.public.reservations.create`.
   * - `RESERVATION_EXPIRED`: The hold expired. Hold the slot again. Recovery:
   *   `meetings.public.reservations.create`.
   * - `BOOKING_PHONE_REQUIRED`: The meeting type requires the guest phone number. Recovery:
   *   `operations.discovery.get`.
   * - `ORIGIN_NOT_ALLOWED`: A group or webinar registration came from a website outside the account
   *   booking domains. Recovery: `operations.discovery.get`.
   * - `PAYMENT_REQUIRED`: The meeting type is paid. Complete payment checkout first, then book with
   *   meetings.public.bookings.complete. Recovery: `operations.discovery.get`.
   *
   * @example Book a held slot
   * ```ts
   * await moreflow.meetingsPublicBookingsCreate({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   calendarId: "64000000-0000-4000-8000-000000000001",
   *   reservationId: "65000000-0000-4000-8000-000000000001",
   *   startsAt: "2026-12-01T09:00:00.000Z",
   *   endsAt: "2026-12-01T09:30:00.000Z",
   *   timezone: "Europe/Berlin",
   *   guest: {
   *     firstName: "Alex",
   *     lastName: "Guest",
   *     email: "guest@example.test"
   *   },
   *   privacyConsent: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicBookingsCreate(
    input: MeetingsContractMap["meetings.public.bookings.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.create"]['output']>;

  /**
   * Get meetings public booking.
   *
   * Anonymous. The token from the confirmation email is the capability. canReschedule and canCancel
   * say whether meetings.public.bookings.reschedule and .cancel are allowed in the booking’s state;
   * inside the meeting type’s guestManageCutoffMinutes before the start both are false and
   * blockedByCutoff is true, and the guest contacts the host. NOT_FOUND for an unknown or expired
   * token.
   *
   * Operation `meetings.public.bookings.get` (query, beta, contract v1).
   *
   * @example Read my booking
   * ```ts
   * await moreflow.meetingsPublicBookingsGet({
   *   token: "f3b1c7e2a9d84e6b9c0d1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicBookingsGet(
    input: MeetingsContractMap["meetings.public.bookings.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.get"]['output']>;

  /**
   * Reschedule meetings public booking.
   *
   * Anonymous with the manage token. Pick the new time from meetings.public.slots.list. Requires an
   * Idempotency-Key. The guest receives the updated calendar invitation.
   *
   * Operation `meetings.public.bookings.reschedule` (mutation, beta, contract v2).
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
   * - `CONFLICT`: The new time is no longer free, the booking can no longer be rescheduled, or the
   *   meeting type guest change cutoff has passed (reason guest_manage_cutoff_passed: contact the
   *   host). Recovery: `meetings.public.bookings.get`.
   * - `SESSION_FULL`: Every seat of the target group session is taken. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Move a booking
   * ```ts
   * await moreflow.meetingsPublicBookingsReschedule({
   *   token: "f3b1c7e2a9d84e6b9c0d1a2b3c4d5e6f",
   *   startsAt: "2026-12-02T09:00:00.000Z",
   *   endsAt: "2026-12-02T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicBookingsReschedule(
    input: MeetingsContractMap["meetings.public.bookings.reschedule"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.bookings.reschedule"]['output']>;

  /**
   * Cancel meetings public reservation.
   *
   * Anonymous. Releases the hold so the slot is bookable again. Requires an Idempotency-Key.
   * Unknown, expired and already released holds succeed alike. Refused with CONFLICT when the hold
   * was booked or paid; read it with meetings.public.reservations.get to complete the paid booking.
   *
   * Operation `meetings.public.reservations.cancel` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The reservation was booked or paid and can no longer be released. Recovery:
   *   `meetings.public.reservations.get`.
   *
   * @example Release a hold
   * ```ts
   * await moreflow.meetingsPublicReservationsCancel({
   *   reservationId: "65000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicReservationsCancel(
    input: MeetingsContractMap["meetings.public.reservations.cancel"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.reservations.cancel"]['output']>;

  /**
   * Create meetings public reservation.
   *
   * Anonymous. Holds the slot until expiresAt so the visitor can finish the booking or pay. Requires
   * an Idempotency-Key per hold: a retry with the same key returns the same hold. The returned id is
   * the visitor’s bearer capability for meetings.public.reservations.get and .cancel. Refused:
   * NOT_FOUND (not publicly bookable), CONFLICT (slot taken, not an offered slot of the meeting
   * type, or guest refused), VALIDATION_ERROR (end before start), SESSION_FULL,
   * GROUP_HOLD_LIMIT_REACHED, ORIGIN_NOT_ALLOWED.
   *
   * Operation `meetings.public.reservations.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The slot is taken, outside the availability, or not the meeting type duration. Pick
   *   another slot. Recovery: `meetings.public.slots.list`.
   * - `SESSION_FULL`: Every seat of the group session is taken. Recovery:
   *   `meetings.public.slots.list`.
   * - `GROUP_HOLD_LIMIT_REACHED`: The visitor already holds the maximum number of seats for this
   *   session. Recovery: `meetings.public.reservations.cancel`.
   * - `ORIGIN_NOT_ALLOWED`: A group or webinar registration came from a website outside the account
   *   booking domains. Recovery: `operations.discovery.get`.
   * - `PROVIDER_UNAVAILABLE`: The host calendar could not be reached to verify the slot (retry in a
   *   moment or pick another slot), or the meeting type is paid and the account has no connected
   *   payment provider (the guest contacts the host). Nothing is held. Recovery:
   *   `meetings.public.slots.list`.
   * - `PROVIDER_ERROR`: The host calendar provider refused the availability check; nothing is held.
   *   Retry in a moment or pick another slot. Recovery: `meetings.public.slots.list`.
   * - `PROVIDER_AUTH_ERROR`: The host calendar connection has expired, so the slot cannot be verified;
   *   nothing is held. The host must reconnect the calendar. Recovery: `meetings.public.slots.list`.
   *
   * @example Hold a 30 minute slot
   * ```ts
   * await moreflow.meetingsPublicReservationsCreate({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   calendarId: "64000000-0000-4000-8000-000000000001",
   *   startsAt: "2026-12-01T09:00:00.000Z",
   *   endsAt: "2026-12-01T09:30:00.000Z",
   *   timezone: "Europe/Berlin",
   *   guest: {
   *     email: "guest@example.test",
   *     firstName: "Alex",
   *     lastName: "Guest"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicReservationsCreate(
    input: MeetingsContractMap["meetings.public.reservations.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.reservations.create"]['output']>;

  /**
   * Get meetings public reservation.
   *
   * Anonymous. Reads the hold created by meetings.public.reservations.create. Unknown, released,
   * expired and booked holds all read as active false with status closed, so the read reveals
   * nothing about other visitors. status payment_succeeded_unlinked means the payment succeeded and
   * the booking still has to be completed.
   *
   * Operation `meetings.public.reservations.get` (query, beta, contract v1).
   *
   * @example An active hold
   * ```ts
   * await moreflow.meetingsPublicReservationsGet({
   *   reservationId: "65000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicReservationsGet(
    input: MeetingsContractMap["meetings.public.reservations.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.reservations.get"]['output']>;

  /**
   * List meetings public slots days.
   *
   * Anonymous. One meetings.public.slots.summary.get per day from startDate to endDate (inclusive,
   * at most 40 days, in timeZone when given, otherwise the meeting type time zone), computed with
   * one read of meetings, holds and connected calendars. degraded true on a day means a calendar
   * read failed, so it offers no slots (retry later). List a day's times with
   * meetings.public.slots.list.
   *
   * Operation `meetings.public.slots.days.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.public.slots.days.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.public.slots.days.list`.
   *
   * @example Days of one week
   * ```ts
   * await moreflow.meetingsPublicSlotsDaysList({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   startDate: "2026-12-01",
   *   endDate: "2026-12-02"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicSlotsDaysList(
    input: MeetingsContractMap["meetings.public.slots.days.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.slots.days.list"]['output']>;

  /**
   * List meetings public slots.
   *
   * Anonymous. The free slot starts of one day (date in the meeting type time zone, or in timeZone
   * to read a viewer's own day across meeting type days) after meetings, holds and connected
   * calendars are subtracted, as RFC 3339 UTC instants to render in the viewer's time zone. An empty
   * day may be a degraded calendar read: meetings.public.slots.summary.get says why. Hold a slot
   * with meetings.public.reservations.create.
   *
   * Operation `meetings.public.slots.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.public.slots.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.public.slots.list`.
   *
   * @example Slots of one day
   * ```ts
   * await moreflow.meetingsPublicSlotsList({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   date: "2026-12-01",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicSlotsList(
    input: MeetingsContractMap["meetings.public.slots.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.slots.list"]['output']>;

  /**
   * Get meetings public slots summary.
   *
   * Anonymous. How many slots meetings.public.slots.list offers for the day and whether the
   * connected calendars could be read: degraded true means a calendar read failed, so the day offers
   * no slots (retry later). Takes the same day inputs as meetings.public.slots.list.
   *
   * Operation `meetings.public.slots.summary.get` (query, beta, contract v2).
   *
   * @example Summary of one day
   * ```ts
   * await moreflow.meetingsPublicSlotsSummaryGet({
   *   meetingTypeId: "63000000-0000-4000-8000-000000000001",
   *   date: "2026-12-01"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicSlotsSummaryGet(
    input: MeetingsContractMap["meetings.public.slots.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.slots.summary.get"]['output']>;

  /**
   * Get meetings public types availability.
   *
   * Anonymous. The weekly windows, date overrides and buffers a booking calendar uses to grey out
   * days; meetings.public.slots.list returns the bookable times of one day. id is the meeting type
   * id.
   *
   * Operation `meetings.public.types.availability.get` (query, beta, contract v1).
   *
   * @example Read the weekly availability rules of a publicly bookable meeting type.
   * ```ts
   * await moreflow.meetingsPublicTypesAvailabilityGet({
   *   meetingTypeId: "5b79a3c6-2403-492a-a944-0bbb4abf8fff"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicTypesAvailabilityGet(
    input: MeetingsContractMap["meetings.public.types.availability.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.types.availability.get"]['output']>;

  /**
   * Get meetings public types calendar.
   *
   * Anonymous. The calendar id, name and time zone a booking of this type goes to;
   * meetings.public.bookings.create takes its id as calendarId. A round-robin type books into the
   * assigned host's calendar, so it has none here (NOT_FOUND).
   *
   * Operation `meetings.public.types.calendar.get` (query, beta, contract v1).
   *
   * @example Read the calendar a publicly bookable meeting type books into.
   * ```ts
   * await moreflow.meetingsPublicTypesCalendarGet({
   *   meetingTypeId: "c0e0d222-2c4e-415d-aa3c-45c66d636193"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicTypesCalendarGet(
    input: MeetingsContractMap["meetings.public.types.calendar.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.types.calendar.get"]['output']>;

  /**
   * Get meetings public type.
   *
   * Anonymous. Pass meetingTypeId, or accountSlug with meetingSlug (the booking page path). With
   * visitorKey the visitor is assigned to a running booking page experiment and the type reads under
   * that variant (experiment says which). NOT_FOUND when the type is not public.
   *
   * Operation `meetings.public.types.get` (query, beta, contract v1).
   *
   * @example Read a booking page
   * ```ts
   * await moreflow.meetingsPublicTypesGet({
   *   accountSlug: "acme",
   *   meetingSlug: "intro"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicTypesGet(
    input?: MeetingsContractMap["meetings.public.types.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.types.get"]['output']>;

  /**
   * List meetings public types.
   *
   * Anonymous. Lists the active, publicly visible meeting types of the account with this public
   * slug, with their checkout products. An unknown slug lists none.
   *
   * Operation `meetings.public.types.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("meetings.public.types.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.public.types.list`.
   *
   * @example List bookable types
   * ```ts
   * await moreflow.meetingsPublicTypesList({
   *   accountSlug: "acme",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsPublicTypesList(
    input: MeetingsContractMap["meetings.public.types.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.public.types.list"]['output']>;

  /**
   * Reschedule meeting.
   *
   * Updates startsAt and endsAt (ISO 8601) of an existing meeting, re-syncs the provider calendar
   * event, and re-sends the updated invitation to the guest. Because guests are contacted, it always
   * requires confirmation; rescheduling back to the previous slot is the compensation, but
   * notifications already sent cannot be recalled.
   *
   * Operation `meetings.reschedule` (mutation, stable, contract v1).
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
   * - `CONFLICT`: The meeting changed concurrently or the requested slot is occupied. Recovery:
   *   `meetings.availability.get`.
   * - `SESSION_FULL`: The requested group session has no free seats. Recovery:
   *   `meetings.availability.get`.
   * - `PROVIDER_UNAVAILABLE`: Connected calendar availability cannot be verified. Recovery:
   *   `meetings.availability.get`.
   * - `PROVIDER_ERROR`: The connected calendar refused the event update. Recovery:
   *   `meetings.calendars.list`.
   * - `PROVIDER_AUTH_ERROR`: The connected calendar credential is missing, expired or cannot be
   *   refreshed. Recovery: `meetings.calendars.list`.
   *
   * @example Push a call back by one hour
   * ```ts
   * await moreflow.meetingsReschedule({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   startsAt: "2026-09-16T10:00:00.000Z",
   *   endsAt: "2026-09-16T10:45:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsReschedule(
    input: MeetingsContractMap["meetings.reschedule"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.reschedule"]['output']>;

  /**
   * Create meetings rooms agent.
   *
   * Host or scheduling manager only; Flow acts on behalf of the calling member.
   * consentNoticeAcknowledged must be true: the notice room.agent_joined is published to the room
   * first, people already in the room rejoin with aiNoticeAccepted true to be transcribed, and new
   * joins must accept it (LIVE_ROOM_AI_NOTICE_REQUIRED). Then the room transcription language is set
   * (language de, en or multi; default the account language), Flow is added with the moreflow_agent
   * preset under the name "Flow", appears in meetings.participants.list as kind agent, and the
   * live_room_agent worker connects it. Idempotent: while Flow is in or joining the room the
   * existing stay is returned with created false. The wallet is checked on every add (a running stay
   * is never cut off). Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN, LIVE_ROOM_AGENT_DISABLED
   * (the meeting's Flow setting is off; meetings.rooms.agent.mode.update), INVALID_STATE with the
   * wallet refusal, FLOW_AI_OWNER_RISK_CONSENT_REQUIRED, ROOM_NOT_OPEN, ROOM_CLOSED,
   * LIVE_ROOM_AGENT_NOT_CONFIGURED, and provider errors.
   *
   * Operation `meetings.rooms.agent.create` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LIVE_ROOM_AGENT_NOT_CONFIGURED`: The live room provider, the live_room_agent worker or the Flow
   *   policy is not configured here. Recovery: `operations.discovery.get`.
   * - `LIVE_ROOM_AGENT_DISABLED`: The meeting's Flow setting is off. Recovery:
   *   `meetings.rooms.agent.mode.update`.
   * - `FLOW_AI_OWNER_RISK_CONSENT_REQUIRED`: The account owner has not accepted the Flow AI consent.
   *   Recovery: `operations.discovery.get`.
   * - `ROOM_NOT_OPEN`: The room window has not opened yet. Recovery: `operations.discovery.get`.
   * - `ROOM_CLOSED`: The room window closed or the room ended. Recovery: `operations.discovery.get`.
   * - `LIVE_ROOM_NOT_CONFIGURED`: Live rooms are not configured in this environment, so the room
   *   cannot be opened. Recovery: `operations.discovery.get`.
   * - `PROVIDER_AUTH_ERROR`: The live room provider rejected the configured credentials; an operator
   *   must fix the configuration. Recovery: `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The live room provider is rate limiting requests; retry in a moment.
   *   Recovery: `meetings.rooms.agent.create`.
   * - `PROVIDER_UNAVAILABLE`: The live room provider did not complete the request; retry in a moment.
   *   Recovery: `meetings.rooms.agent.create`.
   * - `SEAT_CANCELLED`: The meeting was cancelled, so there is no room. Recovery: `meetings.list`.
   *
   * @example Flow joins the weekly sync
   * ```ts
   * await moreflow.meetingsRoomsAgentCreate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   consentNoticeAcknowledged: true,
   *   language: "de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsAgentCreate(
    input: MeetingsContractMap["meetings.rooms.agent.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.agent.create"]['output']>;

  /**
   * Delete meetings rooms agent.
   *
   * Host or scheduling manager only. The live_room_agent worker is told to leave and the provider
   * participant is removed at once, so participant-hours and transcription stop; room.agent_left is
   * published and clients rejoin with presets that are not transcribed. Idempotent: without Flow in
   * the room it returns removed false. Flow can be added again with meetings.rooms.agent.create.
   * Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.rooms.agent.delete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Flow leaves the call
   * ```ts
   * await moreflow.meetingsRoomsAgentDelete({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsAgentDelete(
    input: MeetingsContractMap["meetings.rooms.agent.delete"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.agent.delete"]['output']>;

  /**
   * Get meetings rooms agent.
   *
   * Returns the open stay (else the latest one, else null), canManage (whether the caller may add or
   * remove Flow), the effective flowAssistant mode with its source (meeting, meeting_type or
   * member_setting), and aiNoticeRequired (joins must send aiNoticeAccepted). Every member of the
   * account may read it. Refused: NOT_FOUND, MEETING_NOT_A_ROOM.
   *
   * Operation `meetings.rooms.agent.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Is Flow in the call
   * ```ts
   * await moreflow.meetingsRoomsAgentGet({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsAgentGet(
    input: MeetingsContractMap["meetings.rooms.agent.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.agent.get"]['output']>;

  /**
   * Update meetings rooms agent mode.
   *
   * flowAssistant off: Flow cannot join; host_adds: a host adds Flow with
   * meetings.rooms.agent.create; auto_join: Flow joins when the first host or member enters the room
   * (joins then need aiNoticeAccepted). null follows the meeting type's setting, or for a meeting
   * without a type its creator's member setting. Changing it never removes a Flow that is already in
   * the room (meetings.rooms.agent.delete does). Host or scheduling manager only. Returns the stored
   * and the effective setting. Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN.
   *
   * Operation `meetings.rooms.agent.mode.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   *
   * @example Let Flow join automatically
   * ```ts
   * await moreflow.meetingsRoomsAgentModeUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   flowAssistant: "auto_join"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsAgentModeUpdate(
    input: MeetingsContractMap["meetings.rooms.agent.mode.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.agent.mode.update"]['output']>;

  /**
   * Create meetings room.
   *
   * Creates a meeting in a moreflow room without a meeting type. Omit startsAt to start now (the
   * room opens at once); durationMinutes defaults to 60 and is at most 240; timezone defaults to the
   * account time zone. The caller becomes the host participant. Returns the meeting, the organizer
   * participant and the host page URL; invitees join with their link from
   * meetings.participants.create while members open the room host page in the moreflow web app. With
   * calendarId on a connected Google or Outlook calendar, the organizer's calendar event links the
   * host page and lists the member participants (no conference link is generated); without it no
   * calendar event is written. No e-mail or booking confirmation is sent. Refused: NOT_FOUND for an
   * unknown client or calendar, CLIENT_BLOCKED for a blocked client (recovery
   * clients.lifecycle.blocks.delete), VALIDATION_ERROR when the meeting would already be over, and
   * for an instant meeting the live video wallet refusal when the account wallet is empty. Undo with
   * meetings.cancel.
   *
   * Operation `meetings.rooms.create` (mutation, beta, contract v3).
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
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.lifecycle.blocks.delete`.
   * - `PROVIDER_ERROR`: The provider calendar refused the event; nothing was stored. Recovery:
   *   `meetings.calendars.list`.
   *
   * @example Start a team call now
   * ```ts
   * await moreflow.meetingsRoomsCreate({
   *   title: "Weekly sync",
   *   durationMinutes: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsCreate(
    input: MeetingsContractMap["meetings.rooms.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.create"]['output']>;

  /**
   * Get meetings rooms note.
   *
   * Written a few minutes after the last person left the room by the meeting notes job (rewritten
   * over every session when the room is entered again within its window) from Flow's live transcript
   * when it covers at least 80% of Flow's time in the room, otherwise from the recording transcript
   * (when the meeting was recorded), always with the room chat. Each action item becomes a follow-up
   * for the host on the meeting's client (followUpId); a meeting without a client keeps them here
   * only. The meeting summary activity on the clients' timelines carries the same summary. notes is
   * null until the room ended; status tells whether they are ready. Members who take part in the
   * meeting and scheduling managers may read them. Refused: NOT_FOUND, MEETING_NOT_A_ROOM,
   * FORBIDDEN.
   *
   * Operation `meetings.rooms.notes.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LIVE_ROOM_NOT_CONFIGURED`: Meeting notes are not configured in this environment. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Notes of the sync
   * ```ts
   * await moreflow.meetingsRoomsNotesGet({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsNotesGet(
    input: MeetingsContractMap["meetings.rooms.notes.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.notes.get"]['output']>;

  /**
   * Get meetings rooms recording.
   *
   * Host only. Returns active and the current recording, or null when none runs. Participants learn
   * the state from the join answer (recording.active, recording.startedAt), not from this operation.
   *
   * Operation `meetings.rooms.recording.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `LIVE_ROOM_NOT_CONFIGURED`: Recording storage is not configured in this environment. Recovery:
   *   `operations.discovery.get`.
   * - `MEETING_NOT_A_ROOM`: The target meeting does not use a live room. Recovery: `meetings.get`.
   * - `RECORDING_UNSUPPORTED`: The live room provider does not support recording. Recovery:
   *   `operations.discovery.get`.
   * - `SESSION_CANCELLED`: The meeting or group session was cancelled. Recovery: `meetings.list`.
   *
   * @example Check active recording for a 1:1 room
   * ```ts
   * await moreflow.meetingsRoomsRecordingGet({
   *   owner: {
   *     kind: "meeting",
   *     id: "50000000-0000-4000-8000-000000000001"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsRecordingGet(
    input: MeetingsContractMap["meetings.rooms.recording.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.recording.get"]['output']>;

  /**
   * Get meetings rooms recording transcript.
   *
   * Host only. Returns the transcript of a webinar or 1:1 room recording once it is stored, with its
   * status. Fails with NOT_FOUND until the recording is stored and its transcript started. status
   * failed carries errorCode and retryable: a retryable failure is retried automatically. Refused:
   * RECORDING_NOT_FOUND for a recording outside the account, FORBIDDEN without scheduling access,
   * LIVE_ROOM_NOT_CONFIGURED when recording storage is not wired.
   *
   * Operation `meetings.rooms.recording.transcript.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `RECORDING_NOT_FOUND`: The recording does not exist in this account. Recovery:
   *   `operations.discovery.get`.
   * - `LIVE_ROOM_NOT_CONFIGURED`: Recording or transcript storage is not configured in this
   *   environment. Recovery: `operations.discovery.get`.
   *
   * @example Read a recording transcript
   * ```ts
   * await moreflow.meetingsRoomsRecordingTranscriptGet({
   *   recordingId: "5e9a2c7d-4b1f-4d3e-8a6c-1f7b3d9e2c50"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsRecordingTranscriptGet(
    input: MeetingsContractMap["meetings.rooms.recording.transcript.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.recording.transcript.get"]['output']>;

  /**
   * Stop meetings room.
   *
   * Host or scheduling manager only. Disconnects everyone in the call and closes the room for good:
   * later joins answer ROOM_CLOSED. Flow leaves, the meeting notes are requested
   * (meetings.rooms.notes.get shows them a few minutes later) and live video and live transcription
   * are settled from the wallet, as when the room ends on its own. Idempotent: a room that already
   * ended returns alreadyEnded true. Refused: NOT_FOUND, MEETING_NOT_A_ROOM, FORBIDDEN,
   * INVALID_STATE when nobody has entered the room yet (cancel the meeting with meetings.cancel
   * instead), LIVE_ROOM_NOT_CONFIGURED, and provider errors (the room stays open; retry).
   *
   * Operation `meetings.rooms.stop` (mutation, beta, contract v3).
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
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LIVE_ROOM_NOT_CONFIGURED`: Live rooms are not configured in this environment. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_AUTH_ERROR`: The live room provider rejected the configured credentials; an operator
   *   must fix the configuration. Recovery: `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The live room provider is rate limiting requests; retry in a moment.
   *   Recovery: `meetings.rooms.stop`.
   * - `PROVIDER_UNAVAILABLE`: The live room provider did not end the room; it stays open. Retry in a
   *   moment. Recovery: `meetings.rooms.stop`.
   *
   * @example End the weekly sync
   * ```ts
   * await moreflow.meetingsRoomsStop({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @example End the weekly sync for everyone
   * ```ts
   * await moreflow.meetingsRoomsStop({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsStop(
    input: MeetingsContractMap["meetings.rooms.stop"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.stop"]['output']>;

  /**
   * List meetings rooms transcript.
   *
   * Final transcript lines Flow received while it was in the room, oldest first (end time, then id),
   * with the speaker (provider ids, custom participant id participant:<meetingParticipantId>,
   * display name), text, timing and confidence. Only people who accepted the AI notice are
   * transcribed. Paginated: limit (default 100, at most 100) and cursor from nextCursor. Members who
   * take part in the meeting and scheduling managers may read it. Refused: NOT_FOUND,
   * MEETING_NOT_A_ROOM, FORBIDDEN, INVALID_CURSOR.
   *
   * Operation `meetings.rooms.transcript.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.rooms.transcript.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_NOT_A_ROOM`: The meeting does not take place in a moreflow room. Recovery:
   *   `meetings.list`.
   * - `LIVE_ROOM_AGENT_NOT_CONFIGURED`: The live room provider, the live room agent worker or the Flow
   *   policy is not configured in this environment. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.rooms.transcript.list`.
   *
   * @example Transcript of the sync
   * ```ts
   * await moreflow.meetingsRoomsTranscriptList({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   limit: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsRoomsTranscriptList(
    input: MeetingsContractMap["meetings.rooms.transcript.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.rooms.transcript.list"]['output']>;

  /**
   * Get meetings setup health.
   *
   * Read-only; requires account membership. Checks five setup steps (calendar connected, a calendar
   * selected, an active meeting type, availability rules, a public booking page with a slug and
   * matching availability) and returns ready per check, counts, and recoveryHints naming the
   * operation that fixes each missing step. Pass ownerUserId to count only the meeting types of one
   * host.
   *
   * Operation `meetings.setupHealth.get` (query, beta, contract v2).
   *
   * @example Check the account setup
   * ```ts
   * await moreflow.meetingsSetupHealthGet({});
   * ```
   *
   * @example Check the setup of one host
   * ```ts
   * await moreflow.meetingsSetupHealthGet({
   *   ownerUserId: "2f7b4d1e-9c3a-4e6b-8d5f-1a0c7e3b9d64"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsSetupHealthGet(
    input?: MeetingsContractMap["meetings.setupHealth.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.setupHealth.get"]['output']>;

  /**
   * Update meetings status.
   *
   * Sets the meeting status to completed or no_show, updates the linked client according to the
   * meeting type's outcome mapping, writes a client activity, and dispatches automation triggers.
   * Setting the same status twice is idempotent; setting the other status afterwards overrides it.
   *
   * Operation `meetings.status.update` (mutation, beta, contract v2).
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
   * - `MEETING_OUTCOME_TRANSITION_REJECTED`: The meeting is too far in the future or its current
   *   status does not accept this outcome. Recovery: `meetings.get`.
   *
   * @example Mark a demo as a no-show
   * ```ts
   * await moreflow.meetingsStatusUpdate({
   *   meetingId: "d2e4f6a8-0b1c-4d3e-8f5a-6b7c8d9e0f1a",
   *   status: "no_show"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsStatusUpdate(
    input: MeetingsContractMap["meetings.status.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.status.update"]['output']>;

  /**
   * Archive meetings type.
   *
   * Archives a meeting type the caller can see (their own or an account-global type). Drafts and
   * published types count; archived types and other users' private types do not.
   * MEETING_TYPE_LAST_TYPE points to meetings.types.create when this is the only visible type.
   * MEETING_TYPE_LAST_DEFAULT is returned when this is the last default (choose another default in
   * the moreflow web app first). Checks and archiving are atomic. Existing bookings, scheduled
   * sessions and all other settings are preserved. Requires scheduling management rights.
   *
   * Operation `meetings.types.archive` (mutation, beta, contract v2).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist or is not visible to the caller.
   *   Recovery: `meetings.types.list`.
   * - `MEETING_TYPE_LAST_TYPE`: The meeting type is the caller's only remaining visible meeting type.
   *   Recovery: `meetings.types.create`.
   * - `MEETING_TYPE_LAST_DEFAULT`: The meeting type is the caller's last default meeting type.
   *   Recovery: `meetings.types.list`.
   *
   * @example Archive a discovery call after choosing another default
   * ```ts
   * await moreflow.meetingsTypesArchive({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @example Archive a meeting type
   * ```ts
   * await moreflow.meetingsTypesArchive({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesArchive(
    input: MeetingsContractMap["meetings.types.archive"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.archive"]['output']>;

  /**
   * Update meetings types booking form.
   *
   * Replaces the custom booking checkboxes of one meeting type when given. Each checkbox has a
   * unique id, English and German text, and whether booking requires it; an empty list removes them
   * all. bookingPhoneField sets whether the form requires, offers, or hides the guest phone field
   * (omitted keeps it; phone-call types always require it). Other settings stay as they are.
   * Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.bookingForm.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Require consent to the privacy notice
   * ```ts
   * await moreflow.meetingsTypesBookingFormUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   customBookingCheckboxes: [
   *     {
   *       id: "privacy",
   *       text: {
   *         en: "I agree to the privacy notice.",
   *         de: "Ich stimme der Datenschutzerklärung zu."
   *       },
   *       required: true
   *     }
   *   ]
   * });
   * ```
   *
   * @example Make the phone number optional
   * ```ts
   * await moreflow.meetingsTypesBookingFormUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   bookingPhoneField: "optional"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesBookingFormUpdate(
    input: MeetingsContractMap["meetings.types.bookingForm.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.bookingForm.update"]['output']>;

  /**
   * Get meetings types booking page preview.
   *
   * Returns the booking-page projection a visitor would see once the meeting type is published, for
   * owners and admins only. Read-only; it never reserves or books.
   *
   * Operation `meetings.types.bookingPagePreview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Preview a draft meeting type booking page
   * ```ts
   * await moreflow.meetingsTypesBookingPagePreviewGet({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesBookingPagePreviewGet(
    input: MeetingsContractMap["meetings.types.bookingPagePreview.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.bookingPagePreview.get"]['output']>;

  /**
   * Update meetings types calendar sync.
   *
   * Updates only the calendar sync of one meeting type; omitted fields keep their stored values.
   * calendarId is the connected calendar (meetings.calendars.list); idsToCheck are its provider
   * calendar ids checked for conflicts, and idToWrite is the provider calendar id that receives new
   * bookings. Changing calendarId without idsToCheck or idToWrite resets them, because provider ids
   * belong to one connection. The effective calendar must support the stored location: Google Meet
   * needs Google, Teams needs Outlook, and Fahrplan needs its connected integration. Incompatible
   * changes are refused without clearing any stored settings (MEETING_TYPE_LOCATION_INCOMPATIBLE;
   * update host location settings in the moreflow web app). hostCalendars sets the calendar sync of
   * round-robin pool hosts by userId (VALIDATION_ERROR host_not_in_pool for a user outside the pool;
   * NOT_FOUND unless the calendar is the host's own; INVALID_STATE when a published pool would stop
   * being bookable); for round robin every active host's calendar must support the location.
   * Requires scheduling management rights. Returns the stored meeting type; a repeated idempotency
   * key returns the first result.
   *
   * Operation `meetings.types.calendarSync.update` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `CALENDAR_NOT_FOUND`: calendarId is not a calendar connected in this account. Recovery:
   *   `meetings.calendars.list`.
   * - `MEETING_TYPE_LOCATION_INCOMPATIBLE`: The location does not work with the effective calendar
   *   (Google Meet needs Google, Teams needs Outlook). Recovery: `meetings.types.hostLocation.update`.
   * - `MEETING_TYPE_SETTINGS_CHANGED`: The location or calendar changed while saving; reload the
   *   meeting type before retrying. Recovery: `meetings.types.list`.
   *
   * @example Check two Google calendars and write bookings to the work calendar
   * ```ts
   * await moreflow.meetingsTypesCalendarSyncUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   idsToCheck: [
   *     "team@example.com",
   *     "privat@example.com"
   *   ],
   *   idToWrite: "team@example.com"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesCalendarSyncUpdate(
    input: MeetingsContractMap["meetings.types.calendarSync.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.calendarSync.update"]['output']>;

  /**
   * Update meetings types confirmation email.
   *
   * Sets the confirmation email bookers of one meeting type receive. Give both subject and body
   * (they may use {{variables}}) for a custom email, or null for both to restore the standard email.
   * Other settings stay as they are. Requires scheduling management rights. Returns the stored
   * meeting type.
   *
   * Operation `meetings.types.confirmationEmail.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Send a custom confirmation
   * ```ts
   * await moreflow.meetingsTypesConfirmationEmailUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   confirmationEmailSubject: "Dein Termin am {{meeting.date}}",
   *   confirmationEmailBody: "Hallo {{client.first_name}}, wir freuen uns auf das Gespräch am {{meeting.date}} um {{meeting.time}}."
   * });
   * ```
   *
   * @example Restore the standard confirmation email
   * ```ts
   * await moreflow.meetingsTypesConfirmationEmailUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   confirmationEmailSubject: null,
   *   confirmationEmailBody: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesConfirmationEmailUpdate(
    input: MeetingsContractMap["meetings.types.confirmationEmail.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.confirmationEmail.update"]['output']>;

  /**
   * Create meetings type.
   *
   * Creates a draft meeting type owned and hosted by the caller, with its description, location,
   * visibility and payment settings. Defaults: free (no products), listed on the booking page,
   * standard booking form and confirmation email, and the video meeting of the caller's connected
   * calendar provider as location. Only the schedule (meetings.types.schedule.update or group
   * session setup in the moreflow web app) and the booking calendar
   * (meetings.types.calendarSync.update) then remain before meetings.types.publish;
   * meetings.types.readiness.get lists them. status published is refused with
   * MEETING_TYPE_NOT_READY. format one_on_one books one person per slot; format group creates a
   * webinar where attendees book seats in sessions scheduled in the moreflow web app;
   * webinarDelivery picks external_link (default), live_room or premiere; a premiere may be created
   * without webinarVideoId and gets its video assigned in the moreflow web app before it can be
   * published. The slug is derived from the title and made unique within the account unless given.
   * The first meeting type, or one created with default true, becomes the caller's default. The
   * caller becomes the host, so the credential must act for a person (a session or an OAuth grant);
   * a static account token cannot create a meeting type. Requires scheduling management rights.
   * Returns the stored meeting type; a repeated idempotency key returns the first result.
   *
   * Operation `meetings.types.create` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_SLUG_TAKEN`: Another meeting type of the account already uses the requested slug;
   *   details carry a free suggestion. Recovery: `meetings.types.create`.
   * - `MEETING_TYPE_SLUG_INVALID`: The requested slug is not 3 to 50 lowercase letters, digits, and
   *   hyphens; omit slug to derive one from the title. Recovery: `meetings.types.create`.
   * - `MEETING_TYPE_LOCATION_URL_REQUIRED`: location custom_link was given without locationUrl.
   *   Recovery: `meetings.types.create`.
   * - `WEBINAR_LIMIT_EXCEEDED`: The plan does not allow another webinar, this many seats, or this
   *   duration; inspect current webinar limits with meetings.types.webinarLimits.get. Recovery:
   *   `meetings.types.webinarLimits.get`.
   * - `MEETING_TYPE_NOT_READY`: status published was requested; a new meeting type is never ready, so
   *   create a draft. Recovery: `meetings.types.create`.
   *
   * @example Create a webinar with 50 seats
   * ```ts
   * await moreflow.meetingsTypesCreate({
   *   title: "Infoabend MPU",
   *   format: "group",
   *   seats: 50,
   *   timezone: "Europe/Berlin"
   * });
   * ```
   *
   * @example Create a webinar held in a Zoom meeting
   * ```ts
   * await moreflow.meetingsTypesCreate({
   *   title: "Q&A Live",
   *   format: "group",
   *   webinarDelivery: "external_link",
   *   location: "custom_link",
   *   locationUrl: "https://zoom.us/j/1234567890",
   *   timezone: "Europe/Berlin"
   * });
   * ```
   *
   * @example Create a 30-minute one-to-one discovery call
   * ```ts
   * await moreflow.meetingsTypesCreate({
   *   title: "Erstgespräch",
   *   format: "one_on_one",
   *   durationMinutes: 30,
   *   timezone: "Europe/Berlin"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesCreate(
    input: MeetingsContractMap["meetings.types.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.create"]['output']>;

  /**
   * Update meetings types details.
   *
   * Updates only the given details of one meeting type; omitted fields keep their stored values.
   * format one_on_one sets one seat per slot; format group makes a webinar with maxAttendees seats
   * (kept when already a group, else 20). The slug must be valid and unused by every other meeting
   * type of the account (MEETING_TYPE_SLUG_INVALID, MEETING_TYPE_SLUG_TAKEN with a suggestion).
   * Seats cannot drop below the bookings of a future session (CAPACITY_BELOW_BOOKINGS with the
   * minimum). Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.details.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `MEETING_TYPE_SLUG_TAKEN`: Another meeting type of the account already uses the requested slug;
   *   details carry a free suggestion. Recovery: `meetings.types.details.update`.
   * - `MEETING_TYPE_SLUG_INVALID`: The requested slug is not 3 to 50 lowercase letters, digits, and
   *   hyphens. Recovery: `meetings.types.details.update`.
   * - `MEETING_TYPE_NOT_GROUP`: maxAttendees was sent for a one-to-one meeting type without format
   *   group. Recovery: `meetings.types.details.update`.
   * - `CAPACITY_BELOW_BOOKINGS`: maxAttendees is lower than the bookings of an upcoming session.
   *   Recovery: `meetings.types.details.update`.
   * - `WEBINAR_LIMIT_EXCEEDED`: The plan does not allow this many seats or this webinar duration.
   *   Recovery: `billing.entitlements.get`.
   *
   * @example Turn a meeting type into a 90-minute webinar with 40 seats
   * ```ts
   * await moreflow.meetingsTypesDetailsUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   title: "Infoabend MPU",
   *   format: "group",
   *   maxAttendees: 40,
   *   durationMinutes: 90
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesDetailsUpdate(
    input: MeetingsContractMap["meetings.types.details.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.details.update"]['output']>;

  /**
   * Duplicate meetings type.
   *
   * Copies a meeting type the caller can see into a new draft owned by the caller. The copy gets the
   * provided title or "<title> (Copy)" and a booking slug derived from the original slug
   * ("<slug>-copy", then "-2", "-3"), unique within the account. Scheduling, location, buffer, and
   * availability settings are copied; confirmation emails and custom booking checkboxes are not.
   * Becomes the caller's default only when the caller has no visible default yet. Requires
   * scheduling management rights.
   *
   * Operation `meetings.types.duplicate` (mutation, beta, contract v2).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist or is not visible to the caller.
   *   Recovery: `meetings.types.list`.
   *
   * @example Duplicate the discovery call
   * ```ts
   * await moreflow.meetingsTypesDuplicate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @example Duplicate a meeting type
   * ```ts
   * await moreflow.meetingsTypesDuplicate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   title: "Discovery Call (Copy)"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesDuplicate(
    input: MeetingsContractMap["meetings.types.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.duplicate"]['output']>;

  /**
   * Get meetings type.
   *
   * Returns one meeting type of the account (title, slug, duration, timezone, location, status,
   * visibility, schedule, and webinar settings). Fails with MEETING_TYPE_NOT_FOUND when missing,
   * archived, or not visible to the caller. Read-only.
   *
   * Operation `meetings.types.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Read a meeting type
   * ```ts
   * await moreflow.meetingsTypesGet({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesGet(
    input: MeetingsContractMap["meetings.types.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.get"]['output']>;

  /**
   * Update meetings types host location.
   *
   * Updates only the host and location of one meeting type; omitted fields keep their stored values
   * and null removes them. assignedUserId must be an active member of the account
   * (ASSIGNED_USER_NOT_MEMBER points to users.memberships.list). location is physical, phone,
   * google_meet, microsoft_teams, fahrplan, custom_link, or moreflow_room; locationAddress holds the
   * physical address and locationUrl the video call link of custom_link (any provider such as Zoom;
   * every booking joins it). moreflow_room needs no provider or link: every booking joins a moreflow
   * video room whose guest link is sent with the confirmation. custom_link without a stored or sent
   * locationUrl fails with MEETING_TYPE_LOCATION_URL_REQUIRED. Google Meet requires the selected
   * calendar to be Google, Teams requires Outlook, and Fahrplan requires a connected integration.
   * The effective stored and requested settings are checked before writing
   * (MEETING_TYPE_LOCATION_INCOMPATIBLE points to calendar sync or a different location).
   * flowAssistant sets whether Flow, the AI assistant, takes part in the moreflow rooms of this
   * type's meetings: off (the default), host_adds (a host adds Flow with
   * meetings.rooms.agent.create) or auto_join (Flow joins on the first member entry); a meeting can
   * override it with meetings.rooms.agent.mode.update. hostAssignmentMode round_robin assigns each
   * booking to the next available active member of hosts (each an active account member, at most
   * once, with an optional own calendar and availability; omitted ones use the host's selected
   * calendar and default availability); hosts replaces the whole pool (ASSIGNED_USER_NOT_MEMBER for
   * a non-member, NOT_FOUND for a calendar or availability that is not the host's). For round robin
   * the location must work with every active host's calendar, and a published round-robin type must
   * keep at least one active host with a calendar and an availability (INVALID_STATE with the
   * missing requirements). Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.hostLocation.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `ASSIGNED_USER_NOT_MEMBER`: assignedUserId, or a userId in hosts, is not an active member of
   *   this account. Recovery: `users.memberships.list`.
   * - `MEETING_TYPE_LOCATION_URL_REQUIRED`: location custom_link was given without a stored or sent
   *   locationUrl. Recovery: `meetings.types.hostLocation.update`.
   * - `MEETING_TYPE_LOCATION_INCOMPATIBLE`: The location does not work with the effective calendar
   *   (Google Meet needs Google, Teams needs Outlook). Recovery: `meetings.types.hostLocation.update`.
   * - `MEETING_TYPE_SETTINGS_CHANGED`: The location or calendar changed while saving; reload the
   *   meeting type before retrying. Recovery: `meetings.types.list`.
   *
   * @example Hold the meeting at the office
   * ```ts
   * await moreflow.meetingsTypesHostLocationUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   location: "physical",
   *   locationAddress: {
   *     street: "Hauptstraße 1",
   *     postal: "10115",
   *     city: "Berlin",
   *     state: "",
   *     country: "DE"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesHostLocationUpdate(
    input: MeetingsContractMap["meetings.types.hostLocation.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.hostLocation.update"]['output']>;

  /**
   * Update meetings types internal settings.
   *
   * Updates only the internal reporting category (setting, closing, consulting, team) and display
   * color of one meeting type; omitted fields keep their stored values and null removes them.
   * Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.internalSettings.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Mark as a closing call in green
   * ```ts
   * await moreflow.meetingsTypesInternalSettingsUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   type: "closing",
   *   color: "#16A34A"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesInternalSettingsUpdate(
    input: MeetingsContractMap["meetings.types.internalSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.internalSettings.update"]['output']>;

  /**
   * List meetings types.
   *
   * Returns one page of meeting types of the account (title, slug, duration, timezone, location,
   * status, visibility), optionally restricted to a single ownerUserId. Whether the caller may
   * create, change, or archive meeting types: meetings.capabilities.get. Use limit (1–100, default
   * 25) and nextCursor to read subsequent pages. Read-only.
   *
   * Operation `meetings.types.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("meetings.types.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.types.list`.
   *
   * @example List all meeting types of an account
   * ```ts
   * await moreflow.meetingsTypesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesList(
    input?: MeetingsContractMap["meetings.types.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.list"]['output']>;

  /**
   * Update meetings types payment.
   *
   * Replaces the products of one meeting type. A non-empty productIds list requires payment before a
   * booking is confirmed; an empty list makes the meeting type free. Other settings stay as they
   * are. Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.payment.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Charge for a paid consultation product
   * ```ts
   * await moreflow.meetingsTypesPaymentUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   productIds: [
   *     "8b1c2d3e-4f5a-4b6c-8d7e-9f0a1b2c3d4e"
   *   ]
   * });
   * ```
   *
   * @example Make the meeting type free
   * ```ts
   * await moreflow.meetingsTypesPaymentUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   productIds: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesPaymentUpdate(
    input: MeetingsContractMap["meetings.types.payment.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.payment.update"]['output']>;

  /**
   * Publish meetings type.
   *
   * Sets the meeting type to published after checking the same requirements as
   * meetings.types.readiness.get. When any is missing it fails with MEETING_TYPE_NOT_READY: recovery
   * fixes the first missing requirement and details.missing lists every missing one with its own
   * recovery. Publishing a published type again succeeds without change. Requires scheduling
   * management rights; undo with meetings.types.unpublish. Returns the stored meeting type; a
   * repeated idempotency key returns the first result.
   *
   * Operation `meetings.types.publish` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `MEETING_TYPE_NOT_READY`: A publish requirement is missing; details.missing lists each one with
   *   the operation that fixes it. Recovery: `meetings.types.readiness.get`.
   *
   * @example Publish the discovery call
   * ```ts
   * await moreflow.meetingsTypesPublish({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesPublish(
    input: MeetingsContractMap["meetings.types.publish"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.publish"]['output']>;

  /**
   * Get meetings types readiness.
   *
   * Returns the publish checklist of a meeting type in order: details (name and booking link),
   * format (valid duration, seats for a group), webinarVideo (the recorded video of a premiere
   * webinar), hostLocation (assigned host and location), schedule (an availability for one-to-one; a
   * fixed weekly time or an upcoming scheduled session for a webinar; an upcoming scheduled session
   * for a scheduled-only webinar), and bookingCalendar (the calendar new bookings are added to).
   * Each missing requirement carries a recovery naming the operation and fields that fix it.
   * meetings.types.publish applies the same rule. Read-only.
   *
   * Operation `meetings.types.readiness.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Check whether the discovery call can be published
   * ```ts
   * await moreflow.meetingsTypesReadinessGet({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesReadinessGet(
    input: MeetingsContractMap["meetings.types.readiness.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.readiness.get"]['output']>;

  /**
   * Update meetings types schedule.
   *
   * Updates only the scheduling settings of one meeting type; omitted fields keep their stored
   * values. calendarAvailabilityId must be an availability of the account. groupSessionMode and
   * fixedWeeklyTime apply to webinars only (changing format fails with MEETING_TYPE_NOT_GROUP;
   * configure format in the moreflow web app). fixedWeeklyTime writes one window of the meeting
   * duration to the meeting type's own availability, or creates a dedicated availability when the
   * selected one is shared, default, or global, and links it. Requires scheduling management rights.
   * Returns the stored meeting type; a repeated idempotency key returns the first result.
   *
   * Operation `meetings.types.schedule.update` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `AVAILABILITY_NOT_FOUND`: calendarAvailabilityId is not an availability of the account.
   *   Recovery: `meetings.availabilityRules.list`.
   * - `MEETING_TYPE_NOT_GROUP`: groupSessionMode or fixedWeeklyTime was sent for a one-to-one meeting
   *   type. Recovery: `meetings.types.details.update`.
   * - `FIXED_WEEKLY_TIME_DOES_NOT_FIT`: The fixed weekly time plus the meeting duration runs past the
   *   end of the day. Recovery: `meetings.types.schedule.update`.
   * - `FIXED_WEEKLY_TIME_NEEDS_AVAILABILITY`: A fixed weekly time needs an availability for its
   *   timezone; send calendarAvailabilityId with it. Recovery: `meetings.types.schedule.update`.
   *
   * @example Use an availability template with 10-minute buffers and a 30-day booking window
   * ```ts
   * await moreflow.meetingsTypesScheduleUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   calendarAvailabilityId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   bufferBeforeMinutes: 10,
   *   bufferAfterMinutes: 10,
   *   previewDays: 30,
   *   blockAllDayEvents: true
   * });
   * ```
   *
   * @example Run a webinar every Tuesday at 18:00
   * ```ts
   * await moreflow.meetingsTypesScheduleUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   groupSessionMode: "weekly_and_scheduled",
   *   fixedWeeklyTime: {
   *     weekday: "tuesday",
   *     startTime: "18:00"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesScheduleUpdate(
    input: MeetingsContractMap["meetings.types.schedule.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.schedule.update"]['output']>;

  /**
   * Create meetings types test confirmation email.
   *
   * Renders the confirmation email bookers of one meeting type receive, filled with a sample booking
   * tomorrow in the caller's name, and sends it to the calling user's own address with a [Test]
   * subject prefix. Pass confirmationEmailSubject and confirmationEmailBody to test unsaved text
   * (null for both tests the standard email); omit both to test the stored email. Nothing is stored.
   * Requires scheduling management rights.
   *
   * Operation `meetings.types.testConfirmationEmails.create` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `PROVIDER_NOT_CONFIGURED`: Email delivery is not configured in this environment. Recovery:
   *   `operations.discovery.get`.
   * - `USER_EMAIL_MISSING`: The calling user has no email address to send the test to. Recovery:
   *   `users.current.get`.
   * - `RECIPIENT_SUPPRESSED`: The caller email address is on the account suppression list. Recovery:
   *   `email.suppressions.list`.
   *
   * @example Test the stored confirmation email
   * ```ts
   * await moreflow.meetingsTypesTestConfirmationEmailsCreate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @example Test a draft custom email before saving it
   * ```ts
   * await moreflow.meetingsTypesTestConfirmationEmailsCreate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   confirmationEmailSubject: "Dein Termin am {{meeting.date}}",
   *   confirmationEmailBody: "Hallo {{client.first_name}}, wir freuen uns auf das Gespräch."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesTestConfirmationEmailsCreate(
    input: MeetingsContractMap["meetings.types.testConfirmationEmails.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.testConfirmationEmails.create"]['output']>;

  /**
   * Unarchive meetings type.
   *
   * Restores an archived meeting type owned by the caller or marked account-global back to draft
   * status so it can be edited or published again. If the meeting type is not archived, returns it
   * unchanged. Requires scheduling management rights.
   *
   * Operation `meetings.types.unarchive` (mutation, beta, contract v2).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist or is not visible to the caller.
   *   Recovery: `meetings.types.list`.
   *
   * @example Restore an archived discovery call
   * ```ts
   * await moreflow.meetingsTypesUnarchive({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @example Restore an archived meeting type
   * ```ts
   * await moreflow.meetingsTypesUnarchive({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesUnarchive(
    input: MeetingsContractMap["meetings.types.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.unarchive"]['output']>;

  /**
   * Unpublish meetings type.
   *
   * Sets the meeting type to draft. The booking link stops offering it, while existing bookings and
   * scheduled sessions are kept unchanged. Unpublishing a draft succeeds without change. Requires
   * scheduling management rights; publish again with meetings.types.publish. Returns the stored
   * meeting type; a repeated idempotency key returns the first result.
   *
   * Operation `meetings.types.unpublish` (mutation, stable, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Unpublish the discovery call
   * ```ts
   * await moreflow.meetingsTypesUnpublish({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesUnpublish(
    input: MeetingsContractMap["meetings.types.unpublish"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.unpublish"]['output']>;

  /**
   * Update meetings types visibility.
   *
   * Sets whether the public booking page lists one meeting type. The default meeting type (shown
   * first) is configured in scheduling settings in the moreflow app. Other settings stay as they
   * are. Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.visibility.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   *
   * @example Hide the meeting type from the booking page
   * ```ts
   * await moreflow.meetingsTypesVisibilityUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   publicVisible: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesVisibilityUpdate(
    input: MeetingsContractMap["meetings.types.visibility.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.visibility.update"]['output']>;

  /**
   * Update meetings types waitlist.
   *
   * Updates only the waitlist settings of one webinar; omitted fields keep their stored values.
   * waitlistMaxEntries null is unlimited. waitlistCutoffMinutes is how long before a session starts
   * its waitlist closes (no promotions or joins after it). Switching the waitlist off, or lowering
   * waitlistMaxEntries below the guests waiting at an upcoming session, is refused with
   * WAITLIST_HAS_ENTRIES until existingWaitlist is given: keep leaves the guests queued (they still
   * move up, only new joins are blocked); close ends the waiting and offered guests the change no
   * longer admits (all of them when the waitlist is switched off, the waiting guests at the tail
   * when the limit is lowered, offers keep their hold) and e-mails each of them. Refused for
   * one-to-one meeting types (VALIDATION_ERROR points to meetings.types.details.update with format
   * group). Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.waitlist.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `WAITLIST_HAS_ENTRIES`: Guests are waiting at an upcoming session; pass existingWaitlist keep or
   *   close. Recovery: `meetings.types.waitlist.update`.
   *
   * @example Switch the waitlist of a webinar off and close the queue
   * ```ts
   * await moreflow.meetingsTypesWaitlistUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   waitlistEnabled: false,
   *   existingWaitlist: "close"
   * });
   * ```
   *
   * @example Limit the queue to 10 guests and keep those already waiting
   * ```ts
   * await moreflow.meetingsTypesWaitlistUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   waitlistMaxEntries: 10,
   *   existingWaitlist: "keep"
   * });
   * ```
   *
   * @example Close the waitlist one day before the start
   * ```ts
   * await moreflow.meetingsTypesWaitlistUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   waitlistCutoffMinutes: 1440
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesWaitlistUpdate(
    input: MeetingsContractMap["meetings.types.waitlist.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.waitlist.update"]['output']>;

  /**
   * Update meetings types webinar.
   *
   * Updates only the webinar settings of one group meeting type; omitted fields keep their stored
   * values. A draft premiere may wait for its webinarVideoId (meetings.types.publish requires it); a
   * published premiere without one is refused with WEBINAR_VIDEO_REQUIRED. webinarVideoId null
   * clears the video. webinarReplayAvailableHours null is unlimited while webinarReplayEnabled is
   * true. webinarAttendanceMinimumSeconds is the watch time that counts an attendee as attended (300
   * by default). webinarOffers replaces the whole list (at most 10); each entry gives exactly one of
   * offerId or productId. webinarAutoPublishReplay turns a finished session recording into a gated
   * funnel of webinarAutoPublishMode (session_replay or evergreen) once its video is ready. Refused
   * for one-to-one meeting types (VALIDATION_ERROR points to meetings.types.details.update with
   * format group). Requires scheduling management rights. Returns the stored meeting type.
   *
   * Operation `meetings.types.webinar.update` (mutation, beta, contract v1).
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
   * - `MEETING_TYPE_NOT_FOUND`: The meeting type does not exist in this account, is archived, or is
   *   not visible to the caller. Recovery: `meetings.types.list`.
   * - `WEBINAR_VIDEO_REQUIRED`: A published premiere requires webinarVideoId. Recovery:
   *   `meetings.types.webinar.update`.
   *
   * @example Deliver a webinar as a premiere of a recorded video
   * ```ts
   * await moreflow.meetingsTypesWebinarUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   webinarDelivery: "premiere",
   *   webinarVideoId: "76000000-0000-4000-8000-000000000101"
   * });
   * ```
   *
   * @example Keep the replay for three days and count 10 minutes as attended
   * ```ts
   * await moreflow.meetingsTypesWebinarUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   webinarReplayEnabled: true,
   *   webinarReplayAvailableHours: 72,
   *   webinarAttendanceMinimumSeconds: 600
   * });
   * ```
   *
   * @example Back to the session meeting link, no offers
   * ```ts
   * await moreflow.meetingsTypesWebinarUpdate({
   *   meetingTypeId: "72000000-0000-4000-8000-000000000601",
   *   webinarDelivery: "external_link",
   *   webinarOffers: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesWebinarUpdate(
    input: MeetingsContractMap["meetings.types.webinar.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.webinar.update"]['output']>;

  /**
   * Get meetings types webinar limit.
   *
   * Returns the webinar entitlement the account may use: roomSize (plan value, capped by the
   * platform maximum), maxSessionMinutes and maxHosts (platform maxima). Group meeting types and
   * sessions above these values are refused with WEBINAR_LIMIT_EXCEEDED.
   *
   * Operation `meetings.types.webinarLimits.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_LIMIT_EXCEEDED`: A webinar size, session length or host count is above the account plan
   *   limit. Recovery: `billing.entitlements.get`.
   *
   * @example Read the webinar limits of an account
   * ```ts
   * await moreflow.meetingsTypesWebinarLimitsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsTypesWebinarLimitsGet(
    input?: MeetingsContractMap["meetings.types.webinarLimits.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.types.webinarLimits.get"]['output']>;

  /**
   * Get meetings webinar funnels analytics.
   *
   * Read-only; requires scheduling management rights. totalRegistrations counts leads; started
   * counts leads who watched at least one second; milestoneCounts counts leads per reached watch
   * percentage; averageWatchedPercent is the mean highest watched percent over all leads. ctaClicks
   * counts first clicks per lead and CTA; attributedPurchases counts purchases whose checkout
   * started from a replay CTA on the public funnel page.
   *
   * Operation `meetings.webinarFunnels.analytics.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   *
   * @example Funnel analytics
   * ```ts
   * await moreflow.meetingsWebinarFunnelsAnalyticsGet({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWebinarFunnelsAnalyticsGet(
    input: MeetingsContractMap["meetings.webinarFunnels.analytics.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.analytics.get"]['output']>;

  /**
   * Archive meetings webinar funnel.
   *
   * Requires scheduling management rights. Closes the public page for new registrations and playback
   * while keeping registrations and analytics readable; reopen with
   * meetings.webinarFunnels.unarchive. Archiving an archived funnel changes nothing and returns it.
   *
   * Operation `meetings.webinarFunnels.archive` (mutation, beta, contract v2).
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
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   *
   * @example Archive a funnel
   * ```ts
   * await moreflow.meetingsWebinarFunnelsArchive({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWebinarFunnelsArchive(
    input: MeetingsContractMap["meetings.webinarFunnels.archive"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.archive"]['output']>;

  /**
   * Create meetings webinar funnel.
   *
   * Requires scheduling management rights. mode session_replay replays one finished, not cancelled
   * group session (groupSessionId; GROUP_SESSION_NOT_FINISHED otherwise) and takes the meeting type
   * of that session; one session has at most one replay funnel (WEBINAR_REPLAY_EXISTS points to the
   * existing one). mode evergreen is an always-on funnel of any ready video, optionally tied to a
   * webinar meetingTypeId. hostedVideoId must be a video of the account (NOT_FOUND points to
   * videos.list) that is ready, not deleted and hosted as r2_hls (HOSTED_VIDEO_NOT_READY points to
   * videos.get). The slug must be free in the account (FUNNEL_SLUG_TAKEN). expiresAt defaults to the
   * session end plus expiryHours; an evergreen funnel never expires and rejects a non-null expiresAt
   * (VALIDATION_ERROR). CTAs are validated (unique keys, valid triggers), and each CTA target
   * (offerId, productId, bookingMeetingTypeId) must be a record of the account (NOT_FOUND points to
   * offers.list, products.list or meetings.types.list). Returns the funnel with its public URL and
   * readiness.
   *
   * Operation `meetings.webinarFunnels.create` (mutation, beta, contract v2).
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
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `HOSTED_VIDEO_NOT_READY`: The video is deleted, still processing, errored, or not hosted as
   *   r2_hls. Recovery: `operations.discovery.get`.
   * - `FUNNEL_SLUG_TAKEN`: Another funnel of the account already uses the slug. Recovery:
   *   `operations.discovery.get`.
   * - `WEBINAR_REPLAY_EXISTS`: The group session already has a replay funnel. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `GROUP_SESSION_NOT_FINISHED`: The group session has not ended yet or was cancelled. Recovery:
   *   `meetings.groupSessions.list`.
   * - `MEETING_TYPE_NOT_FOUND`: The evergreen meetingTypeId does not exist in the account. Recovery:
   *   `meetings.types.list`.
   *
   * @example Replay a finished webinar for three days
   * ```ts
   * await moreflow.meetingsWebinarFunnelsCreate({
   *   mode: "session_replay",
   *   groupSessionId: "4a8e2c6f-1b3d-4f9a-8c7e-2d5b0f6a9c31",
   *   hostedVideoId: "76000000-0000-4000-8000-000000000101",
   *   slug: "masterclass-replay",
   *   title: "Masterclass replay",
   *   expiryHours: 72,
   *   status: "published"
   * });
   * ```
   *
   * @example Evergreen webinar with an offer at minute 40
   * ```ts
   * await moreflow.meetingsWebinarFunnelsCreate({
   *   mode: "evergreen",
   *   hostedVideoId: "76000000-0000-4000-8000-000000000101",
   *   slug: "evergreen-masterclass",
   *   title: "Masterclass on demand",
   *   ctas: [
   *     {
   *       key: "offer:program",
   *       target: {
   *         kind: "offer",
   *         offerId: "8c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f"
   *       },
   *       trigger: {
   *         kind: "at_seconds",
   *         appearAtSeconds: 2400
   *       },
   *       visibleForSeconds: null
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWebinarFunnelsCreate(
    input: MeetingsContractMap["meetings.webinarFunnels.create"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.create"]['output']>;

  /**
   * Get meetings webinar funnel.
   *
   * Read-only; any active member of the account. publicUrl is <base>/<accountSlug>/w/<slug>.
   * readiness.effectiveStatus reads a published funnel past expiresAt as expired; readiness.problems
   * says what keeps it from serving visitors (draft, expired, video not ready). canManage tells
   * whether meetings.webinarFunnels.update, archive, registrations.list and analytics.get are
   * allowed.
   *
   * Operation `meetings.webinarFunnels.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   *
   * @example Read a funnel
   * ```ts
   * await moreflow.meetingsWebinarFunnelsGet({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWebinarFunnelsGet(
    input: MeetingsContractMap["meetings.webinarFunnels.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.get"]['output']>;

  /**
   * List meetings webinar funnels.
   *
   * Read-only; any active member. Filters: meetingTypeId, groupSessionId (its replay funnel), mode,
   * status (stored status; readiness.effectiveStatus shows expiry). Oldest first; limit 1 to 100
   * (default 25), pass nextCursor as cursor. Each item has its public URL, readiness,
   * registrationCount and canManage.
   *
   * Operation `meetings.webinarFunnels.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("meetings.webinarFunnels.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `INVALID_CURSOR`: The cursor is not valid for this list. Recovery: `operations.discovery.get`.
   *
   * @example Published evergreen funnels
   * ```ts
   * await moreflow.meetingsWebinarFunnelsList({
   *   mode: "evergreen",
   *   status: "published"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWebinarFunnelsList(
    input?: MeetingsContractMap["meetings.webinarFunnels.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.list"]['output']>;

  /**
   * List meetings webinar funnels registrations.
   *
   * Read-only; requires scheduling management rights. Oldest first; limit 1 to 100 (default 50),
   * pass nextCursor as cursor. clientId links the CRM client (clients.get). ctaInteractions counts
   * the first CTA clicks of the lead and the purchases attributed through a replay CTA checkout.
   *
   * Operation `meetings.webinarFunnels.registrations.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("meetings.webinarFunnels.registrations.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `meetings.webinarFunnels.registrations.list`.
   *
   * @example Leads of a funnel
   * ```ts
   * await moreflow.meetingsWebinarFunnelsRegistrationsList({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWebinarFunnelsRegistrationsList(
    input: MeetingsContractMap["meetings.webinarFunnels.registrations.list"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.registrations.list"]['output']>;

  /**
   * Unarchive meetings webinar funnel.
   *
   * Requires scheduling management rights. Restores an archived funnel to draft status and clears
   * archivedAt; unarchiving a non-archived funnel returns it unchanged.
   *
   * Operation `meetings.webinarFunnels.unarchive` (mutation, beta, contract v2).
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
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   *
   * @example Unarchive a funnel
   * ```ts
   * await moreflow.meetingsWebinarFunnelsUnarchive({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWebinarFunnelsUnarchive(
    input: MeetingsContractMap["meetings.webinarFunnels.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.unarchive"]['output']>;

  /**
   * Update meetings webinar funnel.
   *
   * Requires scheduling management rights. Omitted fields keep their values; ctas and handouts
   * replace the whole list. Switching mode to evergreen clears the group session and expiry, and an
   * evergreen funnel rejects a non-null expiresAt (VALIDATION_ERROR); switching to session_replay
   * needs a finished groupSessionId. A new hostedVideoId must be a video of the account (NOT_FOUND)
   * that is ready and hosted as r2_hls (HOSTED_VIDEO_NOT_READY); every CTA target must be an offer,
   * product or meeting type of the account (NOT_FOUND). Changing expiryHours recomputes expiresAt
   * from the session end unless expiresAt is given. status follows draft -> published|archived,
   * published -> draft|archived, expired -> published|archived (INVALID_STATE_TRANSITION otherwise);
   * publishing needs a ready video. An archived funnel cannot be changed. Returns the stored funnel.
   *
   * Operation `meetings.webinarFunnels.update` (mutation, beta, contract v2).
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
   * - `WEBINAR_FUNNELS_NOT_CONFIGURED`: This deployment has no webinar funnel store. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `HOSTED_VIDEO_NOT_READY`: The video is deleted, still processing, errored, or not hosted as
   *   r2_hls. Recovery: `operations.discovery.get`.
   * - `FUNNEL_SLUG_TAKEN`: Another funnel of the account already uses the slug. Recovery:
   *   `operations.discovery.get`.
   * - `WEBINAR_REPLAY_EXISTS`: The group session already has a replay funnel. Recovery:
   *   `meetings.webinarFunnels.list`.
   * - `GROUP_SESSION_NOT_FINISHED`: The group session has not ended yet or was cancelled. Recovery:
   *   `meetings.groupSessions.list`.
   * - `INVALID_STATE_TRANSITION`: The funnel cannot move from its status to the requested one.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Publish a funnel
   * ```ts
   * await moreflow.meetingsWebinarFunnelsUpdate({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42",
   *   status: "published"
   * });
   * ```
   *
   * @example Add a booking CTA at the end of the video
   * ```ts
   * await moreflow.meetingsWebinarFunnelsUpdate({
   *   funnelId: "5b9f3d70-2c4e-4a0b-9d8f-3e6c1a7b0d42",
   *   ctas: [
   *     {
   *       key: "booking:call",
   *       target: {
   *         kind: "booking",
   *         bookingMeetingTypeId: "3c7a9e1b-5d2f-4b8a-9c6e-1f0d3b5a7c29"
   *       },
   *       trigger: {
   *         kind: "video_end"
   *       },
   *       visibleForSeconds: null
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWebinarFunnelsUpdate(
    input: MeetingsContractMap["meetings.webinarFunnels.update"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.webinarFunnels.update"]['output']>;

  /**
   * Get meetings workbench.
   *
   * Groups the account's meetings into action queues relative to now: needsOutcome (past meetings
   * without a recorded result), today, upcoming, noShows, recentlyCompleted, or all. Each queue is
   * capped by limit and carries the meeting with its client. Narrow with calendarId or
   * meetingTypeId, pass timezone for day boundaries, and pick queues with includeQueues.
   *
   * Operation `meetings.workbench.get` (query, beta, contract v3).
   *
   * @example Meetings that still need an outcome plus today's schedule
   * ```ts
   * await moreflow.meetingsWorkbenchGet({
   *   nowAt: "2026-09-14T07:30:00.000Z",
   *   timezone: "Europe/Berlin",
   *   includeQueues: [
   *     "needs_outcome",
   *     "today"
   *   ],
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  meetingsWorkbenchGet(
    input: MeetingsContractMap["meetings.workbench.get"]['input'],
    options?: RequestOptions
  ): Promise<MeetingsContractMap["meetings.workbench.get"]['output']>;
}

export const meetingsMethodEntries: ReadonlyArray<readonly [method: string, operationId: MeetingsOperationId]> = [
  ["meetingsAttendanceUpdate", "meetings.attendance.update"],
  ["meetingsAvailabilityDaysList", "meetings.availability.days.list"],
  ["meetingsAvailabilityGet", "meetings.availability.get"],
  ["meetingsAvailabilityNextSlotGet", "meetings.availability.nextSlot.get"],
  ["meetingsAvailabilityRulesDelete", "meetings.availabilityRules.delete"],
  ["meetingsAvailabilityRulesList", "meetings.availabilityRules.list"],
  ["meetingsAvailabilityRulesUpdate", "meetings.availabilityRules.update"],
  ["meetingsBookingDomainsGet", "meetings.bookingDomains.get"],
  ["meetingsBookingDomainsUpdate", "meetings.bookingDomains.update"],
  ["meetingsCalendarsEventsList", "meetings.calendars.events.list"],
  ["meetingsCalendarsHealthGet", "meetings.calendars.health.get"],
  ["meetingsCalendarsList", "meetings.calendars.list"],
  ["meetingsCalendarsUpdate", "meetings.calendars.update"],
  ["meetingsCancel", "meetings.cancel"],
  ["meetingsCapabilitiesGet", "meetings.capabilities.get"],
  ["meetingsContextGet", "meetings.context.get"],
  ["meetingsCreate", "meetings.create"],
  ["meetingsEventsCreate", "meetings.events.create"],
  ["meetingsEventsUpdate", "meetings.events.update"],
  ["meetingsGet", "meetings.get"],
  ["meetingsGroupSessionsAttendanceImportsCreate", "meetings.groupSessions.attendanceImports.create"],
  ["meetingsGroupSessionsAttendeeNotificationsCreate", "meetings.groupSessions.attendeeNotifications.create"],
  ["meetingsGroupSessionsAttendeeRemovalsCreate", "meetings.groupSessions.attendeeRemovals.create"],
  ["meetingsGroupSessionsCancellationsCreate", "meetings.groupSessions.cancellations.create"],
  ["meetingsGroupSessionsClientEngagementList", "meetings.groupSessions.clientEngagement.list"],
  ["meetingsGroupSessionsCreate", "meetings.groupSessions.create"],
  ["meetingsGroupSessionsDelete", "meetings.groupSessions.delete"],
  ["meetingsGroupSessionsEngagementGet", "meetings.groupSessions.engagement.get"],
  ["meetingsGroupSessionsEngagementList", "meetings.groupSessions.engagement.list"],
  ["meetingsGroupSessionsEngagementSummaryGet", "meetings.groupSessions.engagement.summary.get"],
  ["meetingsGroupSessionsFunnelGet", "meetings.groupSessions.funnel.get"],
  ["meetingsGroupSessionsGet", "meetings.groupSessions.get"],
  ["meetingsGroupSessionsList", "meetings.groupSessions.list"],
  ["meetingsGroupSessionsMovesCreate", "meetings.groupSessions.moves.create"],
  ["meetingsGroupSessionsUpdate", "meetings.groupSessions.update"],
  ["meetingsGroupSessionsWaitlistEntriesCreate", "meetings.groupSessions.waitlistEntries.create"],
  ["meetingsGroupSessionsWaitlistEntriesDelete", "meetings.groupSessions.waitlistEntries.delete"],
  ["meetingsGroupSessionsWaitlistEntriesList", "meetings.groupSessions.waitlistEntries.list"],
  ["meetingsGroupSessionsWaitlistEntriesPositionUpdate", "meetings.groupSessions.waitlistEntries.position.update"],
  ["meetingsGroupSessionsWaitlistSeatOffersCreate", "meetings.groupSessions.waitlistSeatOffers.create"],
  ["meetingsList", "meetings.list"],
  ["meetingsMemberSettingsGet", "meetings.memberSettings.get"],
  ["meetingsMemberSettingsUpdate", "meetings.memberSettings.update"],
  ["meetingsParticipantsCreate", "meetings.participants.create"],
  ["meetingsParticipantsDelete", "meetings.participants.delete"],
  ["meetingsParticipantsList", "meetings.participants.list"],
  ["meetingsParticipantsRotateLink", "meetings.participants.rotateLink"],
  ["meetingsParticipantsUpdate", "meetings.participants.update"],
  ["meetingsPublicBookingsCancel", "meetings.public.bookings.cancel"],
  ["meetingsPublicBookingsComplete", "meetings.public.bookings.complete"],
  ["meetingsPublicBookingsCreate", "meetings.public.bookings.create"],
  ["meetingsPublicBookingsGet", "meetings.public.bookings.get"],
  ["meetingsPublicBookingsReschedule", "meetings.public.bookings.reschedule"],
  ["meetingsPublicReservationsCancel", "meetings.public.reservations.cancel"],
  ["meetingsPublicReservationsCreate", "meetings.public.reservations.create"],
  ["meetingsPublicReservationsGet", "meetings.public.reservations.get"],
  ["meetingsPublicSlotsDaysList", "meetings.public.slots.days.list"],
  ["meetingsPublicSlotsList", "meetings.public.slots.list"],
  ["meetingsPublicSlotsSummaryGet", "meetings.public.slots.summary.get"],
  ["meetingsPublicTypesAvailabilityGet", "meetings.public.types.availability.get"],
  ["meetingsPublicTypesCalendarGet", "meetings.public.types.calendar.get"],
  ["meetingsPublicTypesGet", "meetings.public.types.get"],
  ["meetingsPublicTypesList", "meetings.public.types.list"],
  ["meetingsReschedule", "meetings.reschedule"],
  ["meetingsRoomsAgentCreate", "meetings.rooms.agent.create"],
  ["meetingsRoomsAgentDelete", "meetings.rooms.agent.delete"],
  ["meetingsRoomsAgentGet", "meetings.rooms.agent.get"],
  ["meetingsRoomsAgentModeUpdate", "meetings.rooms.agent.mode.update"],
  ["meetingsRoomsCreate", "meetings.rooms.create"],
  ["meetingsRoomsNotesGet", "meetings.rooms.notes.get"],
  ["meetingsRoomsRecordingGet", "meetings.rooms.recording.get"],
  ["meetingsRoomsRecordingTranscriptGet", "meetings.rooms.recording.transcript.get"],
  ["meetingsRoomsStop", "meetings.rooms.stop"],
  ["meetingsRoomsTranscriptList", "meetings.rooms.transcript.list"],
  ["meetingsSetupHealthGet", "meetings.setupHealth.get"],
  ["meetingsStatusUpdate", "meetings.status.update"],
  ["meetingsTypesArchive", "meetings.types.archive"],
  ["meetingsTypesBookingFormUpdate", "meetings.types.bookingForm.update"],
  ["meetingsTypesBookingPagePreviewGet", "meetings.types.bookingPagePreview.get"],
  ["meetingsTypesCalendarSyncUpdate", "meetings.types.calendarSync.update"],
  ["meetingsTypesConfirmationEmailUpdate", "meetings.types.confirmationEmail.update"],
  ["meetingsTypesCreate", "meetings.types.create"],
  ["meetingsTypesDetailsUpdate", "meetings.types.details.update"],
  ["meetingsTypesDuplicate", "meetings.types.duplicate"],
  ["meetingsTypesGet", "meetings.types.get"],
  ["meetingsTypesHostLocationUpdate", "meetings.types.hostLocation.update"],
  ["meetingsTypesInternalSettingsUpdate", "meetings.types.internalSettings.update"],
  ["meetingsTypesList", "meetings.types.list"],
  ["meetingsTypesPaymentUpdate", "meetings.types.payment.update"],
  ["meetingsTypesPublish", "meetings.types.publish"],
  ["meetingsTypesReadinessGet", "meetings.types.readiness.get"],
  ["meetingsTypesScheduleUpdate", "meetings.types.schedule.update"],
  ["meetingsTypesTestConfirmationEmailsCreate", "meetings.types.testConfirmationEmails.create"],
  ["meetingsTypesUnarchive", "meetings.types.unarchive"],
  ["meetingsTypesUnpublish", "meetings.types.unpublish"],
  ["meetingsTypesVisibilityUpdate", "meetings.types.visibility.update"],
  ["meetingsTypesWaitlistUpdate", "meetings.types.waitlist.update"],
  ["meetingsTypesWebinarUpdate", "meetings.types.webinar.update"],
  ["meetingsTypesWebinarLimitsGet", "meetings.types.webinarLimits.get"],
  ["meetingsWebinarFunnelsAnalyticsGet", "meetings.webinarFunnels.analytics.get"],
  ["meetingsWebinarFunnelsArchive", "meetings.webinarFunnels.archive"],
  ["meetingsWebinarFunnelsCreate", "meetings.webinarFunnels.create"],
  ["meetingsWebinarFunnelsGet", "meetings.webinarFunnels.get"],
  ["meetingsWebinarFunnelsList", "meetings.webinarFunnels.list"],
  ["meetingsWebinarFunnelsRegistrationsList", "meetings.webinarFunnels.registrations.list"],
  ["meetingsWebinarFunnelsUnarchive", "meetings.webinarFunnels.unarchive"],
  ["meetingsWebinarFunnelsUpdate", "meetings.webinarFunnels.update"],
  ["meetingsWorkbenchGet", "meetings.workbench.get"],
];

export function createMeetingsModuleClient(invoker: OperationInvoker): MeetingsModuleClient {
  return {
    attendanceUpdate(input, options) {
      return invoker.invokeOperation("meetings.attendance.update", input, options) as Promise<MeetingsContractMap["meetings.attendance.update"]['output']>;
    },
    availabilityDaysList(input, options) {
      return invoker.invokeOperation("meetings.availability.days.list", input, options) as Promise<MeetingsContractMap["meetings.availability.days.list"]['output']>;
    },
    availabilityGet(input, options) {
      return invoker.invokeOperation("meetings.availability.get", input, options) as Promise<MeetingsContractMap["meetings.availability.get"]['output']>;
    },
    availabilityNextSlotGet(input, options) {
      return invoker.invokeOperation("meetings.availability.nextSlot.get", input, options) as Promise<MeetingsContractMap["meetings.availability.nextSlot.get"]['output']>;
    },
    availabilityRulesDelete(input, options) {
      return invoker.invokeOperation("meetings.availabilityRules.delete", input, options) as Promise<MeetingsContractMap["meetings.availabilityRules.delete"]['output']>;
    },
    availabilityRulesList(input = {}, options) {
      return invoker.invokeOperation("meetings.availabilityRules.list", input, options) as Promise<MeetingsContractMap["meetings.availabilityRules.list"]['output']>;
    },
    availabilityRulesUpdate(input = {}, options) {
      return invoker.invokeOperation("meetings.availabilityRules.update", input, options) as Promise<MeetingsContractMap["meetings.availabilityRules.update"]['output']>;
    },
    bookingDomainsGet(input = {}, options) {
      return invoker.invokeOperation("meetings.bookingDomains.get", input, options) as Promise<MeetingsContractMap["meetings.bookingDomains.get"]['output']>;
    },
    bookingDomainsUpdate(input, options) {
      return invoker.invokeOperation("meetings.bookingDomains.update", input, options) as Promise<MeetingsContractMap["meetings.bookingDomains.update"]['output']>;
    },
    calendarsEventsList(input, options) {
      return invoker.invokeOperation("meetings.calendars.events.list", input, options) as Promise<MeetingsContractMap["meetings.calendars.events.list"]['output']>;
    },
    calendarsHealthGet(input = {}, options) {
      return invoker.invokeOperation("meetings.calendars.health.get", input, options) as Promise<MeetingsContractMap["meetings.calendars.health.get"]['output']>;
    },
    calendarsList(input = {}, options) {
      return invoker.invokeOperation("meetings.calendars.list", input, options) as Promise<MeetingsContractMap["meetings.calendars.list"]['output']>;
    },
    calendarsUpdate(input, options) {
      return invoker.invokeOperation("meetings.calendars.update", input, options) as Promise<MeetingsContractMap["meetings.calendars.update"]['output']>;
    },
    cancel(input, options) {
      return invoker.invokeOperation("meetings.cancel", input, options) as Promise<MeetingsContractMap["meetings.cancel"]['output']>;
    },
    capabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("meetings.capabilities.get", input, options) as Promise<MeetingsContractMap["meetings.capabilities.get"]['output']>;
    },
    contextGet(input, options) {
      return invoker.invokeOperation("meetings.context.get", input, options) as Promise<MeetingsContractMap["meetings.context.get"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("meetings.create", input, options) as Promise<MeetingsContractMap["meetings.create"]['output']>;
    },
    eventsCreate(input, options) {
      return invoker.invokeOperation("meetings.events.create", input, options) as Promise<MeetingsContractMap["meetings.events.create"]['output']>;
    },
    eventsUpdate(input, options) {
      return invoker.invokeOperation("meetings.events.update", input, options) as Promise<MeetingsContractMap["meetings.events.update"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("meetings.get", input, options) as Promise<MeetingsContractMap["meetings.get"]['output']>;
    },
    groupSessionsAttendanceImportsCreate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.attendanceImports.create", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.attendanceImports.create"]['output']>;
    },
    groupSessionsAttendeeNotificationsCreate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.attendeeNotifications.create", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.attendeeNotifications.create"]['output']>;
    },
    groupSessionsAttendeeRemovalsCreate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.attendeeRemovals.create", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.attendeeRemovals.create"]['output']>;
    },
    groupSessionsCancellationsCreate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.cancellations.create", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.cancellations.create"]['output']>;
    },
    groupSessionsClientEngagementList(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.clientEngagement.list", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.clientEngagement.list"]['output']>;
    },
    groupSessionsCreate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.create", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.create"]['output']>;
    },
    groupSessionsDelete(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.delete", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.delete"]['output']>;
    },
    groupSessionsEngagementGet(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.engagement.get", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.engagement.get"]['output']>;
    },
    groupSessionsEngagementList(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.engagement.list", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.engagement.list"]['output']>;
    },
    groupSessionsEngagementSummaryGet(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.engagement.summary.get", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.engagement.summary.get"]['output']>;
    },
    groupSessionsFunnelGet(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.funnel.get", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.funnel.get"]['output']>;
    },
    groupSessionsGet(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.get", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.get"]['output']>;
    },
    groupSessionsList(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.list", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.list"]['output']>;
    },
    groupSessionsMovesCreate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.moves.create", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.moves.create"]['output']>;
    },
    groupSessionsUpdate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.update", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.update"]['output']>;
    },
    groupSessionsWaitlistEntriesCreate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.waitlistEntries.create", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.create"]['output']>;
    },
    groupSessionsWaitlistEntriesDelete(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.waitlistEntries.delete", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.delete"]['output']>;
    },
    groupSessionsWaitlistEntriesList(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.waitlistEntries.list", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.list"]['output']>;
    },
    groupSessionsWaitlistEntriesPositionUpdate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.waitlistEntries.position.update", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.waitlistEntries.position.update"]['output']>;
    },
    groupSessionsWaitlistSeatOffersCreate(input, options) {
      return invoker.invokeOperation("meetings.groupSessions.waitlistSeatOffers.create", input, options) as Promise<MeetingsContractMap["meetings.groupSessions.waitlistSeatOffers.create"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("meetings.list", input, options) as Promise<MeetingsContractMap["meetings.list"]['output']>;
    },
    memberSettingsGet(input = {}, options) {
      return invoker.invokeOperation("meetings.memberSettings.get", input, options) as Promise<MeetingsContractMap["meetings.memberSettings.get"]['output']>;
    },
    memberSettingsUpdate(input, options) {
      return invoker.invokeOperation("meetings.memberSettings.update", input, options) as Promise<MeetingsContractMap["meetings.memberSettings.update"]['output']>;
    },
    participantsCreate(input, options) {
      return invoker.invokeOperation("meetings.participants.create", input, options) as Promise<MeetingsContractMap["meetings.participants.create"]['output']>;
    },
    participantsDelete(input, options) {
      return invoker.invokeOperation("meetings.participants.delete", input, options) as Promise<MeetingsContractMap["meetings.participants.delete"]['output']>;
    },
    participantsList(input, options) {
      return invoker.invokeOperation("meetings.participants.list", input, options) as Promise<MeetingsContractMap["meetings.participants.list"]['output']>;
    },
    participantsRotateLink(input, options) {
      return invoker.invokeOperation("meetings.participants.rotateLink", input, options) as Promise<MeetingsContractMap["meetings.participants.rotateLink"]['output']>;
    },
    participantsUpdate(input, options) {
      return invoker.invokeOperation("meetings.participants.update", input, options) as Promise<MeetingsContractMap["meetings.participants.update"]['output']>;
    },
    publicBookingsCancel(input, options) {
      return invoker.invokeOperation("meetings.public.bookings.cancel", input, options) as Promise<MeetingsContractMap["meetings.public.bookings.cancel"]['output']>;
    },
    publicBookingsComplete(input = {}, options) {
      return invoker.invokeOperation("meetings.public.bookings.complete", input, options) as Promise<MeetingsContractMap["meetings.public.bookings.complete"]['output']>;
    },
    publicBookingsCreate(input, options) {
      return invoker.invokeOperation("meetings.public.bookings.create", input, options) as Promise<MeetingsContractMap["meetings.public.bookings.create"]['output']>;
    },
    publicBookingsGet(input, options) {
      return invoker.invokeOperation("meetings.public.bookings.get", input, options) as Promise<MeetingsContractMap["meetings.public.bookings.get"]['output']>;
    },
    publicBookingsReschedule(input, options) {
      return invoker.invokeOperation("meetings.public.bookings.reschedule", input, options) as Promise<MeetingsContractMap["meetings.public.bookings.reschedule"]['output']>;
    },
    publicReservationsCancel(input, options) {
      return invoker.invokeOperation("meetings.public.reservations.cancel", input, options) as Promise<MeetingsContractMap["meetings.public.reservations.cancel"]['output']>;
    },
    publicReservationsCreate(input, options) {
      return invoker.invokeOperation("meetings.public.reservations.create", input, options) as Promise<MeetingsContractMap["meetings.public.reservations.create"]['output']>;
    },
    publicReservationsGet(input, options) {
      return invoker.invokeOperation("meetings.public.reservations.get", input, options) as Promise<MeetingsContractMap["meetings.public.reservations.get"]['output']>;
    },
    publicSlotsDaysList(input, options) {
      return invoker.invokeOperation("meetings.public.slots.days.list", input, options) as Promise<MeetingsContractMap["meetings.public.slots.days.list"]['output']>;
    },
    publicSlotsList(input, options) {
      return invoker.invokeOperation("meetings.public.slots.list", input, options) as Promise<MeetingsContractMap["meetings.public.slots.list"]['output']>;
    },
    publicSlotsSummaryGet(input, options) {
      return invoker.invokeOperation("meetings.public.slots.summary.get", input, options) as Promise<MeetingsContractMap["meetings.public.slots.summary.get"]['output']>;
    },
    publicTypesAvailabilityGet(input, options) {
      return invoker.invokeOperation("meetings.public.types.availability.get", input, options) as Promise<MeetingsContractMap["meetings.public.types.availability.get"]['output']>;
    },
    publicTypesCalendarGet(input, options) {
      return invoker.invokeOperation("meetings.public.types.calendar.get", input, options) as Promise<MeetingsContractMap["meetings.public.types.calendar.get"]['output']>;
    },
    publicTypesGet(input = {}, options) {
      return invoker.invokeOperation("meetings.public.types.get", input, options) as Promise<MeetingsContractMap["meetings.public.types.get"]['output']>;
    },
    publicTypesList(input, options) {
      return invoker.invokeOperation("meetings.public.types.list", input, options) as Promise<MeetingsContractMap["meetings.public.types.list"]['output']>;
    },
    reschedule(input, options) {
      return invoker.invokeOperation("meetings.reschedule", input, options) as Promise<MeetingsContractMap["meetings.reschedule"]['output']>;
    },
    roomsAgentCreate(input, options) {
      return invoker.invokeOperation("meetings.rooms.agent.create", input, options) as Promise<MeetingsContractMap["meetings.rooms.agent.create"]['output']>;
    },
    roomsAgentDelete(input, options) {
      return invoker.invokeOperation("meetings.rooms.agent.delete", input, options) as Promise<MeetingsContractMap["meetings.rooms.agent.delete"]['output']>;
    },
    roomsAgentGet(input, options) {
      return invoker.invokeOperation("meetings.rooms.agent.get", input, options) as Promise<MeetingsContractMap["meetings.rooms.agent.get"]['output']>;
    },
    roomsAgentModeUpdate(input, options) {
      return invoker.invokeOperation("meetings.rooms.agent.mode.update", input, options) as Promise<MeetingsContractMap["meetings.rooms.agent.mode.update"]['output']>;
    },
    roomsCreate(input, options) {
      return invoker.invokeOperation("meetings.rooms.create", input, options) as Promise<MeetingsContractMap["meetings.rooms.create"]['output']>;
    },
    roomsNotesGet(input, options) {
      return invoker.invokeOperation("meetings.rooms.notes.get", input, options) as Promise<MeetingsContractMap["meetings.rooms.notes.get"]['output']>;
    },
    roomsRecordingGet(input, options) {
      return invoker.invokeOperation("meetings.rooms.recording.get", input, options) as Promise<MeetingsContractMap["meetings.rooms.recording.get"]['output']>;
    },
    roomsRecordingTranscriptGet(input, options) {
      return invoker.invokeOperation("meetings.rooms.recording.transcript.get", input, options) as Promise<MeetingsContractMap["meetings.rooms.recording.transcript.get"]['output']>;
    },
    roomsStop(input, options) {
      return invoker.invokeOperation("meetings.rooms.stop", input, options) as Promise<MeetingsContractMap["meetings.rooms.stop"]['output']>;
    },
    roomsTranscriptList(input, options) {
      return invoker.invokeOperation("meetings.rooms.transcript.list", input, options) as Promise<MeetingsContractMap["meetings.rooms.transcript.list"]['output']>;
    },
    setupHealthGet(input = {}, options) {
      return invoker.invokeOperation("meetings.setupHealth.get", input, options) as Promise<MeetingsContractMap["meetings.setupHealth.get"]['output']>;
    },
    statusUpdate(input, options) {
      return invoker.invokeOperation("meetings.status.update", input, options) as Promise<MeetingsContractMap["meetings.status.update"]['output']>;
    },
    typesArchive(input, options) {
      return invoker.invokeOperation("meetings.types.archive", input, options) as Promise<MeetingsContractMap["meetings.types.archive"]['output']>;
    },
    typesBookingFormUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.bookingForm.update", input, options) as Promise<MeetingsContractMap["meetings.types.bookingForm.update"]['output']>;
    },
    typesBookingPagePreviewGet(input, options) {
      return invoker.invokeOperation("meetings.types.bookingPagePreview.get", input, options) as Promise<MeetingsContractMap["meetings.types.bookingPagePreview.get"]['output']>;
    },
    typesCalendarSyncUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.calendarSync.update", input, options) as Promise<MeetingsContractMap["meetings.types.calendarSync.update"]['output']>;
    },
    typesConfirmationEmailUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.confirmationEmail.update", input, options) as Promise<MeetingsContractMap["meetings.types.confirmationEmail.update"]['output']>;
    },
    typesCreate(input, options) {
      return invoker.invokeOperation("meetings.types.create", input, options) as Promise<MeetingsContractMap["meetings.types.create"]['output']>;
    },
    typesDetailsUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.details.update", input, options) as Promise<MeetingsContractMap["meetings.types.details.update"]['output']>;
    },
    typesDuplicate(input, options) {
      return invoker.invokeOperation("meetings.types.duplicate", input, options) as Promise<MeetingsContractMap["meetings.types.duplicate"]['output']>;
    },
    typesGet(input, options) {
      return invoker.invokeOperation("meetings.types.get", input, options) as Promise<MeetingsContractMap["meetings.types.get"]['output']>;
    },
    typesHostLocationUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.hostLocation.update", input, options) as Promise<MeetingsContractMap["meetings.types.hostLocation.update"]['output']>;
    },
    typesInternalSettingsUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.internalSettings.update", input, options) as Promise<MeetingsContractMap["meetings.types.internalSettings.update"]['output']>;
    },
    typesList(input = {}, options) {
      return invoker.invokeOperation("meetings.types.list", input, options) as Promise<MeetingsContractMap["meetings.types.list"]['output']>;
    },
    typesPaymentUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.payment.update", input, options) as Promise<MeetingsContractMap["meetings.types.payment.update"]['output']>;
    },
    typesPublish(input, options) {
      return invoker.invokeOperation("meetings.types.publish", input, options) as Promise<MeetingsContractMap["meetings.types.publish"]['output']>;
    },
    typesReadinessGet(input, options) {
      return invoker.invokeOperation("meetings.types.readiness.get", input, options) as Promise<MeetingsContractMap["meetings.types.readiness.get"]['output']>;
    },
    typesScheduleUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.schedule.update", input, options) as Promise<MeetingsContractMap["meetings.types.schedule.update"]['output']>;
    },
    typesTestConfirmationEmailsCreate(input, options) {
      return invoker.invokeOperation("meetings.types.testConfirmationEmails.create", input, options) as Promise<MeetingsContractMap["meetings.types.testConfirmationEmails.create"]['output']>;
    },
    typesUnarchive(input, options) {
      return invoker.invokeOperation("meetings.types.unarchive", input, options) as Promise<MeetingsContractMap["meetings.types.unarchive"]['output']>;
    },
    typesUnpublish(input, options) {
      return invoker.invokeOperation("meetings.types.unpublish", input, options) as Promise<MeetingsContractMap["meetings.types.unpublish"]['output']>;
    },
    typesVisibilityUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.visibility.update", input, options) as Promise<MeetingsContractMap["meetings.types.visibility.update"]['output']>;
    },
    typesWaitlistUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.waitlist.update", input, options) as Promise<MeetingsContractMap["meetings.types.waitlist.update"]['output']>;
    },
    typesWebinarUpdate(input, options) {
      return invoker.invokeOperation("meetings.types.webinar.update", input, options) as Promise<MeetingsContractMap["meetings.types.webinar.update"]['output']>;
    },
    typesWebinarLimitsGet(input = {}, options) {
      return invoker.invokeOperation("meetings.types.webinarLimits.get", input, options) as Promise<MeetingsContractMap["meetings.types.webinarLimits.get"]['output']>;
    },
    webinarFunnelsAnalyticsGet(input, options) {
      return invoker.invokeOperation("meetings.webinarFunnels.analytics.get", input, options) as Promise<MeetingsContractMap["meetings.webinarFunnels.analytics.get"]['output']>;
    },
    webinarFunnelsArchive(input, options) {
      return invoker.invokeOperation("meetings.webinarFunnels.archive", input, options) as Promise<MeetingsContractMap["meetings.webinarFunnels.archive"]['output']>;
    },
    webinarFunnelsCreate(input, options) {
      return invoker.invokeOperation("meetings.webinarFunnels.create", input, options) as Promise<MeetingsContractMap["meetings.webinarFunnels.create"]['output']>;
    },
    webinarFunnelsGet(input, options) {
      return invoker.invokeOperation("meetings.webinarFunnels.get", input, options) as Promise<MeetingsContractMap["meetings.webinarFunnels.get"]['output']>;
    },
    webinarFunnelsList(input = {}, options) {
      return invoker.invokeOperation("meetings.webinarFunnels.list", input, options) as Promise<MeetingsContractMap["meetings.webinarFunnels.list"]['output']>;
    },
    webinarFunnelsRegistrationsList(input, options) {
      return invoker.invokeOperation("meetings.webinarFunnels.registrations.list", input, options) as Promise<MeetingsContractMap["meetings.webinarFunnels.registrations.list"]['output']>;
    },
    webinarFunnelsUnarchive(input, options) {
      return invoker.invokeOperation("meetings.webinarFunnels.unarchive", input, options) as Promise<MeetingsContractMap["meetings.webinarFunnels.unarchive"]['output']>;
    },
    webinarFunnelsUpdate(input, options) {
      return invoker.invokeOperation("meetings.webinarFunnels.update", input, options) as Promise<MeetingsContractMap["meetings.webinarFunnels.update"]['output']>;
    },
    workbenchGet(input, options) {
      return invoker.invokeOperation("meetings.workbench.get", input, options) as Promise<MeetingsContractMap["meetings.workbench.get"]['output']>;
    },
  };
}
