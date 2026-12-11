// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import {
  type ApiClientError,
  type ApiClientErrorCode,
  isOperationError as isOperationErrorOf,
  MoreflowApiClientBase,
  MoreflowApiErrorBase,
  type MoreflowApiClientOptions,
  type MoreflowApiErrorShape,
  type OperationCallResponse,
  type PublicApiDeclaredError,
  type PublicApiOperationMetadata,
  type RequestOptions
} from './client-core.js';
import {
  type AccountContractMap,
  type AccountFlatMethods,
  type AccountModuleClient,
  accountMethodEntries,
  accountOperationIds,
  accountOperationMetadata,
  createAccountModuleClient
} from './modules/account.generated.js';
import {
  type ActivitiesContractMap,
  type ActivitiesFlatMethods,
  type ActivitiesModuleClient,
  activitiesMethodEntries,
  activitiesOperationIds,
  activitiesOperationMetadata,
  createActivitiesModuleClient
} from './modules/activities.generated.js';
import {
  type AgentContractMap,
  type AgentFlatMethods,
  type AgentModuleClient,
  agentMethodEntries,
  agentOperationIds,
  agentOperationMetadata,
  createAgentModuleClient
} from './modules/agent.generated.js';
import {
  type AiContractMap,
  type AiFlatMethods,
  type AiModuleClient,
  aiMethodEntries,
  aiOperationIds,
  aiOperationMetadata,
  createAiModuleClient
} from './modules/ai.generated.js';
import {
  type AnalyticsContractMap,
  type AnalyticsFlatMethods,
  type AnalyticsModuleClient,
  analyticsMethodEntries,
  analyticsOperationIds,
  analyticsOperationMetadata,
  createAnalyticsModuleClient
} from './modules/analytics.generated.js';
import {
  type AttentionContractMap,
  type AttentionFlatMethods,
  type AttentionModuleClient,
  attentionMethodEntries,
  attentionOperationIds,
  attentionOperationMetadata,
  createAttentionModuleClient
} from './modules/attention.generated.js';
import {
  type AutomationsContractMap,
  type AutomationsFlatMethods,
  type AutomationsModuleClient,
  automationsMethodEntries,
  automationsOperationIds,
  automationsOperationMetadata,
  createAutomationsModuleClient
} from './modules/automations.generated.js';
import {
  type BillingContractMap,
  type BillingFlatMethods,
  type BillingModuleClient,
  billingMethodEntries,
  billingOperationIds,
  billingOperationMetadata,
  createBillingModuleClient
} from './modules/billing.generated.js';
import {
  type ChatbotsContractMap,
  type ChatbotsFlatMethods,
  type ChatbotsModuleClient,
  chatbotsMethodEntries,
  chatbotsOperationIds,
  chatbotsOperationMetadata,
  createChatbotsModuleClient
} from './modules/chatbots.generated.js';
import {
  type ClientsContractMap,
  type ClientsFlatMethods,
  type ClientsModuleClient,
  clientsMethodEntries,
  clientsOperationIds,
  clientsOperationMetadata,
  createClientsModuleClient
} from './modules/clients.generated.js';
import {
  type CommunicationsContractMap,
  type CommunicationsFlatMethods,
  type CommunicationsModuleClient,
  communicationsMethodEntries,
  communicationsOperationIds,
  communicationsOperationMetadata,
  createCommunicationsModuleClient
} from './modules/communications.generated.js';
import {
  type ContractsContractMap,
  type ContractsFlatMethods,
  type ContractsModuleClient,
  contractsMethodEntries,
  contractsOperationIds,
  contractsOperationMetadata,
  createContractsModuleClient
} from './modules/contracts.generated.js';
import {
  type ConversionsContractMap,
  type ConversionsFlatMethods,
  type ConversionsModuleClient,
  conversionsMethodEntries,
  conversionsOperationIds,
  conversionsOperationMetadata,
  createConversionsModuleClient
} from './modules/conversions.generated.js';
import {
  type CrmContractMap,
  type CrmFlatMethods,
  type CrmModuleClient,
  crmMethodEntries,
  crmOperationIds,
  crmOperationMetadata,
  createCrmModuleClient
} from './modules/crm.generated.js';
import {
  type DealsContractMap,
  type DealsFlatMethods,
  type DealsModuleClient,
  dealsMethodEntries,
  dealsOperationIds,
  dealsOperationMetadata,
  createDealsModuleClient
} from './modules/deals.generated.js';
import {
  type DomainsContractMap,
  type DomainsFlatMethods,
  type DomainsModuleClient,
  domainsMethodEntries,
  domainsOperationIds,
  domainsOperationMetadata,
  createDomainsModuleClient
} from './modules/domains.generated.js';
import {
  type DunningContractMap,
  type DunningFlatMethods,
  type DunningModuleClient,
  dunningMethodEntries,
  dunningOperationIds,
  dunningOperationMetadata,
  createDunningModuleClient
} from './modules/dunning.generated.js';
import {
  type EmailContractMap,
  type EmailFlatMethods,
  type EmailModuleClient,
  emailMethodEntries,
  emailOperationIds,
  emailOperationMetadata,
  createEmailModuleClient
} from './modules/email.generated.js';
import {
  type EmailCampaignsContractMap,
  type EmailCampaignsFlatMethods,
  type EmailCampaignsModuleClient,
  emailCampaignsMethodEntries,
  emailCampaignsOperationIds,
  emailCampaignsOperationMetadata,
  createEmailCampaignsModuleClient
} from './modules/email-campaigns.generated.js';
import {
  type FilesContractMap,
  type FilesFlatMethods,
  type FilesModuleClient,
  filesMethodEntries,
  filesOperationIds,
  filesOperationMetadata,
  createFilesModuleClient
} from './modules/files.generated.js';
import {
  type FlowContractMap,
  type FlowFlatMethods,
  type FlowModuleClient,
  flowMethodEntries,
  flowOperationIds,
  flowOperationMetadata,
  createFlowModuleClient
} from './modules/flow.generated.js';
import {
  type FormsContractMap,
  type FormsFlatMethods,
  type FormsModuleClient,
  formsMethodEntries,
  formsOperationIds,
  formsOperationMetadata,
  createFormsModuleClient
} from './modules/forms.generated.js';
import {
  type InstallmentsContractMap,
  type InstallmentsFlatMethods,
  type InstallmentsModuleClient,
  installmentsMethodEntries,
  installmentsOperationIds,
  installmentsOperationMetadata,
  createInstallmentsModuleClient
} from './modules/installments.generated.js';
import {
  type IntegrationsContractMap,
  type IntegrationsFlatMethods,
  type IntegrationsModuleClient,
  integrationsMethodEntries,
  integrationsOperationIds,
  integrationsOperationMetadata,
  createIntegrationsModuleClient
} from './modules/integrations.generated.js';
import {
  type InvoicesContractMap,
  type InvoicesFlatMethods,
  type InvoicesModuleClient,
  invoicesMethodEntries,
  invoicesOperationIds,
  invoicesOperationMetadata,
  createInvoicesModuleClient
} from './modules/invoices.generated.js';
import {
  type MarketingContractMap,
  type MarketingFlatMethods,
  type MarketingModuleClient,
  marketingMethodEntries,
  marketingOperationIds,
  marketingOperationMetadata,
  createMarketingModuleClient
} from './modules/marketing.generated.js';
import {
  type MediaContractMap,
  type MediaFlatMethods,
  type MediaModuleClient,
  mediaMethodEntries,
  mediaOperationIds,
  mediaOperationMetadata,
  createMediaModuleClient
} from './modules/media.generated.js';
import {
  type MeetingsContractMap,
  type MeetingsFlatMethods,
  type MeetingsModuleClient,
  meetingsMethodEntries,
  meetingsOperationIds,
  meetingsOperationMetadata,
  createMeetingsModuleClient
} from './modules/meetings.generated.js';
import {
  type NotificationsContractMap,
  type NotificationsFlatMethods,
  type NotificationsModuleClient,
  notificationsMethodEntries,
  notificationsOperationIds,
  notificationsOperationMetadata,
  createNotificationsModuleClient
} from './modules/notifications.generated.js';
import {
  type OffersContractMap,
  type OffersFlatMethods,
  type OffersModuleClient,
  offersMethodEntries,
  offersOperationIds,
  offersOperationMetadata,
  createOffersModuleClient
} from './modules/offers.generated.js';
import {
  type OnboardingContractMap,
  type OnboardingFlatMethods,
  type OnboardingModuleClient,
  onboardingMethodEntries,
  onboardingOperationIds,
  onboardingOperationMetadata,
  createOnboardingModuleClient
} from './modules/onboarding.generated.js';
import {
  type OperationsContractMap,
  type OperationsFlatMethods,
  type OperationsModuleClient,
  operationsMethodEntries,
  operationsOperationIds,
  operationsOperationMetadata,
  createOperationsModuleClient
} from './modules/operations.generated.js';
import {
  type OutreachContractMap,
  type OutreachFlatMethods,
  type OutreachModuleClient,
  outreachMethodEntries,
  outreachOperationIds,
  outreachOperationMetadata,
  createOutreachModuleClient
} from './modules/outreach.generated.js';
import {
  type PartnersContractMap,
  type PartnersFlatMethods,
  type PartnersModuleClient,
  partnersMethodEntries,
  partnersOperationIds,
  partnersOperationMetadata,
  createPartnersModuleClient
} from './modules/partners.generated.js';
import {
  type PaymentsContractMap,
  type PaymentsFlatMethods,
  type PaymentsModuleClient,
  paymentsMethodEntries,
  paymentsOperationIds,
  paymentsOperationMetadata,
  createPaymentsModuleClient
} from './modules/payments.generated.js';
import {
  type PaywiseContractMap,
  type PaywiseFlatMethods,
  type PaywiseModuleClient,
  paywiseMethodEntries,
  paywiseOperationIds,
  paywiseOperationMetadata,
  createPaywiseModuleClient
} from './modules/paywise.generated.js';
import {
  type PhoneContractMap,
  type PhoneFlatMethods,
  type PhoneModuleClient,
  phoneMethodEntries,
  phoneOperationIds,
  phoneOperationMetadata,
  createPhoneModuleClient
} from './modules/phone.generated.js';
import {
  type PowerDialerContractMap,
  type PowerDialerFlatMethods,
  type PowerDialerModuleClient,
  powerDialerMethodEntries,
  powerDialerOperationIds,
  powerDialerOperationMetadata,
  createPowerDialerModuleClient
} from './modules/power-dialer.generated.js';
import {
  type ProductsContractMap,
  type ProductsFlatMethods,
  type ProductsModuleClient,
  productsMethodEntries,
  productsOperationIds,
  productsOperationMetadata,
  createProductsModuleClient
} from './modules/products.generated.js';
import {
  type PublicContractMap,
  type PublicFlatMethods,
  type PublicModuleClient,
  publicMethodEntries,
  publicOperationIds,
  publicOperationMetadata,
  createPublicModuleClient
} from './modules/public.generated.js';
import {
  type RepositoriesContractMap,
  type RepositoriesFlatMethods,
  type RepositoriesModuleClient,
  repositoriesMethodEntries,
  repositoriesOperationIds,
  repositoriesOperationMetadata,
  createRepositoriesModuleClient
} from './modules/repositories.generated.js';
import {
  type ResearchContractMap,
  type ResearchFlatMethods,
  type ResearchModuleClient,
  researchMethodEntries,
  researchOperationIds,
  researchOperationMetadata,
  createResearchModuleClient
} from './modules/research.generated.js';
import {
  type SandboxContractMap,
  type SandboxFlatMethods,
  type SandboxModuleClient,
  sandboxMethodEntries,
  sandboxOperationIds,
  sandboxOperationMetadata,
  createSandboxModuleClient
} from './modules/sandbox.generated.js';
import {
  type SearchContractMap,
  type SearchFlatMethods,
  type SearchModuleClient,
  searchMethodEntries,
  searchOperationIds,
  searchOperationMetadata,
  createSearchModuleClient
} from './modules/search.generated.js';
import {
  type SetupWizardContractMap,
  type SetupWizardFlatMethods,
  type SetupWizardModuleClient,
  setupWizardMethodEntries,
  setupWizardOperationIds,
  setupWizardOperationMetadata,
  createSetupWizardModuleClient
} from './modules/setup-wizard.generated.js';
import {
  type SitesContractMap,
  type SitesFlatMethods,
  type SitesModuleClient,
  sitesMethodEntries,
  sitesOperationIds,
  sitesOperationMetadata,
  createSitesModuleClient
} from './modules/sites.generated.js';
import {
  type StorageContractMap,
  type StorageFlatMethods,
  type StorageModuleClient,
  storageMethodEntries,
  storageOperationIds,
  storageOperationMetadata,
  createStorageModuleClient
} from './modules/storage.generated.js';
import {
  type StudioContractMap,
  type StudioFlatMethods,
  type StudioModuleClient,
  studioMethodEntries,
  studioOperationIds,
  studioOperationMetadata,
  createStudioModuleClient
} from './modules/studio.generated.js';
import {
  type SupportContractMap,
  type SupportFlatMethods,
  type SupportModuleClient,
  supportMethodEntries,
  supportOperationIds,
  supportOperationMetadata,
  createSupportModuleClient
} from './modules/support.generated.js';
import {
  type UsersContractMap,
  type UsersFlatMethods,
  type UsersModuleClient,
  usersMethodEntries,
  usersOperationIds,
  usersOperationMetadata,
  createUsersModuleClient
} from './modules/users.generated.js';
import {
  type VideosContractMap,
  type VideosFlatMethods,
  type VideosModuleClient,
  videosMethodEntries,
  videosOperationIds,
  videosOperationMetadata,
  createVideosModuleClient
} from './modules/videos.generated.js';
import {
  type WebhooksContractMap,
  type WebhooksFlatMethods,
  type WebhooksModuleClient,
  webhooksMethodEntries,
  webhooksOperationIds,
  webhooksOperationMetadata,
  createWebhooksModuleClient
} from './modules/webhooks.generated.js';

