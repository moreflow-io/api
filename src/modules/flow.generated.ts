// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, AttentionItemsListOutputApproval, AttentionItemsListOutputPackages, AttentionItemsListOutputRisk, FlowEventsListOutputItems, FlowFindingDismissalsCreateOutput, FlowFollowUpCancellationsCreateOutputFollowUps, FlowMemoriesCreateInputMemory, FlowMemoriesListOutputItems, FlowMessagesListOutputCadence, FlowMessagesListOutputConversationalIntent, FlowMessagesListOutputDurableRunProposal, FlowMessagesListOutputEvidenceCoverage, FlowMessagesListOutputObjectiveCommitment, FlowMessagesListOutputPendingAction, FlowMessagesListOutputPendingDelegation, FlowMessagesListOutputToolTrace, FlowObjectivesGetOutputKpi, FlowProposalsBoardListOutputFollowUp, FlowProposalsCommentsCreateOutputProposal, FlowRunsGetOutputInputs, FlowRunsGetOutputRun, FlowSavedDefinitionsExecutionsListOutputItems, FlowSkillsCatalogListOutputSkill } from '../shared-types.generated.js';

export type FlowContractMap = {
  "flow.agents.workspace.files.create": {
    input: { agentId: string; path: string; content: string; };
    output: { id: string; file: ({ id: string; agentId: string; path: string; byteSize: number; createdAt: string; updatedAt: string; expiresAt: string; }) | (null); changed: boolean; redacted: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.agents.workspace.files.delete": {
    input: { agentId: string; path: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.agents.workspace.files.get": {
    input: { agentId: string; path: string; };
    output: { id: string; agentId: string; path: string; content: string; byteSize: number; createdAt: string; updatedAt: string; expiresAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.agents.workspace.files.list": {
    input: { agentId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; agentId: string; path: string; byteSize: number; createdAt: string; updatedAt: string; expiresAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.agents.workspace.files.update": {
    input: { agentId: string; path: string; content: string; };
    output: { id: string; file: ({ id: string; agentId: string; path: string; byteSize: number; createdAt: string; updatedAt: string; expiresAt: string; }) | (null); changed: boolean; redacted: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.approvals.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; run: { id: string; goal: string; status: ("draft") | ("planning") | ("awaiting_input") | ("ready") | ("queued") | ("running") | ("awaiting_approval") | ("waiting") | ("cancelling") | ("completed") | ("partially_completed") | ("failed") | ("cancelled") | ("expired"); threadId: (string) | (null); }; scope: ("step") | ("step_group") | ("plan") | ("budget"); preview: (AttentionItemsListOutputApproval) | (null); risk: AttentionItemsListOutputRisk; createdAt: string; expiresAt: string; canDecide: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.brandKit.get": {
    input: Record<string, never>;
    output: { valueProposition: string; audiences: Array<{ name: string; description: string; }>; toneRules: Array<string>; doPhrases: Array<string>; dontPhrases: Array<string>; terminology: { de: Array<{ term: string; preferred: string; notes: string; }>; en: Array<{ term: string; preferred: string; notes: string; }>; }; channelAdjustments: { linkedin: string; instagram: string; email: string; }; sampleCopy: Array<{ channel: ("linkedin") | ("instagram") | ("email") | ("general"); label: string; copy: string; }>; id: string; capabilities: { canUpdateBrandKit: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.briefings.myDay.get": {
    input: { timeZone?: string | undefined; dateFromAt?: string | undefined; dateToAt?: string | undefined; limit?: number | undefined; clientId?: ApiClientId | undefined; meetingId?: string | undefined; };
    output: { id: string; kind: ("my_day") | ("follow_up_queue") | ("meeting_brief") | ("pipeline_risk") | ("client_brief"); dataAsOfAt: string; timeZone: string; coverage: { complete: boolean; limit: number; sources: Array<string>; }; sections: Array<({ source: string; status: "succeeded"; result: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); }) | ({ source: string; status: "failed"; error: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); })>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.events.list": {
    input: { runId: string; afterSequence?: number | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<FlowEventsListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_RUN_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "flow.findingDismissals.create": {
    input: { findingId: string; } & { confirm?: true | undefined; };
    output: FlowFindingDismissalsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_FINDING_NOT_FOUND")>;
  };
  "flow.findingFeedback.create": {
    input: { findingId: string; value: ("useful") | ("not_useful"); } & { confirm?: true | undefined; };
    output: FlowFindingDismissalsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_FINDING_FEEDBACK_UNAVAILABLE") | ("FLOW_FINDING_NOT_FOUND")>;
  };
  "flow.findings.get": {
    input: { findingId: string; };
    output: FlowFindingDismissalsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_FINDING_NOT_FOUND")>;
  };
  "flow.findings.list": {
    input: { includeDismissed?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<FlowFindingDismissalsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.followUpCancellations.create": {
    input: { followUpId?: string | undefined; objectiveId?: string | undefined; threadId?: string | undefined; };
    output: { id: string; followUps: Array<FlowFollowUpCancellationsCreateOutputFollowUps>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("FLOW_FOLLOW_UP_NOT_FOUND") | ("FLOW_FOLLOW_UP_RUNNING")>;
  };
  "flow.followUps.create": {
    input: { dueAt?: string | undefined; dueAtLocal?: string | undefined; kind: ("recheck") | ("act"); goal: string; title?: string | undefined; objectiveId?: string | undefined; originRunId?: string | undefined; threadId?: string | undefined; scheduledGoalId?: string | undefined; plannedWrites?: Array<{ operationId: string; input: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }> | undefined; };
    output: { id: string; kind: ("recheck") | ("act"); status: ("proposed") | ("ready") | ("running") | ("blocked") | ("review") | ("done") | ("dismissed"); title: string; goal: string; dueAt: string; dueAtLocal: string; timeZone: string; objectiveId: (string) | (null); threadId: (string) | (null); originRunId: (string) | (null); scheduledGoalId: (string) | (null); plannedWrites: Array<{ operationId: string; input: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }>; runId: (string) | (null); outcome: ({ status: ("succeeded") | ("partially_completed") | ("failed"); summary: (string) | (null); runId: (string) | (null); completedAt: string; }) | (null); createdAt: string; updatedAt: string; created: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("FLOW_FOLLOW_UP_DUE_INVALID") | ("FLOW_FOLLOW_UP_DUE_PAST") | ("FLOW_FOLLOW_UP_DUE_TOO_FAR") | ("FLOW_FOLLOW_UP_LIMIT") | ("FLOW_OBJECTIVE_NOT_FOUND") | ("FLOW_RUN_NOT_FOUND")>;
  };
  "flow.followUps.list": {
    input: { statuses?: Array<("proposed") | ("ready") | ("running") | ("blocked") | ("review") | ("done") | ("dismissed")> | undefined; objectiveId?: string | undefined; threadId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<FlowFollowUpCancellationsCreateOutputFollowUps>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.memories.create": {
    input: { memory: FlowMemoriesCreateInputMemory; };
    output: ({ acknowledgement: "Saved; do not repeat this write."; id: string; }) | ({ acknowledgement: "Staged for human approval; do not repeat this write."; approvalId: string; proposalHash: string; status: "staged"; id: string; }) | ({ acknowledgement: "Saved automatically; review or revert this memory if needed."; autoApplied: true; approvalId: string; proposalHash: string; status: "approved"; memoryIds: Array<string>; id: string; });
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_MEMORY_APPROVAL_UNAVAILABLE") | ("FLOW_MEMORY_FORBIDDEN") | ("FLOW_MEMORY_NOT_FOUND") | ("FLOW_MEMORY_PERSONAL_OFF") | ("MEMORY_CAPACITY_EXCEEDED")>;
  };
  "flow.memories.delete": {
    input: { memoryId: string; };
    output: ({ acknowledgement: "Saved; do not repeat this write."; id: string; }) | ({ acknowledgement: "Staged for human approval; do not repeat this write."; approvalId: string; proposalHash: string; status: "staged"; id: string; }) | ({ acknowledgement: "Saved automatically; review or revert this memory if needed."; autoApplied: true; approvalId: string; proposalHash: string; status: "approved"; memoryIds: Array<string>; id: string; });
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_MEMORY_APPROVAL_UNAVAILABLE") | ("FLOW_MEMORY_FORBIDDEN") | ("FLOW_MEMORY_NOT_FOUND")>;
  };
  "flow.memories.list": {
    input: { scopes?: Array<("run") | ("thread") | ("user") | ("account") | ("agent") | ("episodic")> | undefined; scopeIds?: Array<string> | undefined; agentId?: string | undefined; includeDeleted?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<FlowMemoriesListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_MEMORY_FORBIDDEN") | ("FLOW_MEMORY_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "flow.memories.matches.list": {
    input: { query: string; scopes?: Array<("account") | ("user") | ("agent") | ("episodic")> | undefined; agentId?: string | undefined; sensitivities?: Array<("public") | ("internal")> | undefined; limit?: number | undefined; cursor?: string | undefined; includeCore?: boolean | undefined; };
    output: { items: Array<{ memory: FlowMemoriesListOutputItems; score: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_MEMORY_FORBIDDEN") | ("FLOW_MEMORY_NOT_FOUND") | ("FLOW_MEMORY_SEMANTIC_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "flow.memories.summary.get": {
    input: { agentId?: string | undefined; };
    output: { id: "summary"; personalMemoryEnabled: boolean; gauges: Array<{ scope: ("account") | ("account_inference") | ("user") | ("agent"); usedCharacters: number; characterLimit: number; percentage: number; }>; autoAppliedMemories: Array<{ memoryId: string; approvalId: string; appliedAt: string; }>; canManageSharedMemory: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_MEMORY_FORBIDDEN") | ("FLOW_MEMORY_NOT_FOUND")>;
  };
  "flow.memories.update": {
    input: { memoryId: string; replacement: FlowMemoriesCreateInputMemory; };
    output: ({ acknowledgement: "Saved; do not repeat this write."; id: string; }) | ({ acknowledgement: "Staged for human approval; do not repeat this write."; approvalId: string; proposalHash: string; status: "staged"; id: string; }) | ({ acknowledgement: "Saved automatically; review or revert this memory if needed."; autoApplied: true; approvalId: string; proposalHash: string; status: "approved"; memoryIds: Array<string>; id: string; });
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("FLOW_MEMORY_APPROVAL_UNAVAILABLE") | ("FLOW_MEMORY_FORBIDDEN") | ("FLOW_MEMORY_NOT_FOUND") | ("FLOW_MEMORY_PERSONAL_OFF") | ("MEMORY_CAPACITY_EXCEEDED")>;
  };
  "flow.messages.list": {
    input: { threadId: string; userId?: ApiUserId | undefined; limit?: number | undefined; cursor?: string | undefined; include?: Array<("attachments") | ("conversational_intent") | ("durable_run_proposal") | ("evidence_coverage") | ("follow_ups") | ("memory_updates") | ("objective_commitment") | ("pending_action") | ("pending_actions") | ("pending_delegation") | ("pending_question") | ("tool_results") | ("tool_trace") | ("usage")> | undefined; };
    output: { items: Array<{ id: string; threadId: string; role: ("user") | ("assistant"); content: string; hiddenFromTranscript: (true) | (null); sourceMeetingId: (string) | (null); intent: (("contract_cancellation_reasons") | ("contract_signature_rate") | ("general_agent") | ("unsupported")) | (null); conversationalIntent: (FlowMessagesListOutputConversationalIntent) | (null); objectiveCommitment: (FlowMessagesListOutputObjectiveCommitment) | (null); toolResults: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; toolTrace: Array<FlowMessagesListOutputToolTrace>; pendingAction: (FlowMessagesListOutputPendingAction) | (null); pendingActions: Array<FlowMessagesListOutputPendingAction>; pendingQuestion: ({ questions: Array<{ question: string; choices: (Array<string>) | (null); multiSelect: boolean; }>; createdAt: string; }) | (null); followUps: Array<{ label: string; prompt: string; }>; evidenceCoverage: (FlowMessagesListOutputEvidenceCoverage) | (null); durableRunProposal: (FlowMessagesListOutputDurableRunProposal) | (null); pendingDelegation: (FlowMessagesListOutputPendingDelegation) | (null); memoryUpdates: Array<{ approvalId: string; status: ("saved") | ("awaiting_confirmation") | ("undone") | ("rejected"); scope: ("personal") | ("shared"); body: string; canUndo: boolean; canConfirm: boolean; }>; answerLane: ("fast") | (null); usage: ({ totalTokens: number; chargeMicroCents: number; currency: string; providerCalls: number; }) | (null); attachments: Array<{ storageObjectId: string; fileName: string; contentType: string; byteSize: number; kind: ("image") | ("document") | ("unsupported"); }>; createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_AI_OWNER_RISK_CONSENT_REQUIRED") | ("INVALID_CURSOR")>;
  };
  "flow.objectives.capabilities.get": {
    input: Record<string, never>;
    output: { id: "capabilities"; canManage: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE")>;
  };
  "flow.objectives.get": {
    input: { objectiveId: string; };
    output: { id: string; parentId: (string) | (null); kind: ("outcome") | ("area") | ("initiative"); title: string; statement: string; kpi: (FlowObjectivesGetOutputKpi) | (null); horizon: (("standing") | ("deadline")) | (null); operationDomains: Array<("clients") | ("contracts") | ("invoices") | ("meetings") | ("payments") | ("forms") | ("chatbots") | ("marketing") | ("flow")>; priority: number; autonomyTierOverride: (("read_only") | ("confirm_all") | ("assist") | ("full_auto")) | (null); cadence: (FlowMessagesListOutputCadence) | (null); status: ("proposed") | ("active") | ("paused") | ("at_risk") | ("achieved") | ("retired"); health: ("on_track") | ("at_risk") | ("off_track") | ("unmeasured"); provenance: ("owner") | ("strategy_review") | ("finding"); createdByUserId: string; sourceThreadId: (string) | (null); createdAt: string; updatedAt: string; lastReviewedAt: (string) | (null); pauseTimeZone: (string) | (null); capabilities: { canManage: boolean; canUpdate: boolean; canPause: boolean; canResume: boolean; canRetire: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE") | ("FLOW_OBJECTIVE_NOT_FOUND")>;
  };
  "flow.objectives.list": {
    input: { status?: ("proposed") | ("active") | ("paused") | ("at_risk") | ("achieved") | ("retired") | undefined; parentId?: (string) | (null) | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; parentId: (string) | (null); kind: ("outcome") | ("area") | ("initiative"); title: string; statement: string; kpi: (FlowObjectivesGetOutputKpi) | (null); horizon: (("standing") | ("deadline")) | (null); operationDomains: Array<("clients") | ("contracts") | ("invoices") | ("meetings") | ("payments") | ("forms") | ("chatbots") | ("marketing") | ("flow")>; priority: number; autonomyTierOverride: (("read_only") | ("confirm_all") | ("assist") | ("full_auto")) | (null); cadence: (FlowMessagesListOutputCadence) | (null); status: ("proposed") | ("active") | ("paused") | ("at_risk") | ("achieved") | ("retired"); health: ("on_track") | ("at_risk") | ("off_track") | ("unmeasured"); provenance: ("owner") | ("strategy_review") | ("finding"); createdByUserId: string; sourceThreadId: (string) | (null); createdAt: string; updatedAt: string; lastReviewedAt: (string) | (null); pauseTimeZone: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "flow.persona.get": {
    input: Record<string, never>;
    output: { addressing: ("adaptive") | ("informal") | ("formal"); signOff: string; styleNotes: string; id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.proposals.board.list": {
    input: { statuses?: Array<("proposed") | ("ready") | ("running") | ("blocked") | ("review") | ("done") | ("dismissed")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; source: ("signal") | ("scheduled_goal") | ("reflection") | ("owner") | ("flow"); title: string; status: ("proposed") | ("ready") | ("running") | ("blocked") | ("review") | ("done") | ("dismissed"); expectedMetricImpact: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); targetReference: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); dependencies: Array<string>; runId: (string) | (null); dispatchAttemptCount: number; outcome: ({ status: ("succeeded") | ("partially_completed") | ("failed"); summary: (string) | (null); runId: (string) | (null); completedAt: string; }) | (null); packagePreviews: Array<AttentionItemsListOutputPackages>; packageDecision: (({ status: "accepted"; decidedAt: string; decidedByUserId: string; via: ("owner") | ("standing_rule"); standingApprovalRuleId: (string) | (null); }) | ({ status: "declined"; decidedAt: string; decidedByUserId: string; reason: string; })) | (null); dueAt: (string) | (null); followUp: (FlowProposalsBoardListOutputFollowUp) | (null); createdAt: string; updatedAt: string; goalPreview: string; commentCount: number; packageKind: (("post_pack") | ("campaign_pack") | ("article_pack") | ("email_pack") | ("seo_change_pack")) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.proposals.comments.create": {
    input: { proposalId: string; body: string; };
    output: { id: string; proposal: FlowProposalsCommentsCreateOutputProposal; capabilities: { canCreate: boolean; canComment: boolean; canUpdate: boolean; nextStatuses: Array<("proposed") | ("ready") | ("running") | ("blocked") | ("review") | ("done") | ("dismissed")>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "flow.proposals.create": {
    input: { source?: ("owner") | ("reflection") | ("scheduled_goal") | undefined; title: string; goal: string; expectedMetricImpact?: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; targetReference?: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; dependencies?: Array<string> | undefined; package?: ({ kind: "post_pack"; platform: ("instagram") | ("linkedin") | ("tiktok") | ("youtube"); socialProfileId: string; profileLabel?: string | undefined; caption: string; mediaArtifactIds?: Array<string> | undefined; scheduledAt?: string | undefined; }) | ({ kind: "campaign_pack"; provider: ("meta_ads") | ("google_ads") | ("tiktok_ads"); name: string; objective: string; audience: string; budget: { dailyBudgetCents?: number | undefined; totalBudgetCents?: number | undefined; currency: string; bidStrategy?: string | undefined; }; adSets?: Array<{ name: string; audience?: string | undefined; dailyBudgetCents?: number | undefined; currency?: string | undefined; }> | undefined; ads?: Array<{ name: string; headlines?: Array<string> | undefined; primaryTexts?: Array<string> | undefined; creativeArtifactIds?: Array<string> | undefined; }> | undefined; creativeArtifactIds?: Array<string> | undefined; }) | ({ kind: "article_pack"; keyword: string; title: string; outline?: Array<string> | undefined; draftArtifactId: string; targetPath: string; }) | ({ kind: "email_pack"; audience: string; audienceCount?: number | undefined; subject: string; templateArtifactId: string; sendAt?: string | undefined; }) | ({ kind: "seo_change_pack"; path: string; editKind: ("headline") | ("title") | ("content") | ("internal_link") | ("meta_description") | ("faq") | ("json_ld"); diffSummary: string; diffArtifactId?: string | undefined; }) | undefined; plannedWrites?: Array<{ operationId: string; input: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }> | undefined; originRunId?: string | undefined; objectiveId?: string | undefined; };
    output: { id: string; proposal: FlowProposalsCommentsCreateOutputProposal; capabilities: { canCreate: boolean; canComment: boolean; canUpdate: boolean; nextStatuses: Array<("proposed") | ("ready") | ("running") | ("blocked") | ("review") | ("done") | ("dismissed")>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_OBJECTIVE_NOT_FOUND") | ("FLOW_PROPOSAL_ARTIFACT_NOT_FOUND") | ("FLOW_PROPOSAL_CONTEXT_TOO_LARGE") | ("FLOW_PROPOSAL_PACKAGE_CHANNEL_BLOCKED") | ("FLOW_RUNTIME_UNAVAILABLE") | ("FLOW_RUN_NOT_FOUND")>;
  };
  "flow.proposals.get": {
    input: { proposalId: string; };
    output: { id: string; proposal: FlowProposalsCommentsCreateOutputProposal; capabilities: { canCreate: boolean; canComment: boolean; canUpdate: boolean; nextStatuses: Array<("proposed") | ("ready") | ("running") | ("blocked") | ("review") | ("done") | ("dismissed")>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.questions.list": {
    input: { runId: string; statuses?: Array<("open") | ("answered") | ("expired") | ("cancelled")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; runId: string; planId: string; key: string; prompt: string; choices: (Array<string>) | (null); multiSelect: boolean; reason: (string) | (null); format: (("date") | ("date_time")) | (null); suggestedAnswer: (string) | (null); rangeEndKey: (string) | (null); rangePresets: Array<{ days: number; start: string; end: string; }>; skippable: boolean; status: ("open") | ("answered") | ("expired") | ("cancelled"); answer: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); expiresAt: (string) | (null); createdAt: string; answeredAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_RUN_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "flow.runs.attention.count.get": {
    input: Record<string, never>;
    output: { id: string; count: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "flow.runs.get": {
    input: { runId: string; };
    output: { id: string; run: FlowRunsGetOutputRun; capabilities: { canPlan: boolean; canStart: boolean; startRequiresUser: boolean; canCancel: boolean; }; plans: Array<{ id: string; runId: string; version: number; goal: string; status: ("proposed") | ("validated") | ("rejected") | ("executing") | ("superseded"); assumptions: Array<{ key: string; value: string; confirmed: boolean; }>; openQuestions: Array<{ key: string; prompt: string; required: boolean; answerType: ("string") | ("number") | ("boolean") | ("object") | ("array"); choices: (Array<string>) | (null); multiSelect: boolean; reason: (string) | (null); format: (("date") | ("date_time")) | (null); suggestedAnswer: (string) | (null); rangeEndKey: (string) | (null); rangePresetDays: (Array<number>) | (null); }>; brief: ({ title: string; understood: Array<string>; }) | (null); steps: Array<{ id: string; kind: (("operation") | ("replan") | ("delegate")) | (null); purpose: string; skillId: string; delegateAgentId: (string) | (null); runtimeSkillRevision: (number) | (null); operationId: string; operationContractVersion: string; dependencies: Array<string>; condition: (string) | (null); inputs: Record<string, (FlowRunsGetOutputInputs) | ({ kind: "step_output"; stepId: string; path: string; }) | ({ kind: "artifact"; artifactId: string; path: (string) | (null); mode: (("canonical_resource") | ("reference")) | (null); }) | ({ kind: "answer"; questionKey: string; })>; outputBindings: Record<string, string>; expectedArtifactTypes: Array<string>; effect: ("read") | ("local_reversible_write") | ("bulk_write") | ("external_communication") | ("financial_commitment") | ("provider_administration") | ("irreversible_write"); reversibility: ("not_applicable") | ("reversible") | ("partially_reversible") | ("irreversible"); timeoutMs: number; retryPolicy: { maximumAttempts: number; initialIntervalMs: number; backoffCoefficient: number; maximumIntervalMs: number; nonRetryableErrorCodes: Array<string>; }; approvalScope: (("step") | ("step_group") | ("plan") | ("budget")) | (null); compensationOperationId: (string) | (null); successCondition: string; }>; approvalPoints: Array<{ scope: ("step") | ("step_group") | ("plan") | ("budget"); stepIds: Array<string>; reason: string; costBoundaryCents: (number) | (null); currency: (string) | (null); }>; expectedArtifacts: Array<{ type: string; producedByStepId: string; }>; successCriteria: Array<{ key: string; expression: string; required: boolean; }>; completionContract: ({ outcome: (string) | (null); verification: (string) | (null); constraints: Array<string>; boundaries: Array<string>; stopWhen: (string) | (null); qualityGate: ({ stepId: string; path: string; operator: ("equals") | ("not_equals") | ("exists") | ("truthy"); expectedValue: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); }) | (null); }) | (null); precedents: Array<{ memoryId: string; summary: string; outcome: ("completed") | ("partially_completed") | ("failed") | ("cancelled") | ("expired"); }>; contextSnapshotId: string; promptSnapshotId: (string) | (null); promptSnapshotHash: (string) | (null); policySnapshotId: string; contentHash: string; validatedAt: (string) | (null); createdAt: string; }>; steps: Array<{ id: string; kind: (("operation") | ("replan") | ("delegate")) | (null); purpose: string; skillId: string; delegateAgentId: (string) | (null); runtimeSkillRevision: (number) | (null); operationId: string; operationContractVersion: string; dependencies: Array<string>; condition: (string) | (null); inputs: Record<string, (FlowRunsGetOutputInputs) | ({ kind: "step_output"; stepId: string; path: string; }) | ({ kind: "artifact"; artifactId: string; path: (string) | (null); mode: (("canonical_resource") | ("reference")) | (null); }) | ({ kind: "answer"; questionKey: string; })>; outputBindings: Record<string, string>; expectedArtifactTypes: Array<string>; effect: ("read") | ("local_reversible_write") | ("bulk_write") | ("external_communication") | ("financial_commitment") | ("provider_administration") | ("irreversible_write"); reversibility: ("not_applicable") | ("reversible") | ("partially_reversible") | ("irreversible"); timeoutMs: number; retryPolicy: { maximumAttempts: number; initialIntervalMs: number; backoffCoefficient: number; maximumIntervalMs: number; nonRetryableErrorCodes: Array<string>; }; approvalScope: (("step") | ("step_group") | ("plan") | ("budget")) | (null); compensationOperationId: (string) | (null); successCondition: string; runId: string; planId: string; planVersion: number; status: ("planned") | ("blocked") | ("ready") | ("awaiting_input") | ("awaiting_approval") | ("scheduled") | ("running") | ("waiting") | ("succeeded") | ("skipped") | ("compensating") | ("compensated") | ("failed") | ("cancelled"); attempt: number; inputSnapshotHash: string; output: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); failure: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); startedAt: (string) | (null); completedAt: (string) | (null); createdAt: string; updatedAt: string; }>; events: Array<FlowEventsListOutputItems>; questions: Array<{ id: string; runId: string; planId: string; key: string; prompt: string; choices: (Array<string>) | (null); multiSelect: boolean; reason: (string) | (null); format: (("date") | ("date_time")) | (null); suggestedAnswer: (string) | (null); rangeEndKey: (string) | (null); rangePresets: Array<{ days: number; start: string; end: string; }>; skippable: boolean; status: ("open") | ("answered") | ("expired") | ("cancelled"); answer: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); answeredByUserId: (string) | (null); expiresAt: (string) | (null); createdAt: string; answeredAt: (string) | (null); }>; approvals: Array<{ id: string; runId: string; planId: string; planVersion: number; scope: ("step") | ("step_group") | ("plan") | ("budget"); stepIds: Array<string>; inputSnapshotHashes: Record<string, string>; effects: Array<("read") | ("local_reversible_write") | ("bulk_write") | ("external_communication") | ("financial_commitment") | ("provider_administration") | ("irreversible_write")>; reversibility: ("not_applicable") | ("reversible") | ("partially_reversible") | ("irreversible"); expectedArtifactTypes: Array<string>; requiredCapability: string; policySnapshotId: string; costBoundaryCents: (number) | (null); currency: (string) | (null); safePreview: (AttentionItemsListOutputApproval) | (null); status: ("pending") | ("approved") | ("rejected") | ("expired") | ("superseded") | ("consumed"); expiresAt: string; decidedByUserId: (string) | (null); decidedAt: (string) | (null); consumedAt: (string) | (null); reason: (string) | (null); createdAt: string; }>; artifacts: Array<{ id: string; runId: string; planId: string; planVersion: number; stepId: string; operationId: string; type: string; canonicalDomain: string; canonicalResourceId: string; label: string; lifecycle: ("active") | ("stale") | ("superseded") | ("archived") | ("deleted"); snapshot: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); snapshotContract: (string) | (null); supersededByArtifactId: (string) | (null); createdAt: string; updatedAt: string; }>; recoveryOptions: Array<{ stepId: string; actions: Array<("retry") | ("skip") | ("compensate") | ("replan") | ("terminate")>; alternativeOperationIds: Array<string>; }>; browserSessionId: (string) | (null); usage: ({ totalTokens: number; chargeMicroCents: number; currency: "EUR"; providerCalls: number; }) | (null); nextEventCursor: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_AGENT_UNAVAILABLE") | ("FLOW_RUN_NOT_FOUND")>;
  };
  "flow.runs.list": {
    input: { parentRunId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<FlowRunsGetOutputRun>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_PARENT_RUN_ACTOR_MISMATCH") | ("FLOW_PARENT_RUN_NOT_FOUND") | ("FLOW_PARENT_RUN_TERMINAL") | ("INVALID_CURSOR")>;
  };
  "flow.savedDefinitions.executions.list": {
    input: { definitionId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<FlowSavedDefinitionsExecutionsListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.savedDefinitions.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ dispatchMode: (("run") | ("proposal")) | (null); id: string; agentId: (string) | (null); name: string; goal: string; sourceOperationIds: Array<string>; scope: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; continuity: boolean; contextFromGoalId: (string) | (null); attachedSkillIds: Array<string>; preGate: ({ metric: ("spend") | ("leads") | ("conversions") | ("conversion_value") | ("cost_per_lead"); threshold: number; windowDays: number; }) | (null); schedule: { frequency: ("daily") | ("weekly") | ("weekdays") | ("monthly"); localTime: string; weekDay: (number) | (null); weekDays: Array<number>; monthDay: (number) | (null); timeZone: string; recipients: Array<string>; channel: ("in_app") | ("email") | ("sms") | ("whatsapp"); }; condition: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); authoringRunId: (string) | (null); approvedByUserId: (string) | (null); creator: ({ id: string; name: string; email: string; }) | (null); capabilities: ({ canEdit: boolean; canPause: boolean; canViewScheduledGoalExecutions: boolean; }) | (null); status: ("active") | ("paused") | ("archived"); nextRunAt: string; lastScheduledForAt: (string) | (null); createdAt: string; updatedAt: string; latestExecution: (FlowSavedDefinitionsExecutionsListOutputItems) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.skills.catalog.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ source: "registry"; id: string; skill: FlowSkillsCatalogListOutputSkill; status: "active"; revision: number; canRetire: false; canRestore: false; outcomes: Array<{ runId: string; skillRevision: (number) | (null); approvalOutcome: ("not_required") | ("approved_as_is") | ("edited") | ("rejected"); status: ("completed") | ("partially_completed") | ("failed") | ("cancelled") | ("expired"); }>; usage: { useCount: number; viewCount: number; patchCount: number; lastActivityAt: (string) | (null); state: ("active") | ("stale") | ("archived"); pinned: boolean; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.skills.list": {
    input: { status?: ("draft") | ("probation") | ("active") | ("archived") | ("retired") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; skill: FlowSkillsCatalogListOutputSkill; status: ("draft") | ("probation") | ("active") | ("archived") | ("retired"); revision: number; definitionRevision: (number) | (null); definitionHash: (string) | (null); approvedRevisionId: (string) | (null); candidateRevisionId: (string) | (null); authoringRunId: (string) | (null); approvedByUserId: (string) | (null); retiredByUserId: (string) | (null); retiredAt: (string) | (null); retirementReason: (string) | (null); createdAt: string; updatedAt: string; canEdit: boolean; canAccept: boolean; canPromote: boolean; canRun: boolean; canRollback: boolean; canRetire: boolean; canRestore: boolean; outcomes: Array<{ runId: string; skillRevision: (number) | (null); approvalOutcome: ("not_required") | ("approved_as_is") | ("edited") | ("rejected"); status: ("completed") | ("partially_completed") | ("failed") | ("cancelled") | ("expired"); }>; usage: { useCount: number; viewCount: number; patchCount: number; lastActivityAt: (string) | (null); state: ("active") | ("stale") | ("archived"); pinned: boolean; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.skills.references.list": {
    input: { skillId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ storageObjectId: string; fileName: string; contentType: string; byteSize: number; sha256: (string) | (null); createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "flow.threads.list": {
    input: { userId?: ApiUserId | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; userId: ApiUserId; title: string; titleSource: ("derived") | ("llm") | ("user"); lastMessageAt: string; createdAt: string; updatedAt: string; pinned: boolean; archived: boolean; permissionMode: ("normal") | ("dangerously_skip_permissions"); permissionModeSource: ("default") | ("new_chat_preference") | ("explicit"); permissionModeUpdatedAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_AI_OWNER_RISK_CONSENT_REQUIRED") | ("INVALID_CURSOR")>;
  };
  "flow.threads.search": {
    input: { query?: string | undefined; threadId?: string | undefined; aroundMessageId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; userId: ApiUserId; title: string; titleSource: ("derived") | ("llm") | ("user"); lastMessageAt: string; createdAt: string; updatedAt: string; pinned: boolean; archived: boolean; permissionMode: ("normal") | ("dangerously_skip_permissions"); permissionModeSource: ("default") | ("new_chat_preference") | ("explicit"); permissionModeUpdatedAt: (string) | (null); shape: ("browse") | ("read") | ("around") | ("query"); query: (string) | (null); messages: Array<{ id: string; threadId: string; role: ("user") | ("assistant"); content: string; hiddenFromTranscript: (true) | (null); sourceMeetingId: (string) | (null); intent: (("contract_cancellation_reasons") | ("contract_signature_rate") | ("general_agent") | ("unsupported")) | (null); conversationalIntent: (FlowMessagesListOutputConversationalIntent) | (null); objectiveCommitment: (FlowMessagesListOutputObjectiveCommitment) | (null); toolResults: (Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>) | (null); toolTrace: (Array<FlowMessagesListOutputToolTrace>) | (null); pendingAction: (FlowMessagesListOutputPendingAction) | (null); pendingActions: Array<FlowMessagesListOutputPendingAction>; pendingQuestion: ({ questions: Array<{ question: string; choices: (Array<string>) | (null); multiSelect: boolean; }>; createdAt: string; }) | (null); followUps: (Array<{ label: string; prompt: string; }>) | (null); evidenceCoverage: (FlowMessagesListOutputEvidenceCoverage) | (null); durableRunProposal: (FlowMessagesListOutputDurableRunProposal) | (null); pendingDelegation: (FlowMessagesListOutputPendingDelegation) | (null); memoryUpdates: Array<{ approvalId: string; status: ("saved") | ("awaiting_confirmation") | ("undone") | ("rejected"); scope: ("personal") | ("shared"); body: string; canUndo: boolean; canConfirm: boolean; }>; answerLane: ("fast") | (null); usage: ({ totalTokens: number; chargeMicroCents: number; currency: string; providerCalls: number; }) | (null); attachments: (Array<{ storageObjectId: string; fileName: string; contentType: string; byteSize: number; kind: ("image") | ("document") | ("unsupported"); }>) | (null); createdAt: string; compactionSummary: boolean; }>; anchors: Array<{ threadId: string; messageId: string; rank: number; snippet: string; }>; links: Array<{ threadId: string; messageId: string; anchor: boolean; }>; guidance: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FLOW_AI_OWNER_RISK_CONSENT_REQUIRED") | ("INVALID_CURSOR")>;
  };
};

export type FlowOperationId = keyof FlowContractMap;

export const flowOperationIds = [
  "flow.agents.workspace.files.create",
  "flow.agents.workspace.files.delete",
  "flow.agents.workspace.files.get",
  "flow.agents.workspace.files.list",
  "flow.agents.workspace.files.update",
  "flow.approvals.list",
  "flow.brandKit.get",
  "flow.briefings.myDay.get",
  "flow.events.list",
  "flow.findingDismissals.create",
  "flow.findingFeedback.create",
  "flow.findings.get",
  "flow.findings.list",
  "flow.followUpCancellations.create",
  "flow.followUps.create",
  "flow.followUps.list",
  "flow.memories.create",
  "flow.memories.delete",
  "flow.memories.list",
  "flow.memories.matches.list",
  "flow.memories.summary.get",
  "flow.memories.update",
  "flow.messages.list",
  "flow.objectives.capabilities.get",
  "flow.objectives.get",
  "flow.objectives.list",
  "flow.persona.get",
  "flow.proposals.board.list",
  "flow.proposals.comments.create",
  "flow.proposals.create",
  "flow.proposals.get",
  "flow.questions.list",
  "flow.runs.attention.count.get",
  "flow.runs.get",
  "flow.runs.list",
  "flow.savedDefinitions.executions.list",
  "flow.savedDefinitions.list",
  "flow.skills.catalog.list",
  "flow.skills.list",
  "flow.skills.references.list",
  "flow.threads.list",
  "flow.threads.search",
] as const satisfies readonly FlowOperationId[];

export const flowOperationMetadata: Readonly<Record<FlowOperationId, PublicApiOperationMetadata>> = {
  "flow.agents.workspace.files.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "flowAgentsWorkspaceFilesCreate",
    contractUri: "moreflow://operations/flow.agents.workspace.files.create/contract",
    outputSchemaUri: "moreflow://operations/flow.agents.workspace.files.create/output-schema",
    get errors() {
      return declaredErrors("flow.agents.workspace.files.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "flow.agents.workspace.files.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "flowAgentsWorkspaceFilesDelete",
    contractUri: "moreflow://operations/flow.agents.workspace.files.delete/contract",
    outputSchemaUri: "moreflow://operations/flow.agents.workspace.files.delete/output-schema",
    get errors() {
      return declaredErrors("flow.agents.workspace.files.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "flow.agents.workspace.files.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "flowAgentsWorkspaceFilesGet",
    contractUri: "moreflow://operations/flow.agents.workspace.files.get/contract",
    outputSchemaUri: "moreflow://operations/flow.agents.workspace.files.get/output-schema",
    get errors() {
      return declaredErrors("flow.agents.workspace.files.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "flow.agents.workspace.files.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "flowAgentsWorkspaceFilesList",
    contractUri: "moreflow://operations/flow.agents.workspace.files.list/contract",
    outputSchemaUri: "moreflow://operations/flow.agents.workspace.files.list/output-schema",
    get errors() {
      return declaredErrors("flow.agents.workspace.files.list", [22,25,16,0,2,3,4,7,8,9,10,11,628]);
    }
  },
  "flow.agents.workspace.files.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "flowAgentsWorkspaceFilesUpdate",
    contractUri: "moreflow://operations/flow.agents.workspace.files.update/contract",
    outputSchemaUri: "moreflow://operations/flow.agents.workspace.files.update/output-schema",
    get errors() {
      return declaredErrors("flow.agents.workspace.files.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "flow.approvals.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowApprovalsList",
    contractUri: "moreflow://operations/flow.approvals.list/contract",
    outputSchemaUri: "moreflow://operations/flow.approvals.list/output-schema",
    get errors() {
      return declaredErrors("flow.approvals.list", [22,25,16,0,2,3,4,7,8,9,10,11,629]);
    }
  },
  "flow.brandKit.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "flowBrandKitGet",
    contractUri: "moreflow://operations/flow.brandKit.get/contract",
    outputSchemaUri: "moreflow://operations/flow.brandKit.get/output-schema",
    get errors() {
      return declaredErrors("flow.brandKit.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "flow.briefings.myDay.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "flowBriefingsMyDayGet",
    contractUri: "moreflow://operations/flow.briefings.myDay.get/contract",
    outputSchemaUri: "moreflow://operations/flow.briefings.myDay.get/output-schema",
    get errors() {
      return declaredErrors("flow.briefings.myDay.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "flow.events.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowEventsList",
    contractUri: "moreflow://operations/flow.events.list/contract",
    outputSchemaUri: "moreflow://operations/flow.events.list/output-schema",
    get errors() {
      return declaredErrors("flow.events.list", [22,25,16,0,2,3,4,7,8,9,10,11,630,176]);
    }
  },
  "flow.findingDismissals.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "flowFindingDismissalsCreate",
    contractUri: "moreflow://operations/flow.findingDismissals.create/contract",
    outputSchemaUri: "moreflow://operations/flow.findingDismissals.create/output-schema",
    get errors() {
      return declaredErrors("flow.findingDismissals.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,631]);
    }
  },
  "flow.findingFeedback.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "flowFindingFeedbackCreate",
    contractUri: "moreflow://operations/flow.findingFeedback.create/contract",
    outputSchemaUri: "moreflow://operations/flow.findingFeedback.create/output-schema",
    get errors() {
      return declaredErrors("flow.findingFeedback.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,632,631]);
    }
  },
  "flow.findings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "flowFindingsGet",
    contractUri: "moreflow://operations/flow.findings.get/contract",
    outputSchemaUri: "moreflow://operations/flow.findings.get/output-schema",
    get errors() {
      return declaredErrors("flow.findings.get", [22,25,16,0,2,3,4,7,8,9,10,11,631]);
    }
  },
  "flow.findings.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowFindingsList",
    contractUri: "moreflow://operations/flow.findings.list/contract",
    outputSchemaUri: "moreflow://operations/flow.findings.list/output-schema",
    get errors() {
      return declaredErrors("flow.findings.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "flow.followUpCancellations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "flowFollowUpCancellationsCreate",
    contractUri: "moreflow://operations/flow.followUpCancellations.create/contract",
    outputSchemaUri: "moreflow://operations/flow.followUpCancellations.create/output-schema",
    get errors() {
      return declaredErrors("flow.followUpCancellations.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,633,634,635]);
    }
  },
  "flow.followUps.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "flowFollowUpsCreate",
    contractUri: "moreflow://operations/flow.followUps.create/contract",
    outputSchemaUri: "moreflow://operations/flow.followUps.create/output-schema",
    get errors() {
      return declaredErrors("flow.followUps.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,636,637,638,639,640,641,642]);
    }
  },
  "flow.followUps.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "flowFollowUpsList",
    contractUri: "moreflow://operations/flow.followUps.list/contract",
    outputSchemaUri: "moreflow://operations/flow.followUps.list/output-schema",
    get errors() {
      return declaredErrors("flow.followUps.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "flow.memories.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "flowMemoriesCreate",
    contractUri: "moreflow://operations/flow.memories.create/contract",
    outputSchemaUri: "moreflow://operations/flow.memories.create/output-schema",
    get errors() {
      return declaredErrors("flow.memories.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,643,644,645,646,647]);
    }
  },
  "flow.memories.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "flowMemoriesDelete",
    contractUri: "moreflow://operations/flow.memories.delete/contract",
    outputSchemaUri: "moreflow://operations/flow.memories.delete/output-schema",
    get errors() {
      return declaredErrors("flow.memories.delete", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,648,649,650]);
    }
  },
  "flow.memories.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowMemoriesList",
    contractUri: "moreflow://operations/flow.memories.list/contract",
    outputSchemaUri: "moreflow://operations/flow.memories.list/output-schema",
    get errors() {
      return declaredErrors("flow.memories.list", [22,25,16,0,2,3,4,7,8,9,10,11,651,652,17]);
    }
  },
  "flow.memories.matches.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowMemoriesMatchesList",
    contractUri: "moreflow://operations/flow.memories.matches.list/contract",
    outputSchemaUri: "moreflow://operations/flow.memories.matches.list/output-schema",
    get errors() {
      return declaredErrors("flow.memories.matches.list", [22,25,16,0,2,3,4,7,8,9,10,11,653,654,655,656]);
    }
  },
  "flow.memories.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "flowMemoriesSummaryGet",
    contractUri: "moreflow://operations/flow.memories.summary.get/contract",
    outputSchemaUri: "moreflow://operations/flow.memories.summary.get/output-schema",
    get errors() {
      return declaredErrors("flow.memories.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11,657,652]);
    }
  },
  "flow.memories.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "flowMemoriesUpdate",
    contractUri: "moreflow://operations/flow.memories.update/contract",
    outputSchemaUri: "moreflow://operations/flow.memories.update/output-schema",
    get errors() {
      return declaredErrors("flow.memories.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,658,659,660,661,646,647]);
    }
  },
  "flow.messages.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 6,
    idempotencyRequired: false,
    cursor: true,
    method: "flowMessagesList",
    contractUri: "moreflow://operations/flow.messages.list/contract",
    outputSchemaUri: "moreflow://operations/flow.messages.list/output-schema",
    get errors() {
      return declaredErrors("flow.messages.list", [22,25,16,0,2,3,4,7,8,9,10,11,662,190]);
    }
  },
  "flow.objectives.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "flowObjectivesCapabilitiesGet",
    contractUri: "moreflow://operations/flow.objectives.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/flow.objectives.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("flow.objectives.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11,663]);
    }
  },
  "flow.objectives.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "flowObjectivesGet",
    contractUri: "moreflow://operations/flow.objectives.get/contract",
    outputSchemaUri: "moreflow://operations/flow.objectives.get/output-schema",
    get errors() {
      return declaredErrors("flow.objectives.get", [22,25,16,0,2,3,4,7,8,9,10,11,663,664]);
    }
  },
  "flow.objectives.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "flowObjectivesList",
    contractUri: "moreflow://operations/flow.objectives.list/contract",
    outputSchemaUri: "moreflow://operations/flow.objectives.list/output-schema",
    get errors() {
      return declaredErrors("flow.objectives.list", [22,25,16,0,2,3,4,7,8,9,10,11,663,17]);
    }
  },
  "flow.persona.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "flowPersonaGet",
    contractUri: "moreflow://operations/flow.persona.get/contract",
    outputSchemaUri: "moreflow://operations/flow.persona.get/output-schema",
    get errors() {
      return declaredErrors("flow.persona.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "flow.proposals.board.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowProposalsBoardList",
    contractUri: "moreflow://operations/flow.proposals.board.list/contract",
    outputSchemaUri: "moreflow://operations/flow.proposals.board.list/output-schema",
    get errors() {
      return declaredErrors("flow.proposals.board.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "flow.proposals.comments.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "flowProposalsCommentsCreate",
    contractUri: "moreflow://operations/flow.proposals.comments.create/contract",
    outputSchemaUri: "moreflow://operations/flow.proposals.comments.create/output-schema",
    get errors() {
      return declaredErrors("flow.proposals.comments.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,665]);
    }
  },
  "flow.proposals.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "flowProposalsCreate",
    contractUri: "moreflow://operations/flow.proposals.create/contract",
    outputSchemaUri: "moreflow://operations/flow.proposals.create/output-schema",
    get errors() {
      return declaredErrors("flow.proposals.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,666,667,668,669,670,671]);
    }
  },
  "flow.proposals.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "flowProposalsGet",
    contractUri: "moreflow://operations/flow.proposals.get/contract",
    outputSchemaUri: "moreflow://operations/flow.proposals.get/output-schema",
    get errors() {
      return declaredErrors("flow.proposals.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "flow.questions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "flowQuestionsList",
    contractUri: "moreflow://operations/flow.questions.list/contract",
    outputSchemaUri: "moreflow://operations/flow.questions.list/output-schema",
    get errors() {
      return declaredErrors("flow.questions.list", [22,25,16,0,2,3,4,7,8,9,10,11,630,176]);
    }
  },
  "flow.runs.attention.count.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "flowRunsAttentionCountGet",
    contractUri: "moreflow://operations/flow.runs.attention.count.get/contract",
    outputSchemaUri: "moreflow://operations/flow.runs.attention.count.get/output-schema",
    get errors() {
      return declaredErrors("flow.runs.attention.count.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "flow.runs.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "flowRunsGet",
    contractUri: "moreflow://operations/flow.runs.get/contract",
    outputSchemaUri: "moreflow://operations/flow.runs.get/output-schema",
    get errors() {
      return declaredErrors("flow.runs.get", [22,25,16,0,2,3,4,7,8,9,10,11,672,630]);
    }
  },
  "flow.runs.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowRunsList",
    contractUri: "moreflow://operations/flow.runs.list/contract",
    outputSchemaUri: "moreflow://operations/flow.runs.list/output-schema",
    get errors() {
      return declaredErrors("flow.runs.list", [22,25,16,0,2,3,4,7,8,9,10,11,673,674,675,17]);
    }
  },
  "flow.savedDefinitions.executions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowSavedDefinitionsExecutionsList",
    contractUri: "moreflow://operations/flow.savedDefinitions.executions.list/contract",
    outputSchemaUri: "moreflow://operations/flow.savedDefinitions.executions.list/output-schema",
    get errors() {
      return declaredErrors("flow.savedDefinitions.executions.list", [22,25,16,0,2,3,4,7,8,9,10,11,676]);
    }
  },
  "flow.savedDefinitions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowSavedDefinitionsList",
    contractUri: "moreflow://operations/flow.savedDefinitions.list/contract",
    outputSchemaUri: "moreflow://operations/flow.savedDefinitions.list/output-schema",
    get errors() {
      return declaredErrors("flow.savedDefinitions.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "flow.skills.catalog.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowSkillsCatalogList",
    contractUri: "moreflow://operations/flow.skills.catalog.list/contract",
    outputSchemaUri: "moreflow://operations/flow.skills.catalog.list/output-schema",
    get errors() {
      return declaredErrors("flow.skills.catalog.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "flow.skills.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowSkillsList",
    contractUri: "moreflow://operations/flow.skills.list/contract",
    outputSchemaUri: "moreflow://operations/flow.skills.list/output-schema",
    get errors() {
      return declaredErrors("flow.skills.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "flow.skills.references.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowSkillsReferencesList",
    contractUri: "moreflow://operations/flow.skills.references.list/contract",
    outputSchemaUri: "moreflow://operations/flow.skills.references.list/output-schema",
    get errors() {
      return declaredErrors("flow.skills.references.list", [22,25,16,0,2,3,4,7,8,9,10,11,677]);
    }
  },
  "flow.threads.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "flowThreadsList",
    contractUri: "moreflow://operations/flow.threads.list/contract",
    outputSchemaUri: "moreflow://operations/flow.threads.list/output-schema",
    get errors() {
      return declaredErrors("flow.threads.list", [22,25,16,0,2,3,4,7,8,9,10,11,662,17]);
    }
  },
  "flow.threads.search": {
    kind: "query",
    stability: "beta",
    contractVersion: 5,
    idempotencyRequired: false,
    cursor: true,
    method: "flowThreadsSearch",
    contractUri: "moreflow://operations/flow.threads.search/contract",
    outputSchemaUri: "moreflow://operations/flow.threads.search/output-schema",
    get errors() {
      return declaredErrors("flow.threads.search", [22,25,16,0,2,3,4,7,8,9,10,11,678,679]);
    }
  },
};

/** `client.flow` and `createFlowClient()`: methods named without the `flow` prefix. */
export interface FlowModuleClient {
  /**
   * Create flow agents workspace file.
   *
   * Account and profile scoped text continuity with 64 KiB file, 512 KiB workspace, 256-file and
   * 90-day retention limits. Credentials are redacted. Not a filesystem or raw business upload.
   *
   * Operation `flow.agents.workspace.files.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Record an agent observation
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesCreate({
   *   agentId: "79000000-0000-4000-8000-000000000001",
   *   path: "journal.md",
   *   content: "Checked the current campaign; no changes needed."
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesCreate({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   path: "Nordlicht Coaching",
   *   content: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  agentsWorkspaceFilesCreate(
    input: FlowContractMap["flow.agents.workspace.files.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.create"]['output']>;

  /**
   * Delete flow agents workspace file.
   *
   * Tombstones text while preserving bounded audit metadata and occurrence receipts.
   *
   * Operation `flow.agents.workspace.files.delete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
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
   * @example Delete a temporary note
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesDelete({
   *   agentId: "79000000-0000-4000-8000-000000000001",
   *   path: "notes/temporary.md"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesDelete({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   path: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  agentsWorkspaceFilesDelete(
    input: FlowContractMap["flow.agents.workspace.files.delete"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.delete"]['output']>;

  /**
   * Get flow agents workspace file.
   *
   * Returns authorized text and retention metadata, or NOT_FOUND for unavailable files.
   *
   * Operation `flow.agents.workspace.files.get` (query, beta, contract v1).
   *
   * @example Read the journal
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesGet({
   *   agentId: "79000000-0000-4000-8000-000000000001",
   *   path: "journal.md"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesGet({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   path: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  agentsWorkspaceFilesGet(
    input: FlowContractMap["flow.agents.workspace.files.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.get"]['output']>;

  /**
   * List flow agents workspace files.
   *
   * Lists active file metadata without copying text bodies into discovery or model context.
   *
   * Operation `flow.agents.workspace.files.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("flow.agents.workspace.files.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.agents.workspace.files.list`.
   *
   * @example List journal files
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesList({
   *   agentId: "79000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesList({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  agentsWorkspaceFilesList(
    input: FlowContractMap["flow.agents.workspace.files.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.list"]['output']>;

  /**
   * Update flow agents workspace file.
   *
   * Account and profile scoped text continuity with 64 KiB file, 512 KiB workspace, 256-file and
   * 90-day retention limits. Credentials are redacted. Not a filesystem or raw business upload.
   *
   * Operation `flow.agents.workspace.files.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Record an agent observation
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesUpdate({
   *   agentId: "79000000-0000-4000-8000-000000000001",
   *   path: "journal.md",
   *   content: "Checked the current campaign; no changes needed."
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.agentsWorkspaceFilesUpdate({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   path: "Nordlicht Coaching",
   *   content: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  agentsWorkspaceFilesUpdate(
    input: FlowContractMap["flow.agents.workspace.files.update"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.update"]['output']>;

  /**
   * List flow approvals.
   *
   * Returns the undecided, unexpired approvals of the durable Flow runs the caller may act on in the
   * signed-in account (the caller's own runs, plus other members' runs whose approval the caller may
   * decide), the same approvals flow.runs.attention.count.get counts. Each item carries its run, the
   * approval preview, its risk (effects, reversibility, cost boundary), when it expires, and
   * canDecide. Items are ordered by expiry, soonest first, then newest; pass nextCursor as cursor
   * for the next page (null on the last page). Decide an item in the moreflow web app using its
   * run.id and id. The account comes from the credential.
   *
   * Operation `flow.approvals.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.approvals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor was not returned by this operation. Recovery:
   *   `flow.approvals.list`.
   *
   * @example First page of approvals waiting on me
   * ```ts
   * await moreflow.flow.approvalsList({
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.approvalsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  approvalsList(
    input?: FlowContractMap["flow.approvals.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.approvals.list"]['output']>;

  /**
   * Get flow brand kit.
   *
   * Returns the brand kit Flow uses when drafting marketing content for the account: brand voice and
   * tone, value proposition, target audience, and related positioning fields, plus whether the
   * caller may update it.
   *
   * Operation `flow.brandKit.get` (query, beta, contract v1).
   *
   * @example Load the brand voice before drafting a newsletter
   * ```ts
   * await moreflow.flow.brandKitGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.brandKitGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  brandKitGet(
    input?: FlowContractMap["flow.brandKit.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.brandKit.get"]['output']>;

  /**
   * Get flow briefings my day.
   *
   * Runs the canonical list operations for meetings, upcoming follow-ups, conversations, revenue
   * journey, contracts, and overdue invoices for the given window (defaults to today in timeZone)
   * and returns their results as named sections with explicit source coverage, so gaps are visible
   * rather than silently missing. Optional clientId narrows the briefing to one client.
   *
   * Operation `flow.briefings.myDay.get` (query, beta, contract v2).
   *
   * @example Today in Berlin time
   * ```ts
   * await moreflow.flow.briefingsMyDayGet({
   *   timeZone: "Europe/Berlin",
   *   dateFromAt: "2026-09-14T00:00:00.000Z",
   *   dateToAt: "2026-09-14T23:59:59.000Z"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.briefingsMyDayGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  briefingsMyDayGet(
    input?: FlowContractMap["flow.briefings.myDay.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.briefings.myDay.get"]['output']>;

  /**
   * List flow events.
   *
   * Returns run events in sequence order starting after afterSequence, up to limit per call, plus
   * nextCursor (the last sequence seen, to pass as afterSequence). Call it after an SSE disconnect
   * with the last sequence you processed to replay missed progress, questions, approvals, and
   * completion events without gaps.
   *
   * Operation `flow.events.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_RUN_NOT_FOUND`: The requested Flow run does not exist in this account. Recovery:
   *   `flow.runs.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.events.list`.
   *
   * @example Replay events after sequence 42
   * ```ts
   * await moreflow.flow.eventsList({
   *   runId: "b4d8f1c6-2a7e-4c3b-9f0d-5e6a7b8c9d01",
   *   afterSequence: 42,
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.eventsList({
   *   runId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eventsList(
    input: FlowContractMap["flow.events.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.events.list"]['output']>;

  /**
   * Create flow finding dismissal.
   *
   * Marks the finding dismissed and sets a cooldown for its operation domain so the same finding
   * does not resurface right away. The returned finding can no longer be started; record whether it
   * was useful with flow.findingFeedback.create.
   *
   * Operation `flow.findingDismissals.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_FINDING_NOT_FOUND`: The requested Flow finding does not exist in this account. Recovery:
   *   `flow.findings.list`.
   *
   * @example Dismiss a finding
   * ```ts
   * await moreflow.flow.findingDismissalsCreate({
   *   findingId: "8d2e4b17-3c6a-4f95-a0b8-71e9c25d4f63"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.findingDismissalsCreate({
   *   findingId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  findingDismissalsCreate(
    input: FlowContractMap["flow.findingDismissals.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.findingDismissals.create"]['output']>;

  /**
   * Create flow finding feedback.
   *
   * Stores useful or not_useful for the signed-in user on the finding and feeds it into attention
   * ranking, without changing autonomy policy. Fails with FLOW_FINDING_NOT_FOUND for an unknown id;
   * flow.findings.list lists valid findings.
   *
   * Operation `flow.findingFeedback.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_FINDING_FEEDBACK_UNAVAILABLE`: Finding feedback storage is not configured for this
   *   runtime. Recovery: `operations.discovery.get`.
   * - `FLOW_FINDING_NOT_FOUND`: The requested Flow finding does not exist in this account. Recovery:
   *   `flow.findings.list`.
   *
   * @example Mark a finding useful
   * ```ts
   * await moreflow.flow.findingFeedbackCreate({
   *   findingId: "8d2e4b17-3c6a-4f95-a0b8-71e9c25d4f63",
   *   value: "useful"
   * });
   * ```
   *
   * @example Mark a finding not useful
   * ```ts
   * await moreflow.flow.findingFeedbackCreate({
   *   findingId: "8d2e4b17-3c6a-4f95-a0b8-71e9c25d4f63",
   *   value: "not_useful"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.findingFeedbackCreate({
   *   findingId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   value: "useful"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  findingFeedbackCreate(
    input: FlowContractMap["flow.findingFeedback.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.findingFeedback.create"]['output']>;

  /**
   * Get flow finding.
   *
   * Returns the finding with its evidence, status, linked run, rendered report, feedback and the
   * actions still open to the caller. Fails with FLOW_FINDING_NOT_FOUND for an unknown id; use
   * flow.findings.list to find a valid findingId.
   *
   * Operation `flow.findings.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_FINDING_NOT_FOUND`: The requested Flow finding does not exist in this account. Recovery:
   *   `flow.findings.list`.
   *
   * @example Read one finding
   * ```ts
   * await moreflow.flow.findingsGet({
   *   findingId: "8d2e4b17-3c6a-4f95-a0b8-71e9c25d4f63"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.findingsGet({
   *   findingId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  findingsGet(
    input: FlowContractMap["flow.findings.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.findings.get"]['output']>;

  /**
   * List flow findings.
   *
   * Returns every attention finding of the account in one page with its status, report, feedback and
   * per-item canStart/canDismiss capabilities. Dismissed findings are hidden unless includeDismissed
   * is true. Open one with flow.findings.get, start it in the moreflow web app, or hide it with
   * flow.findingDismissals.create.
   *
   * Operation `flow.findings.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.findings.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.findings.list`.
   *
   * @example List open findings
   * ```ts
   * await moreflow.flow.findingsList({});
   * ```
   *
   * @example List findings including dismissed ones
   * ```ts
   * await moreflow.flow.findingsList({
   *   includeDismissed: true
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.findingsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  findingsList(
    input?: FlowContractMap["flow.findings.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.findings.list"]['output']>;

  /**
   * Create flow follow up cancellation.
   *
   * Dismisses the matching follow-ups and returns them; an already cancelled follow-up counts as
   * success. Name at least one of followUpId, objectiveId or threadId. A running follow-up fails
   * with FLOW_FOLLOW_UP_RUNNING (read its run with flow.runs.get), and no match fails with
   * FLOW_FOLLOW_UP_NOT_FOUND (find ids with flow.followUps.list). Requires an owner or admin.
   *
   * Operation `flow.followUpCancellations.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The follow-up already finished or changed state concurrently. Recovery:
   *   `flow.followUps.list`.
   * - `FLOW_FOLLOW_UP_NOT_FOUND`: No open follow-up matches the given id, objectiveId, or threadId.
   *   Recovery: `flow.followUps.list`.
   * - `FLOW_FOLLOW_UP_RUNNING`: A matching follow-up is currently running and cannot be cancelled.
   *   Recovery: `flow.followUps.list`.
   *
   * @example Cancel one follow-up
   * ```ts
   * await moreflow.flow.followUpCancellationsCreate({
   *   followUpId: "2f7a6d93-b148-4ec0-9a52-6d3e81c0f7b4"
   * });
   * ```
   *
   * @example Stop all checks of a thread
   * ```ts
   * await moreflow.flow.followUpCancellationsCreate({
   *   threadId: "e18b4c72-9d05-4a3f-86e2-b7c9015d4a3e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpCancellationsCreate(
    input?: FlowContractMap["flow.followUpCancellations.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.followUpCancellations.create"]['output']>;

  /**
   * Create flow follow up.
   *
   * Creates one follow-up item, at most 30 days ahead, that the dispatcher runs once when due; an
   * identical open follow-up is returned with created: false. A recheck is ready at once, an act is
   * ready only under assist or full_auto and otherwise waits for owner acceptance. Requires an owner
   * or admin; configure recurring scheduled goals in the moreflow web app and use
   * flow.followUps.list to see what is scheduled.
   *
   * Operation `flow.followUps.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The idempotency key belongs to a non-follow-up proposal. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_FOLLOW_UP_DUE_INVALID`: The due time cannot be parsed as an instant with offset or local
   *   wall time. Recovery: `operations.discovery.get`.
   * - `FLOW_FOLLOW_UP_DUE_PAST`: The requested due time is in the past. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_FOLLOW_UP_DUE_TOO_FAR`: The requested due time is more than 30 days ahead. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_FOLLOW_UP_LIMIT`: The account already has the maximum number of open follow-ups. Recovery:
   *   `flow.followUps.list`.
   * - `FLOW_OBJECTIVE_NOT_FOUND`: The referenced objectiveId does not exist in this account. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_RUN_NOT_FOUND`: The referenced originRunId does not exist in this account. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Recheck tonight in local time
   * ```ts
   * await moreflow.flow.followUpsCreate({
   *   dueAtLocal: "2026-11-24T20:00",
   *   kind: "recheck",
   *   goal: "Prüfe, ob die neue Landingpage für das Gruppencoaching heute Anfragen gebracht hat, und berichte kurz.",
   *   threadId: "e18b4c72-9d05-4a3f-86e2-b7c9015d4a3e"
   * });
   * ```
   *
   * @example Act on an objective next week
   * ```ts
   * await moreflow.flow.followUpsCreate({
   *   dueAt: "2026-12-01T09:00:00+01:00",
   *   kind: "act",
   *   goal: "Sende eine Erinnerung an alle Interessenten ohne gebuchtes Erstgespräch.",
   *   title: "Erinnerung an offene Interessenten",
   *   objectiveId: "c41f7a93-5e28-4b6d-9a0c-3e7b18f2d5a6"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsCreate(
    input: FlowContractMap["flow.followUps.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.followUps.create"]['output']>;

  /**
   * List flow follow ups.
   *
   * Returns up to limit follow-ups in one page with their due time in the account time zone, kind,
   * status, planned writes and outcome. Defaults to open statuses (proposed, ready, running,
   * blocked, review); filter by statuses, objectiveId or threadId. Cancel one with
   * flow.followUpCancellations.create.
   *
   * Operation `flow.followUps.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("flow.followUps.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.followUps.list`.
   *
   * @example List open follow-ups
   * ```ts
   * await moreflow.flow.followUpsList({});
   * ```
   *
   * @example List finished follow-ups of an objective
   * ```ts
   * await moreflow.flow.followUpsList({
   *   statuses: [
   *     "done",
   *     "dismissed"
   *   ],
   *   objectiveId: "c41f7a93-5e28-4b6d-9a0c-3e7b18f2d5a6",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  followUpsList(
    input?: FlowContractMap["flow.followUps.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.followUps.list"]['output']>;

  /**
   * Create flow memory.
   *
   * Store one durable declarative fact with its source, confidence, and visibility. The operation
   * derives ownership from the authenticated actor, enforces shared-memory permissions and capacity,
   * and applies or stages model-originated writes according to message provenance and account
   * learning settings. A staged approval is already the write proposal; wait for its outcome instead
   * of repeating the write.
   *
   * Operation `flow.memories.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_MEMORY_APPROVAL_UNAVAILABLE`: A model-originated memory write requires human approval
   *   staging, but approval staging is not configured. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_FORBIDDEN`: The caller is not allowed to write a memory in the requested scope
   *   (such as shared account, agent, or episodic memory). Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The target Flow agent profile for an agent-scoped memory was not found
   *   in this account. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_PERSONAL_OFF`: Personal memory is disabled for the calling user in the moreflow web
   *   app. Recovery: `operations.discovery.get`.
   * - `MEMORY_CAPACITY_EXCEEDED`: The bounded memory store for the target scope has reached its
   *   capacity limit. Recovery: `flow.memories.list`.
   *
   * @example Remember a user preference observed in the current conversation
   * ```ts
   * await moreflow.flow.memoriesCreate({
   *   memory: {
   *     scope: "user",
   *     scopeId: "6e4c2a8b-1d3f-4b5a-9c7e-2f6a8d4b0c91",
   *     kind: "preference",
   *     body: "User prefers concise updates.",
   *     provenance: [
   *       {
   *         type: "model-observation",
   *         id: "conversation-preference-1"
   *       }
   *     ],
   *     confidence: 0.8,
   *     confirmation: "unconfirmed",
   *     sensitivity: "internal",
   *     visibility: "owner"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.memoriesCreate({
   *   memory: {
   *     scope: "run",
   *     scopeId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *     kind: "fact",
   *     body: "Nordlicht Coaching",
   *     provenance: [
   *       {
   *         type: "Nordlicht Coaching",
   *         id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   *       }
   *     ],
   *     confidence: 0,
   *     confirmation: "unconfirmed",
   *     sensitivity: "public",
   *     visibility: "owner"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  memoriesCreate(
    input: FlowContractMap["flow.memories.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.create"]['output']>;

  /**
   * Delete flow memory.
   *
   * Soft-deletes one governed Flow memory so it no longer enters future context. Model-originated
   * deletions are staged for human confirmation; shared account-scope deletions require an
   * administrator.
   *
   * Operation `flow.memories.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_MEMORY_APPROVAL_UNAVAILABLE`: A model-originated memory deletion requires human approval
   *   staging, but approval staging is not configured. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_FORBIDDEN`: The caller is not allowed to delete this memory (for example, shared
   *   account or unmanaged agent memory). Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The memory or its Flow agent profile was not found in this account.
   *   Recovery: `flow.memories.list`.
   *
   * @example Delete an outdated personal memory
   * ```ts
   * await moreflow.flow.memoriesDelete({
   *   memoryId: "6e4c2a8b-1d3f-4b5a-9c7e-2f6a8d4b0c91"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.memoriesDelete({
   *   memoryId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  memoriesDelete(
    input: FlowContractMap["flow.memories.delete"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.delete"]['output']>;

  /**
   * List flow memories.
   *
   * Lists the durable declarative memories the caller may see, optionally narrowed to memory scopes
   * (run, thread, user, account, agent, episodic), specific scope ids, or one agent. Read the
   * bounded store gauges (used and remaining capacity) with flow.memories.summary.get. Deleted
   * memories are omitted unless includeDeleted is set; nothing is changed.
   *
   * Operation `flow.memories.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.memories.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_MEMORY_FORBIDDEN`: Agent-scoped memories are requested without one explicit Flow agent
   *   profile or by a caller who cannot manage that profile. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The requested Flow agent profile was not found in this account.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.memories.list`.
   *
   * @example Review account- and user-level memories before writing a new one
   * ```ts
   * await moreflow.flow.memoriesList({
   *   scopes: [
   *     "account",
   *     "user"
   *   ]
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.memoriesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  memoriesList(
    input?: FlowContractMap["flow.memories.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.list"]['output']>;

  /**
   * List flow memories matches.
   *
   * Ranks the durable memories the caller may use by semantic similarity to a query. Only account
   * memories, the caller's own personal memories (while personal memory is on), and agent memories
   * of a profile the caller may manage are searched. Core memories are left out unless includeCore
   * is set, because they already enter every turn. Sensitivity is limited to the default per-turn
   * levels, and unconfirmed inferences are never returned. Matches below the retriever's similarity
   * threshold are omitted, so fewer than limit results is normal. Nothing is changed.
   *
   * Operation `flow.memories.matches.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.memories.matches.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_MEMORY_FORBIDDEN`: Agent-scoped memory search is requested without agentId or by a caller
   *   who cannot manage that agent profile. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The specified Flow agent profile for agent-scoped memory search was not
   *   found in this account. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_SEMANTIC_UNAVAILABLE`: Semantic memory search is not configured for this runtime.
   *   Recovery: `flow.memories.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.memories.matches.list`.
   *
   * @example Look up a remembered fact the top five did not include
   * ```ts
   * await moreflow.flow.memoriesMatchesList({
   *   query: "preferred invoice payment terms for the valie media account",
   *   scopes: [
   *     "account",
   *     "user"
   *   ],
   *   limit: 5
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.memoriesMatchesList({
   *   query: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  memoriesMatchesList(
    input: FlowContractMap["flow.memories.matches.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.matches.list"]['output']>;

  /**
   * Get flow memories summary.
   *
   * Returns the used and remaining capacity of each bounded memory store the caller can see
   * (account, account inferences, the caller's personal store, or one agent store when agentId is
   * given), measured over every stored memory so the next memory_capacity_exceeded refusal is
   * predictable. It also lists the visible memories Flow saved automatically with the approval that
   * reverts each, and whether the caller may decide account-wide memory. While the caller's personal
   * memory switch is off, the personal store gauge is omitted. Nothing is changed.
   *
   * Operation `flow.memories.summary.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_MEMORY_FORBIDDEN`: The agent store is requested by a caller who cannot manage that Flow
   *   agent profile. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The requested Flow agent profile was not found in this account.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Check store capacity before writing a new memory
   * ```ts
   * await moreflow.flow.memoriesSummaryGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  memoriesSummaryGet(
    input?: FlowContractMap["flow.memories.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.summary.get"]['output']>;

  /**
   * Update flow memory.
   *
   * Supersedes one governed Flow memory with corrected content while keeping its history, so future
   * context uses the corrected fact. Model-originated corrections are staged for human confirmation,
   * and shared account-scope memories need an administrator; find the memory with flow.memories.list
   * first.
   *
   * Operation `flow.memories.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The memory was already superseded by a newer replacement memory. Recovery:
   *   `flow.memories.update`.
   * - `FLOW_MEMORY_APPROVAL_UNAVAILABLE`: A model-originated memory update requires human approval
   *   staging, but approval staging is not configured. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_FORBIDDEN`: The caller is not allowed to update this memory or write to its target
   *   scope. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The memory or its target Flow agent profile was not found in this
   *   account. Recovery: `flow.memories.list`.
   * - `FLOW_MEMORY_PERSONAL_OFF`: Personal memory is disabled for the calling user in the moreflow web
   *   app. Recovery: `operations.discovery.get`.
   * - `MEMORY_CAPACITY_EXCEEDED`: The bounded memory store for the target scope has reached its
   *   capacity limit. Recovery: `flow.memories.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.memoriesUpdate({
   *   memoryId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   replacement: {
   *     scope: "run",
   *     scopeId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *     kind: "fact",
   *     body: "Nordlicht Coaching",
   *     provenance: [
   *       {
   *         type: "Nordlicht Coaching",
   *         id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   *       }
   *     ],
   *     confidence: 0,
   *     confirmation: "unconfirmed",
   *     sensitivity: "public",
   *     visibility: "owner"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  memoriesUpdate(
    input: FlowContractMap["flow.memories.update"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.update"]['output']>;

  /**
   * List flow messages.
   *
   * Returns the messages of one thread in chronological order, including role, content, tool-call
   * summaries, and attachments, up to limit entries (max 200). Fails with NOT_FOUND when the thread
   * does not exist or belongs to another user. userId defaults to the caller; naming another member
   * fails with FORBIDDEN.
   *
   * Operation `flow.messages.list` (query, beta, contract v6).
   * Cursor-paginated: `iterate("flow.messages.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_AI_OWNER_RISK_CONSENT_REQUIRED`: The account owner has not yet accepted the Flow AI risk
   *   consent in the moreflow web app. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.messages.list`.
   *
   * @example Reload a thread transcript
   * ```ts
   * await moreflow.flow.messagesList({
   *   threadId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
   *   limit: 100
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.messagesList({
   *   threadId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  messagesList(
    input: FlowContractMap["flow.messages.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.messages.list"]['output']>;

  /**
   * Get flow objectives capabilities.
   *
   * Returns canManage: whether the caller may create objectives and change, pause, resume or retire
   * them. Per-objective actions come with flow.objectives.get.
   *
   * Operation `flow.objectives.capabilities.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE`: Flow objectives are not configured on this server.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Objective capabilities
   * ```ts
   * await moreflow.flow.objectivesCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  objectivesCapabilitiesGet(
    input?: FlowContractMap["flow.objectives.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.objectives.capabilities.get"]['output']>;

  /**
   * Get flow objective.
   *
   * Returns one objective with the lifecycle actions the caller may take on it (update, pause,
   * resume, retire). Fails with FLOW_OBJECTIVE_NOT_FOUND for an unknown id; use flow.objectives.list
   * to find one.
   *
   * Operation `flow.objectives.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE`: Flow objectives are not configured on this server.
   *   Recovery: `operations.discovery.get`.
   * - `FLOW_OBJECTIVE_NOT_FOUND`: objectiveId does not name an objective of this account. Recovery:
   *   `flow.objectives.list`.
   *
   * @example Read one objective
   * ```ts
   * await moreflow.flow.objectivesGet({
   *   objectiveId: "c41f7a93-5e28-4b6d-9a0c-3e7b18f2d5a6"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  objectivesGet(
    input: FlowContractMap["flow.objectives.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.objectives.get"]['output']>;

  /**
   * List flow objectives.
   *
   * Pages through the standing Flow objectives (outcomes, areas and initiatives) of the account with
   * status, health, KPI and operation domains. Filter by status or by parentId (null for top-level
   * outcomes only). Use flow.objectives.get for one objective with the actions the caller may take,
   * and flow.objectives.capabilities.get for whether the caller may manage objectives.
   *
   * Operation `flow.objectives.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("flow.objectives.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE`: Flow objectives are not configured on this server.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.objectives.list`.
   *
   * @example List active objectives
   * ```ts
   * await moreflow.flow.objectivesList({
   *   status: "active"
   * });
   * ```
   *
   * @example List top-level objectives
   * ```ts
   * await moreflow.flow.objectivesList({
   *   parentId: null,
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  objectivesList(
    input?: FlowContractMap["flow.objectives.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.objectives.list"]['output']>;

  /**
   * Get flow persona.
   *
   * Returns the writing persona Flow uses when drafting text on behalf of the calling user in this
   * account: addressing (adaptive, informal, or formal), signOff, and free-text styleNotes, plus id,
   * the calling member's account user id. Fields the user never set come back as their defaults.
   * Read it before drafting e-mails or messages so the output matches how the user writes.
   *
   * Operation `flow.persona.get` (query, beta, contract v1).
   *
   * @example Load the persona before drafting a follow-up
   * ```ts
   * await moreflow.flow.personaGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.personaGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  personaGet(
    input?: FlowContractMap["flow.persona.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.persona.get"]['output']>;

  /**
   * List flow proposals board.
   *
   * Returns compact proposal summaries, newest change first, with status, goal preview, comment
   * count, dependencies and outcome. Filter by statuses and page with limit and the returned
   * nextCursor. Read one proposal in full with flow.proposals.get.
   *
   * Operation `flow.proposals.board.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.proposals.board.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.proposals.board.list`.
   *
   * @example Read the open board
   * ```ts
   * await moreflow.flow.proposalsBoardList({
   *   statuses: [
   *     "proposed",
   *     "ready",
   *     "running",
   *     "blocked",
   *     "review"
   *   ]
   * });
   * ```
   *
   * @example Read the next page of finished proposals
   * ```ts
   * await moreflow.flow.proposalsBoardList({
   *   statuses: [
   *     "done"
   *   ],
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.proposalsBoardList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  proposalsBoardList(
    input?: FlowContractMap["flow.proposals.board.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.proposals.board.list"]['output']>;

  /**
   * Create flow proposals comment.
   *
   * Appends a comment, attributed to the owner or to Flow, and returns the updated proposal; owner
   * comments are passed to the run when the ready proposal is dispatched. Requires an owner or
   * admin; a full comment thread fails with CONFLICT. Read the thread with flow.proposals.get.
   *
   * Operation `flow.proposals.comments.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The proposal has reached its maximum number of comments. Recovery:
   *   `flow.proposals.get`.
   *
   * @example Ask for a change
   * ```ts
   * await moreflow.flow.proposalsCommentsCreate({
   *   proposalId: "9c3e5a18-74b2-4d6f-a0e9-1b8d62f5c437",
   *   body: "Bitte den Betreff persönlicher formulieren und den Preis nicht nennen."
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.proposalsCommentsCreate({
   *   proposalId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   body: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  proposalsCommentsCreate(
    input: FlowContractMap["flow.proposals.comments.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.proposals.comments.create"]['output']>;

  /**
   * Create flow proposal.
   *
   * Adds a proposal with title, goal, optional expected metric impact, target, dependencies and a
   * typed marketing package whose drafts are artifacts of originRunId; it waits on the board until
   * the owner accepts it. Requires an owner or admin and an idempotencyKey; a goal too long to run
   * fails with FLOW_PROPOSAL_CONTEXT_TOO_LARGE. Discuss it with flow.proposals.comments.create.
   *
   * Operation `flow.proposals.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_OBJECTIVE_NOT_FOUND`: The referenced Flow objective does not exist in this account.
   *   Recovery: `operations.discovery.get`.
   * - `FLOW_PROPOSAL_ARTIFACT_NOT_FOUND`: One or more referenced draft or creative artifacts were not
   *   found on originRunId. Recovery: `flow.runs.get`.
   * - `FLOW_PROPOSAL_CONTEXT_TOO_LARGE`: The combined proposal title, goal, and package exceed the
   *   maximum run context length. Recovery: `operations.discovery.get`.
   * - `FLOW_PROPOSAL_PACKAGE_CHANNEL_BLOCKED`: The marketing channel required by the proposal package
   *   is not ready or is blocked for this account. Recovery: `operations.discovery.get`.
   * - `FLOW_RUNTIME_UNAVAILABLE`: The Flow runtime dependency needed to resolve the proposal package
   *   is not configured. Recovery: `operations.discovery.get`.
   * - `FLOW_RUN_NOT_FOUND`: The referenced originRunId does not exist in this account. Recovery:
   *   `flow.runs.list`.
   *
   * @example Propose a follow-up campaign
   * ```ts
   * await moreflow.flow.proposalsCreate({
   *   title: "Webinar-Nachfass-Mail an alle Teilnehmer",
   *   goal: "Schreibe eine Nachfass-Mail an alle Teilnehmer des Webinars vom 20. November mit dem Angebot für ein kostenloses Erstgespräch.",
   *   expectedMetricImpact: {
   *     metric: "booked_meetings",
   *     change: "+5"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.proposalsCreate({
   *   title: "Nordlicht Coaching",
   *   goal: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  proposalsCreate(
    input: FlowContractMap["flow.proposals.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.proposals.create"]['output']>;

  /**
   * Get flow proposal.
   *
   * Returns the full proposal with goal, comment thread, dependencies, run link, outcome, any
   * marketing work package with its previews and decision, and the owner actions still open. Fails
   * with NOT_FOUND for an unknown id; find ids with flow.proposals.board.list.
   *
   * Operation `flow.proposals.get` (query, beta, contract v2).
   *
   * @example Read one proposal
   * ```ts
   * await moreflow.flow.proposalsGet({
   *   proposalId: "9c3e5a18-74b2-4d6f-a0e9-1b8d62f5c437"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.proposalsGet({
   *   proposalId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  proposalsGet(
    input: FlowContractMap["flow.proposals.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.proposals.get"]['output']>;

  /**
   * List flow questions.
   *
   * Returns the questions of one Flow run with their prompt, offered choices, status and answer.
   * Defaults to open questions, the ones the run waits on; filter by statuses for answered, expired
   * or cancelled ones. Find waiting runs with flow.runs.list or flow.runs.attention.count.get, and
   * read the whole timeline with flow.runs.get. The account comes from the credential.
   *
   * Operation `flow.questions.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("flow.questions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_RUN_NOT_FOUND`: The requested Flow run does not exist in this account. Recovery:
   *   `flow.runs.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.questions.list`.
   *
   * @example Open questions of a waiting run
   * ```ts
   * await moreflow.flow.questionsList({
   *   runId: "b4d8f1c6-2a7e-4c3b-9f0d-5e6a7b8c9d01"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  questionsList(
    input: FlowContractMap["flow.questions.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.questions.list"]['output']>;

  /**
   * Get flow runs attention count.
   *
   * Returns a single count of unanswered questions and undecided approvals across the durable Flow
   * runs the caller may act on in the account: questions of the caller's runs, and approvals of the
   * caller's runs plus other members' runs the caller may decide. Cheap enough to poll for an inbox
   * badge; use flow.runs.list and flow.runs.get to find the individual items.
   *
   * Operation `flow.runs.attention.count.get` (query, beta, contract v1).
   *
   * @example Attention badge for the current account
   * ```ts
   * await moreflow.flow.runsAttentionCountGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.runsAttentionCountGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsAttentionCountGet(
    input?: FlowContractMap["flow.runs.attention.count.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.runs.attention.count.get"]['output']>;

  /**
   * Get flow run.
   *
   * Returns the run record plus its ordered timeline: plan steps with their outcomes, open and
   * answered questions, pending and decided approvals, artifacts, and child-run links. Use it to
   * inspect why a run is waiting or what it has already changed before answering or approving.
   *
   * Operation `flow.runs.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_AGENT_UNAVAILABLE`: The originating Flow agent for this run is unavailable or retired.
   *   Recovery: `operations.discovery.get`.
   * - `FLOW_RUN_NOT_FOUND`: The requested Flow run does not exist in this account. Recovery:
   *   `flow.runs.list`.
   *
   * @example Inspect a waiting run
   * ```ts
   * await moreflow.flow.runsGet({
   *   runId: "b4d8f1c6-2a7e-4c3b-9f0d-5e6a7b8c9d01"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.runsGet({
   *   runId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsGet(
    input: FlowContractMap["flow.runs.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.runs.get"]['output']>;

  /**
   * List flow runs.
   *
   * Returns a page of durable Flow runs the caller may see in the account, each with status, goal,
   * autonomy tier, and timing. Pass parentRunId to list only the child runs delegated by one parent
   * run. Pass nextCursor from the response as cursor to fetch the following page.
   *
   * Operation `flow.runs.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.runs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_PARENT_RUN_ACTOR_MISMATCH`: The caller is not the owner who created the specified
   *   parentRunId. Recovery: `operations.discovery.get`.
   * - `FLOW_PARENT_RUN_NOT_FOUND`: The specified parentRunId does not exist in this account. Recovery:
   *   `flow.runs.list`.
   * - `FLOW_PARENT_RUN_TERMINAL`: The specified parentRunId is already in a terminal state, so child
   *   controls are no longer available. Recovery: `flow.runs.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.runs.list`.
   *
   * @example First page of child runs for a parent run
   * ```ts
   * await moreflow.flow.runsList({
   *   parentRunId: "b4d8f1c6-2a7e-4c3b-9f0d-5e6a7b8c9d01",
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.runsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsList(
    input?: FlowContractMap["flow.runs.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.runs.list"]['output']>;

  /**
   * List flow saved definitions executions.
   *
   * Returns up to limit (default 10, max 50) executions of the scheduled goal identified by
   * definitionId, newest first, including when each run happened, whether it succeeded, was skipped
   * by its condition, or failed, and what was delivered. Use it to debug a goal that did not report.
   * Read-only.
   *
   * Operation `flow.savedDefinitions.executions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.savedDefinitions.executions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.savedDefinitions.executions.list`.
   *
   * @example Check the last five runs of a digest goal
   * ```ts
   * await moreflow.flow.savedDefinitionsExecutionsList({
   *   definitionId: "9a4c7e1b-3d58-4b2f-8e6a-1c5d9f7b3e24",
   *   limit: 5
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.savedDefinitionsExecutionsList({
   *   definitionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  savedDefinitionsExecutionsList(
    input: FlowContractMap["flow.savedDefinitions.executions.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.savedDefinitions.executions.list"]['output']>;

  /**
   * List flow saved definitions.
   *
   * Returns up to limit (default 50) scheduled Flow goal definitions the caller may see: managers
   * see every goal of the account, other members only their own. Each item carries name, goal,
   * schedule, paused/archived state, and the latest execution outcome, plus capabilities that say
   * whether the caller may manage goals. Read-only.
   *
   * Operation `flow.savedDefinitions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.savedDefinitions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.savedDefinitions.list`.
   *
   * @example Show the first 20 recurring goals
   * ```ts
   * await moreflow.flow.savedDefinitionsList({
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.savedDefinitionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  savedDefinitionsList(
    input?: FlowContractMap["flow.savedDefinitions.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.savedDefinitions.list"]['output']>;

  /**
   * List flow skills catalog.
   *
   * Returns the reviewed, platform-provided skill catalog that Flow agent profiles may put on their
   * skill allowlist, with each skill id, purpose, domain, and the operations it uses. Read it before
   * creating or updating an agent profile in the moreflow web app to pick valid allowlist entries.
   *
   * Operation `flow.skills.catalog.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.skills.catalog.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.skills.catalog.list`.
   *
   * @example Browse the catalog before creating an agent
   * ```ts
   * await moreflow.flow.skillsCatalogList({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.skillsCatalogList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  skillsCatalogList(
    input?: FlowContractMap["flow.skills.catalog.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.skills.catalog.list"]['output']>;

  /**
   * List flow skills.
   *
   * Returns the skills the account has created or captured, with status (draft, probation, active,
   * archived, retired), revision, pin state, recent usage counts, and outcome memory. Filter by
   * status to review only probation or archived skills. Also reports whether the caller may manage
   * skills.
   *
   * Operation `flow.skills.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.skills.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.skills.list`.
   *
   * @example Skills waiting in probation
   * ```ts
   * await moreflow.flow.skillsList({
   *   status: "probation"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.skillsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  skillsList(
    input?: FlowContractMap["flow.skills.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.skills.list"]['output']>;

  /**
   * List flow skills references.
   *
   * Returns the reference files attached to one tenant-owned Flow skill, each with storage object
   * id, file name, content type, byte size, and upload time. Fails with NOT_FOUND when the skill id
   * is unknown in the account.
   *
   * Operation `flow.skills.references.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.skills.references.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.skills.references.list`.
   *
   * @example Reference files of the onboarding skill
   * ```ts
   * await moreflow.flow.skillsReferencesList({
   *   skillId: "retainer-client-onboarding"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.skillsReferencesList({
   *   skillId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  skillsReferencesList(
    input: FlowContractMap["flow.skills.references.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.skills.references.list"]['output']>;

  /**
   * List flow threads.
   *
   * Returns the caller's saved Flow chat threads (pinned first) with title, pin and archive state,
   * and timestamps, plus nextCursor (always null; every saved chat up to limit is returned). userId
   * defaults to the calling user; naming another member fails with FORBIDDEN because Flow chats are
   * private to their member. Requires the account owner's Flow risk consent.
   *
   * Operation `flow.threads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.threads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_AI_OWNER_RISK_CONSENT_REQUIRED`: The account owner has not yet accepted the Flow AI risk
   *   consent in the moreflow web app. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.threads.list`.
   *
   * @example Recent chats for the sidebar
   * ```ts
   * await moreflow.flow.threadsList({
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flow.threadsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  threadsList(
    input?: FlowContractMap["flow.threads.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.threads.list"]['output']>;

  /**
   * Search flow threads.
   *
   * Searches the caller's saved Flow chats by message text, ordered by lastMessageAt descending and
   * id descending. limit pages threads (1–100, default 20); pass nextCursor as cursor with the same
   * filters to continue. Every returned thread contains its complete chronological messages, all
   * matching anchors, and links, including persisted tool results and attachments. threadId reads
   * one complete thread; aroundMessageId identifies an anchor without cutting its history. Empty or
   * inaccessible searches return {items: [], nextCursor: null}. Requires active membership and the
   * account owner's Flow risk consent; this read has no side effects.
   *
   * Operation `flow.threads.search` (query, beta, contract v5).
   * Cursor-paginated: `iterate("flow.threads.search", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_AI_OWNER_RISK_CONSENT_REQUIRED`: The account owner has not accepted Flow AI risk consent.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed or belongs to another tenant, user, or search.
   *   Recovery: `flow.threads.search`.
   *
   * @example Find an earlier conversation about a proposal
   * ```ts
   * await moreflow.flow.threadsSearch({
   *   query: "Nordlicht onboarding proposal",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  threadsSearch(
    input?: FlowContractMap["flow.threads.search"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.threads.search"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface FlowFlatMethods {
  /**
   * Create flow agents workspace file.
   *
   * Account and profile scoped text continuity with 64 KiB file, 512 KiB workspace, 256-file and
   * 90-day retention limits. Credentials are redacted. Not a filesystem or raw business upload.
   *
   * Operation `flow.agents.workspace.files.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Record an agent observation
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesCreate({
   *   agentId: "79000000-0000-4000-8000-000000000001",
   *   path: "journal.md",
   *   content: "Checked the current campaign; no changes needed."
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesCreate({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   path: "Nordlicht Coaching",
   *   content: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowAgentsWorkspaceFilesCreate(
    input: FlowContractMap["flow.agents.workspace.files.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.create"]['output']>;

  /**
   * Delete flow agents workspace file.
   *
   * Tombstones text while preserving bounded audit metadata and occurrence receipts.
   *
   * Operation `flow.agents.workspace.files.delete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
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
   * @example Delete a temporary note
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesDelete({
   *   agentId: "79000000-0000-4000-8000-000000000001",
   *   path: "notes/temporary.md"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesDelete({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   path: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowAgentsWorkspaceFilesDelete(
    input: FlowContractMap["flow.agents.workspace.files.delete"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.delete"]['output']>;

  /**
   * Get flow agents workspace file.
   *
   * Returns authorized text and retention metadata, or NOT_FOUND for unavailable files.
   *
   * Operation `flow.agents.workspace.files.get` (query, beta, contract v1).
   *
   * @example Read the journal
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesGet({
   *   agentId: "79000000-0000-4000-8000-000000000001",
   *   path: "journal.md"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesGet({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   path: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowAgentsWorkspaceFilesGet(
    input: FlowContractMap["flow.agents.workspace.files.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.get"]['output']>;

  /**
   * List flow agents workspace files.
   *
   * Lists active file metadata without copying text bodies into discovery or model context.
   *
   * Operation `flow.agents.workspace.files.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("flow.agents.workspace.files.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.agents.workspace.files.list`.
   *
   * @example List journal files
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesList({
   *   agentId: "79000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesList({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowAgentsWorkspaceFilesList(
    input: FlowContractMap["flow.agents.workspace.files.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.list"]['output']>;

  /**
   * Update flow agents workspace file.
   *
   * Account and profile scoped text continuity with 64 KiB file, 512 KiB workspace, 256-file and
   * 90-day retention limits. Credentials are redacted. Not a filesystem or raw business upload.
   *
   * Operation `flow.agents.workspace.files.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Record an agent observation
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesUpdate({
   *   agentId: "79000000-0000-4000-8000-000000000001",
   *   path: "journal.md",
   *   content: "Checked the current campaign; no changes needed."
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowAgentsWorkspaceFilesUpdate({
   *   agentId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   path: "Nordlicht Coaching",
   *   content: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowAgentsWorkspaceFilesUpdate(
    input: FlowContractMap["flow.agents.workspace.files.update"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.agents.workspace.files.update"]['output']>;

  /**
   * List flow approvals.
   *
   * Returns the undecided, unexpired approvals of the durable Flow runs the caller may act on in the
   * signed-in account (the caller's own runs, plus other members' runs whose approval the caller may
   * decide), the same approvals flow.runs.attention.count.get counts. Each item carries its run, the
   * approval preview, its risk (effects, reversibility, cost boundary), when it expires, and
   * canDecide. Items are ordered by expiry, soonest first, then newest; pass nextCursor as cursor
   * for the next page (null on the last page). Decide an item in the moreflow web app using its
   * run.id and id. The account comes from the credential.
   *
   * Operation `flow.approvals.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.approvals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor was not returned by this operation. Recovery:
   *   `flow.approvals.list`.
   *
   * @example First page of approvals waiting on me
   * ```ts
   * await moreflow.flowApprovalsList({
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowApprovalsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowApprovalsList(
    input?: FlowContractMap["flow.approvals.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.approvals.list"]['output']>;

  /**
   * Get flow brand kit.
   *
   * Returns the brand kit Flow uses when drafting marketing content for the account: brand voice and
   * tone, value proposition, target audience, and related positioning fields, plus whether the
   * caller may update it.
   *
   * Operation `flow.brandKit.get` (query, beta, contract v1).
   *
   * @example Load the brand voice before drafting a newsletter
   * ```ts
   * await moreflow.flowBrandKitGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowBrandKitGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowBrandKitGet(
    input?: FlowContractMap["flow.brandKit.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.brandKit.get"]['output']>;

  /**
   * Get flow briefings my day.
   *
   * Runs the canonical list operations for meetings, upcoming follow-ups, conversations, revenue
   * journey, contracts, and overdue invoices for the given window (defaults to today in timeZone)
   * and returns their results as named sections with explicit source coverage, so gaps are visible
   * rather than silently missing. Optional clientId narrows the briefing to one client.
   *
   * Operation `flow.briefings.myDay.get` (query, beta, contract v2).
   *
   * @example Today in Berlin time
   * ```ts
   * await moreflow.flowBriefingsMyDayGet({
   *   timeZone: "Europe/Berlin",
   *   dateFromAt: "2026-09-14T00:00:00.000Z",
   *   dateToAt: "2026-09-14T23:59:59.000Z"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowBriefingsMyDayGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowBriefingsMyDayGet(
    input?: FlowContractMap["flow.briefings.myDay.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.briefings.myDay.get"]['output']>;

  /**
   * List flow events.
   *
   * Returns run events in sequence order starting after afterSequence, up to limit per call, plus
   * nextCursor (the last sequence seen, to pass as afterSequence). Call it after an SSE disconnect
   * with the last sequence you processed to replay missed progress, questions, approvals, and
   * completion events without gaps.
   *
   * Operation `flow.events.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_RUN_NOT_FOUND`: The requested Flow run does not exist in this account. Recovery:
   *   `flow.runs.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.events.list`.
   *
   * @example Replay events after sequence 42
   * ```ts
   * await moreflow.flowEventsList({
   *   runId: "b4d8f1c6-2a7e-4c3b-9f0d-5e6a7b8c9d01",
   *   afterSequence: 42,
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowEventsList({
   *   runId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowEventsList(
    input: FlowContractMap["flow.events.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.events.list"]['output']>;

  /**
   * Create flow finding dismissal.
   *
   * Marks the finding dismissed and sets a cooldown for its operation domain so the same finding
   * does not resurface right away. The returned finding can no longer be started; record whether it
   * was useful with flow.findingFeedback.create.
   *
   * Operation `flow.findingDismissals.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_FINDING_NOT_FOUND`: The requested Flow finding does not exist in this account. Recovery:
   *   `flow.findings.list`.
   *
   * @example Dismiss a finding
   * ```ts
   * await moreflow.flowFindingDismissalsCreate({
   *   findingId: "8d2e4b17-3c6a-4f95-a0b8-71e9c25d4f63"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowFindingDismissalsCreate({
   *   findingId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowFindingDismissalsCreate(
    input: FlowContractMap["flow.findingDismissals.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.findingDismissals.create"]['output']>;

  /**
   * Create flow finding feedback.
   *
   * Stores useful or not_useful for the signed-in user on the finding and feeds it into attention
   * ranking, without changing autonomy policy. Fails with FLOW_FINDING_NOT_FOUND for an unknown id;
   * flow.findings.list lists valid findings.
   *
   * Operation `flow.findingFeedback.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_FINDING_FEEDBACK_UNAVAILABLE`: Finding feedback storage is not configured for this
   *   runtime. Recovery: `operations.discovery.get`.
   * - `FLOW_FINDING_NOT_FOUND`: The requested Flow finding does not exist in this account. Recovery:
   *   `flow.findings.list`.
   *
   * @example Mark a finding useful
   * ```ts
   * await moreflow.flowFindingFeedbackCreate({
   *   findingId: "8d2e4b17-3c6a-4f95-a0b8-71e9c25d4f63",
   *   value: "useful"
   * });
   * ```
   *
   * @example Mark a finding not useful
   * ```ts
   * await moreflow.flowFindingFeedbackCreate({
   *   findingId: "8d2e4b17-3c6a-4f95-a0b8-71e9c25d4f63",
   *   value: "not_useful"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowFindingFeedbackCreate({
   *   findingId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   value: "useful"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowFindingFeedbackCreate(
    input: FlowContractMap["flow.findingFeedback.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.findingFeedback.create"]['output']>;

  /**
   * Get flow finding.
   *
   * Returns the finding with its evidence, status, linked run, rendered report, feedback and the
   * actions still open to the caller. Fails with FLOW_FINDING_NOT_FOUND for an unknown id; use
   * flow.findings.list to find a valid findingId.
   *
   * Operation `flow.findings.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_FINDING_NOT_FOUND`: The requested Flow finding does not exist in this account. Recovery:
   *   `flow.findings.list`.
   *
   * @example Read one finding
   * ```ts
   * await moreflow.flowFindingsGet({
   *   findingId: "8d2e4b17-3c6a-4f95-a0b8-71e9c25d4f63"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowFindingsGet({
   *   findingId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowFindingsGet(
    input: FlowContractMap["flow.findings.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.findings.get"]['output']>;

  /**
   * List flow findings.
   *
   * Returns every attention finding of the account in one page with its status, report, feedback and
   * per-item canStart/canDismiss capabilities. Dismissed findings are hidden unless includeDismissed
   * is true. Open one with flow.findings.get, start it in the moreflow web app, or hide it with
   * flow.findingDismissals.create.
   *
   * Operation `flow.findings.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.findings.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.findings.list`.
   *
   * @example List open findings
   * ```ts
   * await moreflow.flowFindingsList({});
   * ```
   *
   * @example List findings including dismissed ones
   * ```ts
   * await moreflow.flowFindingsList({
   *   includeDismissed: true
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowFindingsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowFindingsList(
    input?: FlowContractMap["flow.findings.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.findings.list"]['output']>;

  /**
   * Create flow follow up cancellation.
   *
   * Dismisses the matching follow-ups and returns them; an already cancelled follow-up counts as
   * success. Name at least one of followUpId, objectiveId or threadId. A running follow-up fails
   * with FLOW_FOLLOW_UP_RUNNING (read its run with flow.runs.get), and no match fails with
   * FLOW_FOLLOW_UP_NOT_FOUND (find ids with flow.followUps.list). Requires an owner or admin.
   *
   * Operation `flow.followUpCancellations.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The follow-up already finished or changed state concurrently. Recovery:
   *   `flow.followUps.list`.
   * - `FLOW_FOLLOW_UP_NOT_FOUND`: No open follow-up matches the given id, objectiveId, or threadId.
   *   Recovery: `flow.followUps.list`.
   * - `FLOW_FOLLOW_UP_RUNNING`: A matching follow-up is currently running and cannot be cancelled.
   *   Recovery: `flow.followUps.list`.
   *
   * @example Cancel one follow-up
   * ```ts
   * await moreflow.flowFollowUpCancellationsCreate({
   *   followUpId: "2f7a6d93-b148-4ec0-9a52-6d3e81c0f7b4"
   * });
   * ```
   *
   * @example Stop all checks of a thread
   * ```ts
   * await moreflow.flowFollowUpCancellationsCreate({
   *   threadId: "e18b4c72-9d05-4a3f-86e2-b7c9015d4a3e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowFollowUpCancellationsCreate(
    input?: FlowContractMap["flow.followUpCancellations.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.followUpCancellations.create"]['output']>;

  /**
   * Create flow follow up.
   *
   * Creates one follow-up item, at most 30 days ahead, that the dispatcher runs once when due; an
   * identical open follow-up is returned with created: false. A recheck is ready at once, an act is
   * ready only under assist or full_auto and otherwise waits for owner acceptance. Requires an owner
   * or admin; configure recurring scheduled goals in the moreflow web app and use
   * flow.followUps.list to see what is scheduled.
   *
   * Operation `flow.followUps.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The idempotency key belongs to a non-follow-up proposal. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_FOLLOW_UP_DUE_INVALID`: The due time cannot be parsed as an instant with offset or local
   *   wall time. Recovery: `operations.discovery.get`.
   * - `FLOW_FOLLOW_UP_DUE_PAST`: The requested due time is in the past. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_FOLLOW_UP_DUE_TOO_FAR`: The requested due time is more than 30 days ahead. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_FOLLOW_UP_LIMIT`: The account already has the maximum number of open follow-ups. Recovery:
   *   `flow.followUps.list`.
   * - `FLOW_OBJECTIVE_NOT_FOUND`: The referenced objectiveId does not exist in this account. Recovery:
   *   `operations.discovery.get`.
   * - `FLOW_RUN_NOT_FOUND`: The referenced originRunId does not exist in this account. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Recheck tonight in local time
   * ```ts
   * await moreflow.flowFollowUpsCreate({
   *   dueAtLocal: "2026-11-24T20:00",
   *   kind: "recheck",
   *   goal: "Prüfe, ob die neue Landingpage für das Gruppencoaching heute Anfragen gebracht hat, und berichte kurz.",
   *   threadId: "e18b4c72-9d05-4a3f-86e2-b7c9015d4a3e"
   * });
   * ```
   *
   * @example Act on an objective next week
   * ```ts
   * await moreflow.flowFollowUpsCreate({
   *   dueAt: "2026-12-01T09:00:00+01:00",
   *   kind: "act",
   *   goal: "Sende eine Erinnerung an alle Interessenten ohne gebuchtes Erstgespräch.",
   *   title: "Erinnerung an offene Interessenten",
   *   objectiveId: "c41f7a93-5e28-4b6d-9a0c-3e7b18f2d5a6"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowFollowUpsCreate(
    input: FlowContractMap["flow.followUps.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.followUps.create"]['output']>;

  /**
   * List flow follow ups.
   *
   * Returns up to limit follow-ups in one page with their due time in the account time zone, kind,
   * status, planned writes and outcome. Defaults to open statuses (proposed, ready, running,
   * blocked, review); filter by statuses, objectiveId or threadId. Cancel one with
   * flow.followUpCancellations.create.
   *
   * Operation `flow.followUps.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("flow.followUps.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.followUps.list`.
   *
   * @example List open follow-ups
   * ```ts
   * await moreflow.flowFollowUpsList({});
   * ```
   *
   * @example List finished follow-ups of an objective
   * ```ts
   * await moreflow.flowFollowUpsList({
   *   statuses: [
   *     "done",
   *     "dismissed"
   *   ],
   *   objectiveId: "c41f7a93-5e28-4b6d-9a0c-3e7b18f2d5a6",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowFollowUpsList(
    input?: FlowContractMap["flow.followUps.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.followUps.list"]['output']>;

  /**
   * Create flow memory.
   *
   * Store one durable declarative fact with its source, confidence, and visibility. The operation
   * derives ownership from the authenticated actor, enforces shared-memory permissions and capacity,
   * and applies or stages model-originated writes according to message provenance and account
   * learning settings. A staged approval is already the write proposal; wait for its outcome instead
   * of repeating the write.
   *
   * Operation `flow.memories.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_MEMORY_APPROVAL_UNAVAILABLE`: A model-originated memory write requires human approval
   *   staging, but approval staging is not configured. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_FORBIDDEN`: The caller is not allowed to write a memory in the requested scope
   *   (such as shared account, agent, or episodic memory). Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The target Flow agent profile for an agent-scoped memory was not found
   *   in this account. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_PERSONAL_OFF`: Personal memory is disabled for the calling user in the moreflow web
   *   app. Recovery: `operations.discovery.get`.
   * - `MEMORY_CAPACITY_EXCEEDED`: The bounded memory store for the target scope has reached its
   *   capacity limit. Recovery: `flow.memories.list`.
   *
   * @example Remember a user preference observed in the current conversation
   * ```ts
   * await moreflow.flowMemoriesCreate({
   *   memory: {
   *     scope: "user",
   *     scopeId: "6e4c2a8b-1d3f-4b5a-9c7e-2f6a8d4b0c91",
   *     kind: "preference",
   *     body: "User prefers concise updates.",
   *     provenance: [
   *       {
   *         type: "model-observation",
   *         id: "conversation-preference-1"
   *       }
   *     ],
   *     confidence: 0.8,
   *     confirmation: "unconfirmed",
   *     sensitivity: "internal",
   *     visibility: "owner"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowMemoriesCreate({
   *   memory: {
   *     scope: "run",
   *     scopeId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *     kind: "fact",
   *     body: "Nordlicht Coaching",
   *     provenance: [
   *       {
   *         type: "Nordlicht Coaching",
   *         id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   *       }
   *     ],
   *     confidence: 0,
   *     confirmation: "unconfirmed",
   *     sensitivity: "public",
   *     visibility: "owner"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowMemoriesCreate(
    input: FlowContractMap["flow.memories.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.create"]['output']>;

  /**
   * Delete flow memory.
   *
   * Soft-deletes one governed Flow memory so it no longer enters future context. Model-originated
   * deletions are staged for human confirmation; shared account-scope deletions require an
   * administrator.
   *
   * Operation `flow.memories.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_MEMORY_APPROVAL_UNAVAILABLE`: A model-originated memory deletion requires human approval
   *   staging, but approval staging is not configured. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_FORBIDDEN`: The caller is not allowed to delete this memory (for example, shared
   *   account or unmanaged agent memory). Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The memory or its Flow agent profile was not found in this account.
   *   Recovery: `flow.memories.list`.
   *
   * @example Delete an outdated personal memory
   * ```ts
   * await moreflow.flowMemoriesDelete({
   *   memoryId: "6e4c2a8b-1d3f-4b5a-9c7e-2f6a8d4b0c91"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowMemoriesDelete({
   *   memoryId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowMemoriesDelete(
    input: FlowContractMap["flow.memories.delete"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.delete"]['output']>;

  /**
   * List flow memories.
   *
   * Lists the durable declarative memories the caller may see, optionally narrowed to memory scopes
   * (run, thread, user, account, agent, episodic), specific scope ids, or one agent. Read the
   * bounded store gauges (used and remaining capacity) with flow.memories.summary.get. Deleted
   * memories are omitted unless includeDeleted is set; nothing is changed.
   *
   * Operation `flow.memories.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.memories.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_MEMORY_FORBIDDEN`: Agent-scoped memories are requested without one explicit Flow agent
   *   profile or by a caller who cannot manage that profile. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The requested Flow agent profile was not found in this account.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.memories.list`.
   *
   * @example Review account- and user-level memories before writing a new one
   * ```ts
   * await moreflow.flowMemoriesList({
   *   scopes: [
   *     "account",
   *     "user"
   *   ]
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowMemoriesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowMemoriesList(
    input?: FlowContractMap["flow.memories.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.list"]['output']>;

  /**
   * List flow memories matches.
   *
   * Ranks the durable memories the caller may use by semantic similarity to a query. Only account
   * memories, the caller's own personal memories (while personal memory is on), and agent memories
   * of a profile the caller may manage are searched. Core memories are left out unless includeCore
   * is set, because they already enter every turn. Sensitivity is limited to the default per-turn
   * levels, and unconfirmed inferences are never returned. Matches below the retriever's similarity
   * threshold are omitted, so fewer than limit results is normal. Nothing is changed.
   *
   * Operation `flow.memories.matches.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.memories.matches.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_MEMORY_FORBIDDEN`: Agent-scoped memory search is requested without agentId or by a caller
   *   who cannot manage that agent profile. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The specified Flow agent profile for agent-scoped memory search was not
   *   found in this account. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_SEMANTIC_UNAVAILABLE`: Semantic memory search is not configured for this runtime.
   *   Recovery: `flow.memories.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.memories.matches.list`.
   *
   * @example Look up a remembered fact the top five did not include
   * ```ts
   * await moreflow.flowMemoriesMatchesList({
   *   query: "preferred invoice payment terms for the valie media account",
   *   scopes: [
   *     "account",
   *     "user"
   *   ],
   *   limit: 5
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowMemoriesMatchesList({
   *   query: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowMemoriesMatchesList(
    input: FlowContractMap["flow.memories.matches.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.matches.list"]['output']>;

  /**
   * Get flow memories summary.
   *
   * Returns the used and remaining capacity of each bounded memory store the caller can see
   * (account, account inferences, the caller's personal store, or one agent store when agentId is
   * given), measured over every stored memory so the next memory_capacity_exceeded refusal is
   * predictable. It also lists the visible memories Flow saved automatically with the approval that
   * reverts each, and whether the caller may decide account-wide memory. While the caller's personal
   * memory switch is off, the personal store gauge is omitted. Nothing is changed.
   *
   * Operation `flow.memories.summary.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_MEMORY_FORBIDDEN`: The agent store is requested by a caller who cannot manage that Flow
   *   agent profile. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The requested Flow agent profile was not found in this account.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Check store capacity before writing a new memory
   * ```ts
   * await moreflow.flowMemoriesSummaryGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowMemoriesSummaryGet(
    input?: FlowContractMap["flow.memories.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.summary.get"]['output']>;

  /**
   * Update flow memory.
   *
   * Supersedes one governed Flow memory with corrected content while keeping its history, so future
   * context uses the corrected fact. Model-originated corrections are staged for human confirmation,
   * and shared account-scope memories need an administrator; find the memory with flow.memories.list
   * first.
   *
   * Operation `flow.memories.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The memory was already superseded by a newer replacement memory. Recovery:
   *   `flow.memories.update`.
   * - `FLOW_MEMORY_APPROVAL_UNAVAILABLE`: A model-originated memory update requires human approval
   *   staging, but approval staging is not configured. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_FORBIDDEN`: The caller is not allowed to update this memory or write to its target
   *   scope. Recovery: `operations.discovery.get`.
   * - `FLOW_MEMORY_NOT_FOUND`: The memory or its target Flow agent profile was not found in this
   *   account. Recovery: `flow.memories.list`.
   * - `FLOW_MEMORY_PERSONAL_OFF`: Personal memory is disabled for the calling user in the moreflow web
   *   app. Recovery: `operations.discovery.get`.
   * - `MEMORY_CAPACITY_EXCEEDED`: The bounded memory store for the target scope has reached its
   *   capacity limit. Recovery: `flow.memories.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowMemoriesUpdate({
   *   memoryId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   replacement: {
   *     scope: "run",
   *     scopeId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *     kind: "fact",
   *     body: "Nordlicht Coaching",
   *     provenance: [
   *       {
   *         type: "Nordlicht Coaching",
   *         id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   *       }
   *     ],
   *     confidence: 0,
   *     confirmation: "unconfirmed",
   *     sensitivity: "public",
   *     visibility: "owner"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowMemoriesUpdate(
    input: FlowContractMap["flow.memories.update"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.memories.update"]['output']>;

  /**
   * List flow messages.
   *
   * Returns the messages of one thread in chronological order, including role, content, tool-call
   * summaries, and attachments, up to limit entries (max 200). Fails with NOT_FOUND when the thread
   * does not exist or belongs to another user. userId defaults to the caller; naming another member
   * fails with FORBIDDEN.
   *
   * Operation `flow.messages.list` (query, beta, contract v6).
   * Cursor-paginated: `iterate("flow.messages.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_AI_OWNER_RISK_CONSENT_REQUIRED`: The account owner has not yet accepted the Flow AI risk
   *   consent in the moreflow web app. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.messages.list`.
   *
   * @example Reload a thread transcript
   * ```ts
   * await moreflow.flowMessagesList({
   *   threadId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
   *   limit: 100
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowMessagesList({
   *   threadId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowMessagesList(
    input: FlowContractMap["flow.messages.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.messages.list"]['output']>;

  /**
   * Get flow objectives capabilities.
   *
   * Returns canManage: whether the caller may create objectives and change, pause, resume or retire
   * them. Per-objective actions come with flow.objectives.get.
   *
   * Operation `flow.objectives.capabilities.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE`: Flow objectives are not configured on this server.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Objective capabilities
   * ```ts
   * await moreflow.flowObjectivesCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowObjectivesCapabilitiesGet(
    input?: FlowContractMap["flow.objectives.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.objectives.capabilities.get"]['output']>;

  /**
   * Get flow objective.
   *
   * Returns one objective with the lifecycle actions the caller may take on it (update, pause,
   * resume, retire). Fails with FLOW_OBJECTIVE_NOT_FOUND for an unknown id; use flow.objectives.list
   * to find one.
   *
   * Operation `flow.objectives.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE`: Flow objectives are not configured on this server.
   *   Recovery: `operations.discovery.get`.
   * - `FLOW_OBJECTIVE_NOT_FOUND`: objectiveId does not name an objective of this account. Recovery:
   *   `flow.objectives.list`.
   *
   * @example Read one objective
   * ```ts
   * await moreflow.flowObjectivesGet({
   *   objectiveId: "c41f7a93-5e28-4b6d-9a0c-3e7b18f2d5a6"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowObjectivesGet(
    input: FlowContractMap["flow.objectives.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.objectives.get"]['output']>;

  /**
   * List flow objectives.
   *
   * Pages through the standing Flow objectives (outcomes, areas and initiatives) of the account with
   * status, health, KPI and operation domains. Filter by status or by parentId (null for top-level
   * outcomes only). Use flow.objectives.get for one objective with the actions the caller may take,
   * and flow.objectives.capabilities.get for whether the caller may manage objectives.
   *
   * Operation `flow.objectives.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("flow.objectives.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_OBJECTIVE_REPOSITORY_UNAVAILABLE`: Flow objectives are not configured on this server.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.objectives.list`.
   *
   * @example List active objectives
   * ```ts
   * await moreflow.flowObjectivesList({
   *   status: "active"
   * });
   * ```
   *
   * @example List top-level objectives
   * ```ts
   * await moreflow.flowObjectivesList({
   *   parentId: null,
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowObjectivesList(
    input?: FlowContractMap["flow.objectives.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.objectives.list"]['output']>;

  /**
   * Get flow persona.
   *
   * Returns the writing persona Flow uses when drafting text on behalf of the calling user in this
   * account: addressing (adaptive, informal, or formal), signOff, and free-text styleNotes, plus id,
   * the calling member's account user id. Fields the user never set come back as their defaults.
   * Read it before drafting e-mails or messages so the output matches how the user writes.
   *
   * Operation `flow.persona.get` (query, beta, contract v1).
   *
   * @example Load the persona before drafting a follow-up
   * ```ts
   * await moreflow.flowPersonaGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowPersonaGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowPersonaGet(
    input?: FlowContractMap["flow.persona.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.persona.get"]['output']>;

  /**
   * List flow proposals board.
   *
   * Returns compact proposal summaries, newest change first, with status, goal preview, comment
   * count, dependencies and outcome. Filter by statuses and page with limit and the returned
   * nextCursor. Read one proposal in full with flow.proposals.get.
   *
   * Operation `flow.proposals.board.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.proposals.board.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.proposals.board.list`.
   *
   * @example Read the open board
   * ```ts
   * await moreflow.flowProposalsBoardList({
   *   statuses: [
   *     "proposed",
   *     "ready",
   *     "running",
   *     "blocked",
   *     "review"
   *   ]
   * });
   * ```
   *
   * @example Read the next page of finished proposals
   * ```ts
   * await moreflow.flowProposalsBoardList({
   *   statuses: [
   *     "done"
   *   ],
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowProposalsBoardList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowProposalsBoardList(
    input?: FlowContractMap["flow.proposals.board.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.proposals.board.list"]['output']>;

  /**
   * Create flow proposals comment.
   *
   * Appends a comment, attributed to the owner or to Flow, and returns the updated proposal; owner
   * comments are passed to the run when the ready proposal is dispatched. Requires an owner or
   * admin; a full comment thread fails with CONFLICT. Read the thread with flow.proposals.get.
   *
   * Operation `flow.proposals.comments.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The proposal has reached its maximum number of comments. Recovery:
   *   `flow.proposals.get`.
   *
   * @example Ask for a change
   * ```ts
   * await moreflow.flowProposalsCommentsCreate({
   *   proposalId: "9c3e5a18-74b2-4d6f-a0e9-1b8d62f5c437",
   *   body: "Bitte den Betreff persönlicher formulieren und den Preis nicht nennen."
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowProposalsCommentsCreate({
   *   proposalId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   body: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowProposalsCommentsCreate(
    input: FlowContractMap["flow.proposals.comments.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.proposals.comments.create"]['output']>;

  /**
   * Create flow proposal.
   *
   * Adds a proposal with title, goal, optional expected metric impact, target, dependencies and a
   * typed marketing package whose drafts are artifacts of originRunId; it waits on the board until
   * the owner accepts it. Requires an owner or admin and an idempotencyKey; a goal too long to run
   * fails with FLOW_PROPOSAL_CONTEXT_TOO_LARGE. Discuss it with flow.proposals.comments.create.
   *
   * Operation `flow.proposals.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `FLOW_OBJECTIVE_NOT_FOUND`: The referenced Flow objective does not exist in this account.
   *   Recovery: `operations.discovery.get`.
   * - `FLOW_PROPOSAL_ARTIFACT_NOT_FOUND`: One or more referenced draft or creative artifacts were not
   *   found on originRunId. Recovery: `flow.runs.get`.
   * - `FLOW_PROPOSAL_CONTEXT_TOO_LARGE`: The combined proposal title, goal, and package exceed the
   *   maximum run context length. Recovery: `operations.discovery.get`.
   * - `FLOW_PROPOSAL_PACKAGE_CHANNEL_BLOCKED`: The marketing channel required by the proposal package
   *   is not ready or is blocked for this account. Recovery: `operations.discovery.get`.
   * - `FLOW_RUNTIME_UNAVAILABLE`: The Flow runtime dependency needed to resolve the proposal package
   *   is not configured. Recovery: `operations.discovery.get`.
   * - `FLOW_RUN_NOT_FOUND`: The referenced originRunId does not exist in this account. Recovery:
   *   `flow.runs.list`.
   *
   * @example Propose a follow-up campaign
   * ```ts
   * await moreflow.flowProposalsCreate({
   *   title: "Webinar-Nachfass-Mail an alle Teilnehmer",
   *   goal: "Schreibe eine Nachfass-Mail an alle Teilnehmer des Webinars vom 20. November mit dem Angebot für ein kostenloses Erstgespräch.",
   *   expectedMetricImpact: {
   *     metric: "booked_meetings",
   *     change: "+5"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowProposalsCreate({
   *   title: "Nordlicht Coaching",
   *   goal: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowProposalsCreate(
    input: FlowContractMap["flow.proposals.create"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.proposals.create"]['output']>;

  /**
   * Get flow proposal.
   *
   * Returns the full proposal with goal, comment thread, dependencies, run link, outcome, any
   * marketing work package with its previews and decision, and the owner actions still open. Fails
   * with NOT_FOUND for an unknown id; find ids with flow.proposals.board.list.
   *
   * Operation `flow.proposals.get` (query, beta, contract v2).
   *
   * @example Read one proposal
   * ```ts
   * await moreflow.flowProposalsGet({
   *   proposalId: "9c3e5a18-74b2-4d6f-a0e9-1b8d62f5c437"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowProposalsGet({
   *   proposalId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowProposalsGet(
    input: FlowContractMap["flow.proposals.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.proposals.get"]['output']>;

  /**
   * List flow questions.
   *
   * Returns the questions of one Flow run with their prompt, offered choices, status and answer.
   * Defaults to open questions, the ones the run waits on; filter by statuses for answered, expired
   * or cancelled ones. Find waiting runs with flow.runs.list or flow.runs.attention.count.get, and
   * read the whole timeline with flow.runs.get. The account comes from the credential.
   *
   * Operation `flow.questions.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("flow.questions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_RUN_NOT_FOUND`: The requested Flow run does not exist in this account. Recovery:
   *   `flow.runs.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.questions.list`.
   *
   * @example Open questions of a waiting run
   * ```ts
   * await moreflow.flowQuestionsList({
   *   runId: "b4d8f1c6-2a7e-4c3b-9f0d-5e6a7b8c9d01"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowQuestionsList(
    input: FlowContractMap["flow.questions.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.questions.list"]['output']>;

  /**
   * Get flow runs attention count.
   *
   * Returns a single count of unanswered questions and undecided approvals across the durable Flow
   * runs the caller may act on in the account: questions of the caller's runs, and approvals of the
   * caller's runs plus other members' runs the caller may decide. Cheap enough to poll for an inbox
   * badge; use flow.runs.list and flow.runs.get to find the individual items.
   *
   * Operation `flow.runs.attention.count.get` (query, beta, contract v1).
   *
   * @example Attention badge for the current account
   * ```ts
   * await moreflow.flowRunsAttentionCountGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowRunsAttentionCountGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowRunsAttentionCountGet(
    input?: FlowContractMap["flow.runs.attention.count.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.runs.attention.count.get"]['output']>;

  /**
   * Get flow run.
   *
   * Returns the run record plus its ordered timeline: plan steps with their outcomes, open and
   * answered questions, pending and decided approvals, artifacts, and child-run links. Use it to
   * inspect why a run is waiting or what it has already changed before answering or approving.
   *
   * Operation `flow.runs.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_AGENT_UNAVAILABLE`: The originating Flow agent for this run is unavailable or retired.
   *   Recovery: `operations.discovery.get`.
   * - `FLOW_RUN_NOT_FOUND`: The requested Flow run does not exist in this account. Recovery:
   *   `flow.runs.list`.
   *
   * @example Inspect a waiting run
   * ```ts
   * await moreflow.flowRunsGet({
   *   runId: "b4d8f1c6-2a7e-4c3b-9f0d-5e6a7b8c9d01"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowRunsGet({
   *   runId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowRunsGet(
    input: FlowContractMap["flow.runs.get"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.runs.get"]['output']>;

  /**
   * List flow runs.
   *
   * Returns a page of durable Flow runs the caller may see in the account, each with status, goal,
   * autonomy tier, and timing. Pass parentRunId to list only the child runs delegated by one parent
   * run. Pass nextCursor from the response as cursor to fetch the following page.
   *
   * Operation `flow.runs.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.runs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_PARENT_RUN_ACTOR_MISMATCH`: The caller is not the owner who created the specified
   *   parentRunId. Recovery: `operations.discovery.get`.
   * - `FLOW_PARENT_RUN_NOT_FOUND`: The specified parentRunId does not exist in this account. Recovery:
   *   `flow.runs.list`.
   * - `FLOW_PARENT_RUN_TERMINAL`: The specified parentRunId is already in a terminal state, so child
   *   controls are no longer available. Recovery: `flow.runs.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.runs.list`.
   *
   * @example First page of child runs for a parent run
   * ```ts
   * await moreflow.flowRunsList({
   *   parentRunId: "b4d8f1c6-2a7e-4c3b-9f0d-5e6a7b8c9d01",
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowRunsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowRunsList(
    input?: FlowContractMap["flow.runs.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.runs.list"]['output']>;

  /**
   * List flow saved definitions executions.
   *
   * Returns up to limit (default 10, max 50) executions of the scheduled goal identified by
   * definitionId, newest first, including when each run happened, whether it succeeded, was skipped
   * by its condition, or failed, and what was delivered. Use it to debug a goal that did not report.
   * Read-only.
   *
   * Operation `flow.savedDefinitions.executions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.savedDefinitions.executions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.savedDefinitions.executions.list`.
   *
   * @example Check the last five runs of a digest goal
   * ```ts
   * await moreflow.flowSavedDefinitionsExecutionsList({
   *   definitionId: "9a4c7e1b-3d58-4b2f-8e6a-1c5d9f7b3e24",
   *   limit: 5
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowSavedDefinitionsExecutionsList({
   *   definitionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowSavedDefinitionsExecutionsList(
    input: FlowContractMap["flow.savedDefinitions.executions.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.savedDefinitions.executions.list"]['output']>;

  /**
   * List flow saved definitions.
   *
   * Returns up to limit (default 50) scheduled Flow goal definitions the caller may see: managers
   * see every goal of the account, other members only their own. Each item carries name, goal,
   * schedule, paused/archived state, and the latest execution outcome, plus capabilities that say
   * whether the caller may manage goals. Read-only.
   *
   * Operation `flow.savedDefinitions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.savedDefinitions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.savedDefinitions.list`.
   *
   * @example Show the first 20 recurring goals
   * ```ts
   * await moreflow.flowSavedDefinitionsList({
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowSavedDefinitionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowSavedDefinitionsList(
    input?: FlowContractMap["flow.savedDefinitions.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.savedDefinitions.list"]['output']>;

  /**
   * List flow skills catalog.
   *
   * Returns the reviewed, platform-provided skill catalog that Flow agent profiles may put on their
   * skill allowlist, with each skill id, purpose, domain, and the operations it uses. Read it before
   * creating or updating an agent profile in the moreflow web app to pick valid allowlist entries.
   *
   * Operation `flow.skills.catalog.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.skills.catalog.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.skills.catalog.list`.
   *
   * @example Browse the catalog before creating an agent
   * ```ts
   * await moreflow.flowSkillsCatalogList({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowSkillsCatalogList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowSkillsCatalogList(
    input?: FlowContractMap["flow.skills.catalog.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.skills.catalog.list"]['output']>;

  /**
   * List flow skills.
   *
   * Returns the skills the account has created or captured, with status (draft, probation, active,
   * archived, retired), revision, pin state, recent usage counts, and outcome memory. Filter by
   * status to review only probation or archived skills. Also reports whether the caller may manage
   * skills.
   *
   * Operation `flow.skills.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.skills.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.skills.list`.
   *
   * @example Skills waiting in probation
   * ```ts
   * await moreflow.flowSkillsList({
   *   status: "probation"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowSkillsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowSkillsList(
    input?: FlowContractMap["flow.skills.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.skills.list"]['output']>;

  /**
   * List flow skills references.
   *
   * Returns the reference files attached to one tenant-owned Flow skill, each with storage object
   * id, file name, content type, byte size, and upload time. Fails with NOT_FOUND when the skill id
   * is unknown in the account.
   *
   * Operation `flow.skills.references.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.skills.references.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.skills.references.list`.
   *
   * @example Reference files of the onboarding skill
   * ```ts
   * await moreflow.flowSkillsReferencesList({
   *   skillId: "retainer-client-onboarding"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowSkillsReferencesList({
   *   skillId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowSkillsReferencesList(
    input: FlowContractMap["flow.skills.references.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.skills.references.list"]['output']>;

  /**
   * List flow threads.
   *
   * Returns the caller's saved Flow chat threads (pinned first) with title, pin and archive state,
   * and timestamps, plus nextCursor (always null; every saved chat up to limit is returned). userId
   * defaults to the calling user; naming another member fails with FORBIDDEN because Flow chats are
   * private to their member. Requires the account owner's Flow risk consent.
   *
   * Operation `flow.threads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("flow.threads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_AI_OWNER_RISK_CONSENT_REQUIRED`: The account owner has not yet accepted the Flow AI risk
   *   consent in the moreflow web app. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `flow.threads.list`.
   *
   * @example Recent chats for the sidebar
   * ```ts
   * await moreflow.flowThreadsList({
   *   limit: 20
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.flowThreadsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowThreadsList(
    input?: FlowContractMap["flow.threads.list"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.threads.list"]['output']>;

  /**
   * Search flow threads.
   *
   * Searches the caller's saved Flow chats by message text, ordered by lastMessageAt descending and
   * id descending. limit pages threads (1–100, default 20); pass nextCursor as cursor with the same
   * filters to continue. Every returned thread contains its complete chronological messages, all
   * matching anchors, and links, including persisted tool results and attachments. threadId reads
   * one complete thread; aroundMessageId identifies an anchor without cutting its history. Empty or
   * inaccessible searches return {items: [], nextCursor: null}. Requires active membership and the
   * account owner's Flow risk consent; this read has no side effects.
   *
   * Operation `flow.threads.search` (query, beta, contract v5).
   * Cursor-paginated: `iterate("flow.threads.search", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FLOW_AI_OWNER_RISK_CONSENT_REQUIRED`: The account owner has not accepted Flow AI risk consent.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed or belongs to another tenant, user, or search.
   *   Recovery: `flow.threads.search`.
   *
   * @example Find an earlier conversation about a proposal
   * ```ts
   * await moreflow.flowThreadsSearch({
   *   query: "Nordlicht onboarding proposal",
   *   limit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flowThreadsSearch(
    input?: FlowContractMap["flow.threads.search"]['input'],
    options?: RequestOptions
  ): Promise<FlowContractMap["flow.threads.search"]['output']>;
}

export const flowMethodEntries: ReadonlyArray<readonly [method: string, operationId: FlowOperationId]> = [
  ["flowAgentsWorkspaceFilesCreate", "flow.agents.workspace.files.create"],
  ["flowAgentsWorkspaceFilesDelete", "flow.agents.workspace.files.delete"],
  ["flowAgentsWorkspaceFilesGet", "flow.agents.workspace.files.get"],
  ["flowAgentsWorkspaceFilesList", "flow.agents.workspace.files.list"],
  ["flowAgentsWorkspaceFilesUpdate", "flow.agents.workspace.files.update"],
  ["flowApprovalsList", "flow.approvals.list"],
  ["flowBrandKitGet", "flow.brandKit.get"],
  ["flowBriefingsMyDayGet", "flow.briefings.myDay.get"],
  ["flowEventsList", "flow.events.list"],
  ["flowFindingDismissalsCreate", "flow.findingDismissals.create"],
  ["flowFindingFeedbackCreate", "flow.findingFeedback.create"],
  ["flowFindingsGet", "flow.findings.get"],
  ["flowFindingsList", "flow.findings.list"],
  ["flowFollowUpCancellationsCreate", "flow.followUpCancellations.create"],
  ["flowFollowUpsCreate", "flow.followUps.create"],
  ["flowFollowUpsList", "flow.followUps.list"],
  ["flowMemoriesCreate", "flow.memories.create"],
  ["flowMemoriesDelete", "flow.memories.delete"],
  ["flowMemoriesList", "flow.memories.list"],
  ["flowMemoriesMatchesList", "flow.memories.matches.list"],
  ["flowMemoriesSummaryGet", "flow.memories.summary.get"],
  ["flowMemoriesUpdate", "flow.memories.update"],
  ["flowMessagesList", "flow.messages.list"],
  ["flowObjectivesCapabilitiesGet", "flow.objectives.capabilities.get"],
  ["flowObjectivesGet", "flow.objectives.get"],
  ["flowObjectivesList", "flow.objectives.list"],
  ["flowPersonaGet", "flow.persona.get"],
  ["flowProposalsBoardList", "flow.proposals.board.list"],
  ["flowProposalsCommentsCreate", "flow.proposals.comments.create"],
  ["flowProposalsCreate", "flow.proposals.create"],
  ["flowProposalsGet", "flow.proposals.get"],
  ["flowQuestionsList", "flow.questions.list"],
  ["flowRunsAttentionCountGet", "flow.runs.attention.count.get"],
  ["flowRunsGet", "flow.runs.get"],
  ["flowRunsList", "flow.runs.list"],
  ["flowSavedDefinitionsExecutionsList", "flow.savedDefinitions.executions.list"],
  ["flowSavedDefinitionsList", "flow.savedDefinitions.list"],
  ["flowSkillsCatalogList", "flow.skills.catalog.list"],
  ["flowSkillsList", "flow.skills.list"],
  ["flowSkillsReferencesList", "flow.skills.references.list"],
  ["flowThreadsList", "flow.threads.list"],
  ["flowThreadsSearch", "flow.threads.search"],
];

export function createFlowModuleClient(invoker: OperationInvoker): FlowModuleClient {
  return {
    agentsWorkspaceFilesCreate(input, options) {
      return invoker.invokeOperation("flow.agents.workspace.files.create", input, options) as Promise<FlowContractMap["flow.agents.workspace.files.create"]['output']>;
    },
    agentsWorkspaceFilesDelete(input, options) {
      return invoker.invokeOperation("flow.agents.workspace.files.delete", input, options) as Promise<FlowContractMap["flow.agents.workspace.files.delete"]['output']>;
    },
    agentsWorkspaceFilesGet(input, options) {
      return invoker.invokeOperation("flow.agents.workspace.files.get", input, options) as Promise<FlowContractMap["flow.agents.workspace.files.get"]['output']>;
    },
    agentsWorkspaceFilesList(input, options) {
      return invoker.invokeOperation("flow.agents.workspace.files.list", input, options) as Promise<FlowContractMap["flow.agents.workspace.files.list"]['output']>;
    },
    agentsWorkspaceFilesUpdate(input, options) {
      return invoker.invokeOperation("flow.agents.workspace.files.update", input, options) as Promise<FlowContractMap["flow.agents.workspace.files.update"]['output']>;
    },
    approvalsList(input = {}, options) {
      return invoker.invokeOperation("flow.approvals.list", input, options) as Promise<FlowContractMap["flow.approvals.list"]['output']>;
    },
    brandKitGet(input = {}, options) {
      return invoker.invokeOperation("flow.brandKit.get", input, options) as Promise<FlowContractMap["flow.brandKit.get"]['output']>;
    },
    briefingsMyDayGet(input = {}, options) {
      return invoker.invokeOperation("flow.briefings.myDay.get", input, options) as Promise<FlowContractMap["flow.briefings.myDay.get"]['output']>;
    },
    eventsList(input, options) {
      return invoker.invokeOperation("flow.events.list", input, options) as Promise<FlowContractMap["flow.events.list"]['output']>;
    },
    findingDismissalsCreate(input, options) {
      return invoker.invokeOperation("flow.findingDismissals.create", input, options) as Promise<FlowContractMap["flow.findingDismissals.create"]['output']>;
    },
    findingFeedbackCreate(input, options) {
      return invoker.invokeOperation("flow.findingFeedback.create", input, options) as Promise<FlowContractMap["flow.findingFeedback.create"]['output']>;
    },
    findingsGet(input, options) {
      return invoker.invokeOperation("flow.findings.get", input, options) as Promise<FlowContractMap["flow.findings.get"]['output']>;
    },
    findingsList(input = {}, options) {
      return invoker.invokeOperation("flow.findings.list", input, options) as Promise<FlowContractMap["flow.findings.list"]['output']>;
    },
    followUpCancellationsCreate(input = {}, options) {
      return invoker.invokeOperation("flow.followUpCancellations.create", input, options) as Promise<FlowContractMap["flow.followUpCancellations.create"]['output']>;
    },
    followUpsCreate(input, options) {
      return invoker.invokeOperation("flow.followUps.create", input, options) as Promise<FlowContractMap["flow.followUps.create"]['output']>;
    },
    followUpsList(input = {}, options) {
      return invoker.invokeOperation("flow.followUps.list", input, options) as Promise<FlowContractMap["flow.followUps.list"]['output']>;
    },
    memoriesCreate(input, options) {
      return invoker.invokeOperation("flow.memories.create", input, options) as Promise<FlowContractMap["flow.memories.create"]['output']>;
    },
    memoriesDelete(input, options) {
      return invoker.invokeOperation("flow.memories.delete", input, options) as Promise<FlowContractMap["flow.memories.delete"]['output']>;
    },
    memoriesList(input = {}, options) {
      return invoker.invokeOperation("flow.memories.list", input, options) as Promise<FlowContractMap["flow.memories.list"]['output']>;
    },
    memoriesMatchesList(input, options) {
      return invoker.invokeOperation("flow.memories.matches.list", input, options) as Promise<FlowContractMap["flow.memories.matches.list"]['output']>;
    },
    memoriesSummaryGet(input = {}, options) {
      return invoker.invokeOperation("flow.memories.summary.get", input, options) as Promise<FlowContractMap["flow.memories.summary.get"]['output']>;
    },
    memoriesUpdate(input, options) {
      return invoker.invokeOperation("flow.memories.update", input, options) as Promise<FlowContractMap["flow.memories.update"]['output']>;
    },
    messagesList(input, options) {
      return invoker.invokeOperation("flow.messages.list", input, options) as Promise<FlowContractMap["flow.messages.list"]['output']>;
    },
    objectivesCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("flow.objectives.capabilities.get", input, options) as Promise<FlowContractMap["flow.objectives.capabilities.get"]['output']>;
    },
    objectivesGet(input, options) {
      return invoker.invokeOperation("flow.objectives.get", input, options) as Promise<FlowContractMap["flow.objectives.get"]['output']>;
    },
    objectivesList(input = {}, options) {
      return invoker.invokeOperation("flow.objectives.list", input, options) as Promise<FlowContractMap["flow.objectives.list"]['output']>;
    },
    personaGet(input = {}, options) {
      return invoker.invokeOperation("flow.persona.get", input, options) as Promise<FlowContractMap["flow.persona.get"]['output']>;
    },
    proposalsBoardList(input = {}, options) {
      return invoker.invokeOperation("flow.proposals.board.list", input, options) as Promise<FlowContractMap["flow.proposals.board.list"]['output']>;
    },
    proposalsCommentsCreate(input, options) {
      return invoker.invokeOperation("flow.proposals.comments.create", input, options) as Promise<FlowContractMap["flow.proposals.comments.create"]['output']>;
    },
    proposalsCreate(input, options) {
      return invoker.invokeOperation("flow.proposals.create", input, options) as Promise<FlowContractMap["flow.proposals.create"]['output']>;
    },
    proposalsGet(input, options) {
      return invoker.invokeOperation("flow.proposals.get", input, options) as Promise<FlowContractMap["flow.proposals.get"]['output']>;
    },
    questionsList(input, options) {
      return invoker.invokeOperation("flow.questions.list", input, options) as Promise<FlowContractMap["flow.questions.list"]['output']>;
    },
    runsAttentionCountGet(input = {}, options) {
      return invoker.invokeOperation("flow.runs.attention.count.get", input, options) as Promise<FlowContractMap["flow.runs.attention.count.get"]['output']>;
    },
    runsGet(input, options) {
      return invoker.invokeOperation("flow.runs.get", input, options) as Promise<FlowContractMap["flow.runs.get"]['output']>;
    },
    runsList(input = {}, options) {
      return invoker.invokeOperation("flow.runs.list", input, options) as Promise<FlowContractMap["flow.runs.list"]['output']>;
    },
    savedDefinitionsExecutionsList(input, options) {
      return invoker.invokeOperation("flow.savedDefinitions.executions.list", input, options) as Promise<FlowContractMap["flow.savedDefinitions.executions.list"]['output']>;
    },
    savedDefinitionsList(input = {}, options) {
      return invoker.invokeOperation("flow.savedDefinitions.list", input, options) as Promise<FlowContractMap["flow.savedDefinitions.list"]['output']>;
    },
    skillsCatalogList(input = {}, options) {
      return invoker.invokeOperation("flow.skills.catalog.list", input, options) as Promise<FlowContractMap["flow.skills.catalog.list"]['output']>;
    },
    skillsList(input = {}, options) {
      return invoker.invokeOperation("flow.skills.list", input, options) as Promise<FlowContractMap["flow.skills.list"]['output']>;
    },
    skillsReferencesList(input, options) {
      return invoker.invokeOperation("flow.skills.references.list", input, options) as Promise<FlowContractMap["flow.skills.references.list"]['output']>;
    },
    threadsList(input = {}, options) {
      return invoker.invokeOperation("flow.threads.list", input, options) as Promise<FlowContractMap["flow.threads.list"]['output']>;
    },
    threadsSearch(input = {}, options) {
      return invoker.invokeOperation("flow.threads.search", input, options) as Promise<FlowContractMap["flow.threads.search"]['output']>;
    },
  };
}
