// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, AutomationsCreateOutput, AutomationsDraftsGetOutput, AutomationsDraftsGetOutputEdges, AutomationsDraftsGetOutputNodes, AutomationsDraftsUpdateInputEdges, AutomationsDraftsUpdateInputNodes, AutomationsDraftsUpdateOutputIssues, AutomationsRunsActionExecutionsListOutputItems, AutomationsRunsCancelOutput, AutomationsRunsExternalOperationsListOutputItems, AutomationsRunsGetOutputWaits, AutomationsSimulationsCreateOutput } from '../shared-types.generated.js';

export type AutomationsContractMap = {
  "automations.create": {
    input: { name: string; description?: (string) | (null) | undefined; folderId?: (string) | (null) | undefined; triggerEvent?: string | undefined; authoringRunId?: string | undefined; } & { confirm?: true | undefined; };
    output: AutomationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.deadLetters.list": {
    input: { runId?: string | undefined; status?: ("open") | ("retrying") | ("resolved") | ("ignored") | ("expired") | undefined; cursor?: string | undefined; orderBy?: ("createdAt asc") | ("createdAt desc") | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; runId: string; nodeId: (string) | (null); status: ("open") | ("retrying") | ("resolved") | ("ignored") | ("expired"); reason: string; error: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; recovery: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); resolvedByUserId: (string) | (null); resolvedAt: (string) | (null); createdAt: string; updatedAt: string; ageMs: number; run: ({ id: string; automationId: string; liveVersionId: string; mode: ("live") | ("simulation"); status: ("queued") | ("running") | ("waiting") | ("succeeded") | ("failed") | ("cancelled") | ("dead_lettered") | ("skipped"); triggerEvent: string; sourceEventId: (string) | (null); attemptNumber: number; parentRunId: (string) | (null); workflowId: (string) | (null); }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.definitions.list": {
    input: { kind?: ("trigger") | ("action") | ("filter") | ("wait") | ("join") | ("path") | undefined; category?: string | undefined; query?: string | undefined; includeUnavailable?: boolean | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; kind: ("trigger") | ("action") | ("filter") | ("wait") | ("join") | ("path"); category: string; family: (string) | (null); availability: ("available") | ("unavailable") | ("deprecated"); label: string; description: string; configVersion: number; configSchema: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); defaultConfig: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); sampleConfig: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); outputs: Array<{ key: string; label: string; dataType: ("string") | ("email") | ("number") | ("date") | ("phone") | ("boolean") | ("url") | ("unknown"); enumValues: (Array<string>) | (null); }>; supportsExistingSimulationData: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.delete": {
    input: { automationId: string; } & { confirm?: true | undefined; };
    output: AutomationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE_TRANSITION")>;
  };
  "automations.drafts.get": {
    input: { automationId: string; };
    output: AutomationsDraftsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.drafts.update": {
    input: { automationId: string; graph: { nodes: Array<AutomationsDraftsUpdateInputNodes>; edges?: Array<AutomationsDraftsUpdateInputEdges> | undefined; }; expectedDraftUpdatedAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; automationId: string; graph: { nodes: Array<AutomationsDraftsGetOutputNodes>; edges: Array<AutomationsDraftsGetOutputEdges>; }; compiledArtifact: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; status: ("draft") | ("published") | ("retired"); updatedByUserId: (string) | (null); createdAt: string; updatedAt: string; validation: { valid: boolean; issues: Array<AutomationsDraftsUpdateOutputIssues>; validatedAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("GRAPH_LEGACY_ALIAS")>;
  };
  "automations.editor.update": {
    input: { automationId: string; name?: string | undefined; graph: { nodes: Array<AutomationsDraftsUpdateInputNodes>; edges?: Array<AutomationsDraftsUpdateInputEdges> | undefined; }; expectedDraftUpdatedAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; automation: AutomationsCreateOutput; draftVersion: AutomationsDraftsGetOutput; graph: { nodes: Array<AutomationsDraftsGetOutputNodes>; edges: Array<AutomationsDraftsGetOutputEdges>; }; validation: { valid: boolean; issues: Array<AutomationsDraftsUpdateOutputIssues>; validatedAt: string; }; capabilities: { canPublish: boolean; canEdit: boolean; canArchive: boolean; canSimulate: boolean; publishBlockers: Array<{ code: string; message: string; }>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("GRAPH_LEGACY_ALIAS")>;
  };
  "automations.emailTemplateUsage.get": {
    input: { templateId: string; limit?: number | undefined; };
    output: { id: string; inUse: boolean; automations: Array<{ id: string; name: string; status: ("draft") | ("active") | ("paused") | ("archived"); published: boolean; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.failedRuns.acknowledgement.update": {
    input: { runId: string; acknowledged: boolean; };
    output: { id: string; runId: string; automationId: string; acknowledged: boolean; previouslyAcknowledged: boolean; acknowledgedAt: (string) | (null); acknowledgedByUserId: (string) | (null); changedRunCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.failedRuns.list": {
    input: { automationId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; includeAcknowledged?: boolean | undefined; failedStartAt?: string | undefined; };
    output: { items: Array<{ runId: string; automationId: string; automationName: string; status: string; failedAt: string; failedStep: { nodeId: (string) | (null); }; error: { code: string; category: string; recoverability: ("caller_action") | ("retryable") | ("operator_action") | ("not_recoverable"); retryable: boolean; message: (string) | (null); recovery: ({ operation: string; }) | (null); }; occurrenceCount: number; firstFailedAt: string; acknowledgedAt: (string) | (null); acknowledgedByUserId: (string) | (null); canManage: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.get": {
    input: { automationId: string; };
    output: AutomationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.graphDiagnostics.get": {
    input: { graph: { nodes: Array<AutomationsDraftsUpdateInputNodes>; edges?: Array<AutomationsDraftsUpdateInputEdges> | undefined; }; };
    output: { id: string; valid: boolean; graphRevision: string; graph: { nodes: Array<AutomationsDraftsGetOutputNodes>; edges: Array<AutomationsDraftsGetOutputEdges>; }; diagnostics: Array<{ code: ("DUPLICATE_NODE_ID") | ("INVALID_EDGE") | ("CYCLE_DETECTED") | ("INVALID_TRIGGER_COUNT") | ("UNREACHABLE_NODE") | ("PLACEHOLDER_NODE") | ("UNKNOWN_NODE_DEFINITION") | ("UNAVAILABLE_ACTION_DEFINITION") | ("UNSUPPORTED_ACTION_RUNTIME") | ("INVALID_NODE_CONFIG") | ("INVALID_BRANCH_TARGET") | ("UNKNOWN_VARIABLE_REFERENCE") | ("UNREACHABLE_VARIABLE_REFERENCE") | ("VARIABLE_TYPE_MISMATCH") | ("GRAPH_NODE_LIMIT_EXCEEDED") | ("WAIT_DURATION_LIMIT_EXCEEDED") | ("AGGREGATE_WAIT_DURATION_LIMIT_EXCEEDED"); message: string; nodeId: (string) | (null); edgeId: (string) | (null); targetNodeId: (string) | (null); path: Array<string>; variableId: (string) | (null); definitionId: (string) | (null); configIssue: (string) | (null); configIssueCode: (string) | (null); configField: (string) | (null); configPath: Array<string>; expectedDataType: (("string") | ("email") | ("number") | ("date") | ("phone") | ("boolean") | ("url") | ("unknown")) | (null); actualDataType: (("string") | ("email") | ("number") | ("date") | ("phone") | ("boolean") | ("url") | ("unknown")) | (null); severity: ("error") | ("warning"); scope: ("graph") | ("node") | ("edge"); blocksSave: boolean; blocksSimulation: boolean; blocksPublish: boolean; category: string; recoverability: string; recovery: { code: string; operation: (string) | (null); nodeId: (string) | (null); edgeId: (string) | (null); targetNodeId: (string) | (null); fieldKey: (string) | (null); }; }>; summary: { errorCount: number; warningCount: number; nodeIds: Array<string>; edgeIds: Array<string>; }; validatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.graphValidation.get": {
    input: { graph: { nodes: Array<AutomationsDraftsUpdateInputNodes>; edges?: Array<AutomationsDraftsUpdateInputEdges> | undefined; }; };
    output: { valid: boolean; issues: Array<AutomationsDraftsUpdateOutputIssues>; validatedAt: string; id: string; graph: { nodes: Array<AutomationsDraftsGetOutputNodes>; edges: Array<AutomationsDraftsGetOutputEdges>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.list": {
    input: { folderId?: string | undefined; status?: ("draft") | ("active") | ("paused") | ("archived") | undefined; triggerEvent?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; folderId: (string) | (null); name: string; description: (string) | (null); triggerEvent: (string) | (null); status: ("draft") | ("active") | ("paused") | ("archived"); statusReason: (string) | (null); createdByUserId: (string) | (null); authoringRunId: (string) | (null); approvedByUserId: (string) | (null); archivedAt: (string) | (null); createdAt: string; updatedAt: string; canManage: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.pause": {
    input: { automationId: string; } & { confirm?: true | undefined; };
    output: AutomationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE_TRANSITION")>;
  };
  "automations.publications.create": {
    input: { automationId: string; expectedDraftUpdatedAt: string; triggerEvent?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; automationId: string; graph: { nodes: Array<AutomationsDraftsGetOutputNodes>; edges: Array<AutomationsDraftsGetOutputEdges>; }; compiledArtifact: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; status: ("draft") | ("published") | ("retired"); updatedByUserId: (string) | (null); createdAt: string; updatedAt: string; versionNumber: number; triggerEvent: string; publishedByUserId: (string) | (null); publishedAt: string; retiredAt: (string) | (null); automationStatus: ("draft") | ("active") | ("paused") | ("archived"); activation: { activated: boolean; state: ("draft") | ("active") | ("paused") | ("archived"); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "automations.publishedLiveVersion.get": {
    input: { automationId: string; triggerEvent?: string | undefined; };
    output: { id: string; automationId: string; graph: { nodes: Array<AutomationsDraftsGetOutputNodes>; edges: Array<AutomationsDraftsGetOutputEdges>; }; compiledArtifact: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; status: ("draft") | ("published") | ("retired"); updatedByUserId: (string) | (null); createdAt: string; updatedAt: string; versionNumber: number; triggerEvent: string; publishedByUserId: (string) | (null); publishedAt: string; retiredAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.publishReview.get": {
    input: { automationId: string; };
    output: { id: string; draftUpdatedAt: string; publishedVersionPresent: boolean; actionSummary: Array<string>; trigger: { before: (string) | (null); after: (string) | (null); }; topology: { addedNodes: Array<{ nodeId: string; kind: string; type: string; configKeys: Array<string>; }>; removedNodes: Array<{ nodeId: string; kind: string; type: string; configKeys: Array<string>; }>; changedNodes: Array<{ nodeId: string; kind: string; type: string; configKeys: Array<string>; changedConfigKeys: Array<string>; moved: boolean; }>; movedNodes: Array<{ nodeId: string; kind: string; type: string; configKeys: Array<string>; changedConfigKeys: Array<string>; moved: boolean; }>; addedEdges: Array<{ edgeId: (string) | (null); source: string; target: string; sourceHandle: (string) | (null); }>; removedEdges: Array<{ edgeId: (string) | (null); source: string; target: string; sourceHandle: (string) | (null); }>; }; runtimePolicyChanges: Array<{ nodeId: string; actionType: string; before: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); after: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); }>; activationImpact: { willActivate: boolean; currentState: string; nextState: string; }; secretHandling: { redacted: boolean; comparedByKeysOnly: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.recoveryInspection.get": {
    input: { runId: string; };
    output: { runId: string; status: string; retryable: boolean; replayable: boolean; deadLetters: Array<{ id: string; nodeId: (string) | (null); reason: string; recovery: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); }>; blockers: Array<({ code: "RUN_STATUS_NOT_RETRYABLE"; status: ("queued") | ("running") | ("waiting") | ("succeeded") | ("failed") | ("cancelled") | ("dead_lettered") | ("skipped"); category: string; recoverability: string; }) | ({ code: "UNSAFE_PROVIDER_OPERATION"; externalOperationId: string; provider: string; status: string; category: string; recoverability: string; })>; events: Array<{ id: string; type: ("trigger_received") | ("node_execution") | ("node_started") | ("node_completed") | ("wait") | ("wait_scheduled") | ("wait_completed") | ("provider_operation") | ("dead_letter") | ("run_state") | ("log"); status: string; occurredAt: (string) | (null); createdAt: (string) | (null); nodeId: (string) | (null); data: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; step: ({ nodeId: string; definitionId: (string) | (null); kind: (string) | (null); labelKey: (string) | (null); label: (string) | (null); }) | (null); summary: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); failure: ({ code: string; category: string; recoverability: string; actionType: (string) | (null); message: (string) | (null); context: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); recovery: ({ operation: (string) | (null); args: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); }) | (null); }>; audit: { operation: string; requiresOperator: boolean; }; id: string; capabilities: { canReconcile: boolean; canResolveDeadLetters: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.resume": {
    input: { automationId: string; } & { confirm?: true | undefined; };
    output: AutomationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE_TRANSITION")>;
  };
  "automations.runs.actionExecutions.list": {
    input: { runId: string; limit?: number | undefined; cursor?: string | undefined; orderBy?: ("createdAt asc") | ("createdAt desc") | undefined; };
    output: { items: Array<AutomationsRunsActionExecutionsListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.runs.cancel": {
    input: { runId: string; reason?: string | undefined; } & { confirm?: true | undefined; };
    output: AutomationsRunsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("TEMPORAL_CANCEL_FAILED")>;
  };
  "automations.runs.externalOperations.list": {
    input: { runId: string; limit?: number | undefined; cursor?: string | undefined; orderBy?: ("createdAt asc") | ("createdAt desc") | undefined; };
    output: { items: Array<AutomationsRunsExternalOperationsListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.runs.get": {
    input: { runId: string; collectionLimit?: number | undefined; };
    output: { id: string; automationId: string; liveVersionId: (string) | (null); draftVersionId: (string) | (null); status: ("queued") | ("running") | ("waiting") | ("succeeded") | ("failed") | ("cancelled") | ("dead_lettered") | ("skipped"); mode: ("live") | ("simulation"); triggerEvent: string; sourceEventId: (string) | (null); workflowId: (string) | (null); parentRunId: (string) | (null); attemptNumber: number; retryReason: (string) | (null); retryActorId: (string) | (null); triggerPayload: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; variables: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; error: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); queuedAt: string; startedAt: (string) | (null); finishedAt: (string) | (null); createdAt: string; updatedAt: string; affectedClient: (({ status: "authorized"; clientId: ApiClientId; offerId: (string) | (null); contractId: (string) | (null); }) | ({ status: ("restricted") | ("missing") | ("legacy_unlinked") | ("unavailable"); clientId: (ApiClientId) | (null); offerId: (string) | (null); contractId: (string) | (null); })) | (null); logs: Array<{ id: string; runId: string; nodeId: (string) | (null); level: ("debug") | ("info") | ("warn") | ("error"); message: string; data: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; }>; waits: Array<AutomationsRunsGetOutputWaits>; actionExecutions: Array<AutomationsRunsActionExecutionsListOutputItems>; deadLetters: Array<{ id: string; runId: string; nodeId: (string) | (null); status: ("open") | ("retrying") | ("resolved") | ("ignored") | ("expired"); reason: string; error: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; recovery: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); resolvedByUserId: (string) | (null); resolvedAt: (string) | (null); createdAt: string; updatedAt: string; }>; externalOperations: Array<AutomationsRunsExternalOperationsListOutputItems>; executionArtifact: ({ id: string; runId: string; compiledArtifact: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; graphHash: (string) | (null); createdAt: string; }) | (null); collections: { logs: { count: number; truncated: boolean; nextCursor: (string) | (null); }; waits: { count: number; truncated: boolean; nextCursor: (string) | (null); }; actionExecutions: { count: number; truncated: boolean; nextCursor: (string) | (null); }; deadLetters: { count: number; truncated: boolean; nextCursor: (string) | (null); }; externalOperations: { count: number; truncated: boolean; nextCursor: (string) | (null); }; }; capabilities: { canCancel: boolean; canRetry: boolean; canReplay: boolean; }; partial: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.runs.list": {
    input: { automationId?: string | undefined; status?: ("queued") | ("running") | ("waiting") | ("succeeded") | ("failed") | ("cancelled") | ("dead_lettered") | ("skipped") | undefined; mode?: ("live") | ("simulation") | undefined; cursor?: string | undefined; orderBy?: ("createdAt asc") | ("createdAt desc") | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; automationId: string; liveVersionId: (string) | (null); draftVersionId: (string) | (null); status: ("queued") | ("running") | ("waiting") | ("succeeded") | ("failed") | ("cancelled") | ("dead_lettered") | ("skipped"); mode: ("live") | ("simulation"); triggerEvent: string; sourceEventId: (string) | (null); workflowId: (string) | (null); parentRunId: (string) | (null); attemptNumber: number; retryReason: (string) | (null); retryActorId: (string) | (null); triggerPayload: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; variables: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; error: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); queuedAt: string; startedAt: (string) | (null); finishedAt: (string) | (null); createdAt: string; updatedAt: string; subject: (({ status: "authorized"; clientId: ApiClientId; displayName: string; }) | ({ status: ("restricted") | ("missing") | ("unavailable"); })) | (null); stoppedStep: ({ reason: ("failed") | ("waiting"); nodeId: string; definitionId: (string) | (null); kind: (string) | (null); labelKey: (string) | (null); label: (string) | (null); }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.runs.logs.list": {
    input: { runId: string; limit?: number | undefined; cursor?: string | undefined; orderBy?: ("createdAt asc") | ("createdAt desc") | undefined; };
    output: { items: Array<{ id: string; runId: string; nodeId: (string) | (null); level: ("debug") | ("info") | ("warn") | ("error"); message: string; data: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.runs.retry": {
    input: { runId: string; } & { confirm?: true | undefined; };
    output: AutomationsRunsCancelOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("TEMPORAL_START_FAILED")>;
  };
  "automations.runs.summary.get": {
    input: { automationId: string; days?: number | undefined; };
    output: { id: string; automationId: string; days: number; since: string; total: number; succeeded: number; failed: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.runs.waits.list": {
    input: { runId: string; limit?: number | undefined; cursor?: string | undefined; orderBy?: ("createdAt asc") | ("createdAt desc") | undefined; };
    output: { items: Array<AutomationsRunsGetOutputWaits>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.simulations.create": {
    input: { automationId: string; triggerEvent?: string | undefined; payload?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; sourceEventId?: string | undefined; scenarioName?: string | undefined; providerMocks?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: AutomationsSimulationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_TRIGGER_PAYLOAD")>;
  };
  "automations.simulations.status.get": {
    input: { runId: string; };
    output: AutomationsSimulationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.templates.create": {
    input: { templateId: ("new_lead_follow_up") | ("payment_failed_reminder") | ("video_share_milestone_follow_up") | ("video_share_milestone_power_dialer") | ("interactive_lead_magnet_routing") | ("webinar_replay_published_email") | ("webinar_replay_offer_follow_up") | ("webinar_replay_watch_reminder"); parameters?: { leadSource?: ("form") | ("booking") | undefined; formId?: string | undefined; } | undefined; folderId?: string | undefined; name?: string | undefined; } & { confirm?: true | undefined; };
    output: AutomationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("TEMPLATE_PARAMETER_INVALID") | ("ACCOUNT_OWNER_MISSING") | ("FORM_LOOKUP_UNAVAILABLE") | ("GRAPH_LEGACY_ALIAS")>;
  };
  "automations.templates.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: ("new_lead_follow_up") | ("payment_failed_reminder") | ("video_share_milestone_follow_up") | ("video_share_milestone_power_dialer") | ("interactive_lead_magnet_routing") | ("webinar_replay_published_email") | ("webinar_replay_offer_follow_up") | ("webinar_replay_watch_reminder"); category: ("leads") | ("payments"); title: string; description: string; titleKey: string; descriptionKey: string; triggerEvents: Array<string>; parameters: Array<{ field: ("leadSource") | ("formId"); kind: ("enum") | ("form"); required: boolean; values: Array<("form") | ("booking")>; requiredWhen: ({ key: string; equals: string; }) | (null); }>; requiredSetup: Array<"provider.email">; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "automations.update": {
    input: { automationId: string; folderId?: (string) | (null) | undefined; name?: string | undefined; description?: (string) | (null) | undefined; triggerEvent?: string | undefined; authoringRunId?: string | undefined; } & { confirm?: true | undefined; };
    output: AutomationsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "automations.versions.get": {
    input: { draftVersionId: string; };
    output: AutomationsDraftsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type AutomationsOperationId = keyof AutomationsContractMap;

export const automationsOperationIds = [
  "automations.create",
  "automations.deadLetters.list",
  "automations.definitions.list",
  "automations.delete",
  "automations.drafts.get",
  "automations.drafts.update",
  "automations.editor.update",
  "automations.emailTemplateUsage.get",
  "automations.failedRuns.acknowledgement.update",
  "automations.failedRuns.list",
  "automations.get",
  "automations.graphDiagnostics.get",
  "automations.graphValidation.get",
  "automations.list",
  "automations.pause",
  "automations.publications.create",
  "automations.publishedLiveVersion.get",
  "automations.publishReview.get",
  "automations.recoveryInspection.get",
  "automations.resume",
  "automations.runs.actionExecutions.list",
  "automations.runs.cancel",
  "automations.runs.externalOperations.list",
  "automations.runs.get",
  "automations.runs.list",
  "automations.runs.logs.list",
  "automations.runs.retry",
  "automations.runs.summary.get",
  "automations.runs.waits.list",
  "automations.simulations.create",
  "automations.simulations.status.get",
  "automations.templates.create",
  "automations.templates.list",
  "automations.update",
  "automations.versions.get",
] as const satisfies readonly AutomationsOperationId[];

export const automationsOperationMetadata: Readonly<Record<AutomationsOperationId, PublicApiOperationMetadata>> = {
  "automations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsCreate",
    contractUri: "moreflow://operations/automations.create/contract",
    outputSchemaUri: "moreflow://operations/automations.create/output-schema",
    get errors() {
      return declaredErrors("automations.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "automations.deadLetters.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsDeadLettersList",
    contractUri: "moreflow://operations/automations.deadLetters.list/contract",
    outputSchemaUri: "moreflow://operations/automations.deadLetters.list/output-schema",
    get errors() {
      return declaredErrors("automations.deadLetters.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "automations.definitions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsDefinitionsList",
    contractUri: "moreflow://operations/automations.definitions.list/contract",
    outputSchemaUri: "moreflow://operations/automations.definitions.list/output-schema",
    get errors() {
      return declaredErrors("automations.definitions.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "automations.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsDelete",
    contractUri: "moreflow://operations/automations.delete/contract",
    outputSchemaUri: "moreflow://operations/automations.delete/output-schema",
    get errors() {
      return declaredErrors("automations.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,170]);
    }
  },
  "automations.drafts.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsDraftsGet",
    contractUri: "moreflow://operations/automations.drafts.get/contract",
    outputSchemaUri: "moreflow://operations/automations.drafts.get/output-schema",
    get errors() {
      return declaredErrors("automations.drafts.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.drafts.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsDraftsUpdate",
    contractUri: "moreflow://operations/automations.drafts.update/contract",
    outputSchemaUri: "moreflow://operations/automations.drafts.update/output-schema",
    get errors() {
      return declaredErrors("automations.drafts.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,171,172]);
    }
  },
  "automations.editor.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsEditorUpdate",
    contractUri: "moreflow://operations/automations.editor.update/contract",
    outputSchemaUri: "moreflow://operations/automations.editor.update/output-schema",
    get errors() {
      return declaredErrors("automations.editor.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,171,172]);
    }
  },
  "automations.emailTemplateUsage.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsEmailTemplateUsageGet",
    contractUri: "moreflow://operations/automations.emailTemplateUsage.get/contract",
    outputSchemaUri: "moreflow://operations/automations.emailTemplateUsage.get/output-schema",
    get errors() {
      return declaredErrors("automations.emailTemplateUsage.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.failedRuns.acknowledgement.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsFailedRunsAcknowledgementUpdate",
    contractUri: "moreflow://operations/automations.failedRuns.acknowledgement.update/contract",
    outputSchemaUri: "moreflow://operations/automations.failedRuns.acknowledgement.update/output-schema",
    get errors() {
      return declaredErrors("automations.failedRuns.acknowledgement.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "automations.failedRuns.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsFailedRunsList",
    contractUri: "moreflow://operations/automations.failedRuns.list/contract",
    outputSchemaUri: "moreflow://operations/automations.failedRuns.list/output-schema",
    get errors() {
      return declaredErrors("automations.failedRuns.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "automations.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsGet",
    contractUri: "moreflow://operations/automations.get/contract",
    outputSchemaUri: "moreflow://operations/automations.get/output-schema",
    get errors() {
      return declaredErrors("automations.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.graphDiagnostics.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsGraphDiagnosticsGet",
    contractUri: "moreflow://operations/automations.graphDiagnostics.get/contract",
    outputSchemaUri: "moreflow://operations/automations.graphDiagnostics.get/output-schema",
    get errors() {
      return declaredErrors("automations.graphDiagnostics.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.graphValidation.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsGraphValidationGet",
    contractUri: "moreflow://operations/automations.graphValidation.get/contract",
    outputSchemaUri: "moreflow://operations/automations.graphValidation.get/output-schema",
    get errors() {
      return declaredErrors("automations.graphValidation.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsList",
    contractUri: "moreflow://operations/automations.list/contract",
    outputSchemaUri: "moreflow://operations/automations.list/output-schema",
    get errors() {
      return declaredErrors("automations.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "automations.pause": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsPause",
    contractUri: "moreflow://operations/automations.pause/contract",
    outputSchemaUri: "moreflow://operations/automations.pause/output-schema",
    get errors() {
      return declaredErrors("automations.pause", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,173]);
    }
  },
  "automations.publications.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsPublicationsCreate",
    contractUri: "moreflow://operations/automations.publications.create/contract",
    outputSchemaUri: "moreflow://operations/automations.publications.create/output-schema",
    get errors() {
      return declaredErrors("automations.publications.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,174]);
    }
  },
  "automations.publishedLiveVersion.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsPublishedLiveVersionGet",
    contractUri: "moreflow://operations/automations.publishedLiveVersion.get/contract",
    outputSchemaUri: "moreflow://operations/automations.publishedLiveVersion.get/output-schema",
    get errors() {
      return declaredErrors("automations.publishedLiveVersion.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.publishReview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsPublishReviewGet",
    contractUri: "moreflow://operations/automations.publishReview.get/contract",
    outputSchemaUri: "moreflow://operations/automations.publishReview.get/output-schema",
    get errors() {
      return declaredErrors("automations.publishReview.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.recoveryInspection.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsRecoveryInspectionGet",
    contractUri: "moreflow://operations/automations.recoveryInspection.get/contract",
    outputSchemaUri: "moreflow://operations/automations.recoveryInspection.get/output-schema",
    get errors() {
      return declaredErrors("automations.recoveryInspection.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.resume": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsResume",
    contractUri: "moreflow://operations/automations.resume/contract",
    outputSchemaUri: "moreflow://operations/automations.resume/output-schema",
    get errors() {
      return declaredErrors("automations.resume", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,175]);
    }
  },
  "automations.runs.actionExecutions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsRunsActionExecutionsList",
    contractUri: "moreflow://operations/automations.runs.actionExecutions.list/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.actionExecutions.list/output-schema",
    get errors() {
      return declaredErrors("automations.runs.actionExecutions.list", [22,25,16,0,2,3,4,7,8,9,10,11,176]);
    }
  },
  "automations.runs.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsRunsCancel",
    contractUri: "moreflow://operations/automations.runs.cancel/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.cancel/output-schema",
    get errors() {
      return declaredErrors("automations.runs.cancel", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,177]);
    }
  },
  "automations.runs.externalOperations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsRunsExternalOperationsList",
    contractUri: "moreflow://operations/automations.runs.externalOperations.list/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.externalOperations.list/output-schema",
    get errors() {
      return declaredErrors("automations.runs.externalOperations.list", [22,25,16,0,2,3,4,7,8,9,10,11,176]);
    }
  },
  "automations.runs.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsRunsGet",
    contractUri: "moreflow://operations/automations.runs.get/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.get/output-schema",
    get errors() {
      return declaredErrors("automations.runs.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.runs.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsRunsList",
    contractUri: "moreflow://operations/automations.runs.list/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.list/output-schema",
    get errors() {
      return declaredErrors("automations.runs.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "automations.runs.logs.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsRunsLogsList",
    contractUri: "moreflow://operations/automations.runs.logs.list/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.logs.list/output-schema",
    get errors() {
      return declaredErrors("automations.runs.logs.list", [22,25,16,0,2,3,4,7,8,9,10,11,176]);
    }
  },
  "automations.runs.retry": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsRunsRetry",
    contractUri: "moreflow://operations/automations.runs.retry/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.retry/output-schema",
    get errors() {
      return declaredErrors("automations.runs.retry", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,178]);
    }
  },
  "automations.runs.summary.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsRunsSummaryGet",
    contractUri: "moreflow://operations/automations.runs.summary.get/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.summary.get/output-schema",
    get errors() {
      return declaredErrors("automations.runs.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.runs.waits.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsRunsWaitsList",
    contractUri: "moreflow://operations/automations.runs.waits.list/contract",
    outputSchemaUri: "moreflow://operations/automations.runs.waits.list/output-schema",
    get errors() {
      return declaredErrors("automations.runs.waits.list", [22,25,16,0,2,3,4,7,8,9,10,11,176]);
    }
  },
  "automations.simulations.create": {
    kind: "job",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsSimulationsCreate",
    contractUri: "moreflow://operations/automations.simulations.create/contract",
    outputSchemaUri: "moreflow://operations/automations.simulations.create/output-schema",
    get errors() {
      return declaredErrors("automations.simulations.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,179]);
    }
  },
  "automations.simulations.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsSimulationsStatusGet",
    contractUri: "moreflow://operations/automations.simulations.status.get/contract",
    outputSchemaUri: "moreflow://operations/automations.simulations.status.get/output-schema",
    get errors() {
      return declaredErrors("automations.simulations.status.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "automations.templates.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsTemplatesCreate",
    contractUri: "moreflow://operations/automations.templates.create/contract",
    outputSchemaUri: "moreflow://operations/automations.templates.create/output-schema",
    get errors() {
      return declaredErrors("automations.templates.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,180,181,182,183]);
    }
  },
  "automations.templates.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 5,
    idempotencyRequired: false,
    cursor: true,
    method: "automationsTemplatesList",
    contractUri: "moreflow://operations/automations.templates.list/contract",
    outputSchemaUri: "moreflow://operations/automations.templates.list/output-schema",
    get errors() {
      return declaredErrors("automations.templates.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "automations.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "automationsUpdate",
    contractUri: "moreflow://operations/automations.update/contract",
    outputSchemaUri: "moreflow://operations/automations.update/output-schema",
    get errors() {
      return declaredErrors("automations.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "automations.versions.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "automationsVersionsGet",
    contractUri: "moreflow://operations/automations.versions.get/contract",
    outputSchemaUri: "moreflow://operations/automations.versions.get/output-schema",
    get errors() {
      return declaredErrors("automations.versions.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.automations` and `createAutomationsClient()`: methods named without the `automations` prefix. */
export interface AutomationsModuleClient {
  /**
   * Create automation.
   *
   * Creates a new automation in draft status with the given name, optional description, folderId,
   * and triggerEvent. Only metadata is created here; use automations.drafts.update or
   * automations.editor.update to save the graph and automations.publications.create to publish it.
   * Returns the stored automation record.
   *
   * Operation `automations.create` (mutation, beta, contract v2).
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
   * @example Create a welcome automation
   * ```ts
   * await moreflow.automations.create({
   *   name: "Welcome sequence for new leads",
   *   description: "Sends the onboarding email when the \"Neukunde\" tag is added.",
   *   triggerEvent: "tag_added",
   *   folderId: "b1d6e3f2-8c4a-4e7b-a9d0-3c5f6e7a8b9c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: AutomationsContractMap["automations.create"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.create"]['output']>;

  /**
   * List automations dead letters.
   *
   * Returns automation steps that exhausted their retries and landed in the dead-letter queue, each
   * joined with its run and automation context so the failure can be triaged. Filter by runId or
   * status (open, retrying, resolved, ignored, expired); results are cursor-paginated, newest first
   * by default, up to 100 per page.
   *
   * Operation `automations.deadLetters.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.deadLetters.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.deadLetters.list`.
   *
   * @example Open dead letters awaiting triage
   * ```ts
   * await moreflow.automations.deadLettersList({
   *   status: "open",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  deadLettersList(
    input?: AutomationsContractMap["automations.deadLetters.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.deadLetters.list"]['output']>;

  /**
   * List automations definitions.
   *
   * Returns the canonical catalog of automation triggers, actions, and logic nodes (filter, path,
   * wait, join), each with its definition id, kind, category, configSchema (JSON Schema for
   * node.config), defaultConfig, sampleConfig, and typed outputs. Use it before authoring or editing
   * an automation graph so every node uses valid definitionId and config keys. Filter by kind,
   * category, or query; results are cursor-paginated.
   *
   * Operation `automations.definitions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.definitions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.definitions.list`.
   *
   * @example List trigger definitions
   * ```ts
   * await moreflow.automations.definitionsList({
   *   kind: "trigger",
   *   limit: 25
   * });
   * ```
   *
   * @example Search email actions
   * ```ts
   * await moreflow.automations.definitionsList({
   *   kind: "action",
   *   query: "email",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  definitionsList(
    input?: AutomationsContractMap["automations.definitions.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.definitions.list"]['output']>;

  /**
   * Delete automation.
   *
   * Deletes a draft, active, or paused automation: it is archived, hidden and never runs again; its
   * run history stays readable. Deletion cannot be undone, so confirm with the user first. Calling
   * it when the automation already has the target status succeeds without a state change. Over the
   * public API and MCP the call needs an Idempotency-Key header (over MCP, the MCP write tool
   * idempotencyKey argument); a retry with the same key and body replays the stored result. The
   * account comes from the credential. Requires an account owner or admin (see canManage on
   * automations.list); other members get FORBIDDEN before any change.
   *
   * Operation `automations.delete` (mutation, stable, contract v1).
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
   * - `INVALID_STATE_TRANSITION`: The automation is already archived. Recovery: `automations.get`.
   *
   * @example Delete an automation
   * ```ts
   * await moreflow.automations.delete({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  delete(
    input: AutomationsContractMap["automations.delete"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.delete"]['output']>;

  /**
   * Get automations draft.
   *
   * Returns the latest draft version of the automation together with its canonical graph (nodes and
   * edges) and updatedAt, which callers should pass back as expectedDraftUpdatedAt when saving.
   * Returns null when the automation has no draft yet.
   *
   * Operation `automations.drafts.get` (query, beta, contract v2).
   *
   * @example Load the draft before editing
   * ```ts
   * await moreflow.automations.draftsGet({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  draftsGet(
    input: AutomationsContractMap["automations.drafts.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.drafts.get"]['output']>;

  /**
   * Update automations draft.
   *
   * Normalizes the given canonical graph (nodes with kind trigger/action/condition and definitionId,
   * plus edges), compiles it, and stores it as the current draft version of the automation. Pass
   * expectedDraftUpdatedAt from the last read to detect concurrent edits as a CONFLICT. The live
   * published version is unaffected until the draft is published. Returns the draft version record
   * with the normalized graph and validation result.
   *
   * Operation `automations.drafts.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: expectedDraftUpdatedAt does not match the current draft updatedAt. Recovery:
   *   `automations.drafts.get`.
   * - `GRAPH_LEGACY_ALIAS`: The submitted graph uses noncanonical field aliases. Recovery:
   *   `automations.drafts.update`.
   *
   * @example Save a trigger-plus-email graph
   * ```ts
   * await moreflow.automations.draftsUpdate({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a",
   *   graph: {
   *     nodes: [
   *       {
   *         id: "trigger",
   *         type: "trigger",
   *         kind: "trigger",
   *         definitionId: "tag_added",
   *         config: {},
   *         next: [
   *           "send-email"
   *         ]
   *       },
   *       {
   *         id: "send-email",
   *         type: "action",
   *         kind: "action",
   *         definitionId: "send_email",
   *         config: {
   *           template_id: "2f7c9e1a-3b4d-4c5e-8f6a-7b8c9d0e1f2a"
   *         },
   *         next: []
   *       }
   *     ],
   *     edges: [
   *       {
   *         id: "trigger-send-email",
   *         source: "trigger",
   *         target: "send-email"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  draftsUpdate(
    input: AutomationsContractMap["automations.drafts.update"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.drafts.update"]['output']>;

  /**
   * Update automations editor.
   *
   * Updates the automation name (when given) and stores a new draft version of the canonical graph
   * in one call, compiling and validating the graph on the way. Pass expectedDraftUpdatedAt from the
   * last read to get a CONFLICT instead of overwriting a newer draft. Only the draft changes; the
   * published version keeps running until the draft is published. Returns the new draft version, the
   * normalized graph, and validation issues.
   *
   * Operation `automations.editor.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: expectedDraftUpdatedAt does not match the current draft updatedAt. Recovery:
   *   `automations.drafts.get`.
   * - `GRAPH_LEGACY_ALIAS`: The submitted graph uses noncanonical field aliases. Recovery:
   *   `automations.editor.update`.
   *
   * @example Rename and save a two-node draft
   * ```ts
   * await moreflow.automations.editorUpdate({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a",
   *   name: "Welcome sequence for new leads",
   *   graph: {
   *     nodes: [
   *       {
   *         id: "trigger",
   *         type: "trigger",
   *         kind: "trigger",
   *         definitionId: "tag_added",
   *         config: {},
   *         next: [
   *           "send-email"
   *         ]
   *       },
   *       {
   *         id: "send-email",
   *         type: "action",
   *         kind: "action",
   *         definitionId: "send_email",
   *         config: {
   *           template_id: "2f7c9e1a-3b4d-4c5e-8f6a-7b8c9d0e1f2a"
   *         },
   *         next: []
   *       }
   *     ],
   *     edges: [
   *       {
   *         id: "trigger-send-email",
   *         source: "trigger",
   *         target: "send-email"
   *       }
   *     ]
   *   },
   *   expectedDraftUpdatedAt: "2026-09-14T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  editorUpdate(
    input: AutomationsContractMap["automations.editor.update"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.editor.update"]['output']>;

  /**
   * Get automations email template usage.
   *
   * Scans draft and published automation graphs of the account for send-email nodes that use
   * templateId and returns the matching automations plus an isInUse flag. Check it before deleting
   * or heavily rewriting an email template so live automations do not break.
   *
   * Operation `automations.emailTemplateUsage.get` (query, beta, contract v2).
   *
   * @example Where is this template used
   * ```ts
   * await moreflow.automations.emailTemplateUsageGet({
   *   templateId: "2f7c9e1a-3b4d-4c5e-8f6a-7b8c9d0e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailTemplateUsageGet(
    input: AutomationsContractMap["automations.emailTemplateUsage.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.emailTemplateUsage.get"]['output']>;

  /**
   * Update automations failed runs acknowledgement.
   *
   * With acknowledged true, marks a failed or dead-lettered run, and every earlier failed run of the
   * same broken step (same automation, error code and failed step), as handled by the caller,
   * recording who and when. Pass the runId of an automations.failedRuns.list item to close that
   * item; the list then hides it unless includeAcknowledged is true. With acknowledged false, clears
   * that acknowledgement so the step is listed again. Changes no run status and starts nothing: use
   * automations.runs.retry to run a failure again instead. Idempotent by state: repeating a call
   * changes nothing, keeps the original actor and time, and reports changedRunCount 0.
   * previouslyAcknowledged is the run's state before the call; calling again with acknowledged set
   * to it undoes the call. A later failure of the step, or a re-run of an acknowledged run, lists
   * the step again. Fails with NOT_FOUND for an unknown run and INVALID_STATE for a run that is not
   * failed or dead-lettered. The account comes from the credential. Requires an account owner or
   * admin (canManage on automations.failedRuns.list); other members get FORBIDDEN.
   *
   * Operation `automations.failedRuns.acknowledgement.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Acknowledge a broken step from the failure list
   * ```ts
   * await moreflow.automations.failedRunsAcknowledgementUpdate({
   *   runId: "7c1e4b2a-9d3f-4e6a-8b5c-2f0d1a3e4b6c",
   *   acknowledged: true
   * });
   * ```
   *
   * @example Reopen an acknowledged broken step
   * ```ts
   * await moreflow.automations.failedRunsAcknowledgementUpdate({
   *   runId: "7c1e4b2a-9d3f-4e6a-8b5c-2f0d1a3e4b6c",
   *   acknowledged: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  failedRunsAcknowledgementUpdate(
    input: AutomationsContractMap["automations.failedRuns.acknowledgement.update"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.failedRuns.acknowledgement.update"]['output']>;

  /**
   * List automations failed runs.
   *
   * Returns a page of broken automation steps of the account, newest failure first. Failed and
   * dead-lettered runs of the same automation with the same error code at the same failed step are
   * one item, so a step that keeps failing is listed once. A failed run that was retried or replayed
   * is resolved by that attempt and is not listed; when the attempt fails too, it is the newest
   * failure of its step. Each item describes the newest failed run of its step: runId, automationId,
   * automationName (empty when the automation record is missing), status (failed or dead_lettered),
   * failedAt, failedStep.nodeId, and a readable error with code, category, recoverability,
   * retryable, message, and an optional recovery operation. occurrenceCount counts the open failed
   * runs of the step and firstFailedAt is when the oldest of them failed. A step whose failures are
   * all acknowledged in the moreflow web app is hidden unless includeAcknowledged is true; then
   * acknowledgedAt and acknowledgedByUserId say who closed it and when, and both are null on open
   * steps. A new failure of an acknowledged step lists it again. Filter by automationId, and pass
   * failedStartAt (ISO date-time, for example 30 days ago) to list only steps whose newest open
   * failure is at or after it, so long-abandoned failures stay out of a work queue. limit sets the
   * page size (default 25, max 100). nextCursor is null on the last page; otherwise pass it back as
   * cursor to fetch the next page. Each item carries canManage: whether the caller may retry the run
   * or acknowledge its failed step in the moreflow web app. The account comes from the credential.
   * Requires account membership. Read-only.
   *
   * Operation `automations.failedRuns.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("automations.failedRuns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.failedRuns.list`.
   *
   * @example Recent failures across the account
   * ```ts
   * await moreflow.automations.failedRunsList({
   *   limit: 25
   * });
   * ```
   *
   * @example Open failures of the last 30 days
   * ```ts
   * await moreflow.automations.failedRunsList({
   *   failedStartAt: "2026-10-03T00:00:00.000Z",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  failedRunsList(
    input?: AutomationsContractMap["automations.failedRuns.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.failedRuns.list"]['output']>;

  /**
   * Get automation.
   *
   * Returns the automation record for automationId: id, name, description, folderId, triggerEvent,
   * status (draft, active, paused, archived), statusReason for a paused automation, and createdAt,
   * updatedAt, archivedAt timestamps. It does not include the graph or run history: view the graph
   * in the moreflow web app editor, and fetch runs with automations.runs.list. Requires account
   * membership. Fails with NOT_FOUND when the automation is not in the account; recover with
   * automations.list to find valid ids. Read-only.
   *
   * Operation `automations.get` (query, stable, contract v1).
   *
   * @example Read one automation
   * ```ts
   * await moreflow.automations.get({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: AutomationsContractMap["automations.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.get"]['output']>;

  /**
   * Get automations graph diagnostics.
   *
   * Analyzes a graph draft and returns diagnostics keyed by node and edge id, each with a severity,
   * a message, and a hint describing which edit resolves it. Use it after
   * automations.graphValidation.get to explain problems to a user or to drive
   * automations.graph.editor.apply. Read-only.
   *
   * Operation `automations.graphDiagnostics.get` (query, beta, contract v2).
   *
   * @example Diagnose a draft with an action lacking its template config
   * ```ts
   * await moreflow.automations.graphDiagnosticsGet({
   *   graph: {
   *     nodes: [
   *       {
   *         id: "trigger-1",
   *         type: "trigger",
   *         kind: "trigger",
   *         definitionId: "client.created",
   *         position: {
   *           x: 0,
   *           y: 0
   *         },
   *         next: [
   *           "action-1"
   *         ]
   *       },
   *       {
   *         id: "action-1",
   *         type: "action",
   *         kind: "action",
   *         definitionId: "email.send",
   *         position: {
   *           x: 320,
   *           y: 0
   *         }
   *       }
   *     ],
   *     edges: [
   *       {
   *         id: "edge-1",
   *         source: "trigger-1",
   *         target: "action-1"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  graphDiagnosticsGet(
    input: AutomationsContractMap["automations.graphDiagnostics.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.graphDiagnostics.get"]['output']>;

  /**
   * Get automations graph validation.
   *
   * Runs the canonical graph normalization over a draft of nodes and edges and reports whether it is
   * saveable. Returns the normalized graph plus structured validation issues (missing trigger,
   * dangling edges, unknown definition ids) so a client can fix the draft before calling the save
   * operation. Read-only; nothing is persisted.
   *
   * Operation `automations.graphValidation.get` (query, beta, contract v2).
   *
   * @example Validate a two-node trigger-to-action draft
   * ```ts
   * await moreflow.automations.graphValidationGet({
   *   graph: {
   *     nodes: [
   *       {
   *         id: "trigger-1",
   *         type: "trigger",
   *         kind: "trigger",
   *         definitionId: "client.created",
   *         position: {
   *           x: 0,
   *           y: 0
   *         },
   *         next: [
   *           "action-1"
   *         ]
   *       },
   *       {
   *         id: "action-1",
   *         type: "action",
   *         kind: "action",
   *         definitionId: "email.send",
   *         config: {
   *           templateId: "welcome-sequence-1"
   *         },
   *         position: {
   *           x: 320,
   *           y: 0
   *         }
   *       }
   *     ],
   *     edges: [
   *       {
   *         id: "edge-1",
   *         source: "trigger-1",
   *         target: "action-1"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  graphValidationGet(
    input: AutomationsContractMap["automations.graphValidation.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.graphValidation.get"]['output']>;

  /**
   * List automations.
   *
   * Returns one page of automation records for the account, newest created first, as { items,
   * nextCursor }. Filter by folderId, status (draft, active, paused, archived), or triggerEvent;
   * omit filters to list all. limit sets the page size (default 100, max 100). nextCursor is null on
   * the last page; otherwise pass it back as cursor to fetch the next page. Each item has id, name,
   * folderId, triggerEvent, status, statusReason, and timestamps, plus canManage, which says whether
   * the caller may pause, resume, or archive it (automations.pause, automations.resume,
   * automations.delete). Graphs are not included: use automations.get for one record or view its
   * graph in the moreflow web app editor. The account comes from the credential; a caller outside
   * the account gets FORBIDDEN. Read-only.
   *
   * Operation `automations.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("automations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.list`.
   *
   * @example Active automations on tag_added
   * ```ts
   * await moreflow.automations.list({
   *   status: "active",
   *   triggerEvent: "tag_added",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: AutomationsContractMap["automations.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.list"]['output']>;

  /**
   * Pause automation.
   *
   * Pauses a draft or active automation: no new runs start and the graph is kept. Resume it with
   * automations.resume. An archived automation fails with INVALID_STATE_TRANSITION. Calling it when
   * the automation already has the target status succeeds without a state change. Over the public
   * API and MCP the call needs an Idempotency-Key header (over MCP, the MCP write tool
   * idempotencyKey argument); a retry with the same key and body replays the stored result. The
   * account comes from the credential. Requires an account owner or admin (see canManage on
   * automations.list); other members get FORBIDDEN before any change.
   *
   * Operation `automations.pause` (mutation, stable, contract v1).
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
   * - `INVALID_STATE_TRANSITION`: The automation is archived; only a draft or active automation can be
   *   paused. Recovery: `automations.get`.
   *
   * @example Pause an automation
   * ```ts
   * await moreflow.automations.pause({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  pause(
    input: AutomationsContractMap["automations.pause"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.pause"]['output']>;

  /**
   * Create automations publication.
   *
   * Compiles the draft into a new live version, activates it for its trigger event, and returns the
   * lifecycle state. expectedDraftUpdatedAt must equal the draft's current updatedAt (from
   * automations.publishReview.get) so a stale review cannot publish unseen edits; a mismatch fails
   * with a conflict. Publishing is irreversible and always requires confirmation; the previous live
   * version stays in history but the new one runs immediately.
   *
   * Operation `automations.publications.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: expectedDraftUpdatedAt does not match the current draft updatedAt. Recovery:
   *   `automations.publishReview.get`.
   *
   * @example Publish after a successful review
   * ```ts
   * await moreflow.automations.publicationsCreate({
   *   automationId: "9d3e5f7a-1b2c-4d4e-9f6a-7b8c9d0e1f2a",
   *   expectedDraftUpdatedAt: "2026-09-14T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicationsCreate(
    input: AutomationsContractMap["automations.publications.create"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.publications.create"]['output']>;

  /**
   * Get automations published live version.
   *
   * Returns the currently published live version of an automation: its compiled graph, trigger
   * event, and version metadata. Pass triggerEvent to select the live version for a specific trigger
   * when the automation has several. Fails with NOT_FOUND when the automation does not exist or
   * nothing is published.
   *
   * Operation `automations.publishedLiveVersion.get` (query, beta, contract v2).
   *
   * @example Inspect what is running in production
   * ```ts
   * await moreflow.automations.publishedLiveVersionGet({
   *   automationId: "9d3e5f7a-1b2c-4d4e-9f6a-7b8c9d0e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publishedLiveVersionGet(
    input: AutomationsContractMap["automations.publishedLiveVersion.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.publishedLiveVersion.get"]['output']>;

  /**
   * Get automations publish review.
   *
   * Loads the automation, its draft, and the published live version and returns a publish review:
   * the draft's updatedAt (needed as expectedDraftUpdatedAt for automations.publications.create), an
   * action summary, the trigger and step differences, and the resulting lifecycle status. Fails with
   * NOT_FOUND when the automation or its draft does not exist.
   *
   * Operation `automations.publishReview.get` (query, beta, contract v2).
   *
   * @example Review before going live
   * ```ts
   * await moreflow.automations.publishReviewGet({
   *   automationId: "9d3e5f7a-1b2c-4d4e-9f6a-7b8c9d0e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publishReviewGet(
    input: AutomationsContractMap["automations.publishReview.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.publishReview.get"]['output']>;

  /**
   * Get automations recovery inspection.
   *
   * Loads the run identified by runId together with its idempotency and external-effect state and
   * reports whether a safe replay is possible. Returns the run detail plus a recovery assessment
   * listing blockers (ambiguous external operations, non-retryable status, missing live version).
   * capabilities.canReconcile and capabilities.canResolveDeadLetters say whether the caller may
   * reconcile ambiguous external operations or resolve open dead letters; both are false for members
   * who are not owners or admins. Read-only; call automations.runs.retry to act on a retryable run.
   *
   * Operation `automations.recoveryInspection.get` (query, beta, contract v2).
   *
   * @example Check a dead-lettered run before replaying it
   * ```ts
   * await moreflow.automations.recoveryInspectionGet({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  recoveryInspectionGet(
    input: AutomationsContractMap["automations.recoveryInspection.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.recoveryInspection.get"]['output']>;

  /**
   * Resume automation.
   *
   * Resumes a paused (or activates a draft) automation so new runs start again. The automation must
   * have a published live version (publish it with automations.publish first); an unpublished or
   * archived automation fails with INVALID_STATE_TRANSITION. Calling it when the automation already
   * has the target status succeeds without a state change. Over the public API and MCP the call
   * needs an Idempotency-Key header (over MCP, the MCP write tool idempotencyKey argument); a retry
   * with the same key and body replays the stored result. The account comes from the credential.
   * Requires an account owner or admin (see canManage on automations.list); other members get
   * FORBIDDEN before any change.
   *
   * Operation `automations.resume` (mutation, stable, contract v1).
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
   * - `INVALID_STATE_TRANSITION`: The automation is archived; only a draft or paused automation can be
   *   activated. Recovery: `automations.get`.
   *
   * @example Activate or resume an automation
   * ```ts
   * await moreflow.automations.resume({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  resume(
    input: AutomationsContractMap["automations.resume"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.resume"]['output']>;

  /**
   * List automations runs action executions.
   *
   * Returns a page of action execution records for the run identified by runId, each with node id,
   * action definition, attempt number, status, duration, and error summary. Ascending by default;
   * pass cursor to continue. Read-only.
   *
   * Operation `automations.runs.actionExecutions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.runs.actionExecutions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.actionExecutions.list`.
   *
   * @example Find which action attempt failed
   * ```ts
   * await moreflow.automations.runsActionExecutionsList({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsActionExecutionsList(
    input: AutomationsContractMap["automations.runs.actionExecutions.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.actionExecutions.list"]['output']>;

  /**
   * Cancel automations run.
   *
   * Cancels a queued, running, waiting, or retry-scheduled automation run for the active account,
   * stops its active Temporal workflow if present, cancels any pending scheduled waits, and appends
   * an audit log entry. Returns the cancelled run resource (or the existing run if already
   * cancelled). Requires an Idempotency-Key header for safe retries and owner or admin access when
   * called on behalf of a user.
   *
   * Operation `automations.runs.cancel` (mutation, beta, contract v2).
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
   * - `TEMPORAL_CANCEL_FAILED`: The Temporal workflow cancellation request fails. Recovery:
   *   `automations.runs.list`.
   *
   * @example Cancel a waiting automation run
   * ```ts
   * await moreflow.automations.runsCancel({
   *   runId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a",
   *   reason: "Operator stop"
   * });
   * ```
   *
   * @example Typical request
   * ```ts
   * await moreflow.automations.runsCancel({
   *   runId: "a1b2c3d4-e5f6-4a7b-8c9d-000000000074",
   *   reason: "Updated coaching workflow configuration."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsCancel(
    input: AutomationsContractMap["automations.runs.cancel"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.cancel"]['output']>;

  /**
   * List automations runs external operations.
   *
   * Returns a page of external operation records (provider, operation id, idempotency key, outcome,
   * ambiguity flag) that the run identified by runId triggered against third-party systems. Use it
   * to judge replay safety before retrying with automations.runs.retry. Ascending by default; pass
   * cursor to continue. Read-only.
   *
   * Operation `automations.runs.externalOperations.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.runs.externalOperations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.externalOperations.list`.
   *
   * @example Review external side effects before replaying a run
   * ```ts
   * await moreflow.automations.runsExternalOperationsList({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsExternalOperationsList(
    input: AutomationsContractMap["automations.runs.externalOperations.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.externalOperations.list"]['output']>;

  /**
   * Get automations run.
   *
   * Returns one run (runId) with its trigger payload, variables, error, recent logs, waits, action
   * executions, dead letters, and external operations. Each collection is capped by collectionLimit
   * (default 50, max 100); collections gives count and truncated per collection (true when more
   * entries exist than returned), and partial is true when the detail is incomplete. affectedClient
   * links to the client the run touched, when there is one. capabilities holds canCancel, canRetry,
   * and canReplay, computed server-side for the caller; all three are false for members who are not
   * owners or admins (run cancellation and retry actions are available in the moreflow web app).
   * Fails with NOT_FOUND when the run is not in the account. Requires account membership. Read-only.
   *
   * Operation `automations.runs.get` (query, stable, contract v1).
   *
   * @example Open a run with the 25 most recent entries per collection
   * ```ts
   * await moreflow.automations.runsGet({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   collectionLimit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsGet(
    input: AutomationsContractMap["automations.runs.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.get"]['output']>;

  /**
   * List automations runs.
   *
   * Returns a keyset-paginated page of automation runs of the account, newest first by default
   * (orderBy createdAt desc or createdAt asc), as { items, nextCursor }. Each item is a run record
   * (status, mode, attemptNumber, timestamps, error, triggerPayload, variables) without its logs,
   * waits, or action executions; fetch those with automations.runs.get. Each item also carries
   * subject, the client the run is about (clientId and displayName when the caller may see it, else
   * a restricted, missing, or unavailable status; null when the trigger names no client), and
   * stoppedStep, the step a failed or waiting run stopped at (reason, nodeId, step type, and name;
   * null otherwise). Filter by automationId, status (queued, running, waiting, succeeded, failed,
   * cancelled, dead_lettered, skipped), and mode (live or simulation, the editor test runs). limit
   * sets the page size (default 50, max 100). nextCursor is null on the last page; otherwise pass it
   * back as cursor. The account comes from the credential. Requires account membership. Read-only.
   *
   * Operation `automations.runs.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("automations.runs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.list`.
   *
   * @example Show the latest failed runs of one automation
   * ```ts
   * await moreflow.automations.runsList({
   *   automationId: "e2b7c9d4-5a1f-4e8b-9c3d-7f6a2b1e0d59",
   *   status: "failed",
   *   limit: 20
   * });
   * ```
   *
   * @example Show the test runs of one automation
   * ```ts
   * await moreflow.automations.runsList({
   *   automationId: "e2b7c9d4-5a1f-4e8b-9c3d-7f6a2b1e0d59",
   *   mode: "simulation"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsList(
    input?: AutomationsContractMap["automations.runs.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.list"]['output']>;

  /**
   * List automations runs logs.
   *
   * Returns a page of log entries (level, message, node id, timestamp) recorded while the run
   * identified by runId executed, ascending by default. Pass cursor from the previous page to
   * continue and order to reverse. Read-only; fails with NOT_FOUND when the run does not belong to
   * the account.
   *
   * Operation `automations.runs.logs.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.runs.logs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.logs.list`.
   *
   * @example Read the logs of a failed run
   * ```ts
   * await moreflow.automations.runsLogsList({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsLogsList(
    input: AutomationsContractMap["automations.runs.logs.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.logs.list"]['output']>;

  /**
   * Retry automations run.
   *
   * Starts a fresh retry attempt for a failed automation run after verifying replay safety against
   * its external operation history. Fails with INVALID_STATE and blocker details when the run is not
   * safely replayable; inspect blockers first with automations.recoveryInspection.get. Requires an
   * Idempotency-Key header for safe retries and owner or admin access when called on behalf of a
   * user.
   *
   * Operation `automations.runs.retry` (mutation, beta, contract v2).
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
   * - `TEMPORAL_START_FAILED`: The Temporal workflow fails to start for the retry attempt. Recovery:
   *   `automations.recoveryInspection.get`.
   *
   * @example Retry a failed automation run
   * ```ts
   * await moreflow.automations.runsRetry({
   *   runId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @example Typical request
   * ```ts
   * await moreflow.automations.runsRetry({
   *   runId: "a1b2c3d4-e5f6-4a7b-8c9d-000000000086"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsRetry(
    input: AutomationsContractMap["automations.runs.retry"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.retry"]['output']>;

  /**
   * Get automations runs summary.
   *
   * Returns how many live runs of the automation identified by automationId were created in the last
   * `days` days (default 30, max 90) and how many of them succeeded and failed (failed or
   * dead_lettered), as { id, automationId, days, since, total, succeeded, failed }. Test
   * (simulation) runs are not counted, and runs still queued, running or waiting count only in
   * total. List the runs themselves with automations.runs.list. Fails with NOT_FOUND when the
   * automation is not in the account; recover with automations.list. The account comes from the
   * credential. Requires account membership. Read-only.
   *
   * Operation `automations.runs.summary.get` (query, stable, contract v1).
   *
   * @example How did this automation run in the last 30 days?
   * ```ts
   * await moreflow.automations.runsSummaryGet({
   *   automationId: "e2b7c9d4-5a1f-4e8b-9c3d-7f6a2b1e0d59"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsSummaryGet(
    input: AutomationsContractMap["automations.runs.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.summary.get"]['output']>;

  /**
   * List automations runs waits.
   *
   * Returns a page of wait records for the run identified by runId, each with its node, wait kind,
   * scheduled resume time, and state (pending, resumed, cancelled). Ascending by default; pass
   * cursor to continue. Read-only.
   *
   * Operation `automations.runs.waits.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.runs.waits.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.waits.list`.
   *
   * @example See what a waiting run is blocked on
   * ```ts
   * await moreflow.automations.runsWaitsList({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  runsWaitsList(
    input: AutomationsContractMap["automations.runs.waits.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.waits.list"]['output']>;

  /**
   * Create automations simulation.
   *
   * Builds a deterministic scenario for the current draft of the automation from the given trigger
   * event, payload, and provider mocks, persists a simulation run, and starts the Temporal workflow
   * that steps through it without calling real providers. Returns the standard job resource for the
   * run (status queued|running|succeeded|failed|cancelled, runStatus with the automation run
   * status); poll automations.simulations.status.get until it finishes.
   *
   * Operation `automations.simulations.create` (job, beta, contract v2).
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
   * - `INVALID_TRIGGER_PAYLOAD`: The simulation payload does not match the automation trigger
   *   definition. Recovery: `automations.simulations.create`.
   *
   * @example Simulate a status-change automation for one client
   * ```ts
   * await moreflow.automations.simulationsCreate({
   *   automationId: "9e2d7a4c-1b5f-4c8e-a3d6-7f0b2c9e4d1a",
   *   triggerEvent: "client_status_changed",
   *   payload: {
   *     clientId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c",
   *     status: "customer"
   *   },
   *   scenarioName: "New customer welcome sequence"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  simulationsCreate(
    input: AutomationsContractMap["automations.simulations.create"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.simulations.create"]['output']>;

  /**
   * Get automations simulations status.
   *
   * Reads one simulation run by id and returns it as the same job resource
   * automations.simulations.create returns: job status, runStatus, and created, started, completed,
   * and updated timestamps. Use it to poll a run created by automations.simulations.create; runs
   * that are not simulations are reported as not found.
   *
   * Operation `automations.simulations.status.get` (query, beta, contract v2).
   *
   * @example Poll a running simulation
   * ```ts
   * await moreflow.automations.simulationsStatusGet({
   *   runId: "c3a9f1e7-5d2b-4a6c-8e4f-1b7d9c0a2e5f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  simulationsStatusGet(
    input: AutomationsContractMap["automations.simulations.status.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.simulations.status.get"]['output']>;

  /**
   * Create automations template.
   *
   * Creates an automation in draft status from a starter template id returned by
   * automations.templates.list, with the template parameters it lists as required.
   * new_lead_follow_up needs parameters.leadSource: "form" (a public form submission, which also
   * needs parameters.formId of one of the account forms from forms.list) or "booking" (a booked
   * meeting); it creates a follow-up task for the new lead and sends the lead a welcome email.
   * payment_failed_reminder notifies the account owner (resolved to the owner user at create time)
   * and emails the client a link to the client portal to update the payment method.
   * interactive_lead_magnet_routing needs parameters.formId of a scorecard or calculator form whose
   * hidden computed fields use the keys score, result_tier, and result_summary; it emails the lead
   * their result (trigger.form_field.*), queues result_tier "high" leads in the Power Dialer, and
   * sends every other lead a nurture email after two days. The template sets the trigger and saves
   * its canonical graph as the draft, so the automation can be simulated and published without extra
   * graph work. The name defaults to the template title. Nothing is activated; use
   * automations.resume or publish to activate it. Archive the automation with automations.delete to
   * undo.
   *
   * Operation `automations.templates.create` (mutation, beta, contract v3).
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
   * - `TEMPLATE_PARAMETER_INVALID`: The starter template parameters are incomplete or invalid.
   *   Recovery: `automations.templates.list`.
   * - `ACCOUNT_OWNER_MISSING`: The template requires an account owner to notify, but the account has
   *   none. Recovery: `users.memberships.list`.
   * - `FORM_LOOKUP_UNAVAILABLE`: Form lookup is unavailable in this runtime to verify
   *   parameters.formId. Recovery: `operations.discovery.get`.
   * - `GRAPH_LEGACY_ALIAS`: The rendered template graph contains noncanonical field aliases. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Create a new-lead follow-up draft from a form
   * ```ts
   * await moreflow.automations.templatesCreate({
   *   templateId: "new_lead_follow_up",
   *   parameters: {
   *     leadSource: "form",
   *     formId: "a3e1c2d4-5b6f-4a7e-8c9d-0e1f2a3b4c5d"
   *   },
   *   folderId: "b1d6e3f2-8c4a-4e7b-a9d0-3c5f6e7a8b9c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesCreate(
    input: AutomationsContractMap["automations.templates.create"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.templates.create"]['output']>;

  /**
   * List automations templates.
   *
   * Returns the starter automation templates the account can create: a stable id, a localized title
   * and description, the category, the trigger event the automation will react to, and the
   * requiredSetup readiness each template needs before its actions can run. Pass one id to
   * automations.templates.create. Read-only and account-scoped.
   *
   * Operation `automations.templates.list` (query, beta, contract v5).
   * Cursor-paginated: `iterate("automations.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.templates.list`.
   *
   * @example List starter templates
   * ```ts
   * await moreflow.automations.templatesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesList(
    input?: AutomationsContractMap["automations.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.templates.list"]['output']>;

  /**
   * Update automation.
   *
   * Partially updates the name, description, folderId, and triggerEvent of an existing automation
   * (RFC 7396 merge patch). Only metadata changes here; use automations.drafts.update or
   * automations.editor.update to change the graph and automations.publications.create to publish it.
   * Returns the stored automation record. Reversible by calling it again with the previous values.
   *
   * Operation `automations.update` (mutation, beta, contract v2).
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
   * @example Rename an automation
   * ```ts
   * await moreflow.automations.update({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a",
   *   name: "Welcome sequence for new leads"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  update(
    input: AutomationsContractMap["automations.update"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.update"]['output']>;

  /**
   * Get automations version.
   *
   * Returns one specific stored draft version by draftVersionId, including its canonical graph, so a
   * client can inspect or restore an earlier revision. Returns null when the version does not exist
   * in the account.
   *
   * Operation `automations.versions.get` (query, beta, contract v2).
   *
   * @example Inspect an earlier draft revision
   * ```ts
   * await moreflow.automations.versionsGet({
   *   draftVersionId: "d5c4b3a2-1f0e-4d9c-8b7a-6e5f4d3c2b1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  versionsGet(
    input: AutomationsContractMap["automations.versions.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.versions.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface AutomationsFlatMethods {
  /**
   * Create automation.
   *
   * Creates a new automation in draft status with the given name, optional description, folderId,
   * and triggerEvent. Only metadata is created here; use automations.drafts.update or
   * automations.editor.update to save the graph and automations.publications.create to publish it.
   * Returns the stored automation record.
   *
   * Operation `automations.create` (mutation, beta, contract v2).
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
   * @example Create a welcome automation
   * ```ts
   * await moreflow.automationsCreate({
   *   name: "Welcome sequence for new leads",
   *   description: "Sends the onboarding email when the \"Neukunde\" tag is added.",
   *   triggerEvent: "tag_added",
   *   folderId: "b1d6e3f2-8c4a-4e7b-a9d0-3c5f6e7a8b9c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsCreate(
    input: AutomationsContractMap["automations.create"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.create"]['output']>;

  /**
   * List automations dead letters.
   *
   * Returns automation steps that exhausted their retries and landed in the dead-letter queue, each
   * joined with its run and automation context so the failure can be triaged. Filter by runId or
   * status (open, retrying, resolved, ignored, expired); results are cursor-paginated, newest first
   * by default, up to 100 per page.
   *
   * Operation `automations.deadLetters.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.deadLetters.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.deadLetters.list`.
   *
   * @example Open dead letters awaiting triage
   * ```ts
   * await moreflow.automationsDeadLettersList({
   *   status: "open",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsDeadLettersList(
    input?: AutomationsContractMap["automations.deadLetters.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.deadLetters.list"]['output']>;

  /**
   * List automations definitions.
   *
   * Returns the canonical catalog of automation triggers, actions, and logic nodes (filter, path,
   * wait, join), each with its definition id, kind, category, configSchema (JSON Schema for
   * node.config), defaultConfig, sampleConfig, and typed outputs. Use it before authoring or editing
   * an automation graph so every node uses valid definitionId and config keys. Filter by kind,
   * category, or query; results are cursor-paginated.
   *
   * Operation `automations.definitions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.definitions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.definitions.list`.
   *
   * @example List trigger definitions
   * ```ts
   * await moreflow.automationsDefinitionsList({
   *   kind: "trigger",
   *   limit: 25
   * });
   * ```
   *
   * @example Search email actions
   * ```ts
   * await moreflow.automationsDefinitionsList({
   *   kind: "action",
   *   query: "email",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsDefinitionsList(
    input?: AutomationsContractMap["automations.definitions.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.definitions.list"]['output']>;

  /**
   * Delete automation.
   *
   * Deletes a draft, active, or paused automation: it is archived, hidden and never runs again; its
   * run history stays readable. Deletion cannot be undone, so confirm with the user first. Calling
   * it when the automation already has the target status succeeds without a state change. Over the
   * public API and MCP the call needs an Idempotency-Key header (over MCP, the MCP write tool
   * idempotencyKey argument); a retry with the same key and body replays the stored result. The
   * account comes from the credential. Requires an account owner or admin (see canManage on
   * automations.list); other members get FORBIDDEN before any change.
   *
   * Operation `automations.delete` (mutation, stable, contract v1).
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
   * - `INVALID_STATE_TRANSITION`: The automation is already archived. Recovery: `automations.get`.
   *
   * @example Delete an automation
   * ```ts
   * await moreflow.automationsDelete({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsDelete(
    input: AutomationsContractMap["automations.delete"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.delete"]['output']>;

  /**
   * Get automations draft.
   *
   * Returns the latest draft version of the automation together with its canonical graph (nodes and
   * edges) and updatedAt, which callers should pass back as expectedDraftUpdatedAt when saving.
   * Returns null when the automation has no draft yet.
   *
   * Operation `automations.drafts.get` (query, beta, contract v2).
   *
   * @example Load the draft before editing
   * ```ts
   * await moreflow.automationsDraftsGet({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsDraftsGet(
    input: AutomationsContractMap["automations.drafts.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.drafts.get"]['output']>;

  /**
   * Update automations draft.
   *
   * Normalizes the given canonical graph (nodes with kind trigger/action/condition and definitionId,
   * plus edges), compiles it, and stores it as the current draft version of the automation. Pass
   * expectedDraftUpdatedAt from the last read to detect concurrent edits as a CONFLICT. The live
   * published version is unaffected until the draft is published. Returns the draft version record
   * with the normalized graph and validation result.
   *
   * Operation `automations.drafts.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: expectedDraftUpdatedAt does not match the current draft updatedAt. Recovery:
   *   `automations.drafts.get`.
   * - `GRAPH_LEGACY_ALIAS`: The submitted graph uses noncanonical field aliases. Recovery:
   *   `automations.drafts.update`.
   *
   * @example Save a trigger-plus-email graph
   * ```ts
   * await moreflow.automationsDraftsUpdate({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a",
   *   graph: {
   *     nodes: [
   *       {
   *         id: "trigger",
   *         type: "trigger",
   *         kind: "trigger",
   *         definitionId: "tag_added",
   *         config: {},
   *         next: [
   *           "send-email"
   *         ]
   *       },
   *       {
   *         id: "send-email",
   *         type: "action",
   *         kind: "action",
   *         definitionId: "send_email",
   *         config: {
   *           template_id: "2f7c9e1a-3b4d-4c5e-8f6a-7b8c9d0e1f2a"
   *         },
   *         next: []
   *       }
   *     ],
   *     edges: [
   *       {
   *         id: "trigger-send-email",
   *         source: "trigger",
   *         target: "send-email"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsDraftsUpdate(
    input: AutomationsContractMap["automations.drafts.update"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.drafts.update"]['output']>;

  /**
   * Update automations editor.
   *
   * Updates the automation name (when given) and stores a new draft version of the canonical graph
   * in one call, compiling and validating the graph on the way. Pass expectedDraftUpdatedAt from the
   * last read to get a CONFLICT instead of overwriting a newer draft. Only the draft changes; the
   * published version keeps running until the draft is published. Returns the new draft version, the
   * normalized graph, and validation issues.
   *
   * Operation `automations.editor.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: expectedDraftUpdatedAt does not match the current draft updatedAt. Recovery:
   *   `automations.drafts.get`.
   * - `GRAPH_LEGACY_ALIAS`: The submitted graph uses noncanonical field aliases. Recovery:
   *   `automations.editor.update`.
   *
   * @example Rename and save a two-node draft
   * ```ts
   * await moreflow.automationsEditorUpdate({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a",
   *   name: "Welcome sequence for new leads",
   *   graph: {
   *     nodes: [
   *       {
   *         id: "trigger",
   *         type: "trigger",
   *         kind: "trigger",
   *         definitionId: "tag_added",
   *         config: {},
   *         next: [
   *           "send-email"
   *         ]
   *       },
   *       {
   *         id: "send-email",
   *         type: "action",
   *         kind: "action",
   *         definitionId: "send_email",
   *         config: {
   *           template_id: "2f7c9e1a-3b4d-4c5e-8f6a-7b8c9d0e1f2a"
   *         },
   *         next: []
   *       }
   *     ],
   *     edges: [
   *       {
   *         id: "trigger-send-email",
   *         source: "trigger",
   *         target: "send-email"
   *       }
   *     ]
   *   },
   *   expectedDraftUpdatedAt: "2026-09-14T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsEditorUpdate(
    input: AutomationsContractMap["automations.editor.update"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.editor.update"]['output']>;

  /**
   * Get automations email template usage.
   *
   * Scans draft and published automation graphs of the account for send-email nodes that use
   * templateId and returns the matching automations plus an isInUse flag. Check it before deleting
   * or heavily rewriting an email template so live automations do not break.
   *
   * Operation `automations.emailTemplateUsage.get` (query, beta, contract v2).
   *
   * @example Where is this template used
   * ```ts
   * await moreflow.automationsEmailTemplateUsageGet({
   *   templateId: "2f7c9e1a-3b4d-4c5e-8f6a-7b8c9d0e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsEmailTemplateUsageGet(
    input: AutomationsContractMap["automations.emailTemplateUsage.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.emailTemplateUsage.get"]['output']>;

  /**
   * Update automations failed runs acknowledgement.
   *
   * With acknowledged true, marks a failed or dead-lettered run, and every earlier failed run of the
   * same broken step (same automation, error code and failed step), as handled by the caller,
   * recording who and when. Pass the runId of an automations.failedRuns.list item to close that
   * item; the list then hides it unless includeAcknowledged is true. With acknowledged false, clears
   * that acknowledgement so the step is listed again. Changes no run status and starts nothing: use
   * automations.runs.retry to run a failure again instead. Idempotent by state: repeating a call
   * changes nothing, keeps the original actor and time, and reports changedRunCount 0.
   * previouslyAcknowledged is the run's state before the call; calling again with acknowledged set
   * to it undoes the call. A later failure of the step, or a re-run of an acknowledged run, lists
   * the step again. Fails with NOT_FOUND for an unknown run and INVALID_STATE for a run that is not
   * failed or dead-lettered. The account comes from the credential. Requires an account owner or
   * admin (canManage on automations.failedRuns.list); other members get FORBIDDEN.
   *
   * Operation `automations.failedRuns.acknowledgement.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Acknowledge a broken step from the failure list
   * ```ts
   * await moreflow.automationsFailedRunsAcknowledgementUpdate({
   *   runId: "7c1e4b2a-9d3f-4e6a-8b5c-2f0d1a3e4b6c",
   *   acknowledged: true
   * });
   * ```
   *
   * @example Reopen an acknowledged broken step
   * ```ts
   * await moreflow.automationsFailedRunsAcknowledgementUpdate({
   *   runId: "7c1e4b2a-9d3f-4e6a-8b5c-2f0d1a3e4b6c",
   *   acknowledged: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsFailedRunsAcknowledgementUpdate(
    input: AutomationsContractMap["automations.failedRuns.acknowledgement.update"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.failedRuns.acknowledgement.update"]['output']>;

  /**
   * List automations failed runs.
   *
   * Returns a page of broken automation steps of the account, newest failure first. Failed and
   * dead-lettered runs of the same automation with the same error code at the same failed step are
   * one item, so a step that keeps failing is listed once. A failed run that was retried or replayed
   * is resolved by that attempt and is not listed; when the attempt fails too, it is the newest
   * failure of its step. Each item describes the newest failed run of its step: runId, automationId,
   * automationName (empty when the automation record is missing), status (failed or dead_lettered),
   * failedAt, failedStep.nodeId, and a readable error with code, category, recoverability,
   * retryable, message, and an optional recovery operation. occurrenceCount counts the open failed
   * runs of the step and firstFailedAt is when the oldest of them failed. A step whose failures are
   * all acknowledged in the moreflow web app is hidden unless includeAcknowledged is true; then
   * acknowledgedAt and acknowledgedByUserId say who closed it and when, and both are null on open
   * steps. A new failure of an acknowledged step lists it again. Filter by automationId, and pass
   * failedStartAt (ISO date-time, for example 30 days ago) to list only steps whose newest open
   * failure is at or after it, so long-abandoned failures stay out of a work queue. limit sets the
   * page size (default 25, max 100). nextCursor is null on the last page; otherwise pass it back as
   * cursor to fetch the next page. Each item carries canManage: whether the caller may retry the run
   * or acknowledge its failed step in the moreflow web app. The account comes from the credential.
   * Requires account membership. Read-only.
   *
   * Operation `automations.failedRuns.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("automations.failedRuns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.failedRuns.list`.
   *
   * @example Recent failures across the account
   * ```ts
   * await moreflow.automationsFailedRunsList({
   *   limit: 25
   * });
   * ```
   *
   * @example Open failures of the last 30 days
   * ```ts
   * await moreflow.automationsFailedRunsList({
   *   failedStartAt: "2026-10-03T00:00:00.000Z",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsFailedRunsList(
    input?: AutomationsContractMap["automations.failedRuns.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.failedRuns.list"]['output']>;

  /**
   * Get automation.
   *
   * Returns the automation record for automationId: id, name, description, folderId, triggerEvent,
   * status (draft, active, paused, archived), statusReason for a paused automation, and createdAt,
   * updatedAt, archivedAt timestamps. It does not include the graph or run history: view the graph
   * in the moreflow web app editor, and fetch runs with automations.runs.list. Requires account
   * membership. Fails with NOT_FOUND when the automation is not in the account; recover with
   * automations.list to find valid ids. Read-only.
   *
   * Operation `automations.get` (query, stable, contract v1).
   *
   * @example Read one automation
   * ```ts
   * await moreflow.automationsGet({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsGet(
    input: AutomationsContractMap["automations.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.get"]['output']>;

  /**
   * Get automations graph diagnostics.
   *
   * Analyzes a graph draft and returns diagnostics keyed by node and edge id, each with a severity,
   * a message, and a hint describing which edit resolves it. Use it after
   * automations.graphValidation.get to explain problems to a user or to drive
   * automations.graph.editor.apply. Read-only.
   *
   * Operation `automations.graphDiagnostics.get` (query, beta, contract v2).
   *
   * @example Diagnose a draft with an action lacking its template config
   * ```ts
   * await moreflow.automationsGraphDiagnosticsGet({
   *   graph: {
   *     nodes: [
   *       {
   *         id: "trigger-1",
   *         type: "trigger",
   *         kind: "trigger",
   *         definitionId: "client.created",
   *         position: {
   *           x: 0,
   *           y: 0
   *         },
   *         next: [
   *           "action-1"
   *         ]
   *       },
   *       {
   *         id: "action-1",
   *         type: "action",
   *         kind: "action",
   *         definitionId: "email.send",
   *         position: {
   *           x: 320,
   *           y: 0
   *         }
   *       }
   *     ],
   *     edges: [
   *       {
   *         id: "edge-1",
   *         source: "trigger-1",
   *         target: "action-1"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsGraphDiagnosticsGet(
    input: AutomationsContractMap["automations.graphDiagnostics.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.graphDiagnostics.get"]['output']>;

  /**
   * Get automations graph validation.
   *
   * Runs the canonical graph normalization over a draft of nodes and edges and reports whether it is
   * saveable. Returns the normalized graph plus structured validation issues (missing trigger,
   * dangling edges, unknown definition ids) so a client can fix the draft before calling the save
   * operation. Read-only; nothing is persisted.
   *
   * Operation `automations.graphValidation.get` (query, beta, contract v2).
   *
   * @example Validate a two-node trigger-to-action draft
   * ```ts
   * await moreflow.automationsGraphValidationGet({
   *   graph: {
   *     nodes: [
   *       {
   *         id: "trigger-1",
   *         type: "trigger",
   *         kind: "trigger",
   *         definitionId: "client.created",
   *         position: {
   *           x: 0,
   *           y: 0
   *         },
   *         next: [
   *           "action-1"
   *         ]
   *       },
   *       {
   *         id: "action-1",
   *         type: "action",
   *         kind: "action",
   *         definitionId: "email.send",
   *         config: {
   *           templateId: "welcome-sequence-1"
   *         },
   *         position: {
   *           x: 320,
   *           y: 0
   *         }
   *       }
   *     ],
   *     edges: [
   *       {
   *         id: "edge-1",
   *         source: "trigger-1",
   *         target: "action-1"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsGraphValidationGet(
    input: AutomationsContractMap["automations.graphValidation.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.graphValidation.get"]['output']>;

  /**
   * List automations.
   *
   * Returns one page of automation records for the account, newest created first, as { items,
   * nextCursor }. Filter by folderId, status (draft, active, paused, archived), or triggerEvent;
   * omit filters to list all. limit sets the page size (default 100, max 100). nextCursor is null on
   * the last page; otherwise pass it back as cursor to fetch the next page. Each item has id, name,
   * folderId, triggerEvent, status, statusReason, and timestamps, plus canManage, which says whether
   * the caller may pause, resume, or archive it (automations.pause, automations.resume,
   * automations.delete). Graphs are not included: use automations.get for one record or view its
   * graph in the moreflow web app editor. The account comes from the credential; a caller outside
   * the account gets FORBIDDEN. Read-only.
   *
   * Operation `automations.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("automations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.list`.
   *
   * @example Active automations on tag_added
   * ```ts
   * await moreflow.automationsList({
   *   status: "active",
   *   triggerEvent: "tag_added",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsList(
    input?: AutomationsContractMap["automations.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.list"]['output']>;

  /**
   * Pause automation.
   *
   * Pauses a draft or active automation: no new runs start and the graph is kept. Resume it with
   * automations.resume. An archived automation fails with INVALID_STATE_TRANSITION. Calling it when
   * the automation already has the target status succeeds without a state change. Over the public
   * API and MCP the call needs an Idempotency-Key header (over MCP, the MCP write tool
   * idempotencyKey argument); a retry with the same key and body replays the stored result. The
   * account comes from the credential. Requires an account owner or admin (see canManage on
   * automations.list); other members get FORBIDDEN before any change.
   *
   * Operation `automations.pause` (mutation, stable, contract v1).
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
   * - `INVALID_STATE_TRANSITION`: The automation is archived; only a draft or active automation can be
   *   paused. Recovery: `automations.get`.
   *
   * @example Pause an automation
   * ```ts
   * await moreflow.automationsPause({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsPause(
    input: AutomationsContractMap["automations.pause"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.pause"]['output']>;

  /**
   * Create automations publication.
   *
   * Compiles the draft into a new live version, activates it for its trigger event, and returns the
   * lifecycle state. expectedDraftUpdatedAt must equal the draft's current updatedAt (from
   * automations.publishReview.get) so a stale review cannot publish unseen edits; a mismatch fails
   * with a conflict. Publishing is irreversible and always requires confirmation; the previous live
   * version stays in history but the new one runs immediately.
   *
   * Operation `automations.publications.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: expectedDraftUpdatedAt does not match the current draft updatedAt. Recovery:
   *   `automations.publishReview.get`.
   *
   * @example Publish after a successful review
   * ```ts
   * await moreflow.automationsPublicationsCreate({
   *   automationId: "9d3e5f7a-1b2c-4d4e-9f6a-7b8c9d0e1f2a",
   *   expectedDraftUpdatedAt: "2026-09-14T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsPublicationsCreate(
    input: AutomationsContractMap["automations.publications.create"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.publications.create"]['output']>;

  /**
   * Get automations published live version.
   *
   * Returns the currently published live version of an automation: its compiled graph, trigger
   * event, and version metadata. Pass triggerEvent to select the live version for a specific trigger
   * when the automation has several. Fails with NOT_FOUND when the automation does not exist or
   * nothing is published.
   *
   * Operation `automations.publishedLiveVersion.get` (query, beta, contract v2).
   *
   * @example Inspect what is running in production
   * ```ts
   * await moreflow.automationsPublishedLiveVersionGet({
   *   automationId: "9d3e5f7a-1b2c-4d4e-9f6a-7b8c9d0e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsPublishedLiveVersionGet(
    input: AutomationsContractMap["automations.publishedLiveVersion.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.publishedLiveVersion.get"]['output']>;

  /**
   * Get automations publish review.
   *
   * Loads the automation, its draft, and the published live version and returns a publish review:
   * the draft's updatedAt (needed as expectedDraftUpdatedAt for automations.publications.create), an
   * action summary, the trigger and step differences, and the resulting lifecycle status. Fails with
   * NOT_FOUND when the automation or its draft does not exist.
   *
   * Operation `automations.publishReview.get` (query, beta, contract v2).
   *
   * @example Review before going live
   * ```ts
   * await moreflow.automationsPublishReviewGet({
   *   automationId: "9d3e5f7a-1b2c-4d4e-9f6a-7b8c9d0e1f2a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsPublishReviewGet(
    input: AutomationsContractMap["automations.publishReview.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.publishReview.get"]['output']>;

  /**
   * Get automations recovery inspection.
   *
   * Loads the run identified by runId together with its idempotency and external-effect state and
   * reports whether a safe replay is possible. Returns the run detail plus a recovery assessment
   * listing blockers (ambiguous external operations, non-retryable status, missing live version).
   * capabilities.canReconcile and capabilities.canResolveDeadLetters say whether the caller may
   * reconcile ambiguous external operations or resolve open dead letters; both are false for members
   * who are not owners or admins. Read-only; call automations.runs.retry to act on a retryable run.
   *
   * Operation `automations.recoveryInspection.get` (query, beta, contract v2).
   *
   * @example Check a dead-lettered run before replaying it
   * ```ts
   * await moreflow.automationsRecoveryInspectionGet({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRecoveryInspectionGet(
    input: AutomationsContractMap["automations.recoveryInspection.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.recoveryInspection.get"]['output']>;

  /**
   * Resume automation.
   *
   * Resumes a paused (or activates a draft) automation so new runs start again. The automation must
   * have a published live version (publish it with automations.publish first); an unpublished or
   * archived automation fails with INVALID_STATE_TRANSITION. Calling it when the automation already
   * has the target status succeeds without a state change. Over the public API and MCP the call
   * needs an Idempotency-Key header (over MCP, the MCP write tool idempotencyKey argument); a retry
   * with the same key and body replays the stored result. The account comes from the credential.
   * Requires an account owner or admin (see canManage on automations.list); other members get
   * FORBIDDEN before any change.
   *
   * Operation `automations.resume` (mutation, stable, contract v1).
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
   * - `INVALID_STATE_TRANSITION`: The automation is archived; only a draft or paused automation can be
   *   activated. Recovery: `automations.get`.
   *
   * @example Activate or resume an automation
   * ```ts
   * await moreflow.automationsResume({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsResume(
    input: AutomationsContractMap["automations.resume"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.resume"]['output']>;

  /**
   * List automations runs action executions.
   *
   * Returns a page of action execution records for the run identified by runId, each with node id,
   * action definition, attempt number, status, duration, and error summary. Ascending by default;
   * pass cursor to continue. Read-only.
   *
   * Operation `automations.runs.actionExecutions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.runs.actionExecutions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.actionExecutions.list`.
   *
   * @example Find which action attempt failed
   * ```ts
   * await moreflow.automationsRunsActionExecutionsList({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsActionExecutionsList(
    input: AutomationsContractMap["automations.runs.actionExecutions.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.actionExecutions.list"]['output']>;

  /**
   * Cancel automations run.
   *
   * Cancels a queued, running, waiting, or retry-scheduled automation run for the active account,
   * stops its active Temporal workflow if present, cancels any pending scheduled waits, and appends
   * an audit log entry. Returns the cancelled run resource (or the existing run if already
   * cancelled). Requires an Idempotency-Key header for safe retries and owner or admin access when
   * called on behalf of a user.
   *
   * Operation `automations.runs.cancel` (mutation, beta, contract v2).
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
   * - `TEMPORAL_CANCEL_FAILED`: The Temporal workflow cancellation request fails. Recovery:
   *   `automations.runs.list`.
   *
   * @example Cancel a waiting automation run
   * ```ts
   * await moreflow.automationsRunsCancel({
   *   runId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a",
   *   reason: "Operator stop"
   * });
   * ```
   *
   * @example Typical request
   * ```ts
   * await moreflow.automationsRunsCancel({
   *   runId: "a1b2c3d4-e5f6-4a7b-8c9d-000000000074",
   *   reason: "Updated coaching workflow configuration."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsCancel(
    input: AutomationsContractMap["automations.runs.cancel"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.cancel"]['output']>;

  /**
   * List automations runs external operations.
   *
   * Returns a page of external operation records (provider, operation id, idempotency key, outcome,
   * ambiguity flag) that the run identified by runId triggered against third-party systems. Use it
   * to judge replay safety before retrying with automations.runs.retry. Ascending by default; pass
   * cursor to continue. Read-only.
   *
   * Operation `automations.runs.externalOperations.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.runs.externalOperations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.externalOperations.list`.
   *
   * @example Review external side effects before replaying a run
   * ```ts
   * await moreflow.automationsRunsExternalOperationsList({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsExternalOperationsList(
    input: AutomationsContractMap["automations.runs.externalOperations.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.externalOperations.list"]['output']>;

  /**
   * Get automations run.
   *
   * Returns one run (runId) with its trigger payload, variables, error, recent logs, waits, action
   * executions, dead letters, and external operations. Each collection is capped by collectionLimit
   * (default 50, max 100); collections gives count and truncated per collection (true when more
   * entries exist than returned), and partial is true when the detail is incomplete. affectedClient
   * links to the client the run touched, when there is one. capabilities holds canCancel, canRetry,
   * and canReplay, computed server-side for the caller; all three are false for members who are not
   * owners or admins (run cancellation and retry actions are available in the moreflow web app).
   * Fails with NOT_FOUND when the run is not in the account. Requires account membership. Read-only.
   *
   * Operation `automations.runs.get` (query, stable, contract v1).
   *
   * @example Open a run with the 25 most recent entries per collection
   * ```ts
   * await moreflow.automationsRunsGet({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   collectionLimit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsGet(
    input: AutomationsContractMap["automations.runs.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.get"]['output']>;

  /**
   * List automations runs.
   *
   * Returns a keyset-paginated page of automation runs of the account, newest first by default
   * (orderBy createdAt desc or createdAt asc), as { items, nextCursor }. Each item is a run record
   * (status, mode, attemptNumber, timestamps, error, triggerPayload, variables) without its logs,
   * waits, or action executions; fetch those with automations.runs.get. Each item also carries
   * subject, the client the run is about (clientId and displayName when the caller may see it, else
   * a restricted, missing, or unavailable status; null when the trigger names no client), and
   * stoppedStep, the step a failed or waiting run stopped at (reason, nodeId, step type, and name;
   * null otherwise). Filter by automationId, status (queued, running, waiting, succeeded, failed,
   * cancelled, dead_lettered, skipped), and mode (live or simulation, the editor test runs). limit
   * sets the page size (default 50, max 100). nextCursor is null on the last page; otherwise pass it
   * back as cursor. The account comes from the credential. Requires account membership. Read-only.
   *
   * Operation `automations.runs.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("automations.runs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.list`.
   *
   * @example Show the latest failed runs of one automation
   * ```ts
   * await moreflow.automationsRunsList({
   *   automationId: "e2b7c9d4-5a1f-4e8b-9c3d-7f6a2b1e0d59",
   *   status: "failed",
   *   limit: 20
   * });
   * ```
   *
   * @example Show the test runs of one automation
   * ```ts
   * await moreflow.automationsRunsList({
   *   automationId: "e2b7c9d4-5a1f-4e8b-9c3d-7f6a2b1e0d59",
   *   mode: "simulation"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsList(
    input?: AutomationsContractMap["automations.runs.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.list"]['output']>;

  /**
   * List automations runs logs.
   *
   * Returns a page of log entries (level, message, node id, timestamp) recorded while the run
   * identified by runId executed, ascending by default. Pass cursor from the previous page to
   * continue and order to reverse. Read-only; fails with NOT_FOUND when the run does not belong to
   * the account.
   *
   * Operation `automations.runs.logs.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.runs.logs.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.logs.list`.
   *
   * @example Read the logs of a failed run
   * ```ts
   * await moreflow.automationsRunsLogsList({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsLogsList(
    input: AutomationsContractMap["automations.runs.logs.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.logs.list"]['output']>;

  /**
   * Retry automations run.
   *
   * Starts a fresh retry attempt for a failed automation run after verifying replay safety against
   * its external operation history. Fails with INVALID_STATE and blocker details when the run is not
   * safely replayable; inspect blockers first with automations.recoveryInspection.get. Requires an
   * Idempotency-Key header for safe retries and owner or admin access when called on behalf of a
   * user.
   *
   * Operation `automations.runs.retry` (mutation, beta, contract v2).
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
   * - `TEMPORAL_START_FAILED`: The Temporal workflow fails to start for the retry attempt. Recovery:
   *   `automations.recoveryInspection.get`.
   *
   * @example Retry a failed automation run
   * ```ts
   * await moreflow.automationsRunsRetry({
   *   runId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a"
   * });
   * ```
   *
   * @example Typical request
   * ```ts
   * await moreflow.automationsRunsRetry({
   *   runId: "a1b2c3d4-e5f6-4a7b-8c9d-000000000086"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsRetry(
    input: AutomationsContractMap["automations.runs.retry"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.retry"]['output']>;

  /**
   * Get automations runs summary.
   *
   * Returns how many live runs of the automation identified by automationId were created in the last
   * `days` days (default 30, max 90) and how many of them succeeded and failed (failed or
   * dead_lettered), as { id, automationId, days, since, total, succeeded, failed }. Test
   * (simulation) runs are not counted, and runs still queued, running or waiting count only in
   * total. List the runs themselves with automations.runs.list. Fails with NOT_FOUND when the
   * automation is not in the account; recover with automations.list. The account comes from the
   * credential. Requires account membership. Read-only.
   *
   * Operation `automations.runs.summary.get` (query, stable, contract v1).
   *
   * @example How did this automation run in the last 30 days?
   * ```ts
   * await moreflow.automationsRunsSummaryGet({
   *   automationId: "e2b7c9d4-5a1f-4e8b-9c3d-7f6a2b1e0d59"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsSummaryGet(
    input: AutomationsContractMap["automations.runs.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.summary.get"]['output']>;

  /**
   * List automations runs waits.
   *
   * Returns a page of wait records for the run identified by runId, each with its node, wait kind,
   * scheduled resume time, and state (pending, resumed, cancelled). Ascending by default; pass
   * cursor to continue. Read-only.
   *
   * Operation `automations.runs.waits.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("automations.runs.waits.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.runs.waits.list`.
   *
   * @example See what a waiting run is blocked on
   * ```ts
   * await moreflow.automationsRunsWaitsList({
   *   runId: "9a4d2f6b-1c8e-4b3a-a7d5-6e0f2c9b4d18",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsRunsWaitsList(
    input: AutomationsContractMap["automations.runs.waits.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.runs.waits.list"]['output']>;

  /**
   * Create automations simulation.
   *
   * Builds a deterministic scenario for the current draft of the automation from the given trigger
   * event, payload, and provider mocks, persists a simulation run, and starts the Temporal workflow
   * that steps through it without calling real providers. Returns the standard job resource for the
   * run (status queued|running|succeeded|failed|cancelled, runStatus with the automation run
   * status); poll automations.simulations.status.get until it finishes.
   *
   * Operation `automations.simulations.create` (job, beta, contract v2).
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
   * - `INVALID_TRIGGER_PAYLOAD`: The simulation payload does not match the automation trigger
   *   definition. Recovery: `automations.simulations.create`.
   *
   * @example Simulate a status-change automation for one client
   * ```ts
   * await moreflow.automationsSimulationsCreate({
   *   automationId: "9e2d7a4c-1b5f-4c8e-a3d6-7f0b2c9e4d1a",
   *   triggerEvent: "client_status_changed",
   *   payload: {
   *     clientId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c",
   *     status: "customer"
   *   },
   *   scenarioName: "New customer welcome sequence"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsSimulationsCreate(
    input: AutomationsContractMap["automations.simulations.create"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.simulations.create"]['output']>;

  /**
   * Get automations simulations status.
   *
   * Reads one simulation run by id and returns it as the same job resource
   * automations.simulations.create returns: job status, runStatus, and created, started, completed,
   * and updated timestamps. Use it to poll a run created by automations.simulations.create; runs
   * that are not simulations are reported as not found.
   *
   * Operation `automations.simulations.status.get` (query, beta, contract v2).
   *
   * @example Poll a running simulation
   * ```ts
   * await moreflow.automationsSimulationsStatusGet({
   *   runId: "c3a9f1e7-5d2b-4a6c-8e4f-1b7d9c0a2e5f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsSimulationsStatusGet(
    input: AutomationsContractMap["automations.simulations.status.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.simulations.status.get"]['output']>;

  /**
   * Create automations template.
   *
   * Creates an automation in draft status from a starter template id returned by
   * automations.templates.list, with the template parameters it lists as required.
   * new_lead_follow_up needs parameters.leadSource: "form" (a public form submission, which also
   * needs parameters.formId of one of the account forms from forms.list) or "booking" (a booked
   * meeting); it creates a follow-up task for the new lead and sends the lead a welcome email.
   * payment_failed_reminder notifies the account owner (resolved to the owner user at create time)
   * and emails the client a link to the client portal to update the payment method.
   * interactive_lead_magnet_routing needs parameters.formId of a scorecard or calculator form whose
   * hidden computed fields use the keys score, result_tier, and result_summary; it emails the lead
   * their result (trigger.form_field.*), queues result_tier "high" leads in the Power Dialer, and
   * sends every other lead a nurture email after two days. The template sets the trigger and saves
   * its canonical graph as the draft, so the automation can be simulated and published without extra
   * graph work. The name defaults to the template title. Nothing is activated; use
   * automations.resume or publish to activate it. Archive the automation with automations.delete to
   * undo.
   *
   * Operation `automations.templates.create` (mutation, beta, contract v3).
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
   * - `TEMPLATE_PARAMETER_INVALID`: The starter template parameters are incomplete or invalid.
   *   Recovery: `automations.templates.list`.
   * - `ACCOUNT_OWNER_MISSING`: The template requires an account owner to notify, but the account has
   *   none. Recovery: `users.memberships.list`.
   * - `FORM_LOOKUP_UNAVAILABLE`: Form lookup is unavailable in this runtime to verify
   *   parameters.formId. Recovery: `operations.discovery.get`.
   * - `GRAPH_LEGACY_ALIAS`: The rendered template graph contains noncanonical field aliases. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Create a new-lead follow-up draft from a form
   * ```ts
   * await moreflow.automationsTemplatesCreate({
   *   templateId: "new_lead_follow_up",
   *   parameters: {
   *     leadSource: "form",
   *     formId: "a3e1c2d4-5b6f-4a7e-8c9d-0e1f2a3b4c5d"
   *   },
   *   folderId: "b1d6e3f2-8c4a-4e7b-a9d0-3c5f6e7a8b9c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsTemplatesCreate(
    input: AutomationsContractMap["automations.templates.create"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.templates.create"]['output']>;

  /**
   * List automations templates.
   *
   * Returns the starter automation templates the account can create: a stable id, a localized title
   * and description, the category, the trigger event the automation will react to, and the
   * requiredSetup readiness each template needs before its actions can run. Pass one id to
   * automations.templates.create. Read-only and account-scoped.
   *
   * Operation `automations.templates.list` (query, beta, contract v5).
   * Cursor-paginated: `iterate("automations.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `automations.templates.list`.
   *
   * @example List starter templates
   * ```ts
   * await moreflow.automationsTemplatesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsTemplatesList(
    input?: AutomationsContractMap["automations.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.templates.list"]['output']>;

  /**
   * Update automation.
   *
   * Partially updates the name, description, folderId, and triggerEvent of an existing automation
   * (RFC 7396 merge patch). Only metadata changes here; use automations.drafts.update or
   * automations.editor.update to change the graph and automations.publications.create to publish it.
   * Returns the stored automation record. Reversible by calling it again with the previous values.
   *
   * Operation `automations.update` (mutation, beta, contract v2).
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
   * @example Rename an automation
   * ```ts
   * await moreflow.automationsUpdate({
   *   automationId: "4e8a1c2b-7d3f-4b5e-9a6c-8f0d1e2b3c4a",
   *   name: "Welcome sequence for new leads"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsUpdate(
    input: AutomationsContractMap["automations.update"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.update"]['output']>;

  /**
   * Get automations version.
   *
   * Returns one specific stored draft version by draftVersionId, including its canonical graph, so a
   * client can inspect or restore an earlier revision. Returns null when the version does not exist
   * in the account.
   *
   * Operation `automations.versions.get` (query, beta, contract v2).
   *
   * @example Inspect an earlier draft revision
   * ```ts
   * await moreflow.automationsVersionsGet({
   *   draftVersionId: "d5c4b3a2-1f0e-4d9c-8b7a-6e5f4d3c2b1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  automationsVersionsGet(
    input: AutomationsContractMap["automations.versions.get"]['input'],
    options?: RequestOptions
  ): Promise<AutomationsContractMap["automations.versions.get"]['output']>;
}

export const automationsMethodEntries: ReadonlyArray<readonly [method: string, operationId: AutomationsOperationId]> = [
  ["automationsCreate", "automations.create"],
  ["automationsDeadLettersList", "automations.deadLetters.list"],
  ["automationsDefinitionsList", "automations.definitions.list"],
  ["automationsDelete", "automations.delete"],
  ["automationsDraftsGet", "automations.drafts.get"],
  ["automationsDraftsUpdate", "automations.drafts.update"],
  ["automationsEditorUpdate", "automations.editor.update"],
  ["automationsEmailTemplateUsageGet", "automations.emailTemplateUsage.get"],
  ["automationsFailedRunsAcknowledgementUpdate", "automations.failedRuns.acknowledgement.update"],
  ["automationsFailedRunsList", "automations.failedRuns.list"],
  ["automationsGet", "automations.get"],
  ["automationsGraphDiagnosticsGet", "automations.graphDiagnostics.get"],
  ["automationsGraphValidationGet", "automations.graphValidation.get"],
  ["automationsList", "automations.list"],
  ["automationsPause", "automations.pause"],
  ["automationsPublicationsCreate", "automations.publications.create"],
  ["automationsPublishedLiveVersionGet", "automations.publishedLiveVersion.get"],
  ["automationsPublishReviewGet", "automations.publishReview.get"],
  ["automationsRecoveryInspectionGet", "automations.recoveryInspection.get"],
  ["automationsResume", "automations.resume"],
  ["automationsRunsActionExecutionsList", "automations.runs.actionExecutions.list"],
  ["automationsRunsCancel", "automations.runs.cancel"],
  ["automationsRunsExternalOperationsList", "automations.runs.externalOperations.list"],
  ["automationsRunsGet", "automations.runs.get"],
  ["automationsRunsList", "automations.runs.list"],
  ["automationsRunsLogsList", "automations.runs.logs.list"],
  ["automationsRunsRetry", "automations.runs.retry"],
  ["automationsRunsSummaryGet", "automations.runs.summary.get"],
  ["automationsRunsWaitsList", "automations.runs.waits.list"],
  ["automationsSimulationsCreate", "automations.simulations.create"],
  ["automationsSimulationsStatusGet", "automations.simulations.status.get"],
  ["automationsTemplatesCreate", "automations.templates.create"],
  ["automationsTemplatesList", "automations.templates.list"],
  ["automationsUpdate", "automations.update"],
  ["automationsVersionsGet", "automations.versions.get"],
];

export function createAutomationsModuleClient(invoker: OperationInvoker): AutomationsModuleClient {
  return {
    create(input, options) {
      return invoker.invokeOperation("automations.create", input, options) as Promise<AutomationsContractMap["automations.create"]['output']>;
    },
    deadLettersList(input = {}, options) {
      return invoker.invokeOperation("automations.deadLetters.list", input, options) as Promise<AutomationsContractMap["automations.deadLetters.list"]['output']>;
    },
    definitionsList(input = {}, options) {
      return invoker.invokeOperation("automations.definitions.list", input, options) as Promise<AutomationsContractMap["automations.definitions.list"]['output']>;
    },
    delete(input, options) {
      return invoker.invokeOperation("automations.delete", input, options) as Promise<AutomationsContractMap["automations.delete"]['output']>;
    },
    draftsGet(input, options) {
      return invoker.invokeOperation("automations.drafts.get", input, options) as Promise<AutomationsContractMap["automations.drafts.get"]['output']>;
    },
    draftsUpdate(input, options) {
      return invoker.invokeOperation("automations.drafts.update", input, options) as Promise<AutomationsContractMap["automations.drafts.update"]['output']>;
    },
    editorUpdate(input, options) {
      return invoker.invokeOperation("automations.editor.update", input, options) as Promise<AutomationsContractMap["automations.editor.update"]['output']>;
    },
    emailTemplateUsageGet(input, options) {
      return invoker.invokeOperation("automations.emailTemplateUsage.get", input, options) as Promise<AutomationsContractMap["automations.emailTemplateUsage.get"]['output']>;
    },
    failedRunsAcknowledgementUpdate(input, options) {
      return invoker.invokeOperation("automations.failedRuns.acknowledgement.update", input, options) as Promise<AutomationsContractMap["automations.failedRuns.acknowledgement.update"]['output']>;
    },
    failedRunsList(input = {}, options) {
      return invoker.invokeOperation("automations.failedRuns.list", input, options) as Promise<AutomationsContractMap["automations.failedRuns.list"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("automations.get", input, options) as Promise<AutomationsContractMap["automations.get"]['output']>;
    },
    graphDiagnosticsGet(input, options) {
      return invoker.invokeOperation("automations.graphDiagnostics.get", input, options) as Promise<AutomationsContractMap["automations.graphDiagnostics.get"]['output']>;
    },
    graphValidationGet(input, options) {
      return invoker.invokeOperation("automations.graphValidation.get", input, options) as Promise<AutomationsContractMap["automations.graphValidation.get"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("automations.list", input, options) as Promise<AutomationsContractMap["automations.list"]['output']>;
    },
    pause(input, options) {
      return invoker.invokeOperation("automations.pause", input, options) as Promise<AutomationsContractMap["automations.pause"]['output']>;
    },
    publicationsCreate(input, options) {
      return invoker.invokeOperation("automations.publications.create", input, options) as Promise<AutomationsContractMap["automations.publications.create"]['output']>;
    },
    publishedLiveVersionGet(input, options) {
      return invoker.invokeOperation("automations.publishedLiveVersion.get", input, options) as Promise<AutomationsContractMap["automations.publishedLiveVersion.get"]['output']>;
    },
    publishReviewGet(input, options) {
      return invoker.invokeOperation("automations.publishReview.get", input, options) as Promise<AutomationsContractMap["automations.publishReview.get"]['output']>;
    },
    recoveryInspectionGet(input, options) {
      return invoker.invokeOperation("automations.recoveryInspection.get", input, options) as Promise<AutomationsContractMap["automations.recoveryInspection.get"]['output']>;
    },
    resume(input, options) {
      return invoker.invokeOperation("automations.resume", input, options) as Promise<AutomationsContractMap["automations.resume"]['output']>;
    },
    runsActionExecutionsList(input, options) {
      return invoker.invokeOperation("automations.runs.actionExecutions.list", input, options) as Promise<AutomationsContractMap["automations.runs.actionExecutions.list"]['output']>;
    },
    runsCancel(input, options) {
      return invoker.invokeOperation("automations.runs.cancel", input, options) as Promise<AutomationsContractMap["automations.runs.cancel"]['output']>;
    },
    runsExternalOperationsList(input, options) {
      return invoker.invokeOperation("automations.runs.externalOperations.list", input, options) as Promise<AutomationsContractMap["automations.runs.externalOperations.list"]['output']>;
    },
    runsGet(input, options) {
      return invoker.invokeOperation("automations.runs.get", input, options) as Promise<AutomationsContractMap["automations.runs.get"]['output']>;
    },
    runsList(input = {}, options) {
      return invoker.invokeOperation("automations.runs.list", input, options) as Promise<AutomationsContractMap["automations.runs.list"]['output']>;
    },
    runsLogsList(input, options) {
      return invoker.invokeOperation("automations.runs.logs.list", input, options) as Promise<AutomationsContractMap["automations.runs.logs.list"]['output']>;
    },
    runsRetry(input, options) {
      return invoker.invokeOperation("automations.runs.retry", input, options) as Promise<AutomationsContractMap["automations.runs.retry"]['output']>;
    },
    runsSummaryGet(input, options) {
      return invoker.invokeOperation("automations.runs.summary.get", input, options) as Promise<AutomationsContractMap["automations.runs.summary.get"]['output']>;
    },
    runsWaitsList(input, options) {
      return invoker.invokeOperation("automations.runs.waits.list", input, options) as Promise<AutomationsContractMap["automations.runs.waits.list"]['output']>;
    },
    simulationsCreate(input, options) {
      return invoker.invokeOperation("automations.simulations.create", input, options) as Promise<AutomationsContractMap["automations.simulations.create"]['output']>;
    },
    simulationsStatusGet(input, options) {
      return invoker.invokeOperation("automations.simulations.status.get", input, options) as Promise<AutomationsContractMap["automations.simulations.status.get"]['output']>;
    },
    templatesCreate(input, options) {
      return invoker.invokeOperation("automations.templates.create", input, options) as Promise<AutomationsContractMap["automations.templates.create"]['output']>;
    },
    templatesList(input = {}, options) {
      return invoker.invokeOperation("automations.templates.list", input, options) as Promise<AutomationsContractMap["automations.templates.list"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("automations.update", input, options) as Promise<AutomationsContractMap["automations.update"]['output']>;
    },
    versionsGet(input, options) {
      return invoker.invokeOperation("automations.versions.get", input, options) as Promise<AutomationsContractMap["automations.versions.get"]['output']>;
    },
  };
}