export {
  type AgentApprovalDetails,
  agentApprovalHeader,
  type ApiAccountId,
  type ApiClientError,
  type ApiClientErrorCode,
  type ApiClientId,
  type ApiErrorCategory,
  type ApiFieldViolation,
  type ApiJsonObject,
  type ApiJsonPrimitive,
  type ApiJsonValue,
  type ApiNextAction,
  type ApiRateLimitMetadata,
  type ApiRecovery,
  type ApiResponseMetadata,
  type ApiTokenProvider,
  type ApiUserId,
  apiErrorCategories,
  createIdempotencyKey,
  type FetchLike,
  isMoreflowError,
  type MoreflowApiClientOptions,
  type OperationCallResponse,
  type OperationInvoker,
  type PublicApiDeclaredError,
  type PublicApiOperationMetadata,
  type RequestOptions,
  targetAccountHeader,
  verifyWebhook,
  type VerifyWebhookInput,
  WEBHOOK_TOLERANCE_SECONDS,
  type WebhookHeaders
} from './client-core.js';
export type { ApiOperationError } from './shared-types.generated.js';
export { type AccountContractMap, type AccountModuleClient, createAccountModuleClient } from './modules/account.generated.js';
export { type ActivitiesContractMap, type ActivitiesModuleClient, createActivitiesModuleClient } from './modules/activities.generated.js';
export { type AgentContractMap, type AgentModuleClient, createAgentModuleClient } from './modules/agent.generated.js';
export { type AiContractMap, type AiModuleClient, createAiModuleClient } from './modules/ai.generated.js';
export { type AnalyticsContractMap, type AnalyticsModuleClient, createAnalyticsModuleClient } from './modules/analytics.generated.js';
export { type AttentionContractMap, type AttentionModuleClient, createAttentionModuleClient } from './modules/attention.generated.js';
export { type AutomationsContractMap, type AutomationsModuleClient, createAutomationsModuleClient } from './modules/automations.generated.js';
export { type BillingContractMap, type BillingModuleClient, createBillingModuleClient } from './modules/billing.generated.js';
export { type ChatbotsContractMap, type ChatbotsModuleClient, createChatbotsModuleClient } from './modules/chatbots.generated.js';
export { type ClientsContractMap, type ClientsModuleClient, createClientsModuleClient } from './modules/clients.generated.js';
export { type CommunicationsContractMap, type CommunicationsModuleClient, createCommunicationsModuleClient } from './modules/communications.generated.js';
export { type ContractsContractMap, type ContractsModuleClient, createContractsModuleClient } from './modules/contracts.generated.js';
export { type ConversionsContractMap, type ConversionsModuleClient, createConversionsModuleClient } from './modules/conversions.generated.js';
export { type CrmContractMap, type CrmModuleClient, createCrmModuleClient } from './modules/crm.generated.js';
export { type DealsContractMap, type DealsModuleClient, createDealsModuleClient } from './modules/deals.generated.js';
export { type DomainsContractMap, type DomainsModuleClient, createDomainsModuleClient } from './modules/domains.generated.js';
export { type DunningContractMap, type DunningModuleClient, createDunningModuleClient } from './modules/dunning.generated.js';
export { type EmailContractMap, type EmailModuleClient, createEmailModuleClient } from './modules/email.generated.js';
export { type EmailCampaignsContractMap, type EmailCampaignsModuleClient, createEmailCampaignsModuleClient } from './modules/email-campaigns.generated.js';
export { type FilesContractMap, type FilesModuleClient, createFilesModuleClient } from './modules/files.generated.js';
export { type FlowContractMap, type FlowModuleClient, createFlowModuleClient } from './modules/flow.generated.js';
export { type FormsContractMap, type FormsModuleClient, createFormsModuleClient } from './modules/forms.generated.js';
export { type InstallmentsContractMap, type InstallmentsModuleClient, createInstallmentsModuleClient } from './modules/installments.generated.js';
export { type IntegrationsContractMap, type IntegrationsModuleClient, createIntegrationsModuleClient } from './modules/integrations.generated.js';
export { type InvoicesContractMap, type InvoicesModuleClient, createInvoicesModuleClient } from './modules/invoices.generated.js';
export { type MarketingContractMap, type MarketingModuleClient, createMarketingModuleClient } from './modules/marketing.generated.js';
export { type MediaContractMap, type MediaModuleClient, createMediaModuleClient } from './modules/media.generated.js';
export { type MeetingsContractMap, type MeetingsModuleClient, createMeetingsModuleClient } from './modules/meetings.generated.js';
export { type NotificationsContractMap, type NotificationsModuleClient, createNotificationsModuleClient } from './modules/notifications.generated.js';
export { type OffersContractMap, type OffersModuleClient, createOffersModuleClient } from './modules/offers.generated.js';
export { type OnboardingContractMap, type OnboardingModuleClient, createOnboardingModuleClient } from './modules/onboarding.generated.js';
export { type OperationsContractMap, type OperationsModuleClient, createOperationsModuleClient } from './modules/operations.generated.js';
export { type OutreachContractMap, type OutreachModuleClient, createOutreachModuleClient } from './modules/outreach.generated.js';
export { type PartnersContractMap, type PartnersModuleClient, createPartnersModuleClient } from './modules/partners.generated.js';
export { type PaymentsContractMap, type PaymentsModuleClient, createPaymentsModuleClient } from './modules/payments.generated.js';
export { type PaywiseContractMap, type PaywiseModuleClient, createPaywiseModuleClient } from './modules/paywise.generated.js';
export { type PhoneContractMap, type PhoneModuleClient, createPhoneModuleClient } from './modules/phone.generated.js';
export { type PowerDialerContractMap, type PowerDialerModuleClient, createPowerDialerModuleClient } from './modules/power-dialer.generated.js';
export { type ProductsContractMap, type ProductsModuleClient, createProductsModuleClient } from './modules/products.generated.js';
export { type PublicContractMap, type PublicModuleClient, createPublicModuleClient } from './modules/public.generated.js';
export { type RepositoriesContractMap, type RepositoriesModuleClient, createRepositoriesModuleClient } from './modules/repositories.generated.js';
export { type ResearchContractMap, type ResearchModuleClient, createResearchModuleClient } from './modules/research.generated.js';
export { type SandboxContractMap, type SandboxModuleClient, createSandboxModuleClient } from './modules/sandbox.generated.js';
export { type SearchContractMap, type SearchModuleClient, createSearchModuleClient } from './modules/search.generated.js';
export { type SetupWizardContractMap, type SetupWizardModuleClient, createSetupWizardModuleClient } from './modules/setup-wizard.generated.js';
export { type SitesContractMap, type SitesModuleClient, createSitesModuleClient } from './modules/sites.generated.js';
export { type StorageContractMap, type StorageModuleClient, createStorageModuleClient } from './modules/storage.generated.js';
export { type StudioContractMap, type StudioModuleClient, createStudioModuleClient } from './modules/studio.generated.js';
export { type SupportContractMap, type SupportModuleClient, createSupportModuleClient } from './modules/support.generated.js';
export { type UsersContractMap, type UsersModuleClient, createUsersModuleClient } from './modules/users.generated.js';
export { type VideosContractMap, type VideosModuleClient, createVideosModuleClient } from './modules/videos.generated.js';
export { type WebhooksContractMap, type WebhooksModuleClient, createWebhooksModuleClient } from './modules/webhooks.generated.js';

export type PublicApiContractMap =
  & AccountContractMap
  & ActivitiesContractMap
  & AgentContractMap
  & AiContractMap
  & AnalyticsContractMap
  & AttentionContractMap
  & AutomationsContractMap
  & BillingContractMap
  & ChatbotsContractMap
  & ClientsContractMap
  & CommunicationsContractMap
  & ContractsContractMap
  & ConversionsContractMap
  & CrmContractMap
  & DealsContractMap
  & DomainsContractMap
  & DunningContractMap
  & EmailContractMap
  & EmailCampaignsContractMap
  & FilesContractMap
  & FlowContractMap
  & FormsContractMap
  & InstallmentsContractMap
  & IntegrationsContractMap
  & InvoicesContractMap
  & MarketingContractMap
  & MediaContractMap
  & MeetingsContractMap
  & NotificationsContractMap
  & OffersContractMap
  & OnboardingContractMap
  & OperationsContractMap
  & OutreachContractMap
  & PartnersContractMap
  & PaymentsContractMap
  & PaywiseContractMap
  & PhoneContractMap
  & PowerDialerContractMap
  & ProductsContractMap
  & PublicContractMap
  & RepositoriesContractMap
  & ResearchContractMap
  & SandboxContractMap
  & SearchContractMap
  & SetupWizardContractMap
  & SitesContractMap
  & StorageContractMap
  & StudioContractMap
  & SupportContractMap
  & UsersContractMap
  & VideosContractMap
  & WebhooksContractMap;

export type PublicApiOperationId = keyof PublicApiContractMap;
export type OperationId = PublicApiOperationId;
export type OperationInput<Id extends PublicApiOperationId> = PublicApiContractMap[Id]['input'];
export type OperationOutput<Id extends PublicApiOperationId> = PublicApiContractMap[Id]['output'];
export type OperationError<Id extends PublicApiOperationId> = PublicApiContractMap[Id]['error'];
export type PublicApiMutationId = "account.apiTokens.create" | "account.apiTokens.revoke" | "account.apiTokens.rotate" | "account.company.update" | "account.settings.update" | "activities.create" | "analytics.dashboards.create" | "analytics.dashboards.delete" | "analytics.dashboards.update" | "analytics.data.delete" | "analytics.experiments.allocation.update" | "analytics.experiments.complete" | "analytics.experiments.create" | "analytics.experiments.start" | "analytics.experiments.stop" | "analytics.experiments.update" | "analytics.experiments.variants.approve" | "analytics.experiments.variants.propose" | "analytics.experiments.variants.reject" | "analytics.experiments.winners.publish" | "analytics.flags.create" | "analytics.flags.delete" | "analytics.flags.propose" | "analytics.flags.update" | "analytics.goals.create" | "analytics.goals.delete" | "analytics.growthLoop.update" | "analytics.insights.alerts.create" | "analytics.insights.alerts.delete" | "analytics.insights.alerts.update" | "analytics.insights.create" | "analytics.insights.delete" | "analytics.insights.subscriptions.create" | "analytics.insights.subscriptions.delete" | "analytics.insights.subscriptions.update" | "analytics.insights.update" | "analytics.properties.create" | "analytics.properties.delete" | "analytics.properties.keys.rotate" | "analytics.properties.update" | "analytics.recordings.delete" | "analytics.reports.create" | "analytics.reports.delete" | "analytics.reports.schedule.delete" | "analytics.reports.schedule.pause" | "analytics.reports.schedule.resume" | "analytics.reports.schedule.update" | "analytics.reports.update" | "analytics.segments.create" | "analytics.segments.delete" | "analytics.segments.update" | "analytics.serverEvents.create" | "analytics.webVitals.alerts.create" | "analytics.webVitals.alerts.delete" | "analytics.webVitals.alerts.update" | "automations.create" | "automations.delete" | "automations.drafts.update" | "automations.editor.update" | "automations.failedRuns.acknowledgement.update" | "automations.pause" | "automations.publications.create" | "automations.resume" | "automations.runs.cancel" | "automations.runs.retry" | "automations.simulations.create" | "automations.templates.create" | "automations.update" | "billing.aiAutonomyBudget.update" | "chatbots.archive" | "chatbots.chat.support.agentMessages.create" | "chatbots.chat.support.resolutions.create" | "chatbots.create" | "chatbots.delete" | "chatbots.publish" | "chatbots.rag.batchDelete" | "chatbots.rag.delete" | "chatbots.rag.index.run" | "chatbots.rag.sources.import" | "chatbots.rag.sources.qa.create" | "chatbots.rag.sources.qa.update" | "chatbots.rag.sources.tags.update" | "chatbots.rag.sources.text.create" | "chatbots.rag.sources.url.create" | "chatbots.rag.sources.url.import" | "chatbots.rag.uploads.cancel" | "chatbots.rag.uploads.complete" | "chatbots.rag.uploads.start" | "chatbots.settings.update" | "chatbots.suggestions.archive" | "chatbots.suggestions.unarchive" | "chatbots.unarchive" | "clients.batchDelete" | "clients.consent.eventBatches.create" | "clients.contactPoints.create" | "clients.contactPoints.delete" | "clients.contactPoints.primary.update" | "clients.contactPoints.update" | "clients.create" | "clients.customFields.archive" | "clients.customFields.unarchive" | "clients.customFields.update" | "clients.customFieldValues.update" | "clients.delete" | "clients.duplicates.dismissals.create" | "clients.editPolicy.update" | "clients.followUps.complete" | "clients.followUps.create" | "clients.followUps.delete" | "clients.followUps.import" | "clients.followUps.manager.transferOwnership" | "clients.followUps.occurrences.update" | "clients.followUps.restore" | "clients.followUps.update" | "clients.import.documentAttachments.create" | "clients.import.reverts.create" | "clients.inboundAssignment.update" | "clients.lifecycle.blocks.create" | "clients.lifecycle.blocks.delete" | "clients.merges.create" | "clients.notes.create" | "clients.notes.delete" | "clients.notes.update" | "clients.owner.batchUpdate" | "clients.owner.bulkJobs.create" | "clients.public.checkoutOtps.create" | "clients.public.checkoutOtps.verify" | "clients.restore" | "clients.status.batchUpdate" | "clients.tags.batchCreate" | "clients.tags.batchDelete" | "clients.tags.bulkJobs.create" | "clients.tags.color.update" | "clients.tags.delete" | "clients.tags.merges.create" | "clients.tags.name.update" | "clients.tags.update" | "clients.update" | "clients.uploadLinks.shareLinks.create" | "clients.uploadLinks.shareLinks.delete" | "clients.uploadLinks.shareLinks.update" | "communications.conversations.create" | "communications.conversations.delete" | "communications.conversations.restore" | "communications.conversations.update" | "communications.emailAccounts.sendLimits.update" | "communications.emailAccounts.visibility.update" | "communications.emailDraft.generate" | "communications.messages.scheduled.cancel" | "communications.messages.scheduled.create" | "communications.messages.scheduled.update" | "communications.messages.send" | "communications.portalLinks.send" | "communications.replyClassifications.create" | "contracts.cancel" | "contracts.create" | "contracts.deal.update" | "contracts.decline" | "contracts.delete" | "contracts.emailResends.create" | "contracts.envelopes.completeCompany" | "contracts.envelopes.create" | "contracts.expire" | "contracts.fromDraft.create" | "contracts.items.create" | "contracts.items.delete" | "contracts.items.update" | "contracts.paymentConfig.update" | "contracts.paymentLinkSends.create" | "contracts.paymentWarningSends.create" | "contracts.send" | "contracts.sign" | "contracts.sms.create" | "contracts.templates.update" | "contracts.update" | "contracts.withdraw" | "conversions.dealWonSettings.update" | "crm.workspaceTemplates.apply" | "deals.archive" | "deals.batchUpdate" | "deals.comments.create" | "deals.comments.delete" | "deals.comments.update" | "deals.conversationLinks.create" | "deals.conversationLinks.delete" | "deals.create" | "deals.fileLinks.create" | "deals.fileLinks.delete" | "deals.outcome.update" | "deals.pipelines.create" | "deals.pipelines.delete" | "deals.pipelines.stages.create" | "deals.pipelines.stages.delete" | "deals.pipelines.stages.update" | "deals.pipelines.update" | "deals.pipelines.wonHandoff.update" | "deals.stage.update" | "deals.unarchive" | "deals.update" | "deals.wonHandoffs.create" | "domains.dns.delegation.verify" | "domains.dns.records.create" | "domains.dns.records.delete" | "domains.dns.records.update" | "domains.dns.zones.delete" | "domains.dns.zones.import" | "dunning.clientCustomerType.update" | "dunning.settings.update" | "email.senderSettings.update" | "email.sendingDomains.warmup.update" | "email.suppressions.delete" | "email.trackingSettings.update" | "emailCampaigns.audiences.create" | "emailCampaigns.audiences.delete" | "emailCampaigns.audiences.update" | "emailCampaigns.create" | "emailCampaigns.delete" | "emailCampaigns.domainVerifiedSends.create" | "emailCampaigns.doubleOptInSettings.update" | "emailCampaigns.duplicate" | "emailCampaigns.pause" | "emailCampaigns.reEngagementSequences.create" | "emailCampaigns.reEngagementSettings.update" | "emailCampaigns.resume" | "emailCampaigns.schedule" | "emailCampaigns.schedules.delete" | "emailCampaigns.send" | "emailCampaigns.sequencePauses.create" | "emailCampaigns.sequences.create" | "emailCampaigns.sequences.enroll" | "emailCampaigns.sequences.pause" | "emailCampaigns.sequences.unenroll" | "emailCampaigns.sequences.update" | "emailCampaigns.templates.create" | "emailCampaigns.templates.delete" | "emailCampaigns.templates.update" | "emailCampaigns.testSends.create" | "emailCampaigns.update" | "files.batchDelete" | "files.create" | "files.delete" | "files.folders.create" | "files.folders.delete" | "files.location.update" | "files.name.update" | "files.restore" | "files.update" | "flow.agents.workspace.files.create" | "flow.agents.workspace.files.delete" | "flow.agents.workspace.files.update" | "flow.findingDismissals.create" | "flow.findingFeedback.create" | "flow.followUpCancellations.create" | "flow.followUps.create" | "flow.memories.create" | "flow.memories.delete" | "flow.memories.update" | "flow.proposals.comments.create" | "flow.proposals.create" | "forms.allowedDomains.update" | "forms.create" | "forms.draft.update" | "forms.publish" | "forms.submissions.submit" | "installments.cancel" | "installments.charges.create" | "installments.manualPayments.create" | "installments.pause" | "installments.paymentLinks.create" | "installments.paymentMethod.update" | "installments.resume" | "installments.revisions.create" | "integrations.externalTools.connections.test" | "integrations.externalTools.connections.tools.import" | "integrations.externalTools.openApi.specs.import" | "integrations.externalTools.openApi.specs.propose" | "integrations.fahrplan.clients.create" | "integrations.fahrplan.clients.syncs.create" | "invoices.cancel" | "invoices.create" | "invoices.emailSends.create" | "invoices.pay" | "invoices.pdf.create" | "invoices.send" | "marketing.ads.clickTaggingApplications.create" | "marketing.ads.finalUrlApplications.create" | "marketing.ads.recommendationApplications.create" | "marketing.businessContext.update" | "marketing.businessContext.websiteDraft.create" | "marketing.experiments.create" | "marketing.experiments.update" | "marketing.googleAds.adGroups.create" | "marketing.googleAds.bidAdjustments.update" | "marketing.googleAds.campaignBiddingTarget.update" | "marketing.googleAds.campaignBudget.update" | "marketing.googleAds.campaigns.create" | "marketing.googleAds.keywords.create" | "marketing.googleAds.negativeKeywords.create" | "marketing.googleAds.negativeKeywords.delete" | "marketing.googleAds.resourceStatus.update" | "marketing.googleAds.responsiveSearchAds.create" | "marketing.googleAds.responsiveSearchAds.update" | "marketing.metaAds.ads.create" | "marketing.metaAds.ads.update" | "marketing.metaAds.adSetBid.update" | "marketing.metaAds.adSetBudget.update" | "marketing.metaAds.adSets.create" | "marketing.metaAds.adSets.update" | "marketing.metaAds.assets.create" | "marketing.metaAds.campaigns.create" | "marketing.metaAds.conversions.backfillRuns.create" | "marketing.metaAds.conversionSettings.update" | "marketing.metaAds.creatives.create" | "marketing.metaAds.resourceStatus.update" | "marketing.openaiAds.adGroups.create" | "marketing.openaiAds.adGroups.update" | "marketing.openaiAds.ads.create" | "marketing.openaiAds.ads.update" | "marketing.openaiAds.campaigns.create" | "marketing.openaiAds.campaigns.update" | "marketing.openaiAds.conversions.retries.create" | "marketing.openaiAds.conversions.testEvents.create" | "marketing.openaiAds.images.create" | "marketing.openaiAds.resourceStatus.update" | "marketing.targets.create" | "marketing.targets.delete" | "marketing.targets.update" | "marketing.tiktokAds.adGroupBid.update" | "marketing.tiktokAds.adGroupBudget.update" | "marketing.tiktokAds.adGroups.create" | "marketing.tiktokAds.adGroups.update" | "marketing.tiktokAds.ads.create" | "marketing.tiktokAds.ads.update" | "marketing.tiktokAds.assets.create" | "marketing.tiktokAds.campaignBudget.update" | "marketing.tiktokAds.campaigns.create" | "marketing.tiktokAds.campaigns.update" | "marketing.tiktokAds.conversions.backfillRuns.create" | "marketing.tiktokAds.conversions.testEvents.create" | "marketing.tiktokAds.leadImports.create" | "marketing.tiktokAds.lookalikes.create" | "marketing.tiktokAds.resource.delete" | "marketing.tiktokAds.resourceStatus.update" | "marketing.tiktokAds.segmentAudiences.create" | "marketing.tiktokAds.sparkPostAuthorizations.create" | "media.assets.create" | "media.assets.delete" | "media.assets.import" | "media.assets.inlineUploads.create" | "media.images.create" | "media.jobs.cancel" | "media.jobs.reconcile" | "media.transcriptions.create" | "media.uploadSessions.cancel" | "media.uploadSessions.complete" | "media.uploadSessions.part.complete" | "media.uploadSessions.partUrls.create" | "media.uploadSessions.start" | "meetings.attendance.update" | "meetings.availabilityRules.delete" | "meetings.availabilityRules.update" | "meetings.bookingDomains.update" | "meetings.calendars.update" | "meetings.cancel" | "meetings.create" | "meetings.events.create" | "meetings.events.update" | "meetings.groupSessions.attendanceImports.create" | "meetings.groupSessions.attendeeNotifications.create" | "meetings.groupSessions.attendeeRemovals.create" | "meetings.groupSessions.cancellations.create" | "meetings.groupSessions.create" | "meetings.groupSessions.delete" | "meetings.groupSessions.moves.create" | "meetings.groupSessions.update" | "meetings.groupSessions.waitlistEntries.create" | "meetings.groupSessions.waitlistEntries.delete" | "meetings.groupSessions.waitlistEntries.position.update" | "meetings.groupSessions.waitlistSeatOffers.create" | "meetings.memberSettings.update" | "meetings.participants.create" | "meetings.participants.delete" | "meetings.participants.rotateLink" | "meetings.participants.update" | "meetings.public.bookings.cancel" | "meetings.public.bookings.complete" | "meetings.public.bookings.create" | "meetings.public.bookings.reschedule" | "meetings.public.reservations.cancel" | "meetings.public.reservations.create" | "meetings.reschedule" | "meetings.rooms.agent.create" | "meetings.rooms.agent.delete" | "meetings.rooms.agent.mode.update" | "meetings.rooms.create" | "meetings.rooms.stop" | "meetings.status.update" | "meetings.types.archive" | "meetings.types.bookingForm.update" | "meetings.types.calendarSync.update" | "meetings.types.confirmationEmail.update" | "meetings.types.create" | "meetings.types.details.update" | "meetings.types.duplicate" | "meetings.types.hostLocation.update" | "meetings.types.internalSettings.update" | "meetings.types.payment.update" | "meetings.types.publish" | "meetings.types.schedule.update" | "meetings.types.testConfirmationEmails.create" | "meetings.types.unarchive" | "meetings.types.unpublish" | "meetings.types.visibility.update" | "meetings.types.waitlist.update" | "meetings.types.webinar.update" | "meetings.webinarFunnels.archive" | "meetings.webinarFunnels.create" | "meetings.webinarFunnels.unarchive" | "meetings.webinarFunnels.update" | "notifications.preferences.update" | "notifications.reminderPreferences.update" | "notifications.user.read.update" | "offers.accept" | "offers.cancel" | "offers.create" | "offers.deal.update" | "offers.decline" | "offers.duplicate" | "offers.expire" | "offers.revisions.create" | "offers.send" | "offers.update" | "outreach.connections.verifications.create" | "outreach.settings.update" | "partners.alertRules.update" | "partners.clients.healthChecks.run" | "partners.collaborations.delete" | "partners.collaborations.openings.create" | "partners.collaborations.requests.create" | "partners.collaboratorAssignments.create" | "partners.collaboratorAssignments.delete" | "partners.workspaceTemplates.delete" | "partners.workspaceTemplates.versions.create" | "payments.create" | "payments.refunds.create" | "paywise.account.create" | "paywise.claimImports.create" | "paywise.claimImports.retry" | "paywise.contractClaimHandovers.create" | "paywise.debtCollection.enabled.update" | "paywise.debtCollection.settings.update" | "paywise.debtorPayments.create" | "paywise.importedClaims.update" | "paywise.onboarding.update" | "paywise.requestToClientAnswers.create" | "phone.callHangUps.create" | "phone.calls.summary.create" | "phone.calls.voicemailDrops.create" | "phone.calls.wrapUp.update" | "phone.numbers.callTracking.delete" | "phone.numbers.callTracking.update" | "phone.numbers.update" | "phone.outboundCalls.create" | "phone.recordings.transcription.create" | "powerDialer.queueItems.cancel" | "powerDialer.queueItems.create" | "powerDialer.sessions.create" | "products.archive" | "products.create" | "products.digitalAssets.create" | "products.digitalAssets.delete" | "products.discountCodeReactivations.create" | "products.discountCodes.create" | "products.discountCodes.delete" | "products.discountCodes.update" | "products.duplicate" | "products.status.update" | "products.unarchive" | "products.update" | "repositories.changes.cancel" | "repositories.changes.propose" | "repositories.connect" | "repositories.disconnect" | "repositories.github.create" | "repositories.github.installLinks.create" | "repositories.update" | "repositories.verify" | "research.leads.candidateImports.create" | "research.leads.crawls.create" | "research.leads.discoveries.create" | "research.leads.discoveryCrawls.create" | "research.leads.emailChecks.create" | "research.leads.enrichments.create" | "research.leads.extractions.create" | "research.leads.personalizations.create" | "research.leads.personalizations.update" | "research.leads.playbooks.create" | "research.leads.playbooks.delete" | "research.leads.playbooks.run" | "research.leads.playbooks.update" | "research.leads.reviewQueue.update" | "research.leads.scores.create" | "research.leads.suppressions.delete" | "research.leads.suppressions.update" | "sandbox.agentTrial.delete" | "setupWizard.dataImport.update" | "setupWizard.steps.notNeeded.update" | "sites.analytics.disable" | "sites.analytics.enable" | "sites.audits.create" | "sites.buildVariables.delete" | "sites.buildVariables.update" | "sites.changes.propose" | "sites.create" | "sites.delete" | "sites.deployments.cancel" | "sites.deployments.create" | "sites.deployments.publish" | "sites.deployments.rollback" | "sites.domains.create" | "sites.domains.delete" | "sites.domains.update" | "sites.domains.verify" | "sites.migrations.builds.create" | "sites.migrations.cancel" | "sites.migrations.crawls.create" | "sites.migrations.create" | "sites.migrations.delete" | "sites.migrations.handOver.run" | "sites.migrations.ownership.verify" | "sites.migrations.plans.generate" | "sites.migrations.plans.update" | "sites.migrations.publish" | "sites.migrations.staging.delete" | "sites.migrations.start" | "sites.parity.run" | "sites.parity.visual.run" | "sites.previews.protection.update" | "sites.searchConsole.indexingRequests.create" | "sites.searchConsole.sitemaps.create" | "sites.seo.actions.create" | "sites.seo.actions.execute" | "sites.seo.actions.reconcile" | "sites.seo.actions.update" | "sites.seo.ai.answers.generate" | "sites.seo.ai.answers.propose" | "sites.seo.ai.answers.verify" | "sites.seo.ai.improvements.create" | "sites.seo.ai.offsite.complete" | "sites.seo.ai.offsite.propose" | "sites.seo.ai.prompts.create" | "sites.seo.ai.prompts.delete" | "sites.seo.ai.prompts.run" | "sites.seo.ai.prompts.schedule.update" | "sites.seo.articles.approve" | "sites.seo.articles.create" | "sites.seo.articles.generate" | "sites.seo.articles.generateRevision" | "sites.seo.articles.update" | "sites.seo.auditFindings.assign" | "sites.seo.auditFindings.deferrals.create" | "sites.seo.auditFindings.dismissals.create" | "sites.seo.audits.create" | "sites.seo.audits.run" | "sites.seo.crmOutcomes.import" | "sites.seo.indexCoverage.scheduleRechecks" | "sites.seo.indexCoverage.submit" | "sites.seo.indexCoverage.update" | "sites.seo.indexNow.create" | "sites.seo.indexNow.verify" | "sites.seo.insights.generate" | "sites.seo.inspections.run" | "sites.seo.inventory.reconcile" | "sites.seo.local.gridRuns.create" | "sites.seo.local.gridRuns.reconcile" | "sites.seo.local.keywords.create" | "sites.seo.local.keywords.delete" | "sites.seo.local.locations.create" | "sites.seo.local.locations.delete" | "sites.seo.local.locations.update" | "sites.seo.market.update" | "sites.seo.opportunities.assign" | "sites.seo.opportunities.create" | "sites.seo.opportunities.delete" | "sites.seo.opportunities.generate" | "sites.seo.opportunities.generatePages" | "sites.seo.opportunities.keyword.assign" | "sites.seo.opportunities.update" | "sites.seo.opportunityPlans.update" | "sites.seo.outcomeEvents.import" | "sites.seo.outcomes.create" | "sites.seo.pages.reconcileDiagnosis" | "sites.seo.pages.update" | "sites.seo.pageSpeed.checks.create" | "sites.seo.pageSpeed.checks.update" | "sites.seo.performance.comparisons.create" | "sites.seo.performance.observations.import" | "sites.seo.plans.propose" | "sites.seo.plans.run" | "sites.seo.publications.create" | "sites.seo.publications.reconcile" | "sites.seo.publications.verify" | "sites.seo.rankTracking.keywords.create" | "sites.seo.rankTracking.keywords.delete" | "sites.seo.rankTracking.keywords.import" | "sites.seo.rankTracking.run" | "sites.seo.rankTracking.schedule.update" | "sites.seo.siteContext.create" | "sites.seo.siteContext.update" | "sites.seo.targets.create" | "sites.seo.targets.reconcile" | "sites.seo.websiteAnalysis.create" | "sites.seo.websiteChanges.create" | "sites.seo.work.create" | "sites.seo.work.evidence.create" | "sites.seo.work.update" | "sites.update" | "sites.variables.delete" | "sites.variables.grants.create" | "storage.inlineUploads.create" | "storage.objects.import" | "storage.uploads.cancel" | "storage.uploads.complete" | "storage.uploads.start" | "studio.ads.briefs.propose" | "studio.ads.hooks.propose" | "studio.ads.scripts.generate" | "studio.ads.variants.create" | "studio.ads.variants.launches.create" | "studio.ads.variants.publications.create" | "studio.characters.archive" | "studio.characters.create" | "studio.characters.delete" | "studio.characters.lookProfile.generations.create" | "studio.characters.references.delete" | "studio.characters.references.update" | "studio.characters.unarchive" | "studio.characters.update" | "studio.exports.cancel" | "studio.exports.start" | "studio.generations.cancel" | "studio.generations.start" | "studio.ideas.generate" | "studio.ideas.update" | "studio.ideation.ideas.create" | "studio.ideation.messages.create" | "studio.ideation.sessions.create" | "studio.posts.cancel" | "studio.posts.create" | "studio.posts.delete" | "studio.posts.publish" | "studio.posts.schedule" | "studio.posts.update" | "studio.projects.archive" | "studio.projects.brief.propose" | "studio.projects.create" | "studio.projects.delete" | "studio.projects.unarchive" | "studio.projects.update" | "studio.research.cancel" | "studio.research.start" | "studio.settings.update" | "studio.videos.brief.propose" | "studio.videos.changes.propose" | "studio.videos.create" | "studio.videos.delete" | "studio.videos.dialogue.update" | "studio.videos.duplicate" | "studio.videos.keyframes.approve" | "studio.videos.keyframes.create" | "studio.videos.narration.script.update" | "studio.videos.narration.update" | "studio.videos.scenes.narration.retry" | "studio.videos.scenes.retry" | "studio.videos.takes.delete" | "studio.videos.takes.outcome.update" | "studio.videos.takes.restore" | "studio.videos.update" | "studio.videos.versions.create" | "studio.videos.versions.rollback" | "support.cases.create" | "support.cases.messages.create" | "users.invites.create" | "users.invites.revoke" | "users.invites.send" | "users.memberships.delete" | "users.memberships.disable" | "users.memberships.enable" | "users.memberships.role.update" | "videos.captions.regenerations.create" | "videos.captions.update" | "videos.delete" | "videos.imports.create" | "videos.shares.create" | "videos.shares.links.create" | "videos.shares.revoke" | "videos.shares.update" | "videos.update" | "videos.uploads.cancel" | "videos.uploads.complete" | "videos.uploads.partUrls.create" | "videos.uploads.start" | "webhooks.deliveries.redeliver" | "webhooks.endpoints.create" | "webhooks.endpoints.delete" | "webhooks.endpoints.enabled.update" | "webhooks.endpoints.rotateSecret" | "webhooks.endpoints.test" | "webhooks.endpoints.update";
export type PublicApiIdempotentOperationId = "account.apiTokens.create" | "account.apiTokens.revoke" | "account.apiTokens.rotate" | "account.company.update" | "account.settings.update" | "activities.create" | "analytics.dashboards.create" | "analytics.dashboards.delete" | "analytics.dashboards.update" | "analytics.data.delete" | "analytics.experiments.allocation.update" | "analytics.experiments.complete" | "analytics.experiments.create" | "analytics.experiments.start" | "analytics.experiments.stop" | "analytics.experiments.update" | "analytics.experiments.variants.approve" | "analytics.experiments.variants.propose" | "analytics.experiments.variants.reject" | "analytics.experiments.winners.publish" | "analytics.flags.create" | "analytics.flags.delete" | "analytics.flags.propose" | "analytics.flags.update" | "analytics.goals.create" | "analytics.goals.delete" | "analytics.growthLoop.update" | "analytics.insights.alerts.create" | "analytics.insights.alerts.delete" | "analytics.insights.alerts.update" | "analytics.insights.create" | "analytics.insights.delete" | "analytics.insights.subscriptions.create" | "analytics.insights.subscriptions.delete" | "analytics.insights.subscriptions.update" | "analytics.insights.update" | "analytics.properties.create" | "analytics.properties.delete" | "analytics.properties.keys.rotate" | "analytics.properties.update" | "analytics.recordings.delete" | "analytics.reports.create" | "analytics.reports.delete" | "analytics.reports.schedule.delete" | "analytics.reports.schedule.pause" | "analytics.reports.schedule.resume" | "analytics.reports.schedule.update" | "analytics.reports.update" | "analytics.segments.create" | "analytics.segments.delete" | "analytics.segments.update" | "analytics.serverEvents.create" | "analytics.webVitals.alerts.create" | "analytics.webVitals.alerts.delete" | "analytics.webVitals.alerts.update" | "automations.create" | "automations.delete" | "automations.drafts.update" | "automations.editor.update" | "automations.failedRuns.acknowledgement.update" | "automations.pause" | "automations.publications.create" | "automations.resume" | "automations.runs.cancel" | "automations.runs.retry" | "automations.simulations.create" | "automations.templates.create" | "automations.update" | "billing.aiAutonomyBudget.update" | "chatbots.archive" | "chatbots.chat.support.agentMessages.create" | "chatbots.chat.support.resolutions.create" | "chatbots.create" | "chatbots.delete" | "chatbots.publish" | "chatbots.rag.batchDelete" | "chatbots.rag.delete" | "chatbots.rag.index.run" | "chatbots.rag.sources.import" | "chatbots.rag.sources.qa.create" | "chatbots.rag.sources.qa.update" | "chatbots.rag.sources.tags.update" | "chatbots.rag.sources.text.create" | "chatbots.rag.sources.url.create" | "chatbots.rag.sources.url.import" | "chatbots.rag.uploads.cancel" | "chatbots.rag.uploads.complete" | "chatbots.rag.uploads.start" | "chatbots.settings.update" | "chatbots.suggestions.archive" | "chatbots.suggestions.unarchive" | "chatbots.unarchive" | "clients.batchDelete" | "clients.consent.eventBatches.create" | "clients.contactPoints.create" | "clients.contactPoints.delete" | "clients.contactPoints.primary.update" | "clients.contactPoints.update" | "clients.create" | "clients.customFields.archive" | "clients.customFields.unarchive" | "clients.customFields.update" | "clients.customFieldValues.update" | "clients.delete" | "clients.duplicates.dismissals.create" | "clients.editPolicy.update" | "clients.followUps.complete" | "clients.followUps.create" | "clients.followUps.delete" | "clients.followUps.import" | "clients.followUps.manager.transferOwnership" | "clients.followUps.occurrences.update" | "clients.followUps.restore" | "clients.followUps.update" | "clients.import.documentAttachments.create" | "clients.import.reverts.create" | "clients.inboundAssignment.update" | "clients.lifecycle.blocks.create" | "clients.lifecycle.blocks.delete" | "clients.merges.create" | "clients.notes.create" | "clients.notes.delete" | "clients.notes.update" | "clients.owner.batchUpdate" | "clients.owner.bulkJobs.create" | "clients.public.checkoutOtps.create" | "clients.public.checkoutOtps.verify" | "clients.restore" | "clients.status.batchUpdate" | "clients.tags.batchCreate" | "clients.tags.batchDelete" | "clients.tags.bulkJobs.create" | "clients.tags.color.update" | "clients.tags.delete" | "clients.tags.merges.create" | "clients.tags.name.update" | "clients.tags.update" | "clients.update" | "clients.uploadLinks.shareLinks.create" | "clients.uploadLinks.shareLinks.delete" | "clients.uploadLinks.shareLinks.update" | "communications.conversations.create" | "communications.conversations.delete" | "communications.conversations.restore" | "communications.conversations.update" | "communications.emailAccounts.sendLimits.update" | "communications.emailAccounts.visibility.update" | "communications.emailDraft.generate" | "communications.messages.scheduled.cancel" | "communications.messages.scheduled.create" | "communications.messages.scheduled.update" | "communications.messages.send" | "communications.portalLinks.send" | "communications.replyClassifications.create" | "contracts.cancel" | "contracts.create" | "contracts.deal.update" | "contracts.decline" | "contracts.delete" | "contracts.emailResends.create" | "contracts.envelopes.completeCompany" | "contracts.envelopes.create" | "contracts.expire" | "contracts.fromDraft.create" | "contracts.items.create" | "contracts.items.delete" | "contracts.items.update" | "contracts.paymentConfig.update" | "contracts.paymentLinkSends.create" | "contracts.paymentWarningSends.create" | "contracts.send" | "contracts.sign" | "contracts.sms.create" | "contracts.templates.update" | "contracts.update" | "contracts.withdraw" | "conversions.dealWonSettings.update" | "crm.workspaceTemplates.apply" | "deals.archive" | "deals.batchUpdate" | "deals.comments.create" | "deals.comments.delete" | "deals.comments.update" | "deals.conversationLinks.create" | "deals.conversationLinks.delete" | "deals.create" | "deals.fileLinks.create" | "deals.fileLinks.delete" | "deals.outcome.update" | "deals.pipelines.create" | "deals.pipelines.delete" | "deals.pipelines.stages.create" | "deals.pipelines.stages.delete" | "deals.pipelines.stages.update" | "deals.pipelines.update" | "deals.pipelines.wonHandoff.update" | "deals.stage.update" | "deals.unarchive" | "deals.update" | "deals.wonHandoffs.create" | "domains.dns.delegation.verify" | "domains.dns.records.create" | "domains.dns.records.delete" | "domains.dns.records.update" | "domains.dns.zones.delete" | "domains.dns.zones.import" | "dunning.clientCustomerType.update" | "dunning.settings.update" | "email.senderSettings.update" | "email.sendingDomains.warmup.update" | "email.suppressions.delete" | "email.trackingSettings.update" | "emailCampaigns.audiences.create" | "emailCampaigns.audiences.delete" | "emailCampaigns.audiences.update" | "emailCampaigns.create" | "emailCampaigns.delete" | "emailCampaigns.domainVerifiedSends.create" | "emailCampaigns.doubleOptInSettings.update" | "emailCampaigns.duplicate" | "emailCampaigns.pause" | "emailCampaigns.reEngagementSequences.create" | "emailCampaigns.reEngagementSettings.update" | "emailCampaigns.resume" | "emailCampaigns.schedule" | "emailCampaigns.schedules.delete" | "emailCampaigns.send" | "emailCampaigns.sequencePauses.create" | "emailCampaigns.sequences.create" | "emailCampaigns.sequences.enroll" | "emailCampaigns.sequences.pause" | "emailCampaigns.sequences.unenroll" | "emailCampaigns.sequences.update" | "emailCampaigns.templates.create" | "emailCampaigns.templates.delete" | "emailCampaigns.templates.update" | "emailCampaigns.testSends.create" | "emailCampaigns.update" | "files.batchDelete" | "files.create" | "files.delete" | "files.folders.create" | "files.folders.delete" | "files.location.update" | "files.name.update" | "files.restore" | "files.update" | "flow.agents.workspace.files.create" | "flow.agents.workspace.files.delete" | "flow.agents.workspace.files.update" | "flow.findingDismissals.create" | "flow.findingFeedback.create" | "flow.followUpCancellations.create" | "flow.followUps.create" | "flow.memories.create" | "flow.memories.delete" | "flow.memories.update" | "flow.proposals.comments.create" | "flow.proposals.create" | "forms.allowedDomains.update" | "forms.create" | "forms.draft.update" | "forms.publish" | "installments.cancel" | "installments.charges.create" | "installments.manualPayments.create" | "installments.pause" | "installments.paymentLinks.create" | "installments.paymentMethod.update" | "installments.resume" | "installments.revisions.create" | "integrations.externalTools.connections.test" | "integrations.externalTools.connections.tools.import" | "integrations.externalTools.openApi.specs.import" | "integrations.externalTools.openApi.specs.propose" | "integrations.fahrplan.clients.create" | "integrations.fahrplan.clients.syncs.create" | "invoices.cancel" | "invoices.create" | "invoices.emailSends.create" | "invoices.pay" | "invoices.pdf.create" | "invoices.send" | "marketing.ads.clickTaggingApplications.create" | "marketing.ads.finalUrlApplications.create" | "marketing.ads.recommendationApplications.create" | "marketing.businessContext.update" | "marketing.businessContext.websiteDraft.create" | "marketing.experiments.create" | "marketing.experiments.update" | "marketing.googleAds.adGroups.create" | "marketing.googleAds.bidAdjustments.update" | "marketing.googleAds.campaignBiddingTarget.update" | "marketing.googleAds.campaignBudget.update" | "marketing.googleAds.campaigns.create" | "marketing.googleAds.keywords.create" | "marketing.googleAds.negativeKeywords.create" | "marketing.googleAds.negativeKeywords.delete" | "marketing.googleAds.resourceStatus.update" | "marketing.googleAds.responsiveSearchAds.create" | "marketing.googleAds.responsiveSearchAds.update" | "marketing.metaAds.ads.create" | "marketing.metaAds.ads.update" | "marketing.metaAds.adSetBid.update" | "marketing.metaAds.adSetBudget.update" | "marketing.metaAds.adSets.create" | "marketing.metaAds.adSets.update" | "marketing.metaAds.assets.create" | "marketing.metaAds.campaigns.create" | "marketing.metaAds.conversions.backfillRuns.create" | "marketing.metaAds.conversionSettings.update" | "marketing.metaAds.creatives.create" | "marketing.metaAds.resourceStatus.update" | "marketing.openaiAds.adGroups.create" | "marketing.openaiAds.adGroups.update" | "marketing.openaiAds.ads.create" | "marketing.openaiAds.ads.update" | "marketing.openaiAds.campaigns.create" | "marketing.openaiAds.campaigns.update" | "marketing.openaiAds.conversions.retries.create" | "marketing.openaiAds.conversions.testEvents.create" | "marketing.openaiAds.images.create" | "marketing.openaiAds.resourceStatus.update" | "marketing.targets.create" | "marketing.targets.delete" | "marketing.targets.update" | "marketing.tiktokAds.adGroupBid.update" | "marketing.tiktokAds.adGroupBudget.update" | "marketing.tiktokAds.adGroups.create" | "marketing.tiktokAds.adGroups.update" | "marketing.tiktokAds.ads.create" | "marketing.tiktokAds.ads.update" | "marketing.tiktokAds.assets.create" | "marketing.tiktokAds.campaignBudget.update" | "marketing.tiktokAds.campaigns.create" | "marketing.tiktokAds.campaigns.update" | "marketing.tiktokAds.conversions.backfillRuns.create" | "marketing.tiktokAds.conversions.testEvents.create" | "marketing.tiktokAds.leadImports.create" | "marketing.tiktokAds.lookalikes.create" | "marketing.tiktokAds.resource.delete" | "marketing.tiktokAds.resourceStatus.update" | "marketing.tiktokAds.segmentAudiences.create" | "marketing.tiktokAds.sparkPostAuthorizations.create" | "media.assets.create" | "media.assets.delete" | "media.assets.import" | "media.assets.inlineUploads.create" | "media.images.create" | "media.jobs.cancel" | "media.jobs.reconcile" | "media.transcriptions.create" | "media.uploadSessions.cancel" | "media.uploadSessions.complete" | "media.uploadSessions.part.complete" | "media.uploadSessions.partUrls.create" | "media.uploadSessions.start" | "meetings.attendance.update" | "meetings.availabilityRules.delete" | "meetings.availabilityRules.update" | "meetings.bookingDomains.update" | "meetings.calendars.update" | "meetings.cancel" | "meetings.create" | "meetings.events.create" | "meetings.events.update" | "meetings.groupSessions.attendanceImports.create" | "meetings.groupSessions.attendeeNotifications.create" | "meetings.groupSessions.attendeeRemovals.create" | "meetings.groupSessions.cancellations.create" | "meetings.groupSessions.create" | "meetings.groupSessions.delete" | "meetings.groupSessions.moves.create" | "meetings.groupSessions.update" | "meetings.groupSessions.waitlistEntries.create" | "meetings.groupSessions.waitlistEntries.delete" | "meetings.groupSessions.waitlistEntries.position.update" | "meetings.groupSessions.waitlistSeatOffers.create" | "meetings.memberSettings.update" | "meetings.participants.create" | "meetings.participants.delete" | "meetings.participants.rotateLink" | "meetings.participants.update" | "meetings.public.bookings.cancel" | "meetings.public.bookings.complete" | "meetings.public.bookings.create" | "meetings.public.bookings.reschedule" | "meetings.public.reservations.cancel" | "meetings.public.reservations.create" | "meetings.reschedule" | "meetings.rooms.agent.create" | "meetings.rooms.agent.delete" | "meetings.rooms.agent.mode.update" | "meetings.rooms.create" | "meetings.rooms.stop" | "meetings.status.update" | "meetings.types.archive" | "meetings.types.bookingForm.update" | "meetings.types.calendarSync.update" | "meetings.types.confirmationEmail.update" | "meetings.types.create" | "meetings.types.details.update" | "meetings.types.duplicate" | "meetings.types.hostLocation.update" | "meetings.types.internalSettings.update" | "meetings.types.payment.update" | "meetings.types.publish" | "meetings.types.schedule.update" | "meetings.types.testConfirmationEmails.create" | "meetings.types.unarchive" | "meetings.types.unpublish" | "meetings.types.visibility.update" | "meetings.types.waitlist.update" | "meetings.types.webinar.update" | "meetings.webinarFunnels.archive" | "meetings.webinarFunnels.create" | "meetings.webinarFunnels.unarchive" | "meetings.webinarFunnels.update" | "notifications.preferences.update" | "notifications.reminderPreferences.update" | "notifications.user.read.update" | "offers.accept" | "offers.cancel" | "offers.create" | "offers.deal.update" | "offers.decline" | "offers.duplicate" | "offers.expire" | "offers.revisions.create" | "offers.send" | "offers.update" | "outreach.connections.verifications.create" | "outreach.settings.update" | "partners.alertRules.update" | "partners.clients.healthChecks.run" | "partners.collaborations.delete" | "partners.collaborations.openings.create" | "partners.collaborations.requests.create" | "partners.collaboratorAssignments.create" | "partners.collaboratorAssignments.delete" | "partners.workspaceTemplates.delete" | "partners.workspaceTemplates.versions.create" | "payments.create" | "payments.refunds.create" | "paywise.account.create" | "paywise.claimImports.create" | "paywise.claimImports.retry" | "paywise.contractClaimHandovers.create" | "paywise.debtCollection.enabled.update" | "paywise.debtCollection.settings.update" | "paywise.debtorPayments.create" | "paywise.importedClaims.update" | "paywise.onboarding.update" | "paywise.requestToClientAnswers.create" | "phone.callHangUps.create" | "phone.calls.summary.create" | "phone.calls.voicemailDrops.create" | "phone.calls.wrapUp.update" | "phone.numbers.callTracking.delete" | "phone.numbers.callTracking.update" | "phone.numbers.update" | "phone.outboundCalls.create" | "phone.recordings.transcription.create" | "powerDialer.queueItems.cancel" | "powerDialer.queueItems.create" | "powerDialer.sessions.create" | "products.archive" | "products.create" | "products.digitalAssets.create" | "products.digitalAssets.delete" | "products.discountCodeReactivations.create" | "products.discountCodes.create" | "products.discountCodes.delete" | "products.discountCodes.update" | "products.duplicate" | "products.status.update" | "products.unarchive" | "products.update" | "repositories.changes.cancel" | "repositories.changes.propose" | "repositories.connect" | "repositories.disconnect" | "repositories.github.create" | "repositories.github.installLinks.create" | "repositories.update" | "repositories.verify" | "research.leads.candidateImports.create" | "research.leads.crawls.create" | "research.leads.discoveries.create" | "research.leads.discoveryCrawls.create" | "research.leads.emailChecks.create" | "research.leads.enrichments.create" | "research.leads.extractions.create" | "research.leads.personalizations.create" | "research.leads.personalizations.update" | "research.leads.playbooks.create" | "research.leads.playbooks.delete" | "research.leads.playbooks.run" | "research.leads.playbooks.update" | "research.leads.reviewQueue.update" | "research.leads.scores.create" | "research.leads.suppressions.delete" | "research.leads.suppressions.update" | "sandbox.agentTrial.delete" | "setupWizard.dataImport.update" | "setupWizard.steps.notNeeded.update" | "sites.analytics.disable" | "sites.analytics.enable" | "sites.audits.create" | "sites.buildVariables.delete" | "sites.buildVariables.update" | "sites.changes.propose" | "sites.create" | "sites.delete" | "sites.deployments.cancel" | "sites.deployments.create" | "sites.deployments.publish" | "sites.deployments.rollback" | "sites.domains.create" | "sites.domains.delete" | "sites.domains.update" | "sites.domains.verify" | "sites.migrations.builds.create" | "sites.migrations.cancel" | "sites.migrations.crawls.create" | "sites.migrations.create" | "sites.migrations.delete" | "sites.migrations.handOver.run" | "sites.migrations.ownership.verify" | "sites.migrations.plans.generate" | "sites.migrations.plans.update" | "sites.migrations.publish" | "sites.migrations.staging.delete" | "sites.migrations.start" | "sites.parity.run" | "sites.parity.visual.run" | "sites.previews.protection.update" | "sites.searchConsole.indexingRequests.create" | "sites.searchConsole.sitemaps.create" | "sites.seo.actions.create" | "sites.seo.actions.execute" | "sites.seo.actions.reconcile" | "sites.seo.actions.update" | "sites.seo.ai.answers.generate" | "sites.seo.ai.answers.propose" | "sites.seo.ai.answers.verify" | "sites.seo.ai.improvements.create" | "sites.seo.ai.offsite.complete" | "sites.seo.ai.offsite.propose" | "sites.seo.ai.prompts.create" | "sites.seo.ai.prompts.delete" | "sites.seo.ai.prompts.run" | "sites.seo.ai.prompts.schedule.update" | "sites.seo.articles.approve" | "sites.seo.articles.create" | "sites.seo.articles.generate" | "sites.seo.articles.generateRevision" | "sites.seo.articles.update" | "sites.seo.auditFindings.assign" | "sites.seo.auditFindings.deferrals.create" | "sites.seo.auditFindings.dismissals.create" | "sites.seo.audits.create" | "sites.seo.audits.run" | "sites.seo.crmOutcomes.import" | "sites.seo.indexCoverage.scheduleRechecks" | "sites.seo.indexCoverage.submit" | "sites.seo.indexCoverage.update" | "sites.seo.indexNow.create" | "sites.seo.indexNow.verify" | "sites.seo.insights.generate" | "sites.seo.inspections.run" | "sites.seo.inventory.reconcile" | "sites.seo.local.gridRuns.create" | "sites.seo.local.gridRuns.reconcile" | "sites.seo.local.keywords.create" | "sites.seo.local.keywords.delete" | "sites.seo.local.locations.create" | "sites.seo.local.locations.delete" | "sites.seo.local.locations.update" | "sites.seo.market.update" | "sites.seo.opportunities.assign" | "sites.seo.opportunities.create" | "sites.seo.opportunities.delete" | "sites.seo.opportunities.generate" | "sites.seo.opportunities.generatePages" | "sites.seo.opportunities.keyword.assign" | "sites.seo.opportunities.update" | "sites.seo.opportunityPlans.update" | "sites.seo.outcomeEvents.import" | "sites.seo.outcomes.create" | "sites.seo.pages.reconcileDiagnosis" | "sites.seo.pages.update" | "sites.seo.pageSpeed.checks.create" | "sites.seo.pageSpeed.checks.update" | "sites.seo.performance.comparisons.create" | "sites.seo.performance.observations.import" | "sites.seo.plans.propose" | "sites.seo.plans.run" | "sites.seo.publications.create" | "sites.seo.publications.reconcile" | "sites.seo.publications.verify" | "sites.seo.rankTracking.keywords.create" | "sites.seo.rankTracking.keywords.delete" | "sites.seo.rankTracking.keywords.import" | "sites.seo.rankTracking.run" | "sites.seo.rankTracking.schedule.update" | "sites.seo.siteContext.create" | "sites.seo.siteContext.update" | "sites.seo.targets.create" | "sites.seo.targets.reconcile" | "sites.seo.websiteAnalysis.create" | "sites.seo.websiteChanges.create" | "sites.seo.work.create" | "sites.seo.work.evidence.create" | "sites.seo.work.update" | "sites.update" | "sites.variables.delete" | "sites.variables.grants.create" | "storage.inlineUploads.create" | "storage.objects.import" | "storage.uploads.cancel" | "storage.uploads.complete" | "storage.uploads.start" | "studio.ads.briefs.propose" | "studio.ads.hooks.propose" | "studio.ads.scripts.generate" | "studio.ads.variants.create" | "studio.ads.variants.launches.create" | "studio.ads.variants.publications.create" | "studio.characters.archive" | "studio.characters.create" | "studio.characters.delete" | "studio.characters.lookProfile.generations.create" | "studio.characters.references.delete" | "studio.characters.references.update" | "studio.characters.unarchive" | "studio.characters.update" | "studio.exports.cancel" | "studio.exports.start" | "studio.generations.cancel" | "studio.generations.start" | "studio.ideas.generate" | "studio.ideas.update" | "studio.ideation.ideas.create" | "studio.ideation.messages.create" | "studio.ideation.sessions.create" | "studio.posts.cancel" | "studio.posts.create" | "studio.posts.delete" | "studio.posts.publish" | "studio.posts.schedule" | "studio.posts.update" | "studio.projects.archive" | "studio.projects.brief.propose" | "studio.projects.create" | "studio.projects.delete" | "studio.projects.unarchive" | "studio.projects.update" | "studio.research.cancel" | "studio.research.start" | "studio.settings.update" | "studio.videos.brief.propose" | "studio.videos.changes.propose" | "studio.videos.create" | "studio.videos.delete" | "studio.videos.dialogue.update" | "studio.videos.duplicate" | "studio.videos.keyframes.approve" | "studio.videos.keyframes.create" | "studio.videos.narration.script.update" | "studio.videos.narration.update" | "studio.videos.scenes.narration.retry" | "studio.videos.scenes.retry" | "studio.videos.takes.delete" | "studio.videos.takes.outcome.update" | "studio.videos.takes.restore" | "studio.videos.update" | "studio.videos.versions.create" | "studio.videos.versions.rollback" | "support.cases.create" | "support.cases.messages.create" | "users.invites.create" | "users.invites.revoke" | "users.invites.send" | "users.memberships.delete" | "users.memberships.disable" | "users.memberships.enable" | "users.memberships.role.update" | "videos.captions.regenerations.create" | "videos.captions.update" | "videos.delete" | "videos.imports.create" | "videos.shares.create" | "videos.shares.links.create" | "videos.shares.revoke" | "videos.shares.update" | "videos.update" | "videos.uploads.cancel" | "videos.uploads.complete" | "videos.uploads.partUrls.create" | "videos.uploads.start" | "webhooks.deliveries.redeliver" | "webhooks.endpoints.create" | "webhooks.endpoints.delete" | "webhooks.endpoints.enabled.update" | "webhooks.endpoints.rotateSecret" | "webhooks.endpoints.test" | "webhooks.endpoints.update";
/** Cursor operations with required fields besides the cursor; `iterate` requires their input. */
export type CursorRequiredInputOperationId = "analytics.cohorts.clients.list" | "analytics.crawlers.list" | "analytics.crm.influencedRevenue.payments.list" | "analytics.dashboards.list" | "analytics.deployments.list" | "analytics.events.definitions.list" | "analytics.events.list" | "analytics.flags.list" | "analytics.funnel.clients.list" | "analytics.goals.list" | "analytics.insights.list" | "analytics.notFound.list" | "analytics.recordings.goals.list" | "analytics.recordings.list" | "analytics.searchConsole.landingPages.list" | "analytics.segments.list" | "automations.runs.actionExecutions.list" | "automations.runs.externalOperations.list" | "automations.runs.logs.list" | "automations.runs.waits.list" | "chatbots.conversations.generationAudits.list" | "chatbots.embed.allowedDomains.list" | "chatbots.rag.documents.list" | "chatbots.rag.documents.search" | "chatbots.rag.list" | "chatbots.rag.search" | "chatbots.rag.tags.list" | "chatbots.suggestions.list" | "clients.followUps.due.list" | "clients.import.rows.get" | "clients.notes.list" | "clients.touchpoints.list" | "contracts.auditLogs.list" | "deals.comments.list" | "deals.conversationLinks.list" | "deals.fileLinks.list" | "domains.dns.records.list" | "emailCampaigns.deliveryFailures.list" | "emailCampaigns.revenue.payments.list" | "emailCampaigns.templateCampaigns.list" | "flow.agents.workspace.files.list" | "flow.events.list" | "flow.memories.matches.list" | "flow.messages.list" | "flow.questions.list" | "flow.savedDefinitions.executions.list" | "flow.skills.references.list" | "forms.conversions.googleAdsAudit.get" | "integrations.externalTools.automation.tools.list" | "integrations.externalTools.connections.tools.list" | "integrations.externalTools.openApi.endpoints.list" | "marketing.ads.recommendations.list" | "marketing.attribution.adOutcomes.list" | "marketing.googleAds.adGroups.list" | "marketing.googleAds.ads.list" | "marketing.googleAds.campaigns.list" | "marketing.googleAds.keywords.list" | "marketing.googleAds.searchTerms.list" | "marketing.metaAds.ads.list" | "marketing.metaAds.adSets.list" | "marketing.metaAds.campaigns.list" | "marketing.metaAds.creativeSignals.list" | "marketing.openaiAds.adGroups.list" | "marketing.openaiAds.ads.list" | "marketing.openaiAds.insights.list" | "marketing.tiktokAds.adGroups.list" | "marketing.tiktokAds.ads.list" | "marketing.tiktokAds.campaigns.list" | "marketing.tiktokAds.creativeSignals.list" | "marketing.tiktokAds.targeting.locations.list" | "meetings.availability.days.list" | "meetings.calendars.events.list" | "meetings.groupSessions.clientEngagement.list" | "meetings.groupSessions.engagement.list" | "meetings.groupSessions.list" | "meetings.groupSessions.waitlistEntries.list" | "meetings.participants.list" | "meetings.public.slots.days.list" | "meetings.public.slots.list" | "meetings.public.types.list" | "meetings.rooms.transcript.list" | "meetings.webinarFunnels.registrations.list" | "notifications.user.list" | "offers.versions.list" | "outreach.campaigns.list" | "partners.collaborators.list" | "payments.public.contractPayments.list" | "powerDialer.sessionQueueItems.list" | "powerDialer.sessionResults.list" | "products.digitalAssets.list" | "repositories.github.list" | "research.web.searchResults.list" | "search.records.search" | "sites.buildVariables.list" | "sites.deployments.logs.list" | "sites.logs.list" | "sites.seo.backlinks.referringDomains.list" | "sites.seo.domain.overview.get" | "sites.seo.domain.rankedKeywords.list" | "sites.seo.keywords.search" | "sites.seo.pages.list" | "sites.seo.performance.observations.list" | "sites.seo.serp.competitors.list" | "sites.seo.work.activity.list" | "sites.seo.work.evidence.list" | "sites.slots.list" | "sites.variables.list" | "studio.ads.qc.list" | "studio.ads.variants.winners.list" | "studio.exports.list" | "studio.generations.list" | "studio.ideas.list" | "studio.ideation.sessions.list" | "studio.posts.metrics.list" | "studio.research.list" | "studio.videos.takes.list" | "studio.videos.versions.list" | "support.cases.messages.list" | "videos.outreachQueue.list";
export type CursorOperationId = "account.apiTokens.list" | "account.auditLog.list" | "activities.list" | "ai.models.list" | "analytics.cohorts.clients.list" | "analytics.crawlers.list" | "analytics.crm.influencedRevenue.payments.list" | "analytics.dashboards.list" | "analytics.deployments.list" | "analytics.events.definitions.list" | "analytics.events.list" | "analytics.experiments.ledger.list" | "analytics.experiments.list" | "analytics.flags.list" | "analytics.funnel.clients.list" | "analytics.goals.list" | "analytics.insights.alerts.list" | "analytics.insights.list" | "analytics.insights.subscriptions.list" | "analytics.notFound.list" | "analytics.properties.list" | "analytics.recordings.goals.list" | "analytics.recordings.list" | "analytics.reports.list" | "analytics.searchConsole.landingPages.list" | "analytics.segments.list" | "analytics.webVitals.alerts.list" | "attention.items.list" | "automations.deadLetters.list" | "automations.definitions.list" | "automations.failedRuns.list" | "automations.list" | "automations.runs.actionExecutions.list" | "automations.runs.externalOperations.list" | "automations.runs.list" | "automations.runs.logs.list" | "automations.runs.waits.list" | "automations.templates.list" | "billing.usage.activity.list" | "billing.wallet.entries.list" | "chatbots.chat.support.messages.list" | "chatbots.conversations.generationAudits.list" | "chatbots.conversations.list" | "chatbots.embed.allowedDomains.list" | "chatbots.funnel.leadFields.list" | "chatbots.list" | "chatbots.rag.documents.list" | "chatbots.rag.documents.search" | "chatbots.rag.list" | "chatbots.rag.search" | "chatbots.rag.tags.list" | "chatbots.suggestions.list" | "clients.customFields.list" | "clients.duplicates.list" | "clients.duplicates.matches.list" | "clients.followUps.due.list" | "clients.followUps.list" | "clients.followUps.ownerCounts.list" | "clients.import.jobs.get" | "clients.import.rows.get" | "clients.list" | "clients.notes.list" | "clients.tags.list" | "clients.touchpoints.list" | "communications.conversations.list" | "communications.emailAccounts.list" | "communications.messages.list" | "communications.messages.scheduled.list" | "communications.templates.list" | "communications.whatsapp.templates.list" | "contracts.auditLogs.list" | "contracts.list" | "contracts.templates.list" | "deals.comments.list" | "deals.conversationLinks.list" | "deals.fileLinks.list" | "deals.list" | "deals.pipelines.list" | "domains.dns.records.list" | "domains.dns.zones.list" | "email.suppressions.list" | "emailCampaigns.audiences.list" | "emailCampaigns.deliveryFailures.list" | "emailCampaigns.list" | "emailCampaigns.revenue.payments.list" | "emailCampaigns.sequences.list" | "emailCampaigns.templateCampaigns.list" | "emailCampaigns.templates.list" | "emailCampaigns.verificationRecords.list" | "files.directoryEntries.list" | "files.folders.list" | "flow.agents.workspace.files.list" | "flow.approvals.list" | "flow.events.list" | "flow.findings.list" | "flow.followUps.list" | "flow.memories.list" | "flow.memories.matches.list" | "flow.messages.list" | "flow.objectives.list" | "flow.proposals.board.list" | "flow.questions.list" | "flow.runs.list" | "flow.savedDefinitions.executions.list" | "flow.savedDefinitions.list" | "flow.skills.catalog.list" | "flow.skills.list" | "flow.skills.references.list" | "flow.threads.list" | "flow.threads.search" | "forms.conversions.googleAdsAudit.get" | "forms.list" | "forms.submissions.list" | "forms.tracking.googleAdsConversionActions.list" | "installments.list" | "installments.reconciliation.findings.list" | "integrations.catalog.list" | "integrations.connectionHealth.list" | "integrations.connections.recipes.list" | "integrations.externalTools.automation.connections.list" | "integrations.externalTools.automation.tools.list" | "integrations.externalTools.connections.list" | "integrations.externalTools.connections.tools.list" | "integrations.externalTools.openApi.endpoints.list" | "invoices.list" | "invoices.overdue.list" | "marketing.ads.recommendations.list" | "marketing.attribution.adOutcomes.list" | "marketing.experiments.list" | "marketing.googleAds.accounts.list" | "marketing.googleAds.adGroups.list" | "marketing.googleAds.ads.list" | "marketing.googleAds.campaigns.list" | "marketing.googleAds.keywords.list" | "marketing.googleAds.searchTerms.list" | "marketing.metaAds.accounts.list" | "marketing.metaAds.ads.list" | "marketing.metaAds.adSets.list" | "marketing.metaAds.campaigns.list" | "marketing.metaAds.creativeSignals.list" | "marketing.metaAds.pages.list" | "marketing.metaAds.pixels.list" | "marketing.openaiAds.adGroups.list" | "marketing.openaiAds.ads.list" | "marketing.openaiAds.campaigns.list" | "marketing.openaiAds.insights.list" | "marketing.targets.list" | "marketing.tiktokAds.accounts.list" | "marketing.tiktokAds.adGroups.list" | "marketing.tiktokAds.ads.list" | "marketing.tiktokAds.audiences.list" | "marketing.tiktokAds.campaigns.list" | "marketing.tiktokAds.creativeSignals.list" | "marketing.tiktokAds.identities.list" | "marketing.tiktokAds.leadForms.list" | "marketing.tiktokAds.music.list" | "marketing.tiktokAds.pixels.list" | "marketing.tiktokAds.sparkPosts.list" | "marketing.tiktokAds.targeting.interests.list" | "marketing.tiktokAds.targeting.languages.list" | "marketing.tiktokAds.targeting.locations.list" | "media.assets.list" | "meetings.availability.days.list" | "meetings.availabilityRules.list" | "meetings.calendars.events.list" | "meetings.calendars.list" | "meetings.groupSessions.clientEngagement.list" | "meetings.groupSessions.engagement.list" | "meetings.groupSessions.list" | "meetings.groupSessions.waitlistEntries.list" | "meetings.list" | "meetings.participants.list" | "meetings.public.slots.days.list" | "meetings.public.slots.list" | "meetings.public.types.list" | "meetings.rooms.transcript.list" | "meetings.types.list" | "meetings.webinarFunnels.list" | "meetings.webinarFunnels.registrations.list" | "notifications.user.list" | "offers.list" | "offers.versions.list" | "operations.discovery.list" | "operations.events.list" | "operations.invocations.list" | "operations.modules.list" | "outreach.campaigns.list" | "outreach.connections.list" | "partners.alertRules.list" | "partners.clientAlerts.list" | "partners.clients.health.list" | "partners.clients.list" | "partners.collaborations.list" | "partners.collaborators.list" | "partners.commissions.list" | "partners.referrals.list" | "partners.staff.list" | "partners.workspaceTemplates.list" | "payments.list" | "payments.public.contractPayments.list" | "phone.calls.list" | "phone.numbers.callTracking.list" | "phone.numbers.list" | "powerDialer.queueItems.list" | "powerDialer.sessionQueueItems.list" | "powerDialer.sessionResults.list" | "powerDialer.sessions.list" | "products.digitalAssets.list" | "products.discountCodes.list" | "products.list" | "repositories.changes.list" | "repositories.github.installations.list" | "repositories.github.list" | "repositories.list" | "research.leads.candidates.list" | "research.leads.discoveries.list" | "research.leads.jobs.list" | "research.leads.playbooks.list" | "research.leads.playbookTemplates.list" | "research.leads.reviewQueue.list" | "research.leads.suppressions.list" | "research.web.searchResults.list" | "sandbox.simulatedEffects.list" | "search.records.search" | "sites.buildVariables.list" | "sites.deployments.list" | "sites.deployments.logs.list" | "sites.domains.list" | "sites.list" | "sites.logs.list" | "sites.migrations.list" | "sites.searchConsole.list" | "sites.searchConsole.sitemaps.list" | "sites.seo.actions.list" | "sites.seo.ai.prompts.list" | "sites.seo.ai.prompts.snapshots.list" | "sites.seo.ai.prompts.suggestions.list" | "sites.seo.articles.list" | "sites.seo.auditFindings.list" | "sites.seo.audits.list" | "sites.seo.backlinks.referringDomains.list" | "sites.seo.domain.overview.get" | "sites.seo.domain.rankedKeywords.list" | "sites.seo.keywords.search" | "sites.seo.local.gridRuns.list" | "sites.seo.local.locations.list" | "sites.seo.opportunities.list" | "sites.seo.outcomes.list" | "sites.seo.pages.list" | "sites.seo.pageSpeed.checks.list" | "sites.seo.pageSpeed.results.list" | "sites.seo.performance.observations.list" | "sites.seo.plans.list" | "sites.seo.publications.list" | "sites.seo.rankTracking.keywords.list" | "sites.seo.rankTracking.snapshots.list" | "sites.seo.research.history.list" | "sites.seo.serp.competitors.list" | "sites.seo.siteContext.list" | "sites.seo.work.activity.list" | "sites.seo.work.evidence.list" | "sites.seo.work.list" | "sites.slots.list" | "sites.variables.list" | "studio.ads.formats.list" | "studio.ads.qc.list" | "studio.ads.variants.list" | "studio.ads.variants.publications.list" | "studio.ads.variants.winners.list" | "studio.characters.list" | "studio.exports.list" | "studio.generations.list" | "studio.ideas.list" | "studio.ideation.sessions.list" | "studio.posts.list" | "studio.posts.metrics.list" | "studio.presenters.list" | "studio.projects.list" | "studio.research.list" | "studio.socialAccounts.list" | "studio.templates.list" | "studio.videos.list" | "studio.videos.takes.list" | "studio.videos.versions.list" | "support.cases.list" | "support.cases.messages.list" | "users.invites.list" | "users.memberships.list" | "videos.list" | "videos.outreachQueue.list" | "videos.shares.list" | "webhooks.deliveries.list" | "webhooks.endpoints.list" | "webhooks.events.list";

export const publicApiOperationIds = [
  ...accountOperationIds,
  ...activitiesOperationIds,
  ...agentOperationIds,
  ...aiOperationIds,
  ...analyticsOperationIds,
  ...attentionOperationIds,
  ...automationsOperationIds,
  ...billingOperationIds,
  ...chatbotsOperationIds,
  ...clientsOperationIds,
  ...communicationsOperationIds,
  ...contractsOperationIds,
  ...conversionsOperationIds,
  ...crmOperationIds,
  ...dealsOperationIds,
  ...domainsOperationIds,
  ...dunningOperationIds,
  ...emailOperationIds,
  ...emailCampaignsOperationIds,
  ...filesOperationIds,
  ...flowOperationIds,
  ...formsOperationIds,
  ...installmentsOperationIds,
  ...integrationsOperationIds,
  ...invoicesOperationIds,
  ...marketingOperationIds,
  ...mediaOperationIds,
  ...meetingsOperationIds,
  ...notificationsOperationIds,
  ...offersOperationIds,
  ...onboardingOperationIds,
  ...operationsOperationIds,
  ...outreachOperationIds,
  ...partnersOperationIds,
  ...paymentsOperationIds,
  ...paywiseOperationIds,
  ...phoneOperationIds,
  ...powerDialerOperationIds,
  ...productsOperationIds,
  ...publicOperationIds,
  ...repositoriesOperationIds,
  ...researchOperationIds,
  ...sandboxOperationIds,
  ...searchOperationIds,
  ...setupWizardOperationIds,
  ...sitesOperationIds,
  ...storageOperationIds,
  ...studioOperationIds,
  ...supportOperationIds,
  ...usersOperationIds,
  ...videosOperationIds,
  ...webhooksOperationIds,
] as const satisfies readonly PublicApiOperationId[];

// Explicitly typed: the inferred literal type of the full catalog exceeds what
// TypeScript can serialize into the published declaration file.
export const publicApiOperationMetadata: Readonly<Record<PublicApiOperationId, PublicApiOperationMetadata>> = {
  ...accountOperationMetadata,
  ...activitiesOperationMetadata,
  ...agentOperationMetadata,
  ...aiOperationMetadata,
  ...analyticsOperationMetadata,
  ...attentionOperationMetadata,
  ...automationsOperationMetadata,
  ...billingOperationMetadata,
  ...chatbotsOperationMetadata,
  ...clientsOperationMetadata,
  ...communicationsOperationMetadata,
  ...contractsOperationMetadata,
  ...conversionsOperationMetadata,
  ...crmOperationMetadata,
  ...dealsOperationMetadata,
  ...domainsOperationMetadata,
  ...dunningOperationMetadata,
  ...emailOperationMetadata,
  ...emailCampaignsOperationMetadata,
  ...filesOperationMetadata,
  ...flowOperationMetadata,
  ...formsOperationMetadata,
  ...installmentsOperationMetadata,
  ...integrationsOperationMetadata,
  ...invoicesOperationMetadata,
  ...marketingOperationMetadata,
  ...mediaOperationMetadata,
  ...meetingsOperationMetadata,
  ...notificationsOperationMetadata,
  ...offersOperationMetadata,
  ...onboardingOperationMetadata,
  ...operationsOperationMetadata,
  ...outreachOperationMetadata,
  ...partnersOperationMetadata,
  ...paymentsOperationMetadata,
  ...paywiseOperationMetadata,
  ...phoneOperationMetadata,
  ...powerDialerOperationMetadata,
  ...productsOperationMetadata,
  ...publicOperationMetadata,
  ...repositoriesOperationMetadata,
  ...researchOperationMetadata,
  ...sandboxOperationMetadata,
  ...searchOperationMetadata,
  ...setupWizardOperationMetadata,
  ...sitesOperationMetadata,
  ...storageOperationMetadata,
  ...studioOperationMetadata,
  ...supportOperationMetadata,
  ...usersOperationMetadata,
  ...videosOperationMetadata,
  ...webhooksOperationMetadata,
};

/** The structured API error of one operation, or a client-side transport error. */
export type MoreflowApiErrorBody<Id extends PublicApiOperationId = PublicApiOperationId> =
  | OperationError<Id>
  | ApiClientError;

/** The codes one operation declares, plus the client-side codes. */
export type MoreflowApiErrorCode<Id extends PublicApiOperationId = PublicApiOperationId> =
  | OperationError<Id>['code']
  | ApiClientErrorCode;

export class MoreflowApiError<Id extends PublicApiOperationId = PublicApiOperationId> extends MoreflowApiErrorBase<
  Id,
  MoreflowApiErrorBody<Id>,
  MoreflowApiErrorCode<Id>
> {
  constructor(input: {
    operationId: Id;
    status?: number | undefined;
    error: MoreflowApiErrorBody<Id>;
    response?: Response;
    responseBody?: unknown;
    cause?: unknown;
    declaredErrors?: readonly PublicApiDeclaredError[];
  }) {
    super({
      ...input,
      declaredErrors:
        input.declaredErrors ??
        (Object.hasOwn(publicApiOperationMetadata, input.operationId)
          ? publicApiOperationMetadata[input.operationId].errors
          : [])
    });
  }
}

/**
 * Narrows a caught value to the error of one operation, so a catch block keeps
 * that operation's typed error codes, details and recovery. It recognizes the
 * shared Moreflow error brand, so errors from `@moreflow/api/<module>`
 * clients and duplicate package copies narrow too.
 */
export function isOperationError<Id extends PublicApiOperationId>(
  error: unknown,
  operationId: Id
): error is MoreflowApiError<Id> {
  return isOperationErrorOf(error, operationId);
}

export type CursorPage<Id extends CursorOperationId> = OperationOutput<Id> extends {
  items: Array<infer Item>;
  nextCursor: string | null;
}
  ? OperationOutput<Id>
  : never;
export type CursorItem<Id extends CursorOperationId> = CursorPage<Id> extends {
  items: Array<infer Item>;
}
  ? Item
  : never;
export type CursorInput<Id extends CursorOperationId> = Omit<OperationInput<Id>, 'cursor'>;
/** The input is required exactly when the operation has required fields besides the cursor. */
export type CursorArguments<Id extends CursorOperationId> = Id extends CursorRequiredInputOperationId
  ? [input: CursorInput<Id>, options?: RequestOptions]
  : [input?: CursorInput<Id>, options?: RequestOptions];

export interface MoreflowApiClient extends
  AccountFlatMethods,
  ActivitiesFlatMethods,
  AgentFlatMethods,
  AiFlatMethods,
  AnalyticsFlatMethods,
  AttentionFlatMethods,
  AutomationsFlatMethods,
  BillingFlatMethods,
  ChatbotsFlatMethods,
  ClientsFlatMethods,
  CommunicationsFlatMethods,
  ContractsFlatMethods,
  ConversionsFlatMethods,
  CrmFlatMethods,
  DealsFlatMethods,
  DomainsFlatMethods,
  DunningFlatMethods,
  EmailFlatMethods,
  EmailCampaignsFlatMethods,
  FilesFlatMethods,
  FlowFlatMethods,
  FormsFlatMethods,
  InstallmentsFlatMethods,
  IntegrationsFlatMethods,
  InvoicesFlatMethods,
  MarketingFlatMethods,
  MediaFlatMethods,
  MeetingsFlatMethods,
  NotificationsFlatMethods,
  OffersFlatMethods,
  OnboardingFlatMethods,
  OperationsFlatMethods,
  OutreachFlatMethods,
  PartnersFlatMethods,
  PaymentsFlatMethods,
  PaywiseFlatMethods,
  PhoneFlatMethods,
  PowerDialerFlatMethods,
  ProductsFlatMethods,
  PublicFlatMethods,
  RepositoriesFlatMethods,
  ResearchFlatMethods,
  SandboxFlatMethods,
  SearchFlatMethods,
  SetupWizardFlatMethods,
  SitesFlatMethods,
  StorageFlatMethods,
  StudioFlatMethods,
  SupportFlatMethods,
  UsersFlatMethods,
  VideosFlatMethods,
  WebhooksFlatMethods {}

export class MoreflowApiClient extends MoreflowApiClientBase {
  constructor(options: MoreflowApiClientOptions = {}) {
    super(options, publicApiOperationMetadata);
  }

  protected override createError(input: {
    operationId: string;
    status?: number | undefined;
    error: MoreflowApiErrorShape;
    response?: Response;
    responseBody?: unknown;
    cause?: unknown;
    declaredErrors?: readonly PublicApiDeclaredError[];
  }): MoreflowApiError {
    const narrowOperationId = <T extends string>(id: string): T => id as T;
    return new MoreflowApiError({
      operationId: narrowOperationId<PublicApiOperationId>(input.operationId),
      status: input.status,
      error: input.error as MoreflowApiErrorBody,
      ...(input.response !== undefined ? { response: input.response } : {}),
      ...(input.responseBody !== undefined ? { responseBody: input.responseBody } : {}),
      ...(input.cause !== undefined ? { cause: input.cause } : {}),
      ...(input.declaredErrors !== undefined ? { declaredErrors: input.declaredErrors } : {})
    });
  }

  /** Calls any public operation by id; the generated methods delegate here. */
  async invoke<Id extends PublicApiOperationId>(
    operationId: Id,
    input: OperationInput<Id>,
    options: RequestOptions = {}
  ): Promise<OperationOutput<Id>> {
    return (await this.invokeOperation(operationId, input, options)) as OperationOutput<Id>;
  }

  /**
   * Like `invoke`, returning `{ body, metadata }`: the typed output plus the
   * response metadata (request and trace ids, contract version, idempotent
   * replay, deprecation, sunset and rate limit).
   */
  async invokeWithMetadata<Id extends PublicApiOperationId>(
    operationId: Id,
    input: OperationInput<Id>,
    options: RequestOptions = {}
  ): Promise<OperationCallResponse<OperationOutput<Id>>> {
    return (await this.invokeOperationWithMetadata(operationId, input, options)) as OperationCallResponse<
      OperationOutput<Id>
    >;
  }

  /**
   * Yields every page of a cursor-paginated operation, following `nextCursor`;
   * a repeated cursor fails instead of looping forever.
   */
  async *iteratePages<Id extends CursorOperationId>(
    operationId: Id,
    ...args: CursorArguments<Id>
  ): AsyncGenerator<CursorPage<Id>, void, undefined> {
    const input = args[0] as Record<string, unknown> | undefined;
    const options = args[1] as RequestOptions | undefined;
    for await (const page of this.iterateOperationPagesOf(operationId, input, options)) {
      yield page as CursorPage<Id>;
    }
  }

  /** Yields every item of a cursor-paginated operation across all pages. */
  async *iterate<Id extends CursorOperationId>(
    operationId: Id,
    ...args: CursorArguments<Id>
  ): AsyncGenerator<CursorItem<Id>, void, undefined> {
    for await (const page of this.iteratePages(operationId, ...args)) {
      for (const item of page.items) yield item as CursorItem<Id>;
    }
  }

  private _account?: AccountModuleClient;
  get account(): AccountModuleClient {
    return (this._account ??= createAccountModuleClient(this));
  }

  private _activities?: ActivitiesModuleClient;
  get activities(): ActivitiesModuleClient {
    return (this._activities ??= createActivitiesModuleClient(this));
  }

  private _agent?: AgentModuleClient;
  get agent(): AgentModuleClient {
    return (this._agent ??= createAgentModuleClient(this));
  }

  private _ai?: AiModuleClient;
  get ai(): AiModuleClient {
    return (this._ai ??= createAiModuleClient(this));
  }

  private _analytics?: AnalyticsModuleClient;
  get analytics(): AnalyticsModuleClient {
    return (this._analytics ??= createAnalyticsModuleClient(this));
  }

  private _attention?: AttentionModuleClient;
  get attention(): AttentionModuleClient {
    return (this._attention ??= createAttentionModuleClient(this));
  }

  private _automations?: AutomationsModuleClient;
  get automations(): AutomationsModuleClient {
    return (this._automations ??= createAutomationsModuleClient(this));
  }

  private _billing?: BillingModuleClient;
  get billing(): BillingModuleClient {
    return (this._billing ??= createBillingModuleClient(this));
  }

  private _chatbots?: ChatbotsModuleClient;
  get chatbots(): ChatbotsModuleClient {
    return (this._chatbots ??= createChatbotsModuleClient(this));
  }

  private _clients?: ClientsModuleClient;
  get clients(): ClientsModuleClient {
    return (this._clients ??= createClientsModuleClient(this));
  }

  private _communications?: CommunicationsModuleClient;
  get communications(): CommunicationsModuleClient {
    return (this._communications ??= createCommunicationsModuleClient(this));
  }

  private _contracts?: ContractsModuleClient;
  get contracts(): ContractsModuleClient {
    return (this._contracts ??= createContractsModuleClient(this));
  }

  private _conversions?: ConversionsModuleClient;
  get conversions(): ConversionsModuleClient {
    return (this._conversions ??= createConversionsModuleClient(this));
  }

  private _crm?: CrmModuleClient;
  get crm(): CrmModuleClient {
    return (this._crm ??= createCrmModuleClient(this));
  }

  private _deals?: DealsModuleClient;
  get deals(): DealsModuleClient {
    return (this._deals ??= createDealsModuleClient(this));
  }

  private _domains?: DomainsModuleClient;
  get domains(): DomainsModuleClient {
    return (this._domains ??= createDomainsModuleClient(this));
  }

  private _dunning?: DunningModuleClient;
  get dunning(): DunningModuleClient {
    return (this._dunning ??= createDunningModuleClient(this));
  }

  private _email?: EmailModuleClient;
  get email(): EmailModuleClient {
    return (this._email ??= createEmailModuleClient(this));
  }

  private _emailCampaigns?: EmailCampaignsModuleClient;
  get emailCampaigns(): EmailCampaignsModuleClient {
    return (this._emailCampaigns ??= createEmailCampaignsModuleClient(this));
  }

  private _files?: FilesModuleClient;
  get files(): FilesModuleClient {
    return (this._files ??= createFilesModuleClient(this));
  }

  private _flow?: FlowModuleClient;
  get flow(): FlowModuleClient {
    return (this._flow ??= createFlowModuleClient(this));
  }

  private _forms?: FormsModuleClient;
  get forms(): FormsModuleClient {
    return (this._forms ??= createFormsModuleClient(this));
  }

  private _installments?: InstallmentsModuleClient;
  get installments(): InstallmentsModuleClient {
    return (this._installments ??= createInstallmentsModuleClient(this));
  }

  private _integrations?: IntegrationsModuleClient;
  get integrations(): IntegrationsModuleClient {
    return (this._integrations ??= createIntegrationsModuleClient(this));
  }

  private _invoices?: InvoicesModuleClient;
  get invoices(): InvoicesModuleClient {
    return (this._invoices ??= createInvoicesModuleClient(this));
  }

  private _marketing?: MarketingModuleClient;
  get marketing(): MarketingModuleClient {
    return (this._marketing ??= createMarketingModuleClient(this));
  }

  private _media?: MediaModuleClient;
  get media(): MediaModuleClient {
    return (this._media ??= createMediaModuleClient(this));
  }

  private _meetings?: MeetingsModuleClient;
  get meetings(): MeetingsModuleClient {
    return (this._meetings ??= createMeetingsModuleClient(this));
  }

  private _notifications?: NotificationsModuleClient;
  get notifications(): NotificationsModuleClient {
    return (this._notifications ??= createNotificationsModuleClient(this));
  }

  private _offers?: OffersModuleClient;
  get offers(): OffersModuleClient {
    return (this._offers ??= createOffersModuleClient(this));
  }

  private _onboarding?: OnboardingModuleClient;
  get onboarding(): OnboardingModuleClient {
    return (this._onboarding ??= createOnboardingModuleClient(this));
  }

  private _operations?: OperationsModuleClient;
  get operations(): OperationsModuleClient {
    return (this._operations ??= createOperationsModuleClient(this));
  }

  private _outreach?: OutreachModuleClient;
  get outreach(): OutreachModuleClient {
    return (this._outreach ??= createOutreachModuleClient(this));
  }

  private _partners?: PartnersModuleClient;
  get partners(): PartnersModuleClient {
    return (this._partners ??= createPartnersModuleClient(this));
  }

  private _payments?: PaymentsModuleClient;
  get payments(): PaymentsModuleClient {
    return (this._payments ??= createPaymentsModuleClient(this));
  }

  private _paywise?: PaywiseModuleClient;
  get paywise(): PaywiseModuleClient {
    return (this._paywise ??= createPaywiseModuleClient(this));
  }

  private _phone?: PhoneModuleClient;
  get phone(): PhoneModuleClient {
    return (this._phone ??= createPhoneModuleClient(this));
  }

  private _powerDialer?: PowerDialerModuleClient;
  get powerDialer(): PowerDialerModuleClient {
    return (this._powerDialer ??= createPowerDialerModuleClient(this));
  }

  private _products?: ProductsModuleClient;
  get products(): ProductsModuleClient {
    return (this._products ??= createProductsModuleClient(this));
  }

  private _public?: PublicModuleClient;
  get public(): PublicModuleClient {
    return (this._public ??= createPublicModuleClient(this));
  }

  private _repositories?: RepositoriesModuleClient;
  get repositories(): RepositoriesModuleClient {
    return (this._repositories ??= createRepositoriesModuleClient(this));
  }

  private _research?: ResearchModuleClient;
  get research(): ResearchModuleClient {
    return (this._research ??= createResearchModuleClient(this));
  }

  private _sandbox?: SandboxModuleClient;
  get sandbox(): SandboxModuleClient {
    return (this._sandbox ??= createSandboxModuleClient(this));
  }

  private _search?: SearchModuleClient;
  get search(): SearchModuleClient {
    return (this._search ??= createSearchModuleClient(this));
  }

  private _setupWizard?: SetupWizardModuleClient;
  get setupWizard(): SetupWizardModuleClient {
    return (this._setupWizard ??= createSetupWizardModuleClient(this));
  }

  private _sites?: SitesModuleClient;
  get sites(): SitesModuleClient {
    return (this._sites ??= createSitesModuleClient(this));
  }

  private _storage?: StorageModuleClient;
  get storage(): StorageModuleClient {
    return (this._storage ??= createStorageModuleClient(this));
  }

  private _studio?: StudioModuleClient;
  get studio(): StudioModuleClient {
    return (this._studio ??= createStudioModuleClient(this));
  }

  private _support?: SupportModuleClient;
  get support(): SupportModuleClient {
    return (this._support ??= createSupportModuleClient(this));
  }

  private _users?: UsersModuleClient;
  get users(): UsersModuleClient {
    return (this._users ??= createUsersModuleClient(this));
  }

  private _videos?: VideosModuleClient;
  get videos(): VideosModuleClient {
    return (this._videos ??= createVideosModuleClient(this));
  }

  private _webhooks?: WebhooksModuleClient;
  get webhooks(): WebhooksModuleClient {
    return (this._webhooks ??= createWebhooksModuleClient(this));
  }
}

const allMethodEntries: ReadonlyArray<readonly [method: string, operationId: PublicApiOperationId]> = [
  ...accountMethodEntries,
  ...activitiesMethodEntries,
  ...agentMethodEntries,
  ...aiMethodEntries,
  ...analyticsMethodEntries,
  ...attentionMethodEntries,
  ...automationsMethodEntries,
  ...billingMethodEntries,
  ...chatbotsMethodEntries,
  ...clientsMethodEntries,
  ...communicationsMethodEntries,
  ...contractsMethodEntries,
  ...conversionsMethodEntries,
  ...crmMethodEntries,
  ...dealsMethodEntries,
  ...domainsMethodEntries,
  ...dunningMethodEntries,
  ...emailMethodEntries,
  ...emailCampaignsMethodEntries,
  ...filesMethodEntries,
  ...flowMethodEntries,
  ...formsMethodEntries,
  ...installmentsMethodEntries,
  ...integrationsMethodEntries,
  ...invoicesMethodEntries,
  ...marketingMethodEntries,
  ...mediaMethodEntries,
  ...meetingsMethodEntries,
  ...notificationsMethodEntries,
  ...offersMethodEntries,
  ...onboardingMethodEntries,
  ...operationsMethodEntries,
  ...outreachMethodEntries,
  ...partnersMethodEntries,
  ...paymentsMethodEntries,
  ...paywiseMethodEntries,
  ...phoneMethodEntries,
  ...powerDialerMethodEntries,
  ...productsMethodEntries,
  ...publicMethodEntries,
  ...repositoriesMethodEntries,
  ...researchMethodEntries,
  ...sandboxMethodEntries,
  ...searchMethodEntries,
  ...setupWizardMethodEntries,
  ...sitesMethodEntries,
  ...storageMethodEntries,
  ...studioMethodEntries,
  ...supportMethodEntries,
  ...usersMethodEntries,
  ...videosMethodEntries,
  ...webhooksMethodEntries,
];

for (const [method, operationId] of allMethodEntries) {
  Object.defineProperty(MoreflowApiClient.prototype, method, {
    value(this: MoreflowApiClient, input: unknown = {}, options?: RequestOptions) {
      return this.invokeOperation(operationId, input, options);
    },
    writable: true,
    configurable: true
  });
}

export function createMoreflowApiClient(options: MoreflowApiClientOptions = {}): MoreflowApiClient {
  return new MoreflowApiClient(options);
}

export default createMoreflowApiClient;
