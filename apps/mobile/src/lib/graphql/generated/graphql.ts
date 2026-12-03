/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import type * as Types from './schemaTypes';

import { DocumentNode } from 'graphql';
import * as ApolloReactCommon from '@apollo/client/react';
import * as ApolloReactHooks from '@apollo/client/react';
const defaultOptions = {} as const;
export type AvatarPresetsQueryVariables = Exact<{ [key: string]: never; }>;


export type AvatarPresetsQuery = { avatarPresets: Array<{ id: string, url: string }> };

export type ChooseAvatarMutationVariables = Exact<{
  preset: string | number;
}>;


export type ChooseAvatarMutation = { chooseAvatar: { id: string, avatarUrl: string | null } };

export type UpdateProfileMutationVariables = Exact<{
  input: Types.UpdateProfileInput;
}>;


export type UpdateProfileMutation = { updateProfile: { id: string, email: string, fullName: string, displayName: string, gender: Types.Gender | null, birthDate: string | null, avatarUrl: string | null, bannerUrl: string | null, onboardingStep: Types.OnboardingStep, onboardingState: { certificateLearner: boolean, currentLevel: Types.CefrLevel | null, targetCertificateType: string | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill> } | null } };

export type AdminOverviewQueryVariables = Exact<{ [key: string]: never; }>;


export type AdminOverviewQuery = { adminOverview: { pendingReviewTotal: number, learners: number, newLearners: number, activeLearners: number, cardReviews: number, dictationSentences: number, quizzesSubmitted: number, examsSubmitted: number, periodDays: number, content: Array<{ kind: Types.OverviewContentKind, drafts: number, pendingReview: number, published: number }> } };

export type TutorMessageFieldsFragment = { id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> };

export type TutorConversationSummaryFieldsFragment = { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null };

export type TutorConversationQueryVariables = Exact<{
  id: string | number;
}>;


export type TutorConversationQuery = { tutorConversation: { conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type SendTutorMessageMutationVariables = Exact<{
  conversationId?: string | number | null | undefined;
  message: string;
  topic?: string | null | undefined;
  clientMessageId?: string | number | null | undefined;
  mode?: string | null | undefined;
  personalized?: boolean | null | undefined;
  quizAttemptId?: string | number | null | undefined;
  quizQuestionId?: string | number | null | undefined;
  examAttemptId?: string | number | null | undefined;
  examQuestionId?: string | number | null | undefined;
}>;


export type SendTutorMessageMutation = { sendTutorMessage: { conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type ArchiveTutorConversationMutationVariables = Exact<{
  id: string | number;
}>;


export type ArchiveTutorConversationMutation = { archiveTutorConversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null } };

export type ReportTutorMessageMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  note?: string | null | undefined;
}>;


export type ReportTutorMessageMutation = { reportTutorMessage: { id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> } };

export type TutorUsageQueryVariables = Exact<{ [key: string]: never; }>;


export type TutorUsageQuery = { tutorUsage: { enabled: boolean, limit: number, used: number, remaining: number, resetsAt: string, maxMessageLength: number, streaming: boolean, voice: boolean, allowedModes: Array<string>, supportedContexts: Array<string>, memorySupported: boolean } };

export type TutorHistoryQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
  search?: string | null | undefined;
  archived?: boolean | null | undefined;
}>;


export type TutorHistoryQuery = { tutorHistory: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }> } };

export type TutorMessagesQueryVariables = Exact<{
  id: string | number;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type TutorMessagesQuery = { tutorMessages: { page: number, totalPages: number, totalElements: number, conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type TutorReplyQueryVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
}>;


export type TutorReplyQuery = { tutorReply: { id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> } };

export type TutorReceiptQueryVariables = Exact<{
  clientMessageId: string | number;
}>;


export type TutorReceiptQuery = { tutorReceipt: { conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type RetryTutorReplyMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  clientMessageId: string | number;
}>;


export type RetryTutorReplyMutation = { retryTutorReply: { conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type RegenerateTutorReplyMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  clientMessageId: string | number;
}>;


export type RegenerateTutorReplyMutation = { regenerateTutorReply: { conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type CancelTutorReplyMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
}>;


export type CancelTutorReplyMutation = { cancelTutorReply: { id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> } };

export type RestoreTutorConversationMutationVariables = Exact<{
  id: string | number;
}>;


export type RestoreTutorConversationMutation = { restoreTutorConversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null } };

export type RenameTutorConversationMutationVariables = Exact<{
  id: string | number;
  title: string;
}>;


export type RenameTutorConversationMutation = { renameTutorConversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null } };

export type TutorResourceFieldsFragment = { id: string, documentId: string, versionNumber: number, title: string, body: string, status: string, authorId: string, reviewNote: string | null, rowVersion: number };

export type TutorReportFieldsFragment = { id: string, messageId: string, revision: number, question: string | null, answer: string | null, learnerNote: string | null, status: string, assignedTo: string | null, reviewerNote: string | null, correction: string | null, createdAt: string, resolvedAt: string | null };

export type TutorResourcesQueryVariables = Exact<{
  status?: string | null | undefined;
  page?: number | null | undefined;
}>;


export type TutorResourcesQuery = { tutorResources: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, documentId: string, versionNumber: number, title: string, body: string, status: string, authorId: string, reviewNote: string | null, rowVersion: number }> } };

export type TutorResourceQueryVariables = Exact<{
  id: string | number;
}>;


export type TutorResourceQuery = { tutorResource: { id: string, documentId: string, versionNumber: number, title: string, body: string, status: string, authorId: string, reviewNote: string | null, rowVersion: number } };

export type TutorReportsQueryVariables = Exact<{
  status?: string | null | undefined;
  page?: number | null | undefined;
}>;


export type TutorReportsQuery = { tutorReports: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, messageId: string, revision: number, question: string | null, answer: string | null, learnerNote: string | null, status: string, assignedTo: string | null, reviewerNote: string | null, correction: string | null, createdAt: string, resolvedAt: string | null }> } };

export type TutorReportQueryVariables = Exact<{
  id: string | number;
}>;


export type TutorReportQuery = { tutorReport: { id: string, messageId: string, revision: number, question: string | null, answer: string | null, learnerNote: string | null, status: string, assignedTo: string | null, reviewerNote: string | null, correction: string | null, createdAt: string, resolvedAt: string | null } };

export type TutorStaffMembersQueryVariables = Exact<{ [key: string]: never; }>;


export type TutorStaffMembersQuery = { tutorStaffMembers: Array<{ id: string, displayName: string }> };

export type CreateTutorResourceMutationVariables = Exact<{
  input: Types.TutorResourceInput;
}>;


export type CreateTutorResourceMutation = { createTutorResource: { id: string, documentId: string, versionNumber: number, title: string, body: string, status: string, authorId: string, reviewNote: string | null, rowVersion: number } };

export type UpdateTutorResourceMutationVariables = Exact<{
  id: string | number;
  input: Types.TutorResourceInput;
}>;


export type UpdateTutorResourceMutation = { updateTutorResource: { id: string, documentId: string, versionNumber: number, title: string, body: string, status: string, authorId: string, reviewNote: string | null, rowVersion: number } };

export type ReviewTutorResourceMutationVariables = Exact<{
  id: string | number;
  input: Types.TutorReviewInput;
}>;


export type ReviewTutorResourceMutation = { reviewTutorResource: { id: string, documentId: string, versionNumber: number, title: string, body: string, status: string, authorId: string, reviewNote: string | null, rowVersion: number } };

export type ReviewTutorReportMutationVariables = Exact<{
  id: string | number;
  input: Types.TutorReviewInput;
}>;


export type ReviewTutorReportMutation = { reviewTutorReport: { id: string, messageId: string, revision: number, question: string | null, answer: string | null, learnerNote: string | null, status: string, assignedTo: string | null, reviewerNote: string | null, correction: string | null, createdAt: string, resolvedAt: string | null } };

export type TutorOperationsQueryVariables = Exact<{ [key: string]: never; }>;


export type TutorOperationsQuery = { tutorOperations: { pending: number, running: number, completedToday: number, failedToday: number, oldestPendingAt: string | null, scope: string, metrics: { samples: number, queueP95Ms: number | null, completionP95Ms: number | null, knownInputTokens: number, knownOutputTokens: number, unknownUsageJobs: number, failures: Array<{ code: string, count: number }> } | null } };

export type TutorReplyHistoryQueryVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
}>;


export type TutorReplyHistoryQuery = { tutorReplyHistory: { currentRevision: number, canSelect: boolean, items: Array<{ revision: number, status: string, content: string | null, model: string | null, correction: string | null }> } };

export type SelectTutorReplyMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  revision: number;
  clientMessageId: string | number;
}>;


export type SelectTutorReplyMutation = { selectTutorReply: { conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type BranchTutorConversationMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  message: string;
  clientMessageId: string | number;
  personalized?: boolean | null | undefined;
}>;


export type BranchTutorConversationMutation = { branchTutorConversation: { conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type TutorPolicyQueryVariables = Exact<{ [key: string]: never; }>;


export type TutorPolicyQuery = { tutorPolicy: { accepting: boolean, allowedModes: Array<string>, version: number, environmentEnabled: boolean, model: string, dailyLimit: number, streamingEnabled: boolean, voiceEnabled: boolean } };

export type UpdateTutorPolicyMutationVariables = Exact<{
  input: Types.TutorPolicyInput;
}>;


export type UpdateTutorPolicyMutation = { updateTutorPolicy: { accepting: boolean, allowedModes: Array<string>, version: number, environmentEnabled: boolean, model: string, dailyLimit: number, streamingEnabled: boolean, voiceEnabled: boolean } };

export type TutorMemoryQueryVariables = Exact<{
  conversationId: string | number;
}>;


export type TutorMemoryQuery = { tutorMemory: { enabled: boolean, content: string | null, throughOrder: number, remainingMessages: number, pendingMessageId: string | null, batchSize: number } };

export type SummarizeTutorConversationMutationVariables = Exact<{
  conversationId: string | number;
  clientMessageId: string | number;
}>;


export type SummarizeTutorConversationMutation = { summarizeTutorConversation: { conversation: { id: string, title: string, topic: string | null, messageCount: number, lastMessageAt: string, createdAt: string, archivedAt: string | null, useLearningContext: boolean, quizAttemptId: string | null, quizQuestionId: string | null, examAttemptId: string | null, examQuestionId: string | null }, messages: Array<{ id: string, orderNo: number, role: Types.TutorMessageRole, status: Types.TutorMessageStatus, content: string | null, errorCode: string | null, model: string | null, reported: boolean, createdAt: string, answeredAt: string | null, revision: number, restartCount: number, summary: boolean | null, correction: string | null, reportStatus: string | null, sources: Array<{ label: string, resourceId: string, title: string, versionNumber: number, excerpt: string }> }> } };

export type ClearTutorMemoryMutationVariables = Exact<{
  conversationId: string | number;
}>;


export type ClearTutorMemoryMutation = { clearTutorMemory: boolean };

export type AdminBlogActionsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type AdminBlogActionsQuery = { adminBlogActions: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, targetType: Types.BlogTargetType, targetId: string, action: Types.BlogModerationAction, reason: string, createdAt: string, moderator: { userId: string, displayName: string, avatarUrl: string | null } | null }> } };

export type AdminModerateBlogMutationVariables = Exact<{
  type: Types.BlogTargetType;
  id: string | number;
  action: Types.BlogModerationAction;
  reason: string;
}>;


export type AdminModerateBlogMutation = { adminModerateBlog: { targetType: Types.BlogTargetType, targetId: string, targetStatus: Types.BlogTargetStatus, author: { userId: string, displayName: string, avatarUrl: string | null } | null, content: { title: string | null, body: string, postId: string | null, createdAt: string, images: Array<{ id: string, url: string }>, tags: Array<{ kind: Types.BlogTagKind, value: string }> } | null, reports: Array<{ id: string, reason: Types.BlogReportReason, detail: string | null, status: Types.BlogReportStatus, resolutionNote: string | null, createdAt: string, resolvedAt: string | null, reporter: { userId: string, displayName: string, avatarUrl: string | null } | null }>, actions: Array<{ id: string, action: Types.BlogModerationAction, reason: string, createdAt: string, moderator: { userId: string, displayName: string, avatarUrl: string | null } | null }> } };

export type AdminBlogQueueQueryVariables = Exact<{
  type?: Types.BlogTargetType | null | undefined;
  sort?: Types.BlogQueueSort | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type AdminBlogQueueQuery = { adminBlogQueue: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ targetType: Types.BlogTargetType, targetId: string, title: string | null, excerpt: string | null, targetStatus: Types.BlogTargetStatus, openReports: number, reasons: Array<Types.BlogReportReason>, firstReportedAt: string, lastReportedAt: string, author: { userId: string, displayName: string, avatarUrl: string | null } | null }> } };

export type BlogModerationTargetFieldsFragment = { targetType: Types.BlogTargetType, targetId: string, targetStatus: Types.BlogTargetStatus, author: { userId: string, displayName: string, avatarUrl: string | null } | null, content: { title: string | null, body: string, postId: string | null, createdAt: string, images: Array<{ id: string, url: string }>, tags: Array<{ kind: Types.BlogTagKind, value: string }> } | null, reports: Array<{ id: string, reason: Types.BlogReportReason, detail: string | null, status: Types.BlogReportStatus, resolutionNote: string | null, createdAt: string, resolvedAt: string | null, reporter: { userId: string, displayName: string, avatarUrl: string | null } | null }>, actions: Array<{ id: string, action: Types.BlogModerationAction, reason: string, createdAt: string, moderator: { userId: string, displayName: string, avatarUrl: string | null } | null }> };

export type AdminBlogTargetQueryVariables = Exact<{
  type: Types.BlogTargetType;
  id: string | number;
}>;


export type AdminBlogTargetQuery = { adminBlogTarget: { targetType: Types.BlogTargetType, targetId: string, targetStatus: Types.BlogTargetStatus, author: { userId: string, displayName: string, avatarUrl: string | null } | null, content: { title: string | null, body: string, postId: string | null, createdAt: string, images: Array<{ id: string, url: string }>, tags: Array<{ kind: Types.BlogTagKind, value: string }> } | null, reports: Array<{ id: string, reason: Types.BlogReportReason, detail: string | null, status: Types.BlogReportStatus, resolutionNote: string | null, createdAt: string, resolvedAt: string | null, reporter: { userId: string, displayName: string, avatarUrl: string | null } | null }>, actions: Array<{ id: string, action: Types.BlogModerationAction, reason: string, createdAt: string, moderator: { userId: string, displayName: string, avatarUrl: string | null } | null }> } };

export type CreateBlogCommentMutationVariables = Exact<{
  postId: string | number;
  body: string;
}>;


export type CreateBlogCommentMutation = { createBlogComment: { id: string, postId: string, body: string, status: Types.BlogCommentStatus, canEdit: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null } };

export type UpdateBlogCommentMutationVariables = Exact<{
  id: string | number;
  body: string;
}>;


export type UpdateBlogCommentMutation = { updateBlogComment: { id: string, postId: string, body: string, status: Types.BlogCommentStatus, canEdit: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null } };

export type DeleteBlogCommentMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteBlogCommentMutation = { deleteBlogComment: boolean };

export type BlogCommentsQueryVariables = Exact<{
  postId: string | number;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type BlogCommentsQuery = { blogComments: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, postId: string, body: string, status: Types.BlogCommentStatus, canEdit: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null }> } };

export type BlogAuthorFieldsFragment = { userId: string, displayName: string, avatarUrl: string | null };

export type BlogTagFieldsFragment = { kind: Types.BlogTagKind, value: string };

export type BlogPostSummaryFieldsFragment = { id: string, title: string, excerpt: string, status: Types.BlogPostStatus, likeCount: number, commentCount: number, likedByMe: boolean, savedByMe: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }> };

export type BlogPostPageFieldsFragment = { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, title: string, excerpt: string, status: Types.BlogPostStatus, likeCount: number, commentCount: number, likedByMe: boolean, savedByMe: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }> }> };

export type BlogPostFieldsFragment = { id: string, title: string, body: string, status: Types.BlogPostStatus, version: number, likeCount: number, commentCount: number, likedByMe: boolean, canEdit: boolean, canInteract: boolean, createdAt: string, editedAt: string | null, moderationNote: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }>, images: Array<{ id: string, url: string }> };

export type BlogCommentFieldsFragment = { id: string, postId: string, body: string, status: Types.BlogCommentStatus, canEdit: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null };

export type StartBlogImageUploadMutationVariables = Exact<{
  contentType: string;
  contentLength: number;
}>;


export type StartBlogImageUploadMutation = { startBlogImageUpload: { imageId: string, uploadUrl: string, contentType: string, expiresInSeconds: number, reference: string } };

export type LikeBlogPostMutationVariables = Exact<{
  id: string | number;
}>;


export type LikeBlogPostMutation = { likeBlogPost: { liked: boolean, likeCount: number } };

export type UnlikeBlogPostMutationVariables = Exact<{
  id: string | number;
}>;


export type UnlikeBlogPostMutation = { unlikeBlogPost: { liked: boolean, likeCount: number } };

export type CreateBlogPostMutationVariables = Exact<{
  input: Types.SaveBlogPostInput;
}>;


export type CreateBlogPostMutation = { createBlogPost: { id: string, title: string, body: string, status: Types.BlogPostStatus, version: number, likeCount: number, commentCount: number, likedByMe: boolean, canEdit: boolean, canInteract: boolean, createdAt: string, editedAt: string | null, moderationNote: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }>, images: Array<{ id: string, url: string }> } };

export type UpdateBlogPostMutationVariables = Exact<{
  id: string | number;
  input: Types.SaveBlogPostInput;
  version: number;
}>;


export type UpdateBlogPostMutation = { updateBlogPost: { id: string, title: string, body: string, status: Types.BlogPostStatus, version: number, likeCount: number, commentCount: number, likedByMe: boolean, canEdit: boolean, canInteract: boolean, createdAt: string, editedAt: string | null, moderationNote: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }>, images: Array<{ id: string, url: string }> } };

export type DeleteBlogPostMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteBlogPostMutation = { deleteBlogPost: boolean };

export type BlogPostQueryVariables = Exact<{
  id: string | number;
}>;


export type BlogPostQuery = { blogPost: { id: string, title: string, body: string, status: Types.BlogPostStatus, version: number, likeCount: number, commentCount: number, likedByMe: boolean, canEdit: boolean, canInteract: boolean, createdAt: string, editedAt: string | null, moderationNote: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }>, images: Array<{ id: string, url: string }> } };

export type BlogPostsQueryVariables = Exact<{
  q?: string | null | undefined;
  skill?: string | null | undefined;
  level?: string | null | undefined;
  certificate?: string | null | undefined;
  authorId?: string | number | null | undefined;
  sort?: Types.BlogPostSort | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type BlogPostsQuery = { blogPosts: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, title: string, excerpt: string, status: Types.BlogPostStatus, likeCount: number, commentCount: number, likedByMe: boolean, savedByMe: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }> }> } };

export type BlogRecommendationsQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type BlogRecommendationsQuery = { blogRecommendations: Array<{ kind: Types.BlogRecommendationKind, matchedTags: Array<{ kind: Types.BlogTagKind, value: string }>, post: { id: string, title: string, excerpt: string, status: Types.BlogPostStatus, likeCount: number, commentCount: number, likedByMe: boolean, savedByMe: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }> } }> };

export type ReportBlogPostMutationVariables = Exact<{
  id: string | number;
  reason: Types.BlogReportReason;
  detail?: string | null | undefined;
}>;


export type ReportBlogPostMutation = { reportBlogPost: { id: string, status: Types.BlogReportStatus } };

export type ReportBlogCommentMutationVariables = Exact<{
  id: string | number;
  reason: Types.BlogReportReason;
  detail?: string | null | undefined;
}>;


export type ReportBlogCommentMutation = { reportBlogComment: { id: string, status: Types.BlogReportStatus } };

export type SaveBlogPostMutationVariables = Exact<{
  id: string | number;
}>;


export type SaveBlogPostMutation = { saveBlogPost: { postId: string, saved: boolean } };

export type UnsaveBlogPostMutationVariables = Exact<{
  id: string | number;
}>;


export type UnsaveBlogPostMutation = { unsaveBlogPost: { postId: string, saved: boolean } };

export type SavedBlogPostsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type SavedBlogPostsQuery = { savedBlogPosts: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, title: string, excerpt: string, status: Types.BlogPostStatus, likeCount: number, commentCount: number, likedByMe: boolean, savedByMe: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }> }> } };

export type BlogSavedCountQueryVariables = Exact<{ [key: string]: never; }>;


export type BlogSavedCountQuery = { savedBlogPosts: { totalItems: number } };

export type BlogSearchSuggestQueryVariables = Exact<{
  q: string;
  size?: number | null | undefined;
}>;


export type BlogSearchSuggestQuery = { blogPosts: { totalItems: number, items: Array<{ id: string, title: string, createdAt: string, tags: Array<{ kind: Types.BlogTagKind, value: string }> }> } };

export type BlogTagCatalogueQueryVariables = Exact<{ [key: string]: never; }>;


export type BlogTagCatalogueQuery = { blogTagCatalogue: { skills: Array<string>, levels: Array<string>, certificates: Array<string> } };

export type ChatConversationQueryVariables = Exact<{
  id: string | number;
}>;


export type ChatConversationQuery = { chatConversation: { canSend: boolean | null, id: string, lastSeq: number, lastReadSeq: number, unreadCount: number, otherUser: { userId: string, displayName: string, avatarUrl: string | null } | null, lastMessage: { seq: number, senderId: string | null, preview: string | null, hasImage: boolean, recalled: boolean, sentAt: string } | null } };

export type ChatConversationFieldsFragment = { id: string, lastSeq: number, lastReadSeq: number, unreadCount: number, otherUser: { userId: string, displayName: string, avatarUrl: string | null } | null, lastMessage: { seq: number, senderId: string | null, preview: string | null, hasImage: boolean, recalled: boolean, sentAt: string } | null };

export type ChatConversationsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type ChatConversationsQuery = { chatConversations: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, lastSeq: number, lastReadSeq: number, unreadCount: number, otherUser: { userId: string, displayName: string, avatarUrl: string | null } | null, lastMessage: { seq: number, senderId: string | null, preview: string | null, hasImage: boolean, recalled: boolean, sentAt: string } | null }> } };

export type StartChatImageUploadMutationVariables = Exact<{
  conversationId: string | number;
  contentType: string;
  contentLength: number;
}>;


export type StartChatImageUploadMutation = { startChatImageUpload: { uploadId: string, uploadUrl: string, contentType: string, expiresInSeconds: number } };

export type MarkChatReadMutationVariables = Exact<{
  conversationId: string | number;
  upToSeq: number;
}>;


export type MarkChatReadMutation = { markChatRead: boolean };

export type ChatMessageFieldsFragment = { id: string, conversationId: string, seq: number, senderId: string | null, body: string | null, imageUrl: string | null, recalled: boolean, sentAt: string, clientId: string | null };

export type ChatMessagesQueryVariables = Exact<{
  conversationId: string | number;
  afterSeq?: number | null | undefined;
  beforeSeq?: number | null | undefined;
  limit?: number | null | undefined;
}>;


export type ChatMessagesQuery = { chatMessages: Array<{ id: string, conversationId: string, seq: number, senderId: string | null, body: string | null, imageUrl: string | null, recalled: boolean, sentAt: string, clientId: string | null }> };

export type OpenChatMutationVariables = Exact<{
  friendId: string | number;
}>;


export type OpenChatMutation = { openChat: { canSend: boolean | null, id: string, lastSeq: number, lastReadSeq: number, unreadCount: number, otherUser: { userId: string, displayName: string, avatarUrl: string | null } | null, lastMessage: { seq: number, senderId: string | null, preview: string | null, hasImage: boolean, recalled: boolean, sentAt: string } | null } };

export type RecallChatMessageMutationVariables = Exact<{
  messageId: string | number;
}>;


export type RecallChatMessageMutation = { recallChatMessage: { id: string, conversationId: string, seq: number, senderId: string | null, body: string | null, imageUrl: string | null, recalled: boolean, sentAt: string, clientId: string | null } };

export type SendChatMessageMutationVariables = Exact<{
  conversationId: string | number;
  clientId: string;
  body?: string | null | undefined;
  imageUploadId?: string | number | null | undefined;
}>;


export type SendChatMessageMutation = { sendChatMessage: { id: string, conversationId: string, seq: number, senderId: string | null, body: string | null, imageUrl: string | null, recalled: boolean, sentAt: string, clientId: string | null } };

export type ChatSocketTicketMutationVariables = Exact<{ [key: string]: never; }>;


export type ChatSocketTicketMutation = { chatSocketTicket: { ticket: string, expiresInSeconds: number } };

export type ChatUnreadCountQueryVariables = Exact<{ [key: string]: never; }>;


export type ChatUnreadCountQuery = { chatUnreadCount: number };

export type ContentReviewFieldsFragment = { id: string, slug: string, title: string, status: Types.ContentStatus, itemCount: number | null, createdAt: string, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null };

export type AdminContentQueryVariables = Exact<{
  kind: Types.ContentKind;
  status?: Types.ContentStatus | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type AdminContentQuery = { adminContent: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, slug: string, title: string, status: Types.ContentStatus, itemCount: number | null, createdAt: string, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null }> } };

export type SubmitContentForReviewMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;


export type SubmitContentForReviewMutation = { submitContentForReview: { id: string, slug: string, title: string, status: Types.ContentStatus, itemCount: number | null, createdAt: string, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type ApproveContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;


export type ApproveContentMutation = { approveContent: { id: string, slug: string, title: string, status: Types.ContentStatus, itemCount: number | null, createdAt: string, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type RejectContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
  note: string;
}>;


export type RejectContentMutation = { rejectContent: { id: string, slug: string, title: string, status: Types.ContentStatus, itemCount: number | null, createdAt: string, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type PublishContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;


export type PublishContentMutation = { publishContent: { id: string, slug: string, title: string, status: Types.ContentStatus, itemCount: number | null, createdAt: string, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type RestoreContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;


export type RestoreContentMutation = { restoreContent: { id: string, slug: string, title: string, status: Types.ContentStatus, itemCount: number | null, createdAt: string, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type ArchiveContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;


export type ArchiveContentMutation = { archiveContent: { id: string, slug: string, title: string, status: Types.ContentStatus, itemCount: number | null, createdAt: string, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type DictationLessonFieldsFragment = { id: string, slug: string, title: string, topic: string, targetLevel: string | null, sentenceCount: number, completedSentenceCount: number, totalDurationSeconds: number, lastPractisedAt: string | null, publishedAt: string | null };

export type DictationSentenceFieldsFragment = { id: string, orderNo: number, text: string, translationVi: string | null, audioUrl: string, audioDurationSeconds: number, audioStartMs: number | null, audioEndMs: number | null, bestAccuracyPercent: number | null };

export type DictationCatalogueQueryVariables = Exact<{
  topic?: string | null | undefined;
  title?: string | null | undefined;
  level?: string | null | undefined;
  progress?: string | null | undefined;
  order?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type DictationCatalogueQuery = { dictationCatalogue: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, slug: string, title: string, topic: string, targetLevel: string | null, sentenceCount: number, completedSentenceCount: number, totalDurationSeconds: number, lastPractisedAt: string | null, publishedAt: string | null }>, continueLesson: { id: string, slug: string, title: string, topic: string, targetLevel: string | null, sentenceCount: number, completedSentenceCount: number, totalDurationSeconds: number, lastPractisedAt: string | null, publishedAt: string | null } | null } };

export type DictationLessonsQueryVariables = Exact<{
  topic?: string | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type DictationLessonsQuery = { dictationLessons: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, slug: string, title: string, topic: string, targetLevel: string | null, sentenceCount: number, completedSentenceCount: number, totalDurationSeconds: number, lastPractisedAt: string | null, publishedAt: string | null }> } };

export type DictationLessonDetailQueryVariables = Exact<{
  id: string | number;
}>;


export type DictationLessonDetailQuery = { dictationLesson: { lesson: { id: string, slug: string, title: string, topic: string, targetLevel: string | null, sentenceCount: number, completedSentenceCount: number, totalDurationSeconds: number, lastPractisedAt: string | null, publishedAt: string | null }, sentences: Array<{ id: string, orderNo: number, text: string, translationVi: string | null, audioUrl: string, audioDurationSeconds: number, audioStartMs: number | null, audioEndMs: number | null, bestAccuracyPercent: number | null }> } };

export type SubmitDictationMutationVariables = Exact<{
  sentenceId: string | number;
  response: string;
  submissionId?: string | number | null | undefined;
}>;


export type SubmitDictationMutation = { submitDictation: { sentenceId: string, correctText: string, translationVi: string | null, response: string, accuracyPercent: number, correctWordCount: number, totalWordCount: number, cleared: boolean } };

export type DictationStatsQueryVariables = Exact<{
  periodDays?: number | null | undefined;
}>;


export type DictationStatsQuery = { dictationStats: { periodDays: number, lessonsCompleted: number, averageAccuracyPercent: number, listeningSeconds: number, sentencesPractised: number, streakDays: number, activity: Array<{ day: string, accuracyPercent: number, attemptCount: number }>, missedWords: Array<{ word: string, missedCount: number, correctCount: number, accuracyPercent: number }>, difficultSentences: Array<{ sentenceId: string, lessonId: string, text: string, topic: string, accuracyPercent: number, attemptCount: number }>, history: Array<{ day: string, lessonId: string, lessonTitle: string, sentenceCount: number, accuracyPercent: number, listeningSeconds: number }> } };

export type DictationMistakesQueryVariables = Exact<{ [key: string]: never; }>;


export type DictationMistakesQuery = { dictationMistakes: Array<{ sentenceId: string, audioUrl: string, audioDurationSeconds: number, audioStartMs: number | null, audioEndMs: number | null, lessonId: string, lessonTitle: string, bestAccuracyPercent: number, attemptCount: number, lastResponse: string | null }> };

export type AdminExamFieldsFragment = { id: string, title: string, examType: Types.ExamType, certificateType: Types.CertificateType | null, certificateVariant: Types.CertificateVariant | null, targetLevel: Types.TargetLevel | null, status: Types.ExamStatus, versionNumber: number, createdByUserId: string, publishedAt: string | null, createdAt: string, submittedForReviewAt: string | null, reviewNote: string | null };

export type AdminExamsQueryVariables = Exact<{
  status?: Types.ExamStatus | null | undefined;
  examType?: Types.ExamType | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type AdminExamsQuery = { adminExams: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, title: string, examType: Types.ExamType, certificateType: Types.CertificateType | null, certificateVariant: Types.CertificateVariant | null, targetLevel: Types.TargetLevel | null, status: Types.ExamStatus, versionNumber: number, createdByUserId: string, publishedAt: string | null, createdAt: string, submittedForReviewAt: string | null, reviewNote: string | null }> } };

export type AdminExamShellFieldsFragment = { id: string, title: string, status: Types.ExamStatus, versionNumber: number, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null };

export type PublishExamMutationVariables = Exact<{
  id: string | number;
}>;


export type PublishExamMutation = { publishExam: { id: string, title: string, status: Types.ExamStatus, versionNumber: number, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type RestoreExamMutationVariables = Exact<{
  id: string | number;
}>;


export type RestoreExamMutation = { restoreExam: { id: string, title: string, status: Types.ExamStatus, versionNumber: number, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type ArchiveExamMutationVariables = Exact<{
  id: string | number;
}>;


export type ArchiveExamMutation = { archiveExam: { id: string, title: string, status: Types.ExamStatus, versionNumber: number, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type SubmitExamForReviewMutationVariables = Exact<{
  id: string | number;
}>;


export type SubmitExamForReviewMutation = { submitExamForReview: { id: string, title: string, status: Types.ExamStatus, versionNumber: number, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type ApproveExamMutationVariables = Exact<{
  id: string | number;
}>;


export type ApproveExamMutation = { approveExam: { id: string, title: string, status: Types.ExamStatus, versionNumber: number, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type RejectExamMutationVariables = Exact<{
  id: string | number;
  note: string;
}>;


export type RejectExamMutation = { rejectExam: { id: string, title: string, status: Types.ExamStatus, versionNumber: number, publishedAt: string | null, submittedForReviewAt: string | null, reviewedAt: string | null, reviewNote: string | null } };

export type ExamAttemptFieldsFragment = { deadlineAt: string | null, id: string, examId: string, status: Types.ExamAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, scoredAt: string | null, rawScore: number | null, maxRawScore: number, scorePercentage: number | null, convertedScore: number | null, correctAnswerCount: number | null, questionCount: number, resumed: boolean, examTitle: string | null, mode: Types.ExamAttemptMode, timeLimitSeconds: number | null, parts: Array<{ id: string, sectionType: string | null, title: string | null }> };

export type ActiveExamAttemptQueryVariables = Exact<{
  examId: string | number;
  mode: Types.ExamAttemptMode;
}>;


export type ActiveExamAttemptQuery = { activeExamAttempt: { deadlineAt: string | null, id: string, examId: string, status: Types.ExamAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, scoredAt: string | null, rawScore: number | null, maxRawScore: number, scorePercentage: number | null, convertedScore: number | null, correctAnswerCount: number | null, questionCount: number, resumed: boolean, examTitle: string | null, mode: Types.ExamAttemptMode, timeLimitSeconds: number | null, parts: Array<{ id: string, sectionType: string | null, title: string | null }> } | null };

export type ExamDraftQueryVariables = Exact<{
  attemptId: string | number;
}>;


export type ExamDraftQuery = { examDraft: { version: number, savedAt: string, answers: Array<{ questionId: string, selectedOptionIds: Array<string>, textAnswer: string | null }> } };

export type SaveExamDraftMutationVariables = Exact<{
  attemptId: string | number;
  version: number;
  answers: Array<Types.SubmitAnswerInput> | Types.SubmitAnswerInput;
}>;


export type SaveExamDraftMutation = { saveExamDraft: { version: number, savedAt: string, answers: Array<{ questionId: string, selectedOptionIds: Array<string>, textAnswer: string | null }> } };

export type AttemptReviewFieldsFragment = { questionId: string, selectedOptionIds: Array<string>, correctOptionIds: Array<string>, correct: boolean, awardedRawScore: number, explanation: string | null, textAnswer: string | null, acceptedAnswers: Array<string>, numberFrom: number, numberTo: number, options: Array<{ optionId: string, correct: boolean, explanation: string | null }> };

export type AttemptSectionScoreFieldsFragment = { sectionType: string, rawScore: number | null, maxRawScore: number, band: number | null, correctAnswerCount: number | null, questionCount: number };

export type StartExamAttemptMutationVariables = Exact<{
  examId: string | number;
  input?: Types.StartExamAttemptInput | null | undefined;
}>;


export type StartExamAttemptMutation = { startExamAttempt: { deadlineAt: string | null, id: string, examId: string, status: Types.ExamAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, scoredAt: string | null, rawScore: number | null, maxRawScore: number, scorePercentage: number | null, convertedScore: number | null, correctAnswerCount: number | null, questionCount: number, resumed: boolean, examTitle: string | null, mode: Types.ExamAttemptMode, timeLimitSeconds: number | null, parts: Array<{ id: string, sectionType: string | null, title: string | null }> } };

export type AttemptPaperQueryVariables = Exact<{
  attemptId: string | number;
}>;


export type AttemptPaperQuery = { attemptPaper: { id: string, title: string, description: string, examType: Types.ExamType, certificateType: Types.CertificateType | null, certificateVariant: Types.CertificateVariant | null, targetLevel: Types.TargetLevel | null, durationSeconds: number, maxRawScore: number, passScore: number | null, versionNumber: number, sections: Array<{ id: string, sectionType: string, orderNo: number, maxRawScore: number, scoredByCriteria: boolean, timeLimitSeconds: number | null, parts: Array<{ id: string, orderNo: number, title: string, instruction: string | null, content: string | null, audioUrl: string | null, imageUrl: string | null, questionSets: Array<{ id: string, title: string | null, instruction: string | null, orderNo: number, content: string | null, audioUrl: string | null, imageUrl: string | null, questions: Array<{ id: string, questionType: Types.ExamQuestionType, content: string, difficultyLevel: string, skillType: string, questionCategory: string | null, orderNo: number, maxRawScore: number, numberFrom: number, numberTo: number, choiceLimit: number, taskType: Types.ExamTaskType | null, options: Array<{ id: string, content: string, orderNo: number }> }>, setOptions: Array<{ id: string, label: string, content: string | null, orderNo: number }> }> }> }> } };

export type SubmitExamAttemptMutationVariables = Exact<{
  attemptId: string | number;
  answers: Array<Types.SubmitAnswerInput> | Types.SubmitAnswerInput;
}>;


export type SubmitExamAttemptMutation = { submitExamAttempt: { deadlineAt: string | null, id: string, examId: string, status: Types.ExamAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, scoredAt: string | null, rawScore: number | null, maxRawScore: number, scorePercentage: number | null, convertedScore: number | null, correctAnswerCount: number | null, questionCount: number, resumed: boolean, examTitle: string | null, mode: Types.ExamAttemptMode, timeLimitSeconds: number | null, questions: Array<{ questionId: string, selectedOptionIds: Array<string>, correctOptionIds: Array<string>, correct: boolean, awardedRawScore: number, explanation: string | null, textAnswer: string | null, acceptedAnswers: Array<string>, numberFrom: number, numberTo: number, options: Array<{ optionId: string, correct: boolean, explanation: string | null }> }>, sections: Array<{ sectionType: string, rawScore: number | null, maxRawScore: number, band: number | null, correctAnswerCount: number | null, questionCount: number }>, parts: Array<{ id: string, sectionType: string | null, title: string | null }> } };

export type ExamAttemptResultQueryVariables = Exact<{
  id: string | number;
}>;


export type ExamAttemptResultQuery = { examAttempt: { deadlineAt: string | null, id: string, examId: string, status: Types.ExamAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, scoredAt: string | null, rawScore: number | null, maxRawScore: number, scorePercentage: number | null, convertedScore: number | null, correctAnswerCount: number | null, questionCount: number, resumed: boolean, examTitle: string | null, mode: Types.ExamAttemptMode, timeLimitSeconds: number | null, questions: Array<{ questionId: string, selectedOptionIds: Array<string>, correctOptionIds: Array<string>, correct: boolean, awardedRawScore: number, explanation: string | null, textAnswer: string | null, acceptedAnswers: Array<string>, numberFrom: number, numberTo: number, options: Array<{ optionId: string, correct: boolean, explanation: string | null }> }>, sections: Array<{ sectionType: string, rawScore: number | null, maxRawScore: number, band: number | null, correctAnswerCount: number | null, questionCount: number }>, parts: Array<{ id: string, sectionType: string | null, title: string | null }> } };

export type ExamAttemptHistoryQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type ExamAttemptHistoryQuery = { examAttempts: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ deadlineAt: string | null, id: string, examId: string, status: Types.ExamAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, scoredAt: string | null, rawScore: number | null, maxRawScore: number, scorePercentage: number | null, convertedScore: number | null, correctAnswerCount: number | null, questionCount: number, resumed: boolean, examTitle: string | null, mode: Types.ExamAttemptMode, timeLimitSeconds: number | null, parts: Array<{ id: string, sectionType: string | null, title: string | null }> }> } };

export type HeartbeatExamAttemptMutationVariables = Exact<{
  attemptId: string | number;
}>;


export type HeartbeatExamAttemptMutation = { heartbeatExamAttempt: boolean };

export type ExamLibraryQueryVariables = Exact<{
  examType?: Types.ExamType | null | undefined;
  certificateType?: Types.CertificateType | null | undefined;
  certificateVariant?: Types.CertificateVariant | null | undefined;
  targetLevel?: Types.TargetLevel | null | undefined;
  title?: string | null | undefined;
  sortBy?: Types.ExamSortBy | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type ExamLibraryQuery = { exams: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, title: string, description: string, examType: Types.ExamType, certificateType: Types.CertificateType | null, certificateVariant: Types.CertificateVariant | null, targetLevel: Types.TargetLevel | null, durationSeconds: number, maxRawScore: number, passScore: number | null, questionCount: number, status: Types.ExamStatus, publishedAt: string | null, bestScorePercentage: number | null, attemptStatus: Types.LearnerAttemptStatus }> } };

export type ExamDetailQueryVariables = Exact<{
  id: string | number;
}>;


export type ExamDetailQuery = { exam: { id: string, title: string, description: string, examType: Types.ExamType, certificateType: Types.CertificateType | null, certificateVariant: Types.CertificateVariant | null, targetLevel: Types.TargetLevel | null, durationSeconds: number, maxRawScore: number, passScore: number | null, questionCount: number, status: Types.ExamStatus, publishedAt: string | null, bestScorePercentage: number | null, attemptStatus: Types.LearnerAttemptStatus } | null };

export type PlacementExamQueryVariables = Exact<{ [key: string]: never; }>;


export type PlacementExamQuery = { placementExam: { id: string, title: string, description: string, durationSeconds: number, questionCount: number } };

export type ExamOutlineQueryVariables = Exact<{
  examId: string | number;
}>;


export type ExamOutlineQuery = { examOutline: { examId: string, sections: Array<{ id: string, sectionType: string, orderNo: number, parts: Array<{ id: string, orderNo: number, title: string, questionCount: number }> }> } };

export type FlashcardSetFieldsFragment = { id: string, slug: string, name: string, description: string, topic: string, targetLevel: string | null, cardCount: number, dueCount: number, masteredCount: number, lastStudiedAt: string | null, kind: Types.FlashcardSetKind, visibility: Types.FlashcardSetVisibility, canEdit: boolean, owner: { id: string, displayName: string, avatarUrl: string | null } | null };

export type FlashcardFieldsFragment = { id: string, orderNo: number, lemma: string, partOfSpeech: string | null, senseLabel: string | null, ipaUs: string | null, ipaUk: string | null, audioUsUrl: string | null, audioUkUrl: string | null, definitionEn: string | null, definitionVi: string, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null, cefrLevel: string | null, status: Types.FlashcardReviewStatus, dueAt: string | null, lapseCount: number };

export type FlashcardSetsQueryVariables = Exact<{
  scope?: Types.FlashcardSetScope | null | undefined;
  topic?: string | null | undefined;
  title?: string | null | undefined;
  sortBy?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type FlashcardSetsQuery = { flashcardCatalogueInfo: { topics: Array<string>, totalDueCount: number }, flashcardSets: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, slug: string, name: string, description: string, topic: string, targetLevel: string | null, cardCount: number, dueCount: number, masteredCount: number, lastStudiedAt: string | null, kind: Types.FlashcardSetKind, visibility: Types.FlashcardSetVisibility, canEdit: boolean, owner: { id: string, displayName: string, avatarUrl: string | null } | null }> } };

export type FlashcardSetSummaryQueryVariables = Exact<{
  id: string | number;
}>;


export type FlashcardSetSummaryQuery = { flashcardSetSummary: { id: string, slug: string, name: string, description: string, topic: string, targetLevel: string | null, cardCount: number, dueCount: number, masteredCount: number, lastStudiedAt: string | null, kind: Types.FlashcardSetKind, visibility: Types.FlashcardSetVisibility, canEdit: boolean, owner: { id: string, displayName: string, avatarUrl: string | null } | null } };

export type FlashcardSetDetailQueryVariables = Exact<{
  id: string | number;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type FlashcardSetDetailQuery = { flashcardSet: { page: number, size: number, totalItems: number, totalPages: number, set: { id: string, slug: string, name: string, description: string, topic: string, targetLevel: string | null, cardCount: number, dueCount: number, masteredCount: number, lastStudiedAt: string | null, kind: Types.FlashcardSetKind, visibility: Types.FlashcardSetVisibility, canEdit: boolean, owner: { id: string, displayName: string, avatarUrl: string | null } | null }, cards: Array<{ id: string, orderNo: number, lemma: string, partOfSpeech: string | null, senseLabel: string | null, ipaUs: string | null, ipaUk: string | null, audioUsUrl: string | null, audioUkUrl: string | null, definitionEn: string | null, definitionVi: string, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null, cefrLevel: string | null, status: Types.FlashcardReviewStatus, dueAt: string | null, lapseCount: number }> } };

export type FlashcardStudyQueueQueryVariables = Exact<{
  setId: string | number;
  limit?: number | null | undefined;
}>;


export type FlashcardStudyQueueQuery = { flashcardStudyQueue: Array<{ id: string, orderNo: number, lemma: string, partOfSpeech: string | null, senseLabel: string | null, ipaUs: string | null, ipaUk: string | null, audioUsUrl: string | null, audioUkUrl: string | null, definitionEn: string | null, definitionVi: string, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null, cefrLevel: string | null, status: Types.FlashcardReviewStatus, dueAt: string | null, lapseCount: number }> };

export type RateFlashcardMutationVariables = Exact<{
  flashcardId: string | number;
  rating: Types.ReviewRating;
  timeSpentSeconds: number;
}>;


export type RateFlashcardMutation = { rateFlashcard: { flashcardId: string, status: Types.FlashcardReviewStatus, repetitions: number, intervalDays: number, dueAt: string, lapseCount: number, xpAwarded: number } };

export type FlashcardStatsQueryVariables = Exact<{
  periodDays?: number | null | undefined;
}>;


export type FlashcardStatsQuery = { flashcardStats: { periodDays: number, cardsStudied: number, retentionPercent: number, studySeconds: number, streakDays: number, activity: Array<{ day: string, cardCount: number }>, difficultCards: Array<{ flashcardId: string, lemma: string, setName: string, lapseCount: number, lastReviewed: string | null }>, history: Array<{ day: string, setId: string, setName: string, cardCount: number, recallPercent: number, studySeconds: number }> } };

export type PersonalFlashcardFieldsFragment = { id: string, orderNo: number, lemma: string, definitionVi: string, partOfSpeech: string | null, ipaUs: string | null, definitionEn: string | null, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null };

export type PersonalFlashcardSetFieldsFragment = { id: string, name: string, description: string, topic: string, targetLevel: string | null, visibility: Types.FlashcardSetVisibility, version: number, sharedWith: Array<{ id: string, displayName: string, avatarUrl: string | null }>, cards: Array<{ id: string, orderNo: number, lemma: string, definitionVi: string, partOfSpeech: string | null, ipaUs: string | null, definitionEn: string | null, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null }> };

export type MyFlashcardSetQueryVariables = Exact<{
  id: string | number;
}>;


export type MyFlashcardSetQuery = { myFlashcardSet: { id: string, name: string, description: string, topic: string, targetLevel: string | null, visibility: Types.FlashcardSetVisibility, version: number, sharedWith: Array<{ id: string, displayName: string, avatarUrl: string | null }>, cards: Array<{ id: string, orderNo: number, lemma: string, definitionVi: string, partOfSpeech: string | null, ipaUs: string | null, definitionEn: string | null, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null }> } };

export type CreateMyFlashcardSetMutationVariables = Exact<{
  input: Types.SavePersonalFlashcardSetInput;
}>;


export type CreateMyFlashcardSetMutation = { createMyFlashcardSet: { id: string, name: string, description: string, topic: string, targetLevel: string | null, visibility: Types.FlashcardSetVisibility, version: number, sharedWith: Array<{ id: string, displayName: string, avatarUrl: string | null }>, cards: Array<{ id: string, orderNo: number, lemma: string, definitionVi: string, partOfSpeech: string | null, ipaUs: string | null, definitionEn: string | null, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null }> } };

export type UpdateMyFlashcardSetMutationVariables = Exact<{
  id: string | number;
  input: Types.SavePersonalFlashcardSetInput;
}>;


export type UpdateMyFlashcardSetMutation = { updateMyFlashcardSet: { id: string, name: string, description: string, topic: string, targetLevel: string | null, visibility: Types.FlashcardSetVisibility, version: number, sharedWith: Array<{ id: string, displayName: string, avatarUrl: string | null }>, cards: Array<{ id: string, orderNo: number, lemma: string, definitionVi: string, partOfSpeech: string | null, ipaUs: string | null, definitionEn: string | null, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null }> } };

export type DeleteMyFlashcardSetMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteMyFlashcardSetMutation = { deleteMyFlashcardSet: boolean };

export type AddMyFlashcardMutationVariables = Exact<{
  setId: string | number;
  input: Types.PersonalFlashcardInput;
}>;


export type AddMyFlashcardMutation = { addMyFlashcard: { id: string, orderNo: number, lemma: string, definitionVi: string, partOfSpeech: string | null, ipaUs: string | null, definitionEn: string | null, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null } };

export type UpdateMyFlashcardMutationVariables = Exact<{
  setId: string | number;
  cardId: string | number;
  input: Types.PersonalFlashcardInput;
}>;


export type UpdateMyFlashcardMutation = { updateMyFlashcard: { id: string, orderNo: number, lemma: string, definitionVi: string, partOfSpeech: string | null, ipaUs: string | null, definitionEn: string | null, exampleSentence: string | null, exampleTranslationVi: string | null, mnemonicTipVi: string | null } };

export type DeleteMyFlashcardMutationVariables = Exact<{
  setId: string | number;
  cardId: string | number;
}>;


export type DeleteMyFlashcardMutation = { deleteMyFlashcard: boolean };

export type FlashcardTopicsQueryVariables = Exact<{ [key: string]: never; }>;


export type FlashcardTopicsQuery = { flashcardCatalogueInfo: { topics: Array<string> } };

export type BlockedUsersQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type BlockedUsersQuery = { blockedUsers: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ userId: string, displayName: string, avatarUrl: string | null, blockedAt: string }> } };

export type FriendRequestOutcomeFieldsFragment = { requestId: string, userId: string, status: Types.FriendRequestStatus, requestedAt: string, acceptedAt: string | null };

export type SendFriendRequestMutationVariables = Exact<{
  addresseeId: string | number;
}>;


export type SendFriendRequestMutation = { sendFriendRequest: { requestId: string, userId: string, status: Types.FriendRequestStatus, requestedAt: string, acceptedAt: string | null } };

export type AcceptFriendRequestMutationVariables = Exact<{
  requestId: string | number;
}>;


export type AcceptFriendRequestMutation = { acceptFriendRequest: { requestId: string, userId: string, status: Types.FriendRequestStatus, requestedAt: string, acceptedAt: string | null } };

export type WithdrawFriendRequestMutationVariables = Exact<{
  requestId: string | number;
}>;


export type WithdrawFriendRequestMutation = { withdrawFriendRequest: boolean };

export type UnfriendMutationVariables = Exact<{
  userId: string | number;
}>;


export type UnfriendMutation = { unfriend: boolean };

export type BlockUserMutationVariables = Exact<{
  userId: string | number;
}>;


export type BlockUserMutation = { blockUser: boolean };

export type UnblockUserMutationVariables = Exact<{
  userId: string | number;
}>;


export type UnblockUserMutation = { unblockUser: boolean };

export type FriendRequestFieldsFragment = { requestId: string, userId: string, displayName: string, avatarUrl: string | null, requestedAt: string };

export type IncomingFriendRequestsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type IncomingFriendRequestsQuery = { incomingFriendRequests: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ requestId: string, userId: string, displayName: string, avatarUrl: string | null, requestedAt: string }> } };

export type OutgoingFriendRequestsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type OutgoingFriendRequestsQuery = { outgoingFriendRequests: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ requestId: string, userId: string, displayName: string, avatarUrl: string | null, requestedAt: string }> } };

export type FriendsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type FriendsQuery = { friends: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ userId: string, displayName: string, avatarUrl: string | null, friendsSince: string }> } };

export type IncomingFriendRequestCountQueryVariables = Exact<{ [key: string]: never; }>;


export type IncomingFriendRequestCountQuery = { incomingFriendRequestCount: number };

export type RelationshipFieldsFragment = { userId: string, status: Types.RelationshipStatus, requestId: string | null };

export type RelationshipQueryVariables = Exact<{
  userId: string | number;
}>;


export type RelationshipQuery = { relationship: { userId: string, status: Types.RelationshipStatus, requestId: string | null } };

export type SearchLearnersQueryVariables = Exact<{
  q: string;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type SearchLearnersQuery = { searchLearners: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ userId: string, displayName: string, avatarUrl: string | null, relationship: Types.RelationshipStatus, requestId: string | null }> } };

export type UserWallQueryVariables = Exact<{
  userId: string | number;
  postsPage?: number | null | undefined;
  postsSize?: number | null | undefined;
}>;


export type UserWallQuery = { userWall: { userId: string, available: boolean, friendCount: number | null, relationship: { userId: string, status: Types.RelationshipStatus, requestId: string | null }, profile: { userId: string, displayName: string, avatarUrl: string | null, bannerUrl: string | null, staff: boolean, joinedAt: string } | null, posts: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, title: string, excerpt: string, status: Types.BlogPostStatus, likeCount: number, commentCount: number, likedByMe: boolean, savedByMe: boolean, createdAt: string, editedAt: string | null, author: { userId: string, displayName: string, avatarUrl: string | null } | null, tags: Array<{ kind: Types.BlogTagKind, value: string }> }> } | null } };

export type GenerationRequestFieldsFragment = { id: string, kind: Types.GenerationKind, status: Types.GenerationStatus, step: string | null, stepIndex: number, stepsTotal: number, attempt: number, brief: string | null, requestedByName: string | null, title: string | null, examId: string | null, failureCode: string | null, failureMessage: string | null, lastProblems: Array<string>, resumeCount: number, resumable: boolean, createdAt: string, completedAt: string | null };

export type AdminGenerationQueryVariables = Exact<{
  page?: number | null | undefined;
}>;


export type AdminGenerationQuery = { generationRequests: { page: number, totalPages: number, items: Array<{ id: string, kind: Types.GenerationKind, status: Types.GenerationStatus, step: string | null, stepIndex: number, stepsTotal: number, attempt: number, brief: string | null, requestedByName: string | null, title: string | null, examId: string | null, failureCode: string | null, failureMessage: string | null, lastProblems: Array<string>, resumeCount: number, resumable: boolean, createdAt: string, completedAt: string | null }> }, generationAllowance: { limit: number, used: number, remaining: number, inProgress: boolean } };

export type RequestGenerationMutationVariables = Exact<{
  kind: Types.GenerationKind;
  brief?: string | null | undefined;
}>;


export type RequestGenerationMutation = { requestGeneration: { id: string, kind: Types.GenerationKind, status: Types.GenerationStatus, step: string | null, stepIndex: number, stepsTotal: number, attempt: number, brief: string | null, requestedByName: string | null, title: string | null, examId: string | null, failureCode: string | null, failureMessage: string | null, lastProblems: Array<string>, resumeCount: number, resumable: boolean, createdAt: string, completedAt: string | null } };

export type ResumeGenerationMutationVariables = Exact<{
  id: string | number;
}>;


export type ResumeGenerationMutation = { resumeGeneration: { id: string, kind: Types.GenerationKind, status: Types.GenerationStatus, step: string | null, stepIndex: number, stepsTotal: number, attempt: number, brief: string | null, requestedByName: string | null, title: string | null, examId: string | null, failureCode: string | null, failureMessage: string | null, lastProblems: Array<string>, resumeCount: number, resumable: boolean, createdAt: string, completedAt: string | null } };

export type LearningPurposesQueryVariables = Exact<{ [key: string]: never; }>;


export type LearningPurposesQuery = { learningPurposes: Array<{ id: number, purposeCode: string, displayName: string }> };

export type OnboardingStateFieldsFragment = { step: Types.OnboardingStep, learningPurposeIds: Array<number>, certificateLearner: boolean, targetCertificateType: string | null, currentLevel: Types.CefrLevel | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill>, placementAttemptId: string | null };

export type SelectLearningPurposesMutationVariables = Exact<{
  purposeIds: Array<number> | number;
}>;


export type SelectLearningPurposesMutation = { selectLearningPurposes: { step: Types.OnboardingStep, learningPurposeIds: Array<number>, certificateLearner: boolean, targetCertificateType: string | null, currentLevel: Types.CefrLevel | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill>, placementAttemptId: string | null } };

export type SetCertificateTargetMutationVariables = Exact<{
  certificateType: Types.TargetCertificate;
}>;


export type SetCertificateTargetMutation = { setCertificateTarget: { step: Types.OnboardingStep, learningPurposeIds: Array<number>, certificateLearner: boolean, targetCertificateType: string | null, currentLevel: Types.CefrLevel | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill>, placementAttemptId: string | null } };

export type SetCurrentLevelMutationVariables = Exact<{
  level: Types.CefrLevel;
}>;


export type SetCurrentLevelMutation = { setCurrentLevel: { step: Types.OnboardingStep, learningPurposeIds: Array<number>, certificateLearner: boolean, targetCertificateType: string | null, currentLevel: Types.CefrLevel | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill>, placementAttemptId: string | null } };

export type SetLearningGoalMutationVariables = Exact<{
  input: Types.LearningGoalInput;
}>;


export type SetLearningGoalMutation = { setLearningGoal: { step: Types.OnboardingStep, learningPurposeIds: Array<number>, certificateLearner: boolean, targetCertificateType: string | null, currentLevel: Types.CefrLevel | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill>, placementAttemptId: string | null } };

export type SelectTargetSkillsMutationVariables = Exact<{
  skills: Array<Types.LearningSkill> | Types.LearningSkill;
}>;


export type SelectTargetSkillsMutation = { selectTargetSkills: { step: Types.OnboardingStep, learningPurposeIds: Array<number>, certificateLearner: boolean, targetCertificateType: string | null, currentLevel: Types.CefrLevel | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill>, placementAttemptId: string | null } };

export type CompleteOnboardingMutationVariables = Exact<{ [key: string]: never; }>;


export type CompleteOnboardingMutation = { completeOnboarding: { step: Types.OnboardingStep, learningPurposeIds: Array<number>, certificateLearner: boolean, targetCertificateType: string | null, currentLevel: Types.CefrLevel | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill>, placementAttemptId: string | null } };

export type PlacementIeltsPapersQueryVariables = Exact<{ [key: string]: never; }>;


export type PlacementIeltsPapersQuery = { exams: { items: Array<{ id: string, certificateVariant: Types.CertificateVariant | null, attemptStatus: Types.LearnerAttemptStatus }> } };

export type SpeakingPromptFieldsFragment = { id: string, slug: string, title: string, category: string, targetLevel: string | null, referenceText: string, ipaTranscript: string | null, translationVi: string | null, phonemeTarget: string | null, tips: Array<string>, bestScorePercent: number | null };

export type SpeakingAttemptFieldsFragment = { id: string, speakingPromptId: string, promptTitle: string, referenceText: string, status: Types.SpeakingAttemptStatus, audioUrl: string, recognizedText: string | null, accuracyPercent: number | null, fluencyPercent: number | null, completenessPercent: number | null, prosodyPercent: number | null, pronunciationPercent: number | null, errorCode: string | null, createdAt: string, assessedAt: string | null, words: Array<{ orderNo: number, word: string, accuracyPercent: number | null, errorType: string | null, offsetMs: number | null, durationMs: number | null, phonemes: Array<{ phoneme: string, accuracy: number | null }> }> };

export type SpeakingPromptsQueryVariables = Exact<{
  category?: string | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type SpeakingPromptsQuery = { speakingPrompts: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, slug: string, title: string, category: string, targetLevel: string | null, referenceText: string, ipaTranscript: string | null, translationVi: string | null, phonemeTarget: string | null, tips: Array<string>, bestScorePercent: number | null }> } };

export type SpeakingPromptQueryVariables = Exact<{
  id: string | number;
}>;


export type SpeakingPromptQuery = { speakingPrompt: { id: string, slug: string, title: string, category: string, targetLevel: string | null, referenceText: string, ipaTranscript: string | null, translationVi: string | null, phonemeTarget: string | null, tips: Array<string>, bestScorePercent: number | null } };

export type SpeakingAttemptQueryVariables = Exact<{
  id: string | number;
}>;


export type SpeakingAttemptQuery = { speakingAttempt: { id: string, speakingPromptId: string, promptTitle: string, referenceText: string, status: Types.SpeakingAttemptStatus, audioUrl: string, recognizedText: string | null, accuracyPercent: number | null, fluencyPercent: number | null, completenessPercent: number | null, prosodyPercent: number | null, pronunciationPercent: number | null, errorCode: string | null, createdAt: string, assessedAt: string | null, words: Array<{ orderNo: number, word: string, accuracyPercent: number | null, errorType: string | null, offsetMs: number | null, durationMs: number | null, phonemes: Array<{ phoneme: string, accuracy: number | null }> }> } };

export type SpeakingAttemptsQueryVariables = Exact<{
  promptId: string | number;
}>;


export type SpeakingAttemptsQuery = { speakingAttempts: Array<{ id: string, speakingPromptId: string, promptTitle: string, referenceText: string, status: Types.SpeakingAttemptStatus, audioUrl: string, recognizedText: string | null, accuracyPercent: number | null, fluencyPercent: number | null, completenessPercent: number | null, prosodyPercent: number | null, pronunciationPercent: number | null, errorCode: string | null, createdAt: string, assessedAt: string | null, words: Array<{ orderNo: number, word: string, accuracyPercent: number | null, errorType: string | null, offsetMs: number | null, durationMs: number | null, phonemes: Array<{ phoneme: string, accuracy: number | null }> }> }> };

export type StartSpeakingAttemptMutationVariables = Exact<{
  promptId: string | number;
  contentType: string;
  contentLength: number;
}>;


export type StartSpeakingAttemptMutation = { startSpeakingAttempt: { attemptId: string, uploadUrl: string, contentType: string, expiresInSeconds: number } };

export type SubmitSpeakingAttemptMutationVariables = Exact<{
  attemptId: string | number;
}>;


export type SubmitSpeakingAttemptMutation = { submitSpeakingAttempt: { id: string, speakingPromptId: string, promptTitle: string, referenceText: string, status: Types.SpeakingAttemptStatus, audioUrl: string, recognizedText: string | null, accuracyPercent: number | null, fluencyPercent: number | null, completenessPercent: number | null, prosodyPercent: number | null, pronunciationPercent: number | null, errorCode: string | null, createdAt: string, assessedAt: string | null, words: Array<{ orderNo: number, word: string, accuracyPercent: number | null, errorType: string | null, offsetMs: number | null, durationMs: number | null, phonemes: Array<{ phoneme: string, accuracy: number | null }> }> } };

export type DailyPathQueryVariables = Exact<{ [key: string]: never; }>;


export type DailyPathQuery = { dailyPath: { streakDays: number, totalXp: number, level: number, xpIntoLevel: number, levelCostXp: number, roadmapStageTitle: string | null, tasks: Array<{ kind: Types.DailyTaskKind, status: Types.DailyTaskStatus, targetId: string, partId: string | null, title: string, order: number, unitsRemaining: number, unitsDoneToday: number, completionPercent: number | null, xpReward: number }>, quests: Array<{ kind: Types.DailyQuestKind, progress: number, target: number, completed: boolean }> } };

export type QuizFieldsFragment = { id: string, slug: string, title: string, description: string, category: string, targetLevel: string | null, timeLimitSeconds: number, passingScorePercent: number, questionCount: number, bestScorePercent: number | null, attemptCount: number };

export type QuizAttemptFieldsFragment = { id: string, quizId: string, quizTitle: string, status: Types.QuizAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, score: number | null, maxScore: number, scorePercentage: number | null, correctAnswerCount: number | null, questionCount: number, passed: boolean | null, resumed: boolean };

export type QuizReviewFieldsFragment = { questionId: string, questionType: Types.QuizQuestionType, prompt: string, userAnswerText: string, correctAnswerText: string, correct: boolean, pointsEarned: number, pointsPossible: number, explanation: string };

export type QuizzesQueryVariables = Exact<{
  category?: string | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type QuizzesQuery = { quizzes: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, slug: string, title: string, description: string, category: string, targetLevel: string | null, timeLimitSeconds: number, passingScorePercent: number, questionCount: number, bestScorePercent: number | null, attemptCount: number }> } };

export type QuizSummaryQueryVariables = Exact<{
  id: string | number;
}>;


export type QuizSummaryQuery = { quizSummary: { id: string, slug: string, title: string, description: string, category: string, targetLevel: string | null, timeLimitSeconds: number, passingScorePercent: number, questionCount: number, bestScorePercent: number | null, attemptCount: number } };

export type QuizAttemptHistoryQueryVariables = Exact<{
  quizId: string | number;
  page: number;
  size: number;
}>;


export type QuizAttemptHistoryQuery = { quizAttemptHistory: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, quizId: string, startedAt: string, submittedAt: string, scorePercentage: number, correctAnswerCount: number, questionCount: number, passed: boolean }> } };

export type StartQuizAttemptMutationVariables = Exact<{
  quizId: string | number;
}>;


export type StartQuizAttemptMutation = { startQuizAttempt: { id: string, quizId: string, quizTitle: string, status: Types.QuizAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, score: number | null, maxScore: number, scorePercentage: number | null, correctAnswerCount: number | null, questionCount: number, passed: boolean | null, resumed: boolean } };

export type QuizPaperQueryVariables = Exact<{
  attemptId: string | number;
}>;


export type QuizPaperQuery = { quizPaper: { attemptId: string, quizId: string, title: string, description: string, timeLimitSeconds: number, expiresAt: string, questions: Array<{ id: string, orderNo: number, questionType: Types.QuizQuestionType, title: string, prompt: string, points: number, beforeText: string | null, afterText: string | null, originalSentence: string | null, rewriteKeyword: string | null, wordBank: Array<string>, scrambledWords: Array<string>, leftTexts: Array<string>, rightTexts: Array<string>, options: Array<{ id: string, orderNo: number, label: string, content: string }> }> } };

export type QuizAttemptResultQueryVariables = Exact<{
  id: string | number;
}>;


export type QuizAttemptResultQuery = { quizAttempt: { id: string, quizId: string, quizTitle: string, status: Types.QuizAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, score: number | null, maxScore: number, scorePercentage: number | null, correctAnswerCount: number | null, questionCount: number, passed: boolean | null, resumed: boolean, reviews: Array<{ questionId: string, questionType: Types.QuizQuestionType, prompt: string, userAnswerText: string, correctAnswerText: string, correct: boolean, pointsEarned: number, pointsPossible: number, explanation: string }> } };

export type SubmitQuizAttemptMutationVariables = Exact<{
  attemptId: string | number;
  answers: Array<Types.QuizAnswerInput> | Types.QuizAnswerInput;
}>;


export type SubmitQuizAttemptMutation = { submitQuizAttempt: { id: string, quizId: string, quizTitle: string, status: Types.QuizAttemptStatus, startedAt: string, expiresAt: string, submittedAt: string | null, score: number | null, maxScore: number, scorePercentage: number | null, correctAnswerCount: number | null, questionCount: number, passed: boolean | null, resumed: boolean, reviews: Array<{ questionId: string, questionType: Types.QuizQuestionType, prompt: string, userAnswerText: string, correctAnswerText: string, correct: boolean, pointsEarned: number, pointsPossible: number, explanation: string }> } };

export type RoadmapFieldsFragment = { id: string, status: Types.RoadmapStatus, goalType: Types.RoadmapGoalType, targetCertificate: string | null, targetScore: number | null, targetLevel: Types.CefrLevel | null, targetDate: string | null, startLevel: Types.CefrLevel, startScore: number | null, dailyMinutes: number | null, adjusting: boolean, pendingReason: Types.AdjustmentReason | null, failureCode: string | null, schedule: Types.RoadmapSchedule, createdAt: string, completedAt: string | null, stages: Array<{ id: string, orderNo: number, title: string, summary: string, fromLevel: Types.CefrLevel, toLevel: Types.CefrLevel, focusSkills: Array<string>, plannedStart: string, plannedEnd: string, status: Types.RoadmapStageStatus, percentDone: number, items: Array<{ id: string, kind: Types.RoadmapContentKind, contentId: string, examId: string | null, title: string, skill: string | null, required: boolean, targetPercent: number, plannedWeek: number, estimatedMinutes: number, percentDone: number, done: boolean }>, milestone: { id: string, kind: Types.MilestoneKind, examId: string | null, requiredScore: number | null, requiredLevel: Types.CefrLevel | null, status: Types.MilestoneStatus, resultScore: number | null, resultLevel: Types.CefrLevel | null, attemptCount: number, achievedAt: string | null, ready: boolean } | null }>, adjustments: Array<{ reason: Types.AdjustmentReason, createdAt: string }> };

export type LevelCheckFieldsFragment = { examAttemptId: string, examId: string, status: Types.LevelCheckStatus, speakingSkipped: boolean, vocabLevel: Types.CefrLevel | null, listeningLevel: Types.CefrLevel | null, speakingLevel: Types.CefrLevel | null, provisionalLevel: Types.CefrLevel | null, resultLevel: Types.CefrLevel | null, startedAt: string, scoredAt: string | null };

export type LearnerRoadmapQueryVariables = Exact<{ [key: string]: never; }>;


export type LearnerRoadmapQuery = { roadmap: { id: string, status: Types.RoadmapStatus, goalType: Types.RoadmapGoalType, targetCertificate: string | null, targetScore: number | null, targetLevel: Types.CefrLevel | null, targetDate: string | null, startLevel: Types.CefrLevel, startScore: number | null, dailyMinutes: number | null, adjusting: boolean, pendingReason: Types.AdjustmentReason | null, failureCode: string | null, schedule: Types.RoadmapSchedule, createdAt: string, completedAt: string | null, stages: Array<{ id: string, orderNo: number, title: string, summary: string, fromLevel: Types.CefrLevel, toLevel: Types.CefrLevel, focusSkills: Array<string>, plannedStart: string, plannedEnd: string, status: Types.RoadmapStageStatus, percentDone: number, items: Array<{ id: string, kind: Types.RoadmapContentKind, contentId: string, examId: string | null, title: string, skill: string | null, required: boolean, targetPercent: number, plannedWeek: number, estimatedMinutes: number, percentDone: number, done: boolean }>, milestone: { id: string, kind: Types.MilestoneKind, examId: string | null, requiredScore: number | null, requiredLevel: Types.CefrLevel | null, status: Types.MilestoneStatus, resultScore: number | null, resultLevel: Types.CefrLevel | null, attemptCount: number, achievedAt: string | null, ready: boolean } | null }>, adjustments: Array<{ reason: Types.AdjustmentReason, createdAt: string }> } | null };

export type CreateRoadmapMutationVariables = Exact<{ [key: string]: never; }>;


export type CreateRoadmapMutation = { createRoadmap: { id: string, status: Types.RoadmapStatus, goalType: Types.RoadmapGoalType, targetCertificate: string | null, targetScore: number | null, targetLevel: Types.CefrLevel | null, targetDate: string | null, startLevel: Types.CefrLevel, startScore: number | null, dailyMinutes: number | null, adjusting: boolean, pendingReason: Types.AdjustmentReason | null, failureCode: string | null, schedule: Types.RoadmapSchedule, createdAt: string, completedAt: string | null, stages: Array<{ id: string, orderNo: number, title: string, summary: string, fromLevel: Types.CefrLevel, toLevel: Types.CefrLevel, focusSkills: Array<string>, plannedStart: string, plannedEnd: string, status: Types.RoadmapStageStatus, percentDone: number, items: Array<{ id: string, kind: Types.RoadmapContentKind, contentId: string, examId: string | null, title: string, skill: string | null, required: boolean, targetPercent: number, plannedWeek: number, estimatedMinutes: number, percentDone: number, done: boolean }>, milestone: { id: string, kind: Types.MilestoneKind, examId: string | null, requiredScore: number | null, requiredLevel: Types.CefrLevel | null, status: Types.MilestoneStatus, resultScore: number | null, resultLevel: Types.CefrLevel | null, attemptCount: number, achievedAt: string | null, ready: boolean } | null }>, adjustments: Array<{ reason: Types.AdjustmentReason, createdAt: string }> } };

export type AbandonRoadmapMutationVariables = Exact<{ [key: string]: never; }>;


export type AbandonRoadmapMutation = { abandonRoadmap: boolean };

export type RecordMilestoneSittingMutationVariables = Exact<{
  milestoneId: string | number;
  examAttemptId: string | number;
}>;


export type RecordMilestoneSittingMutation = { recordMilestoneSitting: { id: string, status: Types.RoadmapStatus, goalType: Types.RoadmapGoalType, targetCertificate: string | null, targetScore: number | null, targetLevel: Types.CefrLevel | null, targetDate: string | null, startLevel: Types.CefrLevel, startScore: number | null, dailyMinutes: number | null, adjusting: boolean, pendingReason: Types.AdjustmentReason | null, failureCode: string | null, schedule: Types.RoadmapSchedule, createdAt: string, completedAt: string | null, stages: Array<{ id: string, orderNo: number, title: string, summary: string, fromLevel: Types.CefrLevel, toLevel: Types.CefrLevel, focusSkills: Array<string>, plannedStart: string, plannedEnd: string, status: Types.RoadmapStageStatus, percentDone: number, items: Array<{ id: string, kind: Types.RoadmapContentKind, contentId: string, examId: string | null, title: string, skill: string | null, required: boolean, targetPercent: number, plannedWeek: number, estimatedMinutes: number, percentDone: number, done: boolean }>, milestone: { id: string, kind: Types.MilestoneKind, examId: string | null, requiredScore: number | null, requiredLevel: Types.CefrLevel | null, status: Types.MilestoneStatus, resultScore: number | null, resultLevel: Types.CefrLevel | null, attemptCount: number, achievedAt: string | null, ready: boolean } | null }>, adjustments: Array<{ reason: Types.AdjustmentReason, createdAt: string }> } };

export type LatestLevelCheckQueryVariables = Exact<{ [key: string]: never; }>;


export type LatestLevelCheckQuery = { latestLevelCheck: { examAttemptId: string, examId: string, status: Types.LevelCheckStatus, speakingSkipped: boolean, vocabLevel: Types.CefrLevel | null, listeningLevel: Types.CefrLevel | null, speakingLevel: Types.CefrLevel | null, provisionalLevel: Types.CefrLevel | null, resultLevel: Types.CefrLevel | null, startedAt: string, scoredAt: string | null } | null };

export type StartLevelCheckMutationVariables = Exact<{ [key: string]: never; }>;


export type StartLevelCheckMutation = { startLevelCheck: { examAttemptId: string, examId: string, resumed: boolean } };

export type SupportTicketFieldsFragment = { id: string, reporterId: string, title: string, description: string, imageUrl: string | null, status: Types.SupportTicketStatus, response: string | null, handledBy: string | null, createdAt: string, updatedAt: string, version: number };

export type MySupportTicketsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type MySupportTicketsQuery = { mySupportTickets: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, reporterId: string, title: string, description: string, imageUrl: string | null, status: Types.SupportTicketStatus, response: string | null, handledBy: string | null, createdAt: string, updatedAt: string, version: number }> } };

export type AdminSupportTicketsQueryVariables = Exact<{
  status?: Types.SupportTicketStatus | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type AdminSupportTicketsQuery = { adminSupportTickets: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, reporterId: string, title: string, description: string, imageUrl: string | null, status: Types.SupportTicketStatus, response: string | null, handledBy: string | null, createdAt: string, updatedAt: string, version: number }> } };

export type CreateSupportTicketMutationVariables = Exact<{
  input: Types.CreateSupportTicketInput;
}>;


export type CreateSupportTicketMutation = { createSupportTicket: { id: string, reporterId: string, title: string, description: string, imageUrl: string | null, status: Types.SupportTicketStatus, response: string | null, handledBy: string | null, createdAt: string, updatedAt: string, version: number } };

export type StartSupportImageUploadMutationVariables = Exact<{
  contentType: string;
  contentLength: number;
}>;


export type StartSupportImageUploadMutation = { startSupportImageUpload: { imageId: string, uploadUrl: string, contentType: string } };

export type HandleSupportTicketMutationVariables = Exact<{
  id: string | number;
  input: Types.HandleSupportTicketInput;
}>;


export type HandleSupportTicketMutation = { handleSupportTicket: { id: string, reporterId: string, title: string, description: string, imageUrl: string | null, status: Types.SupportTicketStatus, response: string | null, handledBy: string | null, createdAt: string, updatedAt: string, version: number } };

export type MyTourStatusQueryVariables = Exact<{ [key: string]: never; }>;


export type MyTourStatusQuery = { myTourStatus: { completed: boolean } };

export type CompleteMyTourMutationVariables = Exact<{ [key: string]: never; }>;


export type CompleteMyTourMutation = { completeMyTour: { completed: boolean } };

export type TranslationSetFieldsFragment = { id: string, slug: string, title: string, topic: string, targetLevel: string | null, description: string | null, itemCount: number, gradedCount: number };

export type TranslationAttemptFieldsFragment = { id: string, setId: string, itemId: string, sourceVi: string, response: string, status: Types.TranslationAttemptStatus, score: number | null, errorCode: string | null, referenceEn: string | null, notes: string | null, createdAt: string, gradedAt: string | null, feedback: { verdict: Types.TranslationVerdict, summary: string, improved: string, parts: { meaning: number, grammar: number, vocabulary: number, naturalness: number }, errors: Array<{ type: Types.TranslationMistakeType, original: string, correction: string, explanation: string }> } | null };

export type TranslationSetsQueryVariables = Exact<{
  topic?: string | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;


export type TranslationSetsQuery = { translationSets: { page: number, size: number, totalItems: number, totalPages: number, items: Array<{ id: string, slug: string, title: string, topic: string, targetLevel: string | null, description: string | null, itemCount: number, gradedCount: number }> } };

export type TranslationSetQueryVariables = Exact<{
  id: string | number;
}>;


export type TranslationSetQuery = { translationSet: { set: { id: string, slug: string, title: string, topic: string, targetLevel: string | null, description: string | null, itemCount: number, gradedCount: number }, items: Array<{ id: string, orderNo: number, sourceVi: string, latestAttempt: { id: string, status: Types.TranslationAttemptStatus, score: number | null } | null }> } };

export type TranslationAttemptQueryVariables = Exact<{
  id: string | number;
}>;


export type TranslationAttemptQuery = { translationAttempt: { id: string, setId: string, itemId: string, sourceVi: string, response: string, status: Types.TranslationAttemptStatus, score: number | null, errorCode: string | null, referenceEn: string | null, notes: string | null, createdAt: string, gradedAt: string | null, feedback: { verdict: Types.TranslationVerdict, summary: string, improved: string, parts: { meaning: number, grammar: number, vocabulary: number, naturalness: number }, errors: Array<{ type: Types.TranslationMistakeType, original: string, correction: string, explanation: string }> } | null } };

export type SubmitTranslationMutationVariables = Exact<{
  itemId: string | number;
  response: string;
}>;


export type SubmitTranslationMutation = { submitTranslation: { id: string, setId: string, itemId: string, sourceVi: string, response: string, status: Types.TranslationAttemptStatus, score: number | null, errorCode: string | null, referenceEn: string | null, notes: string | null, createdAt: string, gradedAt: string | null, feedback: { verdict: Types.TranslationVerdict, summary: string, improved: string, parts: { meaning: number, grammar: number, vocabulary: number, naturalness: number }, errors: Array<{ type: Types.TranslationMistakeType, original: string, correction: string, explanation: string }> } | null } };

export type CurrentUserQueryVariables = Exact<{ [key: string]: never; }>;


export type CurrentUserQuery = { me: { id: string, email: string, fullName: string, displayName: string, gender: Types.Gender | null, birthDate: string | null, avatarUrl: string | null, bannerUrl: string | null, onboardingStep: Types.OnboardingStep, role: Types.Role, onboardingState: { certificateLearner: boolean, currentLevel: Types.CefrLevel | null, targetCertificateType: string | null, targetScore: number | null, targetDate: string | null, targetLevel: Types.CefrLevel | null, dailyStudyMinutes: number | null, targetSkills: Array<Types.LearningSkill>, placementAttemptId: string | null } | null } };

export const TutorMessageFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}}]} as unknown as DocumentNode;
export const TutorConversationSummaryFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export const TutorResourceFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorResourceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"documentId"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"authorId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}},{"kind":"Field","name":{"kind":"Name","value":"rowVersion"}}]}}]} as unknown as DocumentNode;
export const TutorReportFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorReportFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorReport"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"messageId"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"question"}},{"kind":"Field","name":{"kind":"Name","value":"answer"}},{"kind":"Field","name":{"kind":"Name","value":"learnerNote"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"assignedTo"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerNote"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"resolvedAt"}}]}}]} as unknown as DocumentNode;
export const BlogAuthorFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]} as unknown as DocumentNode;
export const BlogTagFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]} as unknown as DocumentNode;
export const BlogModerationTargetFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogModerationTargetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogModerationTarget"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"targetType"}},{"kind":"Field","name":{"kind":"Name","value":"targetId"}},{"kind":"Field","name":{"kind":"Name","value":"targetStatus"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"content"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reports"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"resolutionNote"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"resolvedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reporter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"actions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"action"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"moderator"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]} as unknown as DocumentNode;
export const BlogPostSummaryFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"savedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]} as unknown as DocumentNode;
export const BlogPostPageFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostPageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostPage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostSummaryFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"savedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}}]} as unknown as DocumentNode;
export const BlogPostFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPost"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"canInteract"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"moderationNote"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]} as unknown as DocumentNode;
export const BlogCommentFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogCommentFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]} as unknown as DocumentNode;
export const ChatConversationFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatConversationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatConversation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"otherUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"lastSeq"}},{"kind":"Field","name":{"kind":"Name","value":"lastReadSeq"}},{"kind":"Field","name":{"kind":"Name","value":"unreadCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seq"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"preview"}},{"kind":"Field","name":{"kind":"Name","value":"hasImage"}},{"kind":"Field","name":{"kind":"Name","value":"recalled"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}}]}}]}}]} as unknown as DocumentNode;
export const ChatMessageFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"conversationId"}},{"kind":"Field","name":{"kind":"Name","value":"seq"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"recalled"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"clientId"}}]}}]} as unknown as DocumentNode;
export const ContentReviewFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContentReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContentReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export const DictationLessonFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DictationLessonFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"DictationLesson"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"sentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"completedSentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"totalDurationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"lastPractisedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}}]}}]} as unknown as DocumentNode;
export const DictationSentenceFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DictationSentenceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"DictationSentence"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"translationVi"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"audioDurationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"audioStartMs"}},{"kind":"Field","name":{"kind":"Name","value":"audioEndMs"}},{"kind":"Field","name":{"kind":"Name","value":"bestAccuracyPercent"}}]}}]} as unknown as DocumentNode;
export const AdminExamFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExamListItem"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"examType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateVariant"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"createdByUserId"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export const AdminExamShellFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamShellFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Exam"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export const ExamAttemptFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExamAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExamAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deadlineAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scoredAt"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"convertedScore"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}},{"kind":"Field","name":{"kind":"Name","value":"examTitle"}},{"kind":"Field","name":{"kind":"Name","value":"mode"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]} as unknown as DocumentNode;
export const AttemptReviewFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AttemptReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AttemptQuestionReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionId"}},{"kind":"Field","name":{"kind":"Name","value":"selectedOptionIds"}},{"kind":"Field","name":{"kind":"Name","value":"correctOptionIds"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"awardedRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}},{"kind":"Field","name":{"kind":"Name","value":"options"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"optionId"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}},{"kind":"Field","name":{"kind":"Name","value":"textAnswer"}},{"kind":"Field","name":{"kind":"Name","value":"acceptedAnswers"}},{"kind":"Field","name":{"kind":"Name","value":"numberFrom"}},{"kind":"Field","name":{"kind":"Name","value":"numberTo"}}]}}]} as unknown as DocumentNode;
export const AttemptSectionScoreFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AttemptSectionScoreFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AttemptSectionScore"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"band"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}}]}}]} as unknown as DocumentNode;
export const FlashcardSetFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FlashcardSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FlashcardSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"cardCount"}},{"kind":"Field","name":{"kind":"Name","value":"dueCount"}},{"kind":"Field","name":{"kind":"Name","value":"masteredCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastStudiedAt"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"owner"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]}}]} as unknown as DocumentNode;
export const FlashcardFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Flashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"senseLabel"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUk"}},{"kind":"Field","name":{"kind":"Name","value":"audioUsUrl"}},{"kind":"Field","name":{"kind":"Name","value":"audioUkUrl"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}},{"kind":"Field","name":{"kind":"Name","value":"cefrLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"dueAt"}},{"kind":"Field","name":{"kind":"Name","value":"lapseCount"}}]}}]} as unknown as DocumentNode;
export const PersonalFlashcardFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}}]}}]} as unknown as DocumentNode;
export const PersonalFlashcardSetFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcardSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"sharedWith"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"cards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}}]}}]} as unknown as DocumentNode;
export const FriendRequestOutcomeFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FriendRequestOutcomeFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FriendRequestOutcome"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"requestedAt"}},{"kind":"Field","name":{"kind":"Name","value":"acceptedAt"}}]}}]} as unknown as DocumentNode;
export const FriendRequestFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FriendRequestFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FriendRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"requestedAt"}}]}}]} as unknown as DocumentNode;
export const RelationshipFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RelationshipFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Relationship"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"requestId"}}]}}]} as unknown as DocumentNode;
export const GenerationRequestFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"GenerationRequestFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"GenerationRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"stepIndex"}},{"kind":"Field","name":{"kind":"Name","value":"stepsTotal"}},{"kind":"Field","name":{"kind":"Name","value":"attempt"}},{"kind":"Field","name":{"kind":"Name","value":"brief"}},{"kind":"Field","name":{"kind":"Name","value":"requestedByName"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"failureCode"}},{"kind":"Field","name":{"kind":"Name","value":"failureMessage"}},{"kind":"Field","name":{"kind":"Name","value":"lastProblems"}},{"kind":"Field","name":{"kind":"Name","value":"resumeCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumable"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}}]}}]} as unknown as DocumentNode;
export const OnboardingStateFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OnboardingStateFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OnboardingState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"learningPurposeIds"}},{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}},{"kind":"Field","name":{"kind":"Name","value":"placementAttemptId"}}]}}]} as unknown as DocumentNode;
export const SpeakingPromptFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpeakingPromptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpeakingPrompt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"referenceText"}},{"kind":"Field","name":{"kind":"Name","value":"ipaTranscript"}},{"kind":"Field","name":{"kind":"Name","value":"translationVi"}},{"kind":"Field","name":{"kind":"Name","value":"phonemeTarget"}},{"kind":"Field","name":{"kind":"Name","value":"tips"}},{"kind":"Field","name":{"kind":"Name","value":"bestScorePercent"}}]}}]} as unknown as DocumentNode;
export const SpeakingAttemptFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpeakingAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpeakingAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"speakingPromptId"}},{"kind":"Field","name":{"kind":"Name","value":"promptTitle"}},{"kind":"Field","name":{"kind":"Name","value":"referenceText"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"recognizedText"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"fluencyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"completenessPercent"}},{"kind":"Field","name":{"kind":"Name","value":"prosodyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"pronunciationPercent"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"assessedAt"}},{"kind":"Field","name":{"kind":"Name","value":"words"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"word"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"errorType"}},{"kind":"Field","name":{"kind":"Name","value":"offsetMs"}},{"kind":"Field","name":{"kind":"Name","value":"durationMs"}},{"kind":"Field","name":{"kind":"Name","value":"phonemes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"phoneme"}},{"kind":"Field","name":{"kind":"Name","value":"accuracy"}}]}}]}}]}}]} as unknown as DocumentNode;
export const QuizFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Quiz"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"passingScorePercent"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"bestScorePercent"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}}]}}]} as unknown as DocumentNode;
export const QuizAttemptFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuizAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"quizId"}},{"kind":"Field","name":{"kind":"Name","value":"quizTitle"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"maxScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"passed"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}}]}}]} as unknown as DocumentNode;
export const QuizReviewFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuizQuestionReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionId"}},{"kind":"Field","name":{"kind":"Name","value":"questionType"}},{"kind":"Field","name":{"kind":"Name","value":"prompt"}},{"kind":"Field","name":{"kind":"Name","value":"userAnswerText"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerText"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"pointsEarned"}},{"kind":"Field","name":{"kind":"Name","value":"pointsPossible"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}}]} as unknown as DocumentNode;
export const RoadmapFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RoadmapFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Roadmap"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"goalType"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificate"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"startLevel"}},{"kind":"Field","name":{"kind":"Name","value":"startScore"}},{"kind":"Field","name":{"kind":"Name","value":"dailyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"adjusting"}},{"kind":"Field","name":{"kind":"Name","value":"pendingReason"}},{"kind":"Field","name":{"kind":"Name","value":"failureCode"}},{"kind":"Field","name":{"kind":"Name","value":"schedule"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}},{"kind":"Field","name":{"kind":"Name","value":"stages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"fromLevel"}},{"kind":"Field","name":{"kind":"Name","value":"toLevel"}},{"kind":"Field","name":{"kind":"Name","value":"focusSkills"}},{"kind":"Field","name":{"kind":"Name","value":"plannedStart"}},{"kind":"Field","name":{"kind":"Name","value":"plannedEnd"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"percentDone"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"contentId"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"skill"}},{"kind":"Field","name":{"kind":"Name","value":"required"}},{"kind":"Field","name":{"kind":"Name","value":"targetPercent"}},{"kind":"Field","name":{"kind":"Name","value":"plannedWeek"}},{"kind":"Field","name":{"kind":"Name","value":"estimatedMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"percentDone"}},{"kind":"Field","name":{"kind":"Name","value":"done"}}]}},{"kind":"Field","name":{"kind":"Name","value":"milestone"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"requiredScore"}},{"kind":"Field","name":{"kind":"Name","value":"requiredLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"resultScore"}},{"kind":"Field","name":{"kind":"Name","value":"resultLevel"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}},{"kind":"Field","name":{"kind":"Name","value":"achievedAt"}},{"kind":"Field","name":{"kind":"Name","value":"ready"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"adjustments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode;
export const LevelCheckFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"LevelCheckFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"LevelCheck"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"speakingSkipped"}},{"kind":"Field","name":{"kind":"Name","value":"vocabLevel"}},{"kind":"Field","name":{"kind":"Name","value":"listeningLevel"}},{"kind":"Field","name":{"kind":"Name","value":"speakingLevel"}},{"kind":"Field","name":{"kind":"Name","value":"provisionalLevel"}},{"kind":"Field","name":{"kind":"Name","value":"resultLevel"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scoredAt"}}]}}]} as unknown as DocumentNode;
export const SupportTicketFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SupportTicketFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SupportTicket"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"reporterId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"handledBy"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"version"}}]}}]} as unknown as DocumentNode;
export const TranslationSetFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TranslationSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TranslationSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"gradedCount"}}]}}]} as unknown as DocumentNode;
export const TranslationAttemptFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TranslationAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TranslationAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"setId"}},{"kind":"Field","name":{"kind":"Name","value":"itemId"}},{"kind":"Field","name":{"kind":"Name","value":"sourceVi"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"referenceEn"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"gradedAt"}},{"kind":"Field","name":{"kind":"Name","value":"feedback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verdict"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"improved"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"meaning"}},{"kind":"Field","name":{"kind":"Name","value":"grammar"}},{"kind":"Field","name":{"kind":"Name","value":"vocabulary"}},{"kind":"Field","name":{"kind":"Name","value":"naturalness"}}]}},{"kind":"Field","name":{"kind":"Name","value":"errors"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"original"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}}]}}]}}]} as unknown as DocumentNode;
export const AvatarPresetsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AvatarPresets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"avatarPresets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useAvatarPresetsQuery__
 *
 * To run a query within a React component, call `useAvatarPresetsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAvatarPresetsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAvatarPresetsQuery({
 *   variables: {
 *   },
 * });
 */
export function useAvatarPresetsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AvatarPresetsQuery, AvatarPresetsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AvatarPresetsQuery, AvatarPresetsQueryVariables>(AvatarPresetsDocument, options);
      }
export function useAvatarPresetsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AvatarPresetsQuery, AvatarPresetsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AvatarPresetsQuery, AvatarPresetsQueryVariables>(AvatarPresetsDocument, options);
        }
export function useAvatarPresetsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AvatarPresetsQuery, AvatarPresetsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AvatarPresetsQuery, AvatarPresetsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAvatarPresetsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AvatarPresetsQuery, AvatarPresetsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AvatarPresetsQuery | undefined, AvatarPresetsQueryVariables>;
export function useAvatarPresetsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AvatarPresetsQuery, AvatarPresetsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AvatarPresetsQuery, AvatarPresetsQueryVariables>(AvatarPresetsDocument, options as any);
        }
export type AvatarPresetsQueryHookResult = ReturnType<typeof useAvatarPresetsQuery>;
export type AvatarPresetsLazyQueryHookResult = ReturnType<typeof useAvatarPresetsLazyQuery>;
export type AvatarPresetsSuspenseQueryHookResult = ReturnType<typeof useAvatarPresetsSuspenseQuery>;
export type AvatarPresetsQueryResult = ApolloReactCommon.QueryResult<AvatarPresetsQuery, AvatarPresetsQueryVariables>;
export const ChooseAvatarDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ChooseAvatar"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"preset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chooseAvatar"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"preset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"preset"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]}}]} as unknown as DocumentNode;
export type ChooseAvatarMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ChooseAvatarMutation, ChooseAvatarMutationVariables>) => Promise<any>;

/**
 * __useChooseAvatarMutation__
 *
 * To run a mutation, you first call `useChooseAvatarMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useChooseAvatarMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [chooseAvatarMutation, { data, loading, error }] = useChooseAvatarMutation({
 *   variables: {
 *      preset: // value for 'preset'
 *   },
 * });
 */
export function useChooseAvatarMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ChooseAvatarMutation, ChooseAvatarMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ChooseAvatarMutation, ChooseAvatarMutationVariables>(ChooseAvatarDocument, options);
      }
export type ChooseAvatarMutationHookResult = ReturnType<typeof useChooseAvatarMutation>;
export type ChooseAvatarMutationResult = ApolloReactCommon.MutationResult<ChooseAvatarMutation>;
export type ChooseAvatarMutationOptions = ApolloReactCommon.MutationHookOptions<ChooseAvatarMutation, ChooseAvatarMutationVariables>;
export const UpdateProfileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateProfile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateProfileInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateProfile"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"gender"}},{"kind":"Field","name":{"kind":"Name","value":"birthDate"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"bannerUrl"}},{"kind":"Field","name":{"kind":"Name","value":"onboardingStep"}},{"kind":"Field","name":{"kind":"Name","value":"onboardingState"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}}]}}]}}]}}]} as unknown as DocumentNode;
export type UpdateProfileMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UpdateProfileMutation, UpdateProfileMutationVariables>) => Promise<any>;

/**
 * __useUpdateProfileMutation__
 *
 * To run a mutation, you first call `useUpdateProfileMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateProfileMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateProfileMutation, { data, loading, error }] = useUpdateProfileMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateProfileMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateProfileMutation, UpdateProfileMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateProfileMutation, UpdateProfileMutationVariables>(UpdateProfileDocument, options);
      }
export type UpdateProfileMutationHookResult = ReturnType<typeof useUpdateProfileMutation>;
export type UpdateProfileMutationResult = ApolloReactCommon.MutationResult<UpdateProfileMutation>;
export type UpdateProfileMutationOptions = ApolloReactCommon.MutationHookOptions<UpdateProfileMutation, UpdateProfileMutationVariables>;
export const AdminOverviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminOverview"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminOverview"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"content"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"drafts"}},{"kind":"Field","name":{"kind":"Name","value":"pendingReview"}},{"kind":"Field","name":{"kind":"Name","value":"published"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pendingReviewTotal"}},{"kind":"Field","name":{"kind":"Name","value":"learners"}},{"kind":"Field","name":{"kind":"Name","value":"newLearners"}},{"kind":"Field","name":{"kind":"Name","value":"activeLearners"}},{"kind":"Field","name":{"kind":"Name","value":"cardReviews"}},{"kind":"Field","name":{"kind":"Name","value":"dictationSentences"}},{"kind":"Field","name":{"kind":"Name","value":"quizzesSubmitted"}},{"kind":"Field","name":{"kind":"Name","value":"examsSubmitted"}},{"kind":"Field","name":{"kind":"Name","value":"periodDays"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useAdminOverviewQuery__
 *
 * To run a query within a React component, call `useAdminOverviewQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminOverviewQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminOverviewQuery({
 *   variables: {
 *   },
 * });
 */
export function useAdminOverviewQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AdminOverviewQuery, AdminOverviewQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AdminOverviewQuery, AdminOverviewQueryVariables>(AdminOverviewDocument, options);
      }
export function useAdminOverviewLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AdminOverviewQuery, AdminOverviewQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AdminOverviewQuery, AdminOverviewQueryVariables>(AdminOverviewDocument, options);
        }
export function useAdminOverviewSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AdminOverviewQuery, AdminOverviewQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminOverviewQuery, AdminOverviewQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminOverviewSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminOverviewQuery, AdminOverviewQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminOverviewQuery | undefined, AdminOverviewQueryVariables>;
export function useAdminOverviewSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminOverviewQuery, AdminOverviewQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AdminOverviewQuery, AdminOverviewQueryVariables>(AdminOverviewDocument, options as any);
        }
export type AdminOverviewQueryHookResult = ReturnType<typeof useAdminOverviewQuery>;
export type AdminOverviewLazyQueryHookResult = ReturnType<typeof useAdminOverviewLazyQuery>;
export type AdminOverviewSuspenseQueryHookResult = ReturnType<typeof useAdminOverviewSuspenseQuery>;
export type AdminOverviewQueryResult = ApolloReactCommon.QueryResult<AdminOverviewQuery, AdminOverviewQueryVariables>;
export const TutorConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorConversationQuery__
 *
 * To run a query within a React component, call `useTutorConversationQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorConversationQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorConversationQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useTutorConversationQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TutorConversationQuery, TutorConversationQueryVariables> & ({ variables: TutorConversationQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorConversationQuery, TutorConversationQueryVariables>(TutorConversationDocument, options);
      }
export function useTutorConversationLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorConversationQuery, TutorConversationQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorConversationQuery, TutorConversationQueryVariables>(TutorConversationDocument, options);
        }
export function useTutorConversationSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorConversationQuery, TutorConversationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorConversationQuery, TutorConversationQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorConversationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorConversationQuery, TutorConversationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorConversationQuery | undefined, TutorConversationQueryVariables>;
export function useTutorConversationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorConversationQuery, TutorConversationQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorConversationQuery, TutorConversationQueryVariables>(TutorConversationDocument, options as any);
        }
export type TutorConversationQueryHookResult = ReturnType<typeof useTutorConversationQuery>;
export type TutorConversationLazyQueryHookResult = ReturnType<typeof useTutorConversationLazyQuery>;
export type TutorConversationSuspenseQueryHookResult = ReturnType<typeof useTutorConversationSuspenseQuery>;
export type TutorConversationQueryResult = ApolloReactCommon.QueryResult<TutorConversationQuery, TutorConversationQueryVariables>;
export const SendTutorMessageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendTutorMessage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"message"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"topic"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"mode"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"personalized"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"quizAttemptId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"quizQuestionId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"examAttemptId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"examQuestionId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendTutorMessage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"message"},"value":{"kind":"Variable","name":{"kind":"Name","value":"message"}}},{"kind":"Argument","name":{"kind":"Name","value":"topic"},"value":{"kind":"Variable","name":{"kind":"Name","value":"topic"}}},{"kind":"Argument","name":{"kind":"Name","value":"clientMessageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}}},{"kind":"Argument","name":{"kind":"Name","value":"mode"},"value":{"kind":"Variable","name":{"kind":"Name","value":"mode"}}},{"kind":"Argument","name":{"kind":"Name","value":"personalized"},"value":{"kind":"Variable","name":{"kind":"Name","value":"personalized"}}},{"kind":"Argument","name":{"kind":"Name","value":"quizAttemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"quizAttemptId"}}},{"kind":"Argument","name":{"kind":"Name","value":"quizQuestionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"quizQuestionId"}}},{"kind":"Argument","name":{"kind":"Name","value":"examAttemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"examAttemptId"}}},{"kind":"Argument","name":{"kind":"Name","value":"examQuestionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"examQuestionId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type SendTutorMessageMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SendTutorMessageMutation, SendTutorMessageMutationVariables>) => Promise<any>;

/**
 * __useSendTutorMessageMutation__
 *
 * To run a mutation, you first call `useSendTutorMessageMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSendTutorMessageMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [sendTutorMessageMutation, { data, loading, error }] = useSendTutorMessageMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      message: // value for 'message'
 *      topic: // value for 'topic'
 *      clientMessageId: // value for 'clientMessageId'
 *      mode: // value for 'mode'
 *      personalized: // value for 'personalized'
 *      quizAttemptId: // value for 'quizAttemptId'
 *      quizQuestionId: // value for 'quizQuestionId'
 *      examAttemptId: // value for 'examAttemptId'
 *      examQuestionId: // value for 'examQuestionId'
 *   },
 * });
 */
export function useSendTutorMessageMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SendTutorMessageMutation, SendTutorMessageMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SendTutorMessageMutation, SendTutorMessageMutationVariables>(SendTutorMessageDocument, options);
      }
export type SendTutorMessageMutationHookResult = ReturnType<typeof useSendTutorMessageMutation>;
export type SendTutorMessageMutationResult = ApolloReactCommon.MutationResult<SendTutorMessageMutation>;
export type SendTutorMessageMutationOptions = ApolloReactCommon.MutationHookOptions<SendTutorMessageMutation, SendTutorMessageMutationVariables>;
export const ArchiveTutorConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ArchiveTutorConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"archiveTutorConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type ArchiveTutorConversationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ArchiveTutorConversationMutation, ArchiveTutorConversationMutationVariables>) => Promise<any>;

/**
 * __useArchiveTutorConversationMutation__
 *
 * To run a mutation, you first call `useArchiveTutorConversationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useArchiveTutorConversationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [archiveTutorConversationMutation, { data, loading, error }] = useArchiveTutorConversationMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useArchiveTutorConversationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ArchiveTutorConversationMutation, ArchiveTutorConversationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ArchiveTutorConversationMutation, ArchiveTutorConversationMutationVariables>(ArchiveTutorConversationDocument, options);
      }
export type ArchiveTutorConversationMutationHookResult = ReturnType<typeof useArchiveTutorConversationMutation>;
export type ArchiveTutorConversationMutationResult = ApolloReactCommon.MutationResult<ArchiveTutorConversationMutation>;
export type ArchiveTutorConversationMutationOptions = ApolloReactCommon.MutationHookOptions<ArchiveTutorConversationMutation, ArchiveTutorConversationMutationVariables>;
export const ReportTutorMessageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReportTutorMessage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"note"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reportTutorMessage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}},{"kind":"Argument","name":{"kind":"Name","value":"note"},"value":{"kind":"Variable","name":{"kind":"Name","value":"note"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}}]} as unknown as DocumentNode;
export type ReportTutorMessageMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ReportTutorMessageMutation, ReportTutorMessageMutationVariables>) => Promise<any>;

/**
 * __useReportTutorMessageMutation__
 *
 * To run a mutation, you first call `useReportTutorMessageMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useReportTutorMessageMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [reportTutorMessageMutation, { data, loading, error }] = useReportTutorMessageMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      messageId: // value for 'messageId'
 *      note: // value for 'note'
 *   },
 * });
 */
export function useReportTutorMessageMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ReportTutorMessageMutation, ReportTutorMessageMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ReportTutorMessageMutation, ReportTutorMessageMutationVariables>(ReportTutorMessageDocument, options);
      }
export type ReportTutorMessageMutationHookResult = ReturnType<typeof useReportTutorMessageMutation>;
export type ReportTutorMessageMutationResult = ApolloReactCommon.MutationResult<ReportTutorMessageMutation>;
export type ReportTutorMessageMutationOptions = ApolloReactCommon.MutationHookOptions<ReportTutorMessageMutation, ReportTutorMessageMutationVariables>;
export const TutorUsageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorUsage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorUsage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"enabled"}},{"kind":"Field","name":{"kind":"Name","value":"limit"}},{"kind":"Field","name":{"kind":"Name","value":"used"}},{"kind":"Field","name":{"kind":"Name","value":"remaining"}},{"kind":"Field","name":{"kind":"Name","value":"resetsAt"}},{"kind":"Field","name":{"kind":"Name","value":"maxMessageLength"}},{"kind":"Field","name":{"kind":"Name","value":"streaming"}},{"kind":"Field","name":{"kind":"Name","value":"voice"}},{"kind":"Field","name":{"kind":"Name","value":"allowedModes"}},{"kind":"Field","name":{"kind":"Name","value":"supportedContexts"}},{"kind":"Field","name":{"kind":"Name","value":"memorySupported"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorUsageQuery__
 *
 * To run a query within a React component, call `useTutorUsageQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorUsageQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorUsageQuery({
 *   variables: {
 *   },
 * });
 */
export function useTutorUsageQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TutorUsageQuery, TutorUsageQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorUsageQuery, TutorUsageQueryVariables>(TutorUsageDocument, options);
      }
export function useTutorUsageLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorUsageQuery, TutorUsageQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorUsageQuery, TutorUsageQueryVariables>(TutorUsageDocument, options);
        }
export function useTutorUsageSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorUsageQuery, TutorUsageQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorUsageQuery, TutorUsageQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorUsageSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorUsageQuery, TutorUsageQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorUsageQuery | undefined, TutorUsageQueryVariables>;
export function useTutorUsageSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorUsageQuery, TutorUsageQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorUsageQuery, TutorUsageQueryVariables>(TutorUsageDocument, options as any);
        }
export type TutorUsageQueryHookResult = ReturnType<typeof useTutorUsageQuery>;
export type TutorUsageLazyQueryHookResult = ReturnType<typeof useTutorUsageLazyQuery>;
export type TutorUsageSuspenseQueryHookResult = ReturnType<typeof useTutorUsageSuspenseQuery>;
export type TutorUsageQueryResult = ApolloReactCommon.QueryResult<TutorUsageQuery, TutorUsageQueryVariables>;
export const TutorHistoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorHistory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"search"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"archived"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorHistory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}},{"kind":"Argument","name":{"kind":"Name","value":"search"},"value":{"kind":"Variable","name":{"kind":"Name","value":"search"}}},{"kind":"Argument","name":{"kind":"Name","value":"archived"},"value":{"kind":"Variable","name":{"kind":"Name","value":"archived"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorHistoryQuery__
 *
 * To run a query within a React component, call `useTutorHistoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorHistoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorHistoryQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *      search: // value for 'search'
 *      archived: // value for 'archived'
 *   },
 * });
 */
export function useTutorHistoryQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TutorHistoryQuery, TutorHistoryQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorHistoryQuery, TutorHistoryQueryVariables>(TutorHistoryDocument, options);
      }
export function useTutorHistoryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorHistoryQuery, TutorHistoryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorHistoryQuery, TutorHistoryQueryVariables>(TutorHistoryDocument, options);
        }
export function useTutorHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorHistoryQuery, TutorHistoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorHistoryQuery, TutorHistoryQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorHistoryQuery, TutorHistoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorHistoryQuery | undefined, TutorHistoryQueryVariables>;
export function useTutorHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorHistoryQuery, TutorHistoryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorHistoryQuery, TutorHistoryQueryVariables>(TutorHistoryDocument, options as any);
        }
export type TutorHistoryQueryHookResult = ReturnType<typeof useTutorHistoryQuery>;
export type TutorHistoryLazyQueryHookResult = ReturnType<typeof useTutorHistoryLazyQuery>;
export type TutorHistorySuspenseQueryHookResult = ReturnType<typeof useTutorHistorySuspenseQuery>;
export type TutorHistoryQueryResult = ApolloReactCommon.QueryResult<TutorHistoryQuery, TutorHistoryQueryVariables>;
export const TutorMessagesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorMessages"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorMessages"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"totalElements"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorMessagesQuery__
 *
 * To run a query within a React component, call `useTutorMessagesQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorMessagesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorMessagesQuery({
 *   variables: {
 *      id: // value for 'id'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useTutorMessagesQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TutorMessagesQuery, TutorMessagesQueryVariables> & ({ variables: TutorMessagesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorMessagesQuery, TutorMessagesQueryVariables>(TutorMessagesDocument, options);
      }
export function useTutorMessagesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorMessagesQuery, TutorMessagesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorMessagesQuery, TutorMessagesQueryVariables>(TutorMessagesDocument, options);
        }
export function useTutorMessagesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorMessagesQuery, TutorMessagesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorMessagesQuery, TutorMessagesQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorMessagesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorMessagesQuery, TutorMessagesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorMessagesQuery | undefined, TutorMessagesQueryVariables>;
export function useTutorMessagesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorMessagesQuery, TutorMessagesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorMessagesQuery, TutorMessagesQueryVariables>(TutorMessagesDocument, options as any);
        }
export type TutorMessagesQueryHookResult = ReturnType<typeof useTutorMessagesQuery>;
export type TutorMessagesLazyQueryHookResult = ReturnType<typeof useTutorMessagesLazyQuery>;
export type TutorMessagesSuspenseQueryHookResult = ReturnType<typeof useTutorMessagesSuspenseQuery>;
export type TutorMessagesQueryResult = ApolloReactCommon.QueryResult<TutorMessagesQuery, TutorMessagesQueryVariables>;
export const TutorReplyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorReply"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorReply"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorReplyQuery__
 *
 * To run a query within a React component, call `useTutorReplyQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorReplyQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorReplyQuery({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      messageId: // value for 'messageId'
 *   },
 * });
 */
export function useTutorReplyQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TutorReplyQuery, TutorReplyQueryVariables> & ({ variables: TutorReplyQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorReplyQuery, TutorReplyQueryVariables>(TutorReplyDocument, options);
      }
export function useTutorReplyLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorReplyQuery, TutorReplyQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorReplyQuery, TutorReplyQueryVariables>(TutorReplyDocument, options);
        }
export function useTutorReplySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorReplyQuery, TutorReplyQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReplyQuery, TutorReplyQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReplySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReplyQuery, TutorReplyQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReplyQuery | undefined, TutorReplyQueryVariables>;
export function useTutorReplySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReplyQuery, TutorReplyQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorReplyQuery, TutorReplyQueryVariables>(TutorReplyDocument, options as any);
        }
export type TutorReplyQueryHookResult = ReturnType<typeof useTutorReplyQuery>;
export type TutorReplyLazyQueryHookResult = ReturnType<typeof useTutorReplyLazyQuery>;
export type TutorReplySuspenseQueryHookResult = ReturnType<typeof useTutorReplySuspenseQuery>;
export type TutorReplyQueryResult = ApolloReactCommon.QueryResult<TutorReplyQuery, TutorReplyQueryVariables>;
export const TutorReceiptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorReceipt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorReceipt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"clientMessageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorReceiptQuery__
 *
 * To run a query within a React component, call `useTutorReceiptQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorReceiptQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorReceiptQuery({
 *   variables: {
 *      clientMessageId: // value for 'clientMessageId'
 *   },
 * });
 */
export function useTutorReceiptQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TutorReceiptQuery, TutorReceiptQueryVariables> & ({ variables: TutorReceiptQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorReceiptQuery, TutorReceiptQueryVariables>(TutorReceiptDocument, options);
      }
export function useTutorReceiptLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorReceiptQuery, TutorReceiptQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorReceiptQuery, TutorReceiptQueryVariables>(TutorReceiptDocument, options);
        }
export function useTutorReceiptSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorReceiptQuery, TutorReceiptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReceiptQuery, TutorReceiptQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReceiptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReceiptQuery, TutorReceiptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReceiptQuery | undefined, TutorReceiptQueryVariables>;
export function useTutorReceiptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReceiptQuery, TutorReceiptQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorReceiptQuery, TutorReceiptQueryVariables>(TutorReceiptDocument, options as any);
        }
export type TutorReceiptQueryHookResult = ReturnType<typeof useTutorReceiptQuery>;
export type TutorReceiptLazyQueryHookResult = ReturnType<typeof useTutorReceiptLazyQuery>;
export type TutorReceiptSuspenseQueryHookResult = ReturnType<typeof useTutorReceiptSuspenseQuery>;
export type TutorReceiptQueryResult = ApolloReactCommon.QueryResult<TutorReceiptQuery, TutorReceiptQueryVariables>;
export const RetryTutorReplyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RetryTutorReply"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"retryTutorReply"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}},{"kind":"Argument","name":{"kind":"Name","value":"clientMessageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type RetryTutorReplyMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RetryTutorReplyMutation, RetryTutorReplyMutationVariables>) => Promise<any>;

/**
 * __useRetryTutorReplyMutation__
 *
 * To run a mutation, you first call `useRetryTutorReplyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRetryTutorReplyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [retryTutorReplyMutation, { data, loading, error }] = useRetryTutorReplyMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      messageId: // value for 'messageId'
 *      clientMessageId: // value for 'clientMessageId'
 *   },
 * });
 */
export function useRetryTutorReplyMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RetryTutorReplyMutation, RetryTutorReplyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RetryTutorReplyMutation, RetryTutorReplyMutationVariables>(RetryTutorReplyDocument, options);
      }
export type RetryTutorReplyMutationHookResult = ReturnType<typeof useRetryTutorReplyMutation>;
export type RetryTutorReplyMutationResult = ApolloReactCommon.MutationResult<RetryTutorReplyMutation>;
export type RetryTutorReplyMutationOptions = ApolloReactCommon.MutationHookOptions<RetryTutorReplyMutation, RetryTutorReplyMutationVariables>;
export const RegenerateTutorReplyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RegenerateTutorReply"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"regenerateTutorReply"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}},{"kind":"Argument","name":{"kind":"Name","value":"clientMessageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type RegenerateTutorReplyMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RegenerateTutorReplyMutation, RegenerateTutorReplyMutationVariables>) => Promise<any>;

/**
 * __useRegenerateTutorReplyMutation__
 *
 * To run a mutation, you first call `useRegenerateTutorReplyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegenerateTutorReplyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [regenerateTutorReplyMutation, { data, loading, error }] = useRegenerateTutorReplyMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      messageId: // value for 'messageId'
 *      clientMessageId: // value for 'clientMessageId'
 *   },
 * });
 */
export function useRegenerateTutorReplyMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RegenerateTutorReplyMutation, RegenerateTutorReplyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RegenerateTutorReplyMutation, RegenerateTutorReplyMutationVariables>(RegenerateTutorReplyDocument, options);
      }
export type RegenerateTutorReplyMutationHookResult = ReturnType<typeof useRegenerateTutorReplyMutation>;
export type RegenerateTutorReplyMutationResult = ApolloReactCommon.MutationResult<RegenerateTutorReplyMutation>;
export type RegenerateTutorReplyMutationOptions = ApolloReactCommon.MutationHookOptions<RegenerateTutorReplyMutation, RegenerateTutorReplyMutationVariables>;
export const CancelTutorReplyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CancelTutorReply"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cancelTutorReply"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}}]} as unknown as DocumentNode;
export type CancelTutorReplyMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CancelTutorReplyMutation, CancelTutorReplyMutationVariables>) => Promise<any>;

/**
 * __useCancelTutorReplyMutation__
 *
 * To run a mutation, you first call `useCancelTutorReplyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCancelTutorReplyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [cancelTutorReplyMutation, { data, loading, error }] = useCancelTutorReplyMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      messageId: // value for 'messageId'
 *   },
 * });
 */
export function useCancelTutorReplyMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CancelTutorReplyMutation, CancelTutorReplyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CancelTutorReplyMutation, CancelTutorReplyMutationVariables>(CancelTutorReplyDocument, options);
      }
export type CancelTutorReplyMutationHookResult = ReturnType<typeof useCancelTutorReplyMutation>;
export type CancelTutorReplyMutationResult = ApolloReactCommon.MutationResult<CancelTutorReplyMutation>;
export type CancelTutorReplyMutationOptions = ApolloReactCommon.MutationHookOptions<CancelTutorReplyMutation, CancelTutorReplyMutationVariables>;
export const RestoreTutorConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RestoreTutorConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"restoreTutorConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type RestoreTutorConversationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RestoreTutorConversationMutation, RestoreTutorConversationMutationVariables>) => Promise<any>;

/**
 * __useRestoreTutorConversationMutation__
 *
 * To run a mutation, you first call `useRestoreTutorConversationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRestoreTutorConversationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [restoreTutorConversationMutation, { data, loading, error }] = useRestoreTutorConversationMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRestoreTutorConversationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RestoreTutorConversationMutation, RestoreTutorConversationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RestoreTutorConversationMutation, RestoreTutorConversationMutationVariables>(RestoreTutorConversationDocument, options);
      }
export type RestoreTutorConversationMutationHookResult = ReturnType<typeof useRestoreTutorConversationMutation>;
export type RestoreTutorConversationMutationResult = ApolloReactCommon.MutationResult<RestoreTutorConversationMutation>;
export type RestoreTutorConversationMutationOptions = ApolloReactCommon.MutationHookOptions<RestoreTutorConversationMutation, RestoreTutorConversationMutationVariables>;
export const RenameTutorConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RenameTutorConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"renameTutorConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type RenameTutorConversationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RenameTutorConversationMutation, RenameTutorConversationMutationVariables>) => Promise<any>;

/**
 * __useRenameTutorConversationMutation__
 *
 * To run a mutation, you first call `useRenameTutorConversationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRenameTutorConversationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [renameTutorConversationMutation, { data, loading, error }] = useRenameTutorConversationMutation({
 *   variables: {
 *      id: // value for 'id'
 *      title: // value for 'title'
 *   },
 * });
 */
export function useRenameTutorConversationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RenameTutorConversationMutation, RenameTutorConversationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RenameTutorConversationMutation, RenameTutorConversationMutationVariables>(RenameTutorConversationDocument, options);
      }
export type RenameTutorConversationMutationHookResult = ReturnType<typeof useRenameTutorConversationMutation>;
export type RenameTutorConversationMutationResult = ApolloReactCommon.MutationResult<RenameTutorConversationMutation>;
export type RenameTutorConversationMutationOptions = ApolloReactCommon.MutationHookOptions<RenameTutorConversationMutation, RenameTutorConversationMutationVariables>;
export const TutorResourcesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorResources"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorResources"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorResourceFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorResourceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"documentId"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"authorId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}},{"kind":"Field","name":{"kind":"Name","value":"rowVersion"}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorResourcesQuery__
 *
 * To run a query within a React component, call `useTutorResourcesQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorResourcesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorResourcesQuery({
 *   variables: {
 *      status: // value for 'status'
 *      page: // value for 'page'
 *   },
 * });
 */
export function useTutorResourcesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TutorResourcesQuery, TutorResourcesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorResourcesQuery, TutorResourcesQueryVariables>(TutorResourcesDocument, options);
      }
export function useTutorResourcesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorResourcesQuery, TutorResourcesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorResourcesQuery, TutorResourcesQueryVariables>(TutorResourcesDocument, options);
        }
export function useTutorResourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorResourcesQuery, TutorResourcesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorResourcesQuery, TutorResourcesQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorResourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorResourcesQuery, TutorResourcesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorResourcesQuery | undefined, TutorResourcesQueryVariables>;
export function useTutorResourcesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorResourcesQuery, TutorResourcesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorResourcesQuery, TutorResourcesQueryVariables>(TutorResourcesDocument, options as any);
        }
export type TutorResourcesQueryHookResult = ReturnType<typeof useTutorResourcesQuery>;
export type TutorResourcesLazyQueryHookResult = ReturnType<typeof useTutorResourcesLazyQuery>;
export type TutorResourcesSuspenseQueryHookResult = ReturnType<typeof useTutorResourcesSuspenseQuery>;
export type TutorResourcesQueryResult = ApolloReactCommon.QueryResult<TutorResourcesQuery, TutorResourcesQueryVariables>;
export const TutorResourceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorResource"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorResource"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorResourceFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorResourceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"documentId"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"authorId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}},{"kind":"Field","name":{"kind":"Name","value":"rowVersion"}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorResourceQuery__
 *
 * To run a query within a React component, call `useTutorResourceQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorResourceQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorResourceQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useTutorResourceQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TutorResourceQuery, TutorResourceQueryVariables> & ({ variables: TutorResourceQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorResourceQuery, TutorResourceQueryVariables>(TutorResourceDocument, options);
      }
export function useTutorResourceLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorResourceQuery, TutorResourceQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorResourceQuery, TutorResourceQueryVariables>(TutorResourceDocument, options);
        }
export function useTutorResourceSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorResourceQuery, TutorResourceQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorResourceQuery, TutorResourceQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorResourceSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorResourceQuery, TutorResourceQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorResourceQuery | undefined, TutorResourceQueryVariables>;
export function useTutorResourceSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorResourceQuery, TutorResourceQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorResourceQuery, TutorResourceQueryVariables>(TutorResourceDocument, options as any);
        }
export type TutorResourceQueryHookResult = ReturnType<typeof useTutorResourceQuery>;
export type TutorResourceLazyQueryHookResult = ReturnType<typeof useTutorResourceLazyQuery>;
export type TutorResourceSuspenseQueryHookResult = ReturnType<typeof useTutorResourceSuspenseQuery>;
export type TutorResourceQueryResult = ApolloReactCommon.QueryResult<TutorResourceQuery, TutorResourceQueryVariables>;
export const TutorReportsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorReports"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorReports"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorReportFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorReportFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorReport"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"messageId"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"question"}},{"kind":"Field","name":{"kind":"Name","value":"answer"}},{"kind":"Field","name":{"kind":"Name","value":"learnerNote"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"assignedTo"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerNote"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"resolvedAt"}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorReportsQuery__
 *
 * To run a query within a React component, call `useTutorReportsQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorReportsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorReportsQuery({
 *   variables: {
 *      status: // value for 'status'
 *      page: // value for 'page'
 *   },
 * });
 */
export function useTutorReportsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TutorReportsQuery, TutorReportsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorReportsQuery, TutorReportsQueryVariables>(TutorReportsDocument, options);
      }
export function useTutorReportsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorReportsQuery, TutorReportsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorReportsQuery, TutorReportsQueryVariables>(TutorReportsDocument, options);
        }
export function useTutorReportsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorReportsQuery, TutorReportsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReportsQuery, TutorReportsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReportsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReportsQuery, TutorReportsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReportsQuery | undefined, TutorReportsQueryVariables>;
export function useTutorReportsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReportsQuery, TutorReportsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorReportsQuery, TutorReportsQueryVariables>(TutorReportsDocument, options as any);
        }
export type TutorReportsQueryHookResult = ReturnType<typeof useTutorReportsQuery>;
export type TutorReportsLazyQueryHookResult = ReturnType<typeof useTutorReportsLazyQuery>;
export type TutorReportsSuspenseQueryHookResult = ReturnType<typeof useTutorReportsSuspenseQuery>;
export type TutorReportsQueryResult = ApolloReactCommon.QueryResult<TutorReportsQuery, TutorReportsQueryVariables>;
export const TutorReportDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorReport"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorReport"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorReportFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorReportFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorReport"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"messageId"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"question"}},{"kind":"Field","name":{"kind":"Name","value":"answer"}},{"kind":"Field","name":{"kind":"Name","value":"learnerNote"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"assignedTo"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerNote"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"resolvedAt"}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorReportQuery__
 *
 * To run a query within a React component, call `useTutorReportQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorReportQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorReportQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useTutorReportQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TutorReportQuery, TutorReportQueryVariables> & ({ variables: TutorReportQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorReportQuery, TutorReportQueryVariables>(TutorReportDocument, options);
      }
export function useTutorReportLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorReportQuery, TutorReportQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorReportQuery, TutorReportQueryVariables>(TutorReportDocument, options);
        }
export function useTutorReportSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorReportQuery, TutorReportQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReportQuery, TutorReportQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReportSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReportQuery, TutorReportQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReportQuery | undefined, TutorReportQueryVariables>;
export function useTutorReportSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReportQuery, TutorReportQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorReportQuery, TutorReportQueryVariables>(TutorReportDocument, options as any);
        }
export type TutorReportQueryHookResult = ReturnType<typeof useTutorReportQuery>;
export type TutorReportLazyQueryHookResult = ReturnType<typeof useTutorReportLazyQuery>;
export type TutorReportSuspenseQueryHookResult = ReturnType<typeof useTutorReportSuspenseQuery>;
export type TutorReportQueryResult = ApolloReactCommon.QueryResult<TutorReportQuery, TutorReportQueryVariables>;
export const TutorStaffMembersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorStaffMembers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorStaffMembers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorStaffMembersQuery__
 *
 * To run a query within a React component, call `useTutorStaffMembersQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorStaffMembersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorStaffMembersQuery({
 *   variables: {
 *   },
 * });
 */
export function useTutorStaffMembersQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>(TutorStaffMembersDocument, options);
      }
export function useTutorStaffMembersLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>(TutorStaffMembersDocument, options);
        }
export function useTutorStaffMembersSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorStaffMembersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorStaffMembersQuery | undefined, TutorStaffMembersQueryVariables>;
export function useTutorStaffMembersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>(TutorStaffMembersDocument, options as any);
        }
export type TutorStaffMembersQueryHookResult = ReturnType<typeof useTutorStaffMembersQuery>;
export type TutorStaffMembersLazyQueryHookResult = ReturnType<typeof useTutorStaffMembersLazyQuery>;
export type TutorStaffMembersSuspenseQueryHookResult = ReturnType<typeof useTutorStaffMembersSuspenseQuery>;
export type TutorStaffMembersQueryResult = ApolloReactCommon.QueryResult<TutorStaffMembersQuery, TutorStaffMembersQueryVariables>;
export const CreateTutorResourceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateTutorResource"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TutorResourceInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createTutorResource"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorResourceFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorResourceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"documentId"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"authorId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}},{"kind":"Field","name":{"kind":"Name","value":"rowVersion"}}]}}]} as unknown as DocumentNode;
export type CreateTutorResourceMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CreateTutorResourceMutation, CreateTutorResourceMutationVariables>) => Promise<any>;

/**
 * __useCreateTutorResourceMutation__
 *
 * To run a mutation, you first call `useCreateTutorResourceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateTutorResourceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createTutorResourceMutation, { data, loading, error }] = useCreateTutorResourceMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateTutorResourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateTutorResourceMutation, CreateTutorResourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateTutorResourceMutation, CreateTutorResourceMutationVariables>(CreateTutorResourceDocument, options);
      }
export type CreateTutorResourceMutationHookResult = ReturnType<typeof useCreateTutorResourceMutation>;
export type CreateTutorResourceMutationResult = ApolloReactCommon.MutationResult<CreateTutorResourceMutation>;
export type CreateTutorResourceMutationOptions = ApolloReactCommon.MutationHookOptions<CreateTutorResourceMutation, CreateTutorResourceMutationVariables>;
export const UpdateTutorResourceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateTutorResource"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TutorResourceInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateTutorResource"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorResourceFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorResourceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"documentId"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"authorId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}},{"kind":"Field","name":{"kind":"Name","value":"rowVersion"}}]}}]} as unknown as DocumentNode;
export type UpdateTutorResourceMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UpdateTutorResourceMutation, UpdateTutorResourceMutationVariables>) => Promise<any>;

/**
 * __useUpdateTutorResourceMutation__
 *
 * To run a mutation, you first call `useUpdateTutorResourceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateTutorResourceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateTutorResourceMutation, { data, loading, error }] = useUpdateTutorResourceMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateTutorResourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateTutorResourceMutation, UpdateTutorResourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateTutorResourceMutation, UpdateTutorResourceMutationVariables>(UpdateTutorResourceDocument, options);
      }
export type UpdateTutorResourceMutationHookResult = ReturnType<typeof useUpdateTutorResourceMutation>;
export type UpdateTutorResourceMutationResult = ApolloReactCommon.MutationResult<UpdateTutorResourceMutation>;
export type UpdateTutorResourceMutationOptions = ApolloReactCommon.MutationHookOptions<UpdateTutorResourceMutation, UpdateTutorResourceMutationVariables>;
export const ReviewTutorResourceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReviewTutorResource"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TutorReviewInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reviewTutorResource"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorResourceFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorResourceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"documentId"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"authorId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}},{"kind":"Field","name":{"kind":"Name","value":"rowVersion"}}]}}]} as unknown as DocumentNode;
export type ReviewTutorResourceMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ReviewTutorResourceMutation, ReviewTutorResourceMutationVariables>) => Promise<any>;

/**
 * __useReviewTutorResourceMutation__
 *
 * To run a mutation, you first call `useReviewTutorResourceMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useReviewTutorResourceMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [reviewTutorResourceMutation, { data, loading, error }] = useReviewTutorResourceMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useReviewTutorResourceMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ReviewTutorResourceMutation, ReviewTutorResourceMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ReviewTutorResourceMutation, ReviewTutorResourceMutationVariables>(ReviewTutorResourceDocument, options);
      }
export type ReviewTutorResourceMutationHookResult = ReturnType<typeof useReviewTutorResourceMutation>;
export type ReviewTutorResourceMutationResult = ApolloReactCommon.MutationResult<ReviewTutorResourceMutation>;
export type ReviewTutorResourceMutationOptions = ApolloReactCommon.MutationHookOptions<ReviewTutorResourceMutation, ReviewTutorResourceMutationVariables>;
export const ReviewTutorReportDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReviewTutorReport"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TutorReviewInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reviewTutorReport"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorReportFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorReportFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorReport"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"messageId"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"question"}},{"kind":"Field","name":{"kind":"Name","value":"answer"}},{"kind":"Field","name":{"kind":"Name","value":"learnerNote"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"assignedTo"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerNote"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"resolvedAt"}}]}}]} as unknown as DocumentNode;
export type ReviewTutorReportMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ReviewTutorReportMutation, ReviewTutorReportMutationVariables>) => Promise<any>;

/**
 * __useReviewTutorReportMutation__
 *
 * To run a mutation, you first call `useReviewTutorReportMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useReviewTutorReportMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [reviewTutorReportMutation, { data, loading, error }] = useReviewTutorReportMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useReviewTutorReportMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ReviewTutorReportMutation, ReviewTutorReportMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ReviewTutorReportMutation, ReviewTutorReportMutationVariables>(ReviewTutorReportDocument, options);
      }
export type ReviewTutorReportMutationHookResult = ReturnType<typeof useReviewTutorReportMutation>;
export type ReviewTutorReportMutationResult = ApolloReactCommon.MutationResult<ReviewTutorReportMutation>;
export type ReviewTutorReportMutationOptions = ApolloReactCommon.MutationHookOptions<ReviewTutorReportMutation, ReviewTutorReportMutationVariables>;
export const TutorOperationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorOperations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorOperations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pending"}},{"kind":"Field","name":{"kind":"Name","value":"running"}},{"kind":"Field","name":{"kind":"Name","value":"completedToday"}},{"kind":"Field","name":{"kind":"Name","value":"failedToday"}},{"kind":"Field","name":{"kind":"Name","value":"oldestPendingAt"}},{"kind":"Field","name":{"kind":"Name","value":"scope"}},{"kind":"Field","name":{"kind":"Name","value":"metrics"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"samples"}},{"kind":"Field","name":{"kind":"Name","value":"queueP95Ms"}},{"kind":"Field","name":{"kind":"Name","value":"completionP95Ms"}},{"kind":"Field","name":{"kind":"Name","value":"knownInputTokens"}},{"kind":"Field","name":{"kind":"Name","value":"knownOutputTokens"}},{"kind":"Field","name":{"kind":"Name","value":"unknownUsageJobs"}},{"kind":"Field","name":{"kind":"Name","value":"failures"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"count"}}]}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorOperationsQuery__
 *
 * To run a query within a React component, call `useTutorOperationsQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorOperationsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorOperationsQuery({
 *   variables: {
 *   },
 * });
 */
export function useTutorOperationsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TutorOperationsQuery, TutorOperationsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorOperationsQuery, TutorOperationsQueryVariables>(TutorOperationsDocument, options);
      }
export function useTutorOperationsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorOperationsQuery, TutorOperationsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorOperationsQuery, TutorOperationsQueryVariables>(TutorOperationsDocument, options);
        }
export function useTutorOperationsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorOperationsQuery, TutorOperationsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorOperationsQuery, TutorOperationsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorOperationsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorOperationsQuery, TutorOperationsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorOperationsQuery | undefined, TutorOperationsQueryVariables>;
export function useTutorOperationsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorOperationsQuery, TutorOperationsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorOperationsQuery, TutorOperationsQueryVariables>(TutorOperationsDocument, options as any);
        }
export type TutorOperationsQueryHookResult = ReturnType<typeof useTutorOperationsQuery>;
export type TutorOperationsLazyQueryHookResult = ReturnType<typeof useTutorOperationsLazyQuery>;
export type TutorOperationsSuspenseQueryHookResult = ReturnType<typeof useTutorOperationsSuspenseQuery>;
export type TutorOperationsQueryResult = ApolloReactCommon.QueryResult<TutorOperationsQuery, TutorOperationsQueryVariables>;
export const TutorReplyHistoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorReplyHistory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorReplyHistory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"currentRevision"}},{"kind":"Field","name":{"kind":"Name","value":"canSelect"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorReplyHistoryQuery__
 *
 * To run a query within a React component, call `useTutorReplyHistoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorReplyHistoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorReplyHistoryQuery({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      messageId: // value for 'messageId'
 *   },
 * });
 */
export function useTutorReplyHistoryQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables> & ({ variables: TutorReplyHistoryQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>(TutorReplyHistoryDocument, options);
      }
export function useTutorReplyHistoryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>(TutorReplyHistoryDocument, options);
        }
export function useTutorReplyHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReplyHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorReplyHistoryQuery | undefined, TutorReplyHistoryQueryVariables>;
export function useTutorReplyHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>(TutorReplyHistoryDocument, options as any);
        }
export type TutorReplyHistoryQueryHookResult = ReturnType<typeof useTutorReplyHistoryQuery>;
export type TutorReplyHistoryLazyQueryHookResult = ReturnType<typeof useTutorReplyHistoryLazyQuery>;
export type TutorReplyHistorySuspenseQueryHookResult = ReturnType<typeof useTutorReplyHistorySuspenseQuery>;
export type TutorReplyHistoryQueryResult = ApolloReactCommon.QueryResult<TutorReplyHistoryQuery, TutorReplyHistoryQueryVariables>;
export const SelectTutorReplyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SelectTutorReply"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"revision"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"selectTutorReply"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}},{"kind":"Argument","name":{"kind":"Name","value":"revision"},"value":{"kind":"Variable","name":{"kind":"Name","value":"revision"}}},{"kind":"Argument","name":{"kind":"Name","value":"clientMessageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type SelectTutorReplyMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SelectTutorReplyMutation, SelectTutorReplyMutationVariables>) => Promise<any>;

/**
 * __useSelectTutorReplyMutation__
 *
 * To run a mutation, you first call `useSelectTutorReplyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSelectTutorReplyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [selectTutorReplyMutation, { data, loading, error }] = useSelectTutorReplyMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      messageId: // value for 'messageId'
 *      revision: // value for 'revision'
 *      clientMessageId: // value for 'clientMessageId'
 *   },
 * });
 */
export function useSelectTutorReplyMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SelectTutorReplyMutation, SelectTutorReplyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SelectTutorReplyMutation, SelectTutorReplyMutationVariables>(SelectTutorReplyDocument, options);
      }
export type SelectTutorReplyMutationHookResult = ReturnType<typeof useSelectTutorReplyMutation>;
export type SelectTutorReplyMutationResult = ApolloReactCommon.MutationResult<SelectTutorReplyMutation>;
export type SelectTutorReplyMutationOptions = ApolloReactCommon.MutationHookOptions<SelectTutorReplyMutation, SelectTutorReplyMutationVariables>;
export const BranchTutorConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"BranchTutorConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"message"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"personalized"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"branchTutorConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}},{"kind":"Argument","name":{"kind":"Name","value":"message"},"value":{"kind":"Variable","name":{"kind":"Name","value":"message"}}},{"kind":"Argument","name":{"kind":"Name","value":"clientMessageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}}},{"kind":"Argument","name":{"kind":"Name","value":"personalized"},"value":{"kind":"Variable","name":{"kind":"Name","value":"personalized"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type BranchTutorConversationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<BranchTutorConversationMutation, BranchTutorConversationMutationVariables>) => Promise<any>;

/**
 * __useBranchTutorConversationMutation__
 *
 * To run a mutation, you first call `useBranchTutorConversationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useBranchTutorConversationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [branchTutorConversationMutation, { data, loading, error }] = useBranchTutorConversationMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      messageId: // value for 'messageId'
 *      message: // value for 'message'
 *      clientMessageId: // value for 'clientMessageId'
 *      personalized: // value for 'personalized'
 *   },
 * });
 */
export function useBranchTutorConversationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<BranchTutorConversationMutation, BranchTutorConversationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<BranchTutorConversationMutation, BranchTutorConversationMutationVariables>(BranchTutorConversationDocument, options);
      }
export type BranchTutorConversationMutationHookResult = ReturnType<typeof useBranchTutorConversationMutation>;
export type BranchTutorConversationMutationResult = ApolloReactCommon.MutationResult<BranchTutorConversationMutation>;
export type BranchTutorConversationMutationOptions = ApolloReactCommon.MutationHookOptions<BranchTutorConversationMutation, BranchTutorConversationMutationVariables>;
export const TutorPolicyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorPolicy"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorPolicy"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"accepting"}},{"kind":"Field","name":{"kind":"Name","value":"allowedModes"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"environmentEnabled"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"dailyLimit"}},{"kind":"Field","name":{"kind":"Name","value":"streamingEnabled"}},{"kind":"Field","name":{"kind":"Name","value":"voiceEnabled"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorPolicyQuery__
 *
 * To run a query within a React component, call `useTutorPolicyQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorPolicyQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorPolicyQuery({
 *   variables: {
 *   },
 * });
 */
export function useTutorPolicyQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TutorPolicyQuery, TutorPolicyQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorPolicyQuery, TutorPolicyQueryVariables>(TutorPolicyDocument, options);
      }
export function useTutorPolicyLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorPolicyQuery, TutorPolicyQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorPolicyQuery, TutorPolicyQueryVariables>(TutorPolicyDocument, options);
        }
export function useTutorPolicySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorPolicyQuery, TutorPolicyQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorPolicyQuery, TutorPolicyQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorPolicySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorPolicyQuery, TutorPolicyQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorPolicyQuery | undefined, TutorPolicyQueryVariables>;
export function useTutorPolicySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorPolicyQuery, TutorPolicyQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorPolicyQuery, TutorPolicyQueryVariables>(TutorPolicyDocument, options as any);
        }
export type TutorPolicyQueryHookResult = ReturnType<typeof useTutorPolicyQuery>;
export type TutorPolicyLazyQueryHookResult = ReturnType<typeof useTutorPolicyLazyQuery>;
export type TutorPolicySuspenseQueryHookResult = ReturnType<typeof useTutorPolicySuspenseQuery>;
export type TutorPolicyQueryResult = ApolloReactCommon.QueryResult<TutorPolicyQuery, TutorPolicyQueryVariables>;
export const UpdateTutorPolicyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateTutorPolicy"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TutorPolicyInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateTutorPolicy"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"accepting"}},{"kind":"Field","name":{"kind":"Name","value":"allowedModes"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"environmentEnabled"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"dailyLimit"}},{"kind":"Field","name":{"kind":"Name","value":"streamingEnabled"}},{"kind":"Field","name":{"kind":"Name","value":"voiceEnabled"}}]}}]}}]} as unknown as DocumentNode;
export type UpdateTutorPolicyMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UpdateTutorPolicyMutation, UpdateTutorPolicyMutationVariables>) => Promise<any>;

/**
 * __useUpdateTutorPolicyMutation__
 *
 * To run a mutation, you first call `useUpdateTutorPolicyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateTutorPolicyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateTutorPolicyMutation, { data, loading, error }] = useUpdateTutorPolicyMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateTutorPolicyMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateTutorPolicyMutation, UpdateTutorPolicyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateTutorPolicyMutation, UpdateTutorPolicyMutationVariables>(UpdateTutorPolicyDocument, options);
      }
export type UpdateTutorPolicyMutationHookResult = ReturnType<typeof useUpdateTutorPolicyMutation>;
export type UpdateTutorPolicyMutationResult = ApolloReactCommon.MutationResult<UpdateTutorPolicyMutation>;
export type UpdateTutorPolicyMutationOptions = ApolloReactCommon.MutationHookOptions<UpdateTutorPolicyMutation, UpdateTutorPolicyMutationVariables>;
export const TutorMemoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TutorMemory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tutorMemory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"enabled"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"throughOrder"}},{"kind":"Field","name":{"kind":"Name","value":"remainingMessages"}},{"kind":"Field","name":{"kind":"Name","value":"pendingMessageId"}},{"kind":"Field","name":{"kind":"Name","value":"batchSize"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useTutorMemoryQuery__
 *
 * To run a query within a React component, call `useTutorMemoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useTutorMemoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTutorMemoryQuery({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *   },
 * });
 */
export function useTutorMemoryQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TutorMemoryQuery, TutorMemoryQueryVariables> & ({ variables: TutorMemoryQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TutorMemoryQuery, TutorMemoryQueryVariables>(TutorMemoryDocument, options);
      }
export function useTutorMemoryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TutorMemoryQuery, TutorMemoryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TutorMemoryQuery, TutorMemoryQueryVariables>(TutorMemoryDocument, options);
        }
export function useTutorMemorySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TutorMemoryQuery, TutorMemoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorMemoryQuery, TutorMemoryQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorMemorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorMemoryQuery, TutorMemoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TutorMemoryQuery | undefined, TutorMemoryQueryVariables>;
export function useTutorMemorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TutorMemoryQuery, TutorMemoryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TutorMemoryQuery, TutorMemoryQueryVariables>(TutorMemoryDocument, options as any);
        }
export type TutorMemoryQueryHookResult = ReturnType<typeof useTutorMemoryQuery>;
export type TutorMemoryLazyQueryHookResult = ReturnType<typeof useTutorMemoryLazyQuery>;
export type TutorMemorySuspenseQueryHookResult = ReturnType<typeof useTutorMemorySuspenseQuery>;
export type TutorMemoryQueryResult = ApolloReactCommon.QueryResult<TutorMemoryQuery, TutorMemoryQueryVariables>;
export const SummarizeTutorConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SummarizeTutorConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"summarizeTutorConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"clientMessageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clientMessageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"conversation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorConversationSummaryFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"messages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TutorMessageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"model"}},{"kind":"Field","name":{"kind":"Name","value":"reported"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"answeredAt"}},{"kind":"Field","name":{"kind":"Name","value":"revision"}},{"kind":"Field","name":{"kind":"Name","value":"restartCount"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"reportStatus"}},{"kind":"Field","name":{"kind":"Name","value":"sources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"resourceId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TutorConversationSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TutorConversationSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"messageCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessageAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"archivedAt"}},{"kind":"Field","name":{"kind":"Name","value":"useLearningContext"}},{"kind":"Field","name":{"kind":"Name","value":"quizAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizQuestionId"}},{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examQuestionId"}}]}}]} as unknown as DocumentNode;
export type SummarizeTutorConversationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SummarizeTutorConversationMutation, SummarizeTutorConversationMutationVariables>) => Promise<any>;

/**
 * __useSummarizeTutorConversationMutation__
 *
 * To run a mutation, you first call `useSummarizeTutorConversationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSummarizeTutorConversationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [summarizeTutorConversationMutation, { data, loading, error }] = useSummarizeTutorConversationMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      clientMessageId: // value for 'clientMessageId'
 *   },
 * });
 */
export function useSummarizeTutorConversationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SummarizeTutorConversationMutation, SummarizeTutorConversationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SummarizeTutorConversationMutation, SummarizeTutorConversationMutationVariables>(SummarizeTutorConversationDocument, options);
      }
export type SummarizeTutorConversationMutationHookResult = ReturnType<typeof useSummarizeTutorConversationMutation>;
export type SummarizeTutorConversationMutationResult = ApolloReactCommon.MutationResult<SummarizeTutorConversationMutation>;
export type SummarizeTutorConversationMutationOptions = ApolloReactCommon.MutationHookOptions<SummarizeTutorConversationMutation, SummarizeTutorConversationMutationVariables>;
export const ClearTutorMemoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ClearTutorMemory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"clearTutorMemory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}}]}]}}]} as unknown as DocumentNode;
export type ClearTutorMemoryMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ClearTutorMemoryMutation, ClearTutorMemoryMutationVariables>) => Promise<any>;

/**
 * __useClearTutorMemoryMutation__
 *
 * To run a mutation, you first call `useClearTutorMemoryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useClearTutorMemoryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [clearTutorMemoryMutation, { data, loading, error }] = useClearTutorMemoryMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *   },
 * });
 */
export function useClearTutorMemoryMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ClearTutorMemoryMutation, ClearTutorMemoryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ClearTutorMemoryMutation, ClearTutorMemoryMutationVariables>(ClearTutorMemoryDocument, options);
      }
export type ClearTutorMemoryMutationHookResult = ReturnType<typeof useClearTutorMemoryMutation>;
export type ClearTutorMemoryMutationResult = ApolloReactCommon.MutationResult<ClearTutorMemoryMutation>;
export type ClearTutorMemoryMutationOptions = ApolloReactCommon.MutationHookOptions<ClearTutorMemoryMutation, ClearTutorMemoryMutationVariables>;
export const AdminBlogActionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminBlogActions"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminBlogActions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"targetType"}},{"kind":"Field","name":{"kind":"Name","value":"targetId"}},{"kind":"Field","name":{"kind":"Name","value":"action"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"moderator"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]} as unknown as DocumentNode;

/**
 * __useAdminBlogActionsQuery__
 *
 * To run a query within a React component, call `useAdminBlogActionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminBlogActionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminBlogActionsQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useAdminBlogActionsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>(AdminBlogActionsDocument, options);
      }
export function useAdminBlogActionsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>(AdminBlogActionsDocument, options);
        }
export function useAdminBlogActionsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminBlogActionsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminBlogActionsQuery | undefined, AdminBlogActionsQueryVariables>;
export function useAdminBlogActionsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>(AdminBlogActionsDocument, options as any);
        }
export type AdminBlogActionsQueryHookResult = ReturnType<typeof useAdminBlogActionsQuery>;
export type AdminBlogActionsLazyQueryHookResult = ReturnType<typeof useAdminBlogActionsLazyQuery>;
export type AdminBlogActionsSuspenseQueryHookResult = ReturnType<typeof useAdminBlogActionsSuspenseQuery>;
export type AdminBlogActionsQueryResult = ApolloReactCommon.QueryResult<AdminBlogActionsQuery, AdminBlogActionsQueryVariables>;
export const AdminModerateBlogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminModerateBlog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"type"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTargetType"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"action"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BlogModerationAction"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"reason"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminModerateBlog"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"type"},"value":{"kind":"Variable","name":{"kind":"Name","value":"type"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"action"},"value":{"kind":"Variable","name":{"kind":"Name","value":"action"}}},{"kind":"Argument","name":{"kind":"Name","value":"reason"},"value":{"kind":"Variable","name":{"kind":"Name","value":"reason"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogModerationTargetFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogModerationTargetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogModerationTarget"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"targetType"}},{"kind":"Field","name":{"kind":"Name","value":"targetId"}},{"kind":"Field","name":{"kind":"Name","value":"targetStatus"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"content"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reports"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"resolutionNote"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"resolvedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reporter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"actions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"action"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"moderator"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]} as unknown as DocumentNode;
export type AdminModerateBlogMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<AdminModerateBlogMutation, AdminModerateBlogMutationVariables>) => Promise<any>;

/**
 * __useAdminModerateBlogMutation__
 *
 * To run a mutation, you first call `useAdminModerateBlogMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAdminModerateBlogMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [adminModerateBlogMutation, { data, loading, error }] = useAdminModerateBlogMutation({
 *   variables: {
 *      type: // value for 'type'
 *      id: // value for 'id'
 *      action: // value for 'action'
 *      reason: // value for 'reason'
 *   },
 * });
 */
export function useAdminModerateBlogMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AdminModerateBlogMutation, AdminModerateBlogMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AdminModerateBlogMutation, AdminModerateBlogMutationVariables>(AdminModerateBlogDocument, options);
      }
export type AdminModerateBlogMutationHookResult = ReturnType<typeof useAdminModerateBlogMutation>;
export type AdminModerateBlogMutationResult = ApolloReactCommon.MutationResult<AdminModerateBlogMutation>;
export type AdminModerateBlogMutationOptions = ApolloReactCommon.MutationHookOptions<AdminModerateBlogMutation, AdminModerateBlogMutationVariables>;
export const AdminBlogQueueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminBlogQueue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"type"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTargetType"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sort"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"BlogQueueSort"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminBlogQueue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"type"},"value":{"kind":"Variable","name":{"kind":"Name","value":"type"}}},{"kind":"Argument","name":{"kind":"Name","value":"sort"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sort"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"targetType"}},{"kind":"Field","name":{"kind":"Name","value":"targetId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}},{"kind":"Field","name":{"kind":"Name","value":"targetStatus"}},{"kind":"Field","name":{"kind":"Name","value":"openReports"}},{"kind":"Field","name":{"kind":"Name","value":"reasons"}},{"kind":"Field","name":{"kind":"Name","value":"firstReportedAt"}},{"kind":"Field","name":{"kind":"Name","value":"lastReportedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]} as unknown as DocumentNode;

/**
 * __useAdminBlogQueueQuery__
 *
 * To run a query within a React component, call `useAdminBlogQueueQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminBlogQueueQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminBlogQueueQuery({
 *   variables: {
 *      type: // value for 'type'
 *      sort: // value for 'sort'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useAdminBlogQueueQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>(AdminBlogQueueDocument, options);
      }
export function useAdminBlogQueueLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>(AdminBlogQueueDocument, options);
        }
export function useAdminBlogQueueSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminBlogQueueSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminBlogQueueQuery | undefined, AdminBlogQueueQueryVariables>;
export function useAdminBlogQueueSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>(AdminBlogQueueDocument, options as any);
        }
export type AdminBlogQueueQueryHookResult = ReturnType<typeof useAdminBlogQueueQuery>;
export type AdminBlogQueueLazyQueryHookResult = ReturnType<typeof useAdminBlogQueueLazyQuery>;
export type AdminBlogQueueSuspenseQueryHookResult = ReturnType<typeof useAdminBlogQueueSuspenseQuery>;
export type AdminBlogQueueQueryResult = ApolloReactCommon.QueryResult<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>;
export const AdminBlogTargetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminBlogTarget"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"type"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTargetType"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminBlogTarget"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"type"},"value":{"kind":"Variable","name":{"kind":"Name","value":"type"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogModerationTargetFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogModerationTargetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogModerationTarget"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"targetType"}},{"kind":"Field","name":{"kind":"Name","value":"targetId"}},{"kind":"Field","name":{"kind":"Name","value":"targetStatus"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"content"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reports"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"resolutionNote"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"resolvedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reporter"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"actions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"action"}},{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"moderator"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]} as unknown as DocumentNode;

/**
 * __useAdminBlogTargetQuery__
 *
 * To run a query within a React component, call `useAdminBlogTargetQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminBlogTargetQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminBlogTargetQuery({
 *   variables: {
 *      type: // value for 'type'
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAdminBlogTargetQuery(baseOptions: ApolloReactHooks.QueryHookOptions<AdminBlogTargetQuery, AdminBlogTargetQueryVariables> & ({ variables: AdminBlogTargetQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>(AdminBlogTargetDocument, options);
      }
export function useAdminBlogTargetLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>(AdminBlogTargetDocument, options);
        }
export function useAdminBlogTargetSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminBlogTargetSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminBlogTargetQuery | undefined, AdminBlogTargetQueryVariables>;
export function useAdminBlogTargetSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>(AdminBlogTargetDocument, options as any);
        }
export type AdminBlogTargetQueryHookResult = ReturnType<typeof useAdminBlogTargetQuery>;
export type AdminBlogTargetLazyQueryHookResult = ReturnType<typeof useAdminBlogTargetLazyQuery>;
export type AdminBlogTargetSuspenseQueryHookResult = ReturnType<typeof useAdminBlogTargetSuspenseQuery>;
export type AdminBlogTargetQueryResult = ApolloReactCommon.QueryResult<AdminBlogTargetQuery, AdminBlogTargetQueryVariables>;
export const CreateBlogCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBlogComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"postId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"body"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBlogComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"postId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"postId"}}},{"kind":"Argument","name":{"kind":"Name","value":"body"},"value":{"kind":"Variable","name":{"kind":"Name","value":"body"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogCommentFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogCommentFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}}]} as unknown as DocumentNode;
export type CreateBlogCommentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CreateBlogCommentMutation, CreateBlogCommentMutationVariables>) => Promise<any>;

/**
 * __useCreateBlogCommentMutation__
 *
 * To run a mutation, you first call `useCreateBlogCommentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateBlogCommentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createBlogCommentMutation, { data, loading, error }] = useCreateBlogCommentMutation({
 *   variables: {
 *      postId: // value for 'postId'
 *      body: // value for 'body'
 *   },
 * });
 */
export function useCreateBlogCommentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateBlogCommentMutation, CreateBlogCommentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateBlogCommentMutation, CreateBlogCommentMutationVariables>(CreateBlogCommentDocument, options);
      }
export type CreateBlogCommentMutationHookResult = ReturnType<typeof useCreateBlogCommentMutation>;
export type CreateBlogCommentMutationResult = ApolloReactCommon.MutationResult<CreateBlogCommentMutation>;
export type CreateBlogCommentMutationOptions = ApolloReactCommon.MutationHookOptions<CreateBlogCommentMutation, CreateBlogCommentMutationVariables>;
export const UpdateBlogCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateBlogComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"body"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBlogComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"body"},"value":{"kind":"Variable","name":{"kind":"Name","value":"body"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogCommentFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogCommentFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}}]} as unknown as DocumentNode;
export type UpdateBlogCommentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UpdateBlogCommentMutation, UpdateBlogCommentMutationVariables>) => Promise<any>;

/**
 * __useUpdateBlogCommentMutation__
 *
 * To run a mutation, you first call `useUpdateBlogCommentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateBlogCommentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateBlogCommentMutation, { data, loading, error }] = useUpdateBlogCommentMutation({
 *   variables: {
 *      id: // value for 'id'
 *      body: // value for 'body'
 *   },
 * });
 */
export function useUpdateBlogCommentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateBlogCommentMutation, UpdateBlogCommentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateBlogCommentMutation, UpdateBlogCommentMutationVariables>(UpdateBlogCommentDocument, options);
      }
export type UpdateBlogCommentMutationHookResult = ReturnType<typeof useUpdateBlogCommentMutation>;
export type UpdateBlogCommentMutationResult = ApolloReactCommon.MutationResult<UpdateBlogCommentMutation>;
export type UpdateBlogCommentMutationOptions = ApolloReactCommon.MutationHookOptions<UpdateBlogCommentMutation, UpdateBlogCommentMutationVariables>;
export const DeleteBlogCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteBlogComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteBlogComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode;
export type DeleteBlogCommentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<DeleteBlogCommentMutation, DeleteBlogCommentMutationVariables>) => Promise<any>;

/**
 * __useDeleteBlogCommentMutation__
 *
 * To run a mutation, you first call `useDeleteBlogCommentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteBlogCommentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteBlogCommentMutation, { data, loading, error }] = useDeleteBlogCommentMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteBlogCommentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteBlogCommentMutation, DeleteBlogCommentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteBlogCommentMutation, DeleteBlogCommentMutationVariables>(DeleteBlogCommentDocument, options);
      }
export type DeleteBlogCommentMutationHookResult = ReturnType<typeof useDeleteBlogCommentMutation>;
export type DeleteBlogCommentMutationResult = ApolloReactCommon.MutationResult<DeleteBlogCommentMutation>;
export type DeleteBlogCommentMutationOptions = ApolloReactCommon.MutationHookOptions<DeleteBlogCommentMutation, DeleteBlogCommentMutationVariables>;
export const BlogCommentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BlogComments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"postId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"blogComments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"postId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"postId"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogCommentFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogCommentFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useBlogCommentsQuery__
 *
 * To run a query within a React component, call `useBlogCommentsQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogCommentsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogCommentsQuery({
 *   variables: {
 *      postId: // value for 'postId'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useBlogCommentsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<BlogCommentsQuery, BlogCommentsQueryVariables> & ({ variables: BlogCommentsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogCommentsQuery, BlogCommentsQueryVariables>(BlogCommentsDocument, options);
      }
export function useBlogCommentsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogCommentsQuery, BlogCommentsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogCommentsQuery, BlogCommentsQueryVariables>(BlogCommentsDocument, options);
        }
export function useBlogCommentsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogCommentsQuery, BlogCommentsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogCommentsQuery, BlogCommentsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogCommentsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogCommentsQuery, BlogCommentsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogCommentsQuery | undefined, BlogCommentsQueryVariables>;
export function useBlogCommentsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogCommentsQuery, BlogCommentsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogCommentsQuery, BlogCommentsQueryVariables>(BlogCommentsDocument, options as any);
        }
export type BlogCommentsQueryHookResult = ReturnType<typeof useBlogCommentsQuery>;
export type BlogCommentsLazyQueryHookResult = ReturnType<typeof useBlogCommentsLazyQuery>;
export type BlogCommentsSuspenseQueryHookResult = ReturnType<typeof useBlogCommentsSuspenseQuery>;
export type BlogCommentsQueryResult = ApolloReactCommon.QueryResult<BlogCommentsQuery, BlogCommentsQueryVariables>;
export const StartBlogImageUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"StartBlogImageUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contentType"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contentLength"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startBlogImageUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contentType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contentType"}}},{"kind":"Argument","name":{"kind":"Name","value":"contentLength"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contentLength"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imageId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"contentType"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"reference"}}]}}]}}]} as unknown as DocumentNode;
export type StartBlogImageUploadMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<StartBlogImageUploadMutation, StartBlogImageUploadMutationVariables>) => Promise<any>;

/**
 * __useStartBlogImageUploadMutation__
 *
 * To run a mutation, you first call `useStartBlogImageUploadMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartBlogImageUploadMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startBlogImageUploadMutation, { data, loading, error }] = useStartBlogImageUploadMutation({
 *   variables: {
 *      contentType: // value for 'contentType'
 *      contentLength: // value for 'contentLength'
 *   },
 * });
 */
export function useStartBlogImageUploadMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartBlogImageUploadMutation, StartBlogImageUploadMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<StartBlogImageUploadMutation, StartBlogImageUploadMutationVariables>(StartBlogImageUploadDocument, options);
      }
export type StartBlogImageUploadMutationHookResult = ReturnType<typeof useStartBlogImageUploadMutation>;
export type StartBlogImageUploadMutationResult = ApolloReactCommon.MutationResult<StartBlogImageUploadMutation>;
export type StartBlogImageUploadMutationOptions = ApolloReactCommon.MutationHookOptions<StartBlogImageUploadMutation, StartBlogImageUploadMutationVariables>;
export const LikeBlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"LikeBlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"likeBlogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"liked"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}}]}}]}}]} as unknown as DocumentNode;
export type LikeBlogPostMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<LikeBlogPostMutation, LikeBlogPostMutationVariables>) => Promise<any>;

/**
 * __useLikeBlogPostMutation__
 *
 * To run a mutation, you first call `useLikeBlogPostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLikeBlogPostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [likeBlogPostMutation, { data, loading, error }] = useLikeBlogPostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useLikeBlogPostMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<LikeBlogPostMutation, LikeBlogPostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<LikeBlogPostMutation, LikeBlogPostMutationVariables>(LikeBlogPostDocument, options);
      }
export type LikeBlogPostMutationHookResult = ReturnType<typeof useLikeBlogPostMutation>;
export type LikeBlogPostMutationResult = ApolloReactCommon.MutationResult<LikeBlogPostMutation>;
export type LikeBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<LikeBlogPostMutation, LikeBlogPostMutationVariables>;
export const UnlikeBlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UnlikeBlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unlikeBlogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"liked"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}}]}}]}}]} as unknown as DocumentNode;
export type UnlikeBlogPostMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UnlikeBlogPostMutation, UnlikeBlogPostMutationVariables>) => Promise<any>;

/**
 * __useUnlikeBlogPostMutation__
 *
 * To run a mutation, you first call `useUnlikeBlogPostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnlikeBlogPostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unlikeBlogPostMutation, { data, loading, error }] = useUnlikeBlogPostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useUnlikeBlogPostMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UnlikeBlogPostMutation, UnlikeBlogPostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UnlikeBlogPostMutation, UnlikeBlogPostMutationVariables>(UnlikeBlogPostDocument, options);
      }
export type UnlikeBlogPostMutationHookResult = ReturnType<typeof useUnlikeBlogPostMutation>;
export type UnlikeBlogPostMutationResult = ApolloReactCommon.MutationResult<UnlikeBlogPostMutation>;
export type UnlikeBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<UnlikeBlogPostMutation, UnlikeBlogPostMutationVariables>;
export const CreateBlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SaveBlogPostInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBlogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPost"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"canInteract"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"moderationNote"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]} as unknown as DocumentNode;
export type CreateBlogPostMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CreateBlogPostMutation, CreateBlogPostMutationVariables>) => Promise<any>;

/**
 * __useCreateBlogPostMutation__
 *
 * To run a mutation, you first call `useCreateBlogPostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateBlogPostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createBlogPostMutation, { data, loading, error }] = useCreateBlogPostMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateBlogPostMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateBlogPostMutation, CreateBlogPostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateBlogPostMutation, CreateBlogPostMutationVariables>(CreateBlogPostDocument, options);
      }
export type CreateBlogPostMutationHookResult = ReturnType<typeof useCreateBlogPostMutation>;
export type CreateBlogPostMutationResult = ApolloReactCommon.MutationResult<CreateBlogPostMutation>;
export type CreateBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<CreateBlogPostMutation, CreateBlogPostMutationVariables>;
export const UpdateBlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateBlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SaveBlogPostInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"version"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBlogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}},{"kind":"Argument","name":{"kind":"Name","value":"version"},"value":{"kind":"Variable","name":{"kind":"Name","value":"version"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPost"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"canInteract"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"moderationNote"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]} as unknown as DocumentNode;
export type UpdateBlogPostMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UpdateBlogPostMutation, UpdateBlogPostMutationVariables>) => Promise<any>;

/**
 * __useUpdateBlogPostMutation__
 *
 * To run a mutation, you first call `useUpdateBlogPostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateBlogPostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateBlogPostMutation, { data, loading, error }] = useUpdateBlogPostMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *      version: // value for 'version'
 *   },
 * });
 */
export function useUpdateBlogPostMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateBlogPostMutation, UpdateBlogPostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateBlogPostMutation, UpdateBlogPostMutationVariables>(UpdateBlogPostDocument, options);
      }
export type UpdateBlogPostMutationHookResult = ReturnType<typeof useUpdateBlogPostMutation>;
export type UpdateBlogPostMutationResult = ApolloReactCommon.MutationResult<UpdateBlogPostMutation>;
export type UpdateBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<UpdateBlogPostMutation, UpdateBlogPostMutationVariables>;
export const DeleteBlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteBlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteBlogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode;
export type DeleteBlogPostMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<DeleteBlogPostMutation, DeleteBlogPostMutationVariables>) => Promise<any>;

/**
 * __useDeleteBlogPostMutation__
 *
 * To run a mutation, you first call `useDeleteBlogPostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteBlogPostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteBlogPostMutation, { data, loading, error }] = useDeleteBlogPostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteBlogPostMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteBlogPostMutation, DeleteBlogPostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteBlogPostMutation, DeleteBlogPostMutationVariables>(DeleteBlogPostDocument, options);
      }
export type DeleteBlogPostMutationHookResult = ReturnType<typeof useDeleteBlogPostMutation>;
export type DeleteBlogPostMutationResult = ApolloReactCommon.MutationResult<DeleteBlogPostMutation>;
export type DeleteBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<DeleteBlogPostMutation, DeleteBlogPostMutationVariables>;
export const BlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"blogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPost"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"canInteract"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"moderationNote"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"images"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useBlogPostQuery__
 *
 * To run a query within a React component, call `useBlogPostQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogPostQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogPostQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useBlogPostQuery(baseOptions: ApolloReactHooks.QueryHookOptions<BlogPostQuery, BlogPostQueryVariables> & ({ variables: BlogPostQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogPostQuery, BlogPostQueryVariables>(BlogPostDocument, options);
      }
export function useBlogPostLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogPostQuery, BlogPostQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogPostQuery, BlogPostQueryVariables>(BlogPostDocument, options);
        }
export function useBlogPostSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogPostQuery, BlogPostQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogPostQuery, BlogPostQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogPostSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogPostQuery, BlogPostQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogPostQuery | undefined, BlogPostQueryVariables>;
export function useBlogPostSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogPostQuery, BlogPostQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogPostQuery, BlogPostQueryVariables>(BlogPostDocument, options as any);
        }
export type BlogPostQueryHookResult = ReturnType<typeof useBlogPostQuery>;
export type BlogPostLazyQueryHookResult = ReturnType<typeof useBlogPostLazyQuery>;
export type BlogPostSuspenseQueryHookResult = ReturnType<typeof useBlogPostSuspenseQuery>;
export type BlogPostQueryResult = ApolloReactCommon.QueryResult<BlogPostQuery, BlogPostQueryVariables>;
export const BlogPostsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BlogPosts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"q"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"skill"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"level"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"certificate"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"authorId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sort"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostSort"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"blogPosts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"q"},"value":{"kind":"Variable","name":{"kind":"Name","value":"q"}}},{"kind":"Argument","name":{"kind":"Name","value":"skill"},"value":{"kind":"Variable","name":{"kind":"Name","value":"skill"}}},{"kind":"Argument","name":{"kind":"Name","value":"level"},"value":{"kind":"Variable","name":{"kind":"Name","value":"level"}}},{"kind":"Argument","name":{"kind":"Name","value":"certificate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"certificate"}}},{"kind":"Argument","name":{"kind":"Name","value":"authorId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"authorId"}}},{"kind":"Argument","name":{"kind":"Name","value":"sort"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sort"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostPageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"savedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostPageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostPage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostSummaryFields"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useBlogPostsQuery__
 *
 * To run a query within a React component, call `useBlogPostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogPostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogPostsQuery({
 *   variables: {
 *      q: // value for 'q'
 *      skill: // value for 'skill'
 *      level: // value for 'level'
 *      certificate: // value for 'certificate'
 *      authorId: // value for 'authorId'
 *      sort: // value for 'sort'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useBlogPostsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<BlogPostsQuery, BlogPostsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogPostsQuery, BlogPostsQueryVariables>(BlogPostsDocument, options);
      }
export function useBlogPostsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogPostsQuery, BlogPostsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogPostsQuery, BlogPostsQueryVariables>(BlogPostsDocument, options);
        }
export function useBlogPostsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogPostsQuery, BlogPostsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogPostsQuery, BlogPostsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogPostsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogPostsQuery, BlogPostsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogPostsQuery | undefined, BlogPostsQueryVariables>;
export function useBlogPostsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogPostsQuery, BlogPostsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogPostsQuery, BlogPostsQueryVariables>(BlogPostsDocument, options as any);
        }
export type BlogPostsQueryHookResult = ReturnType<typeof useBlogPostsQuery>;
export type BlogPostsLazyQueryHookResult = ReturnType<typeof useBlogPostsLazyQuery>;
export type BlogPostsSuspenseQueryHookResult = ReturnType<typeof useBlogPostsSuspenseQuery>;
export type BlogPostsQueryResult = ApolloReactCommon.QueryResult<BlogPostsQuery, BlogPostsQueryVariables>;
export const BlogRecommendationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BlogRecommendations"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"blogRecommendations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"matchedTags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"post"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostSummaryFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"savedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useBlogRecommendationsQuery__
 *
 * To run a query within a React component, call `useBlogRecommendationsQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogRecommendationsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogRecommendationsQuery({
 *   variables: {
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useBlogRecommendationsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>(BlogRecommendationsDocument, options);
      }
export function useBlogRecommendationsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>(BlogRecommendationsDocument, options);
        }
export function useBlogRecommendationsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogRecommendationsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogRecommendationsQuery | undefined, BlogRecommendationsQueryVariables>;
export function useBlogRecommendationsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>(BlogRecommendationsDocument, options as any);
        }
export type BlogRecommendationsQueryHookResult = ReturnType<typeof useBlogRecommendationsQuery>;
export type BlogRecommendationsLazyQueryHookResult = ReturnType<typeof useBlogRecommendationsLazyQuery>;
export type BlogRecommendationsSuspenseQueryHookResult = ReturnType<typeof useBlogRecommendationsSuspenseQuery>;
export type BlogRecommendationsQueryResult = ApolloReactCommon.QueryResult<BlogRecommendationsQuery, BlogRecommendationsQueryVariables>;
export const ReportBlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReportBlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"reason"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BlogReportReason"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"detail"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reportBlogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"reason"},"value":{"kind":"Variable","name":{"kind":"Name","value":"reason"}}},{"kind":"Argument","name":{"kind":"Name","value":"detail"},"value":{"kind":"Variable","name":{"kind":"Name","value":"detail"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}}]}}]}}]} as unknown as DocumentNode;
export type ReportBlogPostMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ReportBlogPostMutation, ReportBlogPostMutationVariables>) => Promise<any>;

/**
 * __useReportBlogPostMutation__
 *
 * To run a mutation, you first call `useReportBlogPostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useReportBlogPostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [reportBlogPostMutation, { data, loading, error }] = useReportBlogPostMutation({
 *   variables: {
 *      id: // value for 'id'
 *      reason: // value for 'reason'
 *      detail: // value for 'detail'
 *   },
 * });
 */
export function useReportBlogPostMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ReportBlogPostMutation, ReportBlogPostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ReportBlogPostMutation, ReportBlogPostMutationVariables>(ReportBlogPostDocument, options);
      }
export type ReportBlogPostMutationHookResult = ReturnType<typeof useReportBlogPostMutation>;
export type ReportBlogPostMutationResult = ApolloReactCommon.MutationResult<ReportBlogPostMutation>;
export type ReportBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<ReportBlogPostMutation, ReportBlogPostMutationVariables>;
export const ReportBlogCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReportBlogComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"reason"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"BlogReportReason"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"detail"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reportBlogComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"reason"},"value":{"kind":"Variable","name":{"kind":"Name","value":"reason"}}},{"kind":"Argument","name":{"kind":"Name","value":"detail"},"value":{"kind":"Variable","name":{"kind":"Name","value":"detail"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}}]}}]}}]} as unknown as DocumentNode;
export type ReportBlogCommentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ReportBlogCommentMutation, ReportBlogCommentMutationVariables>) => Promise<any>;

/**
 * __useReportBlogCommentMutation__
 *
 * To run a mutation, you first call `useReportBlogCommentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useReportBlogCommentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [reportBlogCommentMutation, { data, loading, error }] = useReportBlogCommentMutation({
 *   variables: {
 *      id: // value for 'id'
 *      reason: // value for 'reason'
 *      detail: // value for 'detail'
 *   },
 * });
 */
export function useReportBlogCommentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ReportBlogCommentMutation, ReportBlogCommentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ReportBlogCommentMutation, ReportBlogCommentMutationVariables>(ReportBlogCommentDocument, options);
      }
export type ReportBlogCommentMutationHookResult = ReturnType<typeof useReportBlogCommentMutation>;
export type ReportBlogCommentMutationResult = ApolloReactCommon.MutationResult<ReportBlogCommentMutation>;
export type ReportBlogCommentMutationOptions = ApolloReactCommon.MutationHookOptions<ReportBlogCommentMutation, ReportBlogCommentMutationVariables>;
export const SaveBlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SaveBlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"saveBlogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"saved"}}]}}]}}]} as unknown as DocumentNode;
export type SaveBlogPostMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SaveBlogPostMutation, SaveBlogPostMutationVariables>) => Promise<any>;

/**
 * __useSaveBlogPostMutation__
 *
 * To run a mutation, you first call `useSaveBlogPostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSaveBlogPostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [saveBlogPostMutation, { data, loading, error }] = useSaveBlogPostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSaveBlogPostMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SaveBlogPostMutation, SaveBlogPostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SaveBlogPostMutation, SaveBlogPostMutationVariables>(SaveBlogPostDocument, options);
      }
export type SaveBlogPostMutationHookResult = ReturnType<typeof useSaveBlogPostMutation>;
export type SaveBlogPostMutationResult = ApolloReactCommon.MutationResult<SaveBlogPostMutation>;
export type SaveBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<SaveBlogPostMutation, SaveBlogPostMutationVariables>;
export const UnsaveBlogPostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UnsaveBlogPost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unsaveBlogPost"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"postId"}},{"kind":"Field","name":{"kind":"Name","value":"saved"}}]}}]}}]} as unknown as DocumentNode;
export type UnsaveBlogPostMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UnsaveBlogPostMutation, UnsaveBlogPostMutationVariables>) => Promise<any>;

/**
 * __useUnsaveBlogPostMutation__
 *
 * To run a mutation, you first call `useUnsaveBlogPostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnsaveBlogPostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unsaveBlogPostMutation, { data, loading, error }] = useUnsaveBlogPostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useUnsaveBlogPostMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UnsaveBlogPostMutation, UnsaveBlogPostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UnsaveBlogPostMutation, UnsaveBlogPostMutationVariables>(UnsaveBlogPostDocument, options);
      }
export type UnsaveBlogPostMutationHookResult = ReturnType<typeof useUnsaveBlogPostMutation>;
export type UnsaveBlogPostMutationResult = ApolloReactCommon.MutationResult<UnsaveBlogPostMutation>;
export type UnsaveBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<UnsaveBlogPostMutation, UnsaveBlogPostMutationVariables>;
export const SavedBlogPostsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SavedBlogPosts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"savedBlogPosts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostPageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"savedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostPageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostPage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostSummaryFields"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useSavedBlogPostsQuery__
 *
 * To run a query within a React component, call `useSavedBlogPostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useSavedBlogPostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSavedBlogPostsQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useSavedBlogPostsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>(SavedBlogPostsDocument, options);
      }
export function useSavedBlogPostsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>(SavedBlogPostsDocument, options);
        }
export function useSavedBlogPostsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSavedBlogPostsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SavedBlogPostsQuery | undefined, SavedBlogPostsQueryVariables>;
export function useSavedBlogPostsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>(SavedBlogPostsDocument, options as any);
        }
export type SavedBlogPostsQueryHookResult = ReturnType<typeof useSavedBlogPostsQuery>;
export type SavedBlogPostsLazyQueryHookResult = ReturnType<typeof useSavedBlogPostsLazyQuery>;
export type SavedBlogPostsSuspenseQueryHookResult = ReturnType<typeof useSavedBlogPostsSuspenseQuery>;
export type SavedBlogPostsQueryResult = ApolloReactCommon.QueryResult<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>;
export const BlogSavedCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BlogSavedCount"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"savedBlogPosts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"IntValue","value":"1"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalItems"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useBlogSavedCountQuery__
 *
 * To run a query within a React component, call `useBlogSavedCountQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogSavedCountQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogSavedCountQuery({
 *   variables: {
 *   },
 * });
 */
export function useBlogSavedCountQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<BlogSavedCountQuery, BlogSavedCountQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogSavedCountQuery, BlogSavedCountQueryVariables>(BlogSavedCountDocument, options);
      }
export function useBlogSavedCountLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogSavedCountQuery, BlogSavedCountQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogSavedCountQuery, BlogSavedCountQueryVariables>(BlogSavedCountDocument, options);
        }
export function useBlogSavedCountSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogSavedCountQuery, BlogSavedCountQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogSavedCountQuery, BlogSavedCountQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogSavedCountSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogSavedCountQuery, BlogSavedCountQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogSavedCountQuery | undefined, BlogSavedCountQueryVariables>;
export function useBlogSavedCountSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogSavedCountQuery, BlogSavedCountQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogSavedCountQuery, BlogSavedCountQueryVariables>(BlogSavedCountDocument, options as any);
        }
export type BlogSavedCountQueryHookResult = ReturnType<typeof useBlogSavedCountQuery>;
export type BlogSavedCountLazyQueryHookResult = ReturnType<typeof useBlogSavedCountLazyQuery>;
export type BlogSavedCountSuspenseQueryHookResult = ReturnType<typeof useBlogSavedCountSuspenseQuery>;
export type BlogSavedCountQueryResult = ApolloReactCommon.QueryResult<BlogSavedCountQuery, BlogSavedCountQueryVariables>;
export const BlogSearchSuggestDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BlogSearchSuggest"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"q"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"blogPosts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"q"},"value":{"kind":"Variable","name":{"kind":"Name","value":"q"}}},{"kind":"Argument","name":{"kind":"Name","value":"sort"},"value":{"kind":"EnumValue","value":"NEWEST"}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"IntValue","value":"0"}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]} as unknown as DocumentNode;

/**
 * __useBlogSearchSuggestQuery__
 *
 * To run a query within a React component, call `useBlogSearchSuggestQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogSearchSuggestQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogSearchSuggestQuery({
 *   variables: {
 *      q: // value for 'q'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useBlogSearchSuggestQuery(baseOptions: ApolloReactHooks.QueryHookOptions<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables> & ({ variables: BlogSearchSuggestQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>(BlogSearchSuggestDocument, options);
      }
export function useBlogSearchSuggestLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>(BlogSearchSuggestDocument, options);
        }
export function useBlogSearchSuggestSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogSearchSuggestSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogSearchSuggestQuery | undefined, BlogSearchSuggestQueryVariables>;
export function useBlogSearchSuggestSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>(BlogSearchSuggestDocument, options as any);
        }
export type BlogSearchSuggestQueryHookResult = ReturnType<typeof useBlogSearchSuggestQuery>;
export type BlogSearchSuggestLazyQueryHookResult = ReturnType<typeof useBlogSearchSuggestLazyQuery>;
export type BlogSearchSuggestSuspenseQueryHookResult = ReturnType<typeof useBlogSearchSuggestSuspenseQuery>;
export type BlogSearchSuggestQueryResult = ApolloReactCommon.QueryResult<BlogSearchSuggestQuery, BlogSearchSuggestQueryVariables>;
export const BlogTagCatalogueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BlogTagCatalogue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"blogTagCatalogue"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"skills"}},{"kind":"Field","name":{"kind":"Name","value":"levels"}},{"kind":"Field","name":{"kind":"Name","value":"certificates"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useBlogTagCatalogueQuery__
 *
 * To run a query within a React component, call `useBlogTagCatalogueQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlogTagCatalogueQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlogTagCatalogueQuery({
 *   variables: {
 *   },
 * });
 */
export function useBlogTagCatalogueQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>(BlogTagCatalogueDocument, options);
      }
export function useBlogTagCatalogueLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>(BlogTagCatalogueDocument, options);
        }
export function useBlogTagCatalogueSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogTagCatalogueSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlogTagCatalogueQuery | undefined, BlogTagCatalogueQueryVariables>;
export function useBlogTagCatalogueSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>(BlogTagCatalogueDocument, options as any);
        }
export type BlogTagCatalogueQueryHookResult = ReturnType<typeof useBlogTagCatalogueQuery>;
export type BlogTagCatalogueLazyQueryHookResult = ReturnType<typeof useBlogTagCatalogueLazyQuery>;
export type BlogTagCatalogueSuspenseQueryHookResult = ReturnType<typeof useBlogTagCatalogueSuspenseQuery>;
export type BlogTagCatalogueQueryResult = ApolloReactCommon.QueryResult<BlogTagCatalogueQuery, BlogTagCatalogueQueryVariables>;
export const ChatConversationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ChatConversation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chatConversation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ChatConversationFields"}},{"kind":"Field","name":{"kind":"Name","value":"canSend"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatConversationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatConversation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"otherUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"lastSeq"}},{"kind":"Field","name":{"kind":"Name","value":"lastReadSeq"}},{"kind":"Field","name":{"kind":"Name","value":"unreadCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seq"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"preview"}},{"kind":"Field","name":{"kind":"Name","value":"hasImage"}},{"kind":"Field","name":{"kind":"Name","value":"recalled"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useChatConversationQuery__
 *
 * To run a query within a React component, call `useChatConversationQuery` and pass it any options that fit your needs.
 * When your component renders, `useChatConversationQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useChatConversationQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useChatConversationQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ChatConversationQuery, ChatConversationQueryVariables> & ({ variables: ChatConversationQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ChatConversationQuery, ChatConversationQueryVariables>(ChatConversationDocument, options);
      }
export function useChatConversationLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ChatConversationQuery, ChatConversationQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ChatConversationQuery, ChatConversationQueryVariables>(ChatConversationDocument, options);
        }
export function useChatConversationSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ChatConversationQuery, ChatConversationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ChatConversationQuery, ChatConversationQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useChatConversationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ChatConversationQuery, ChatConversationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ChatConversationQuery | undefined, ChatConversationQueryVariables>;
export function useChatConversationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ChatConversationQuery, ChatConversationQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ChatConversationQuery, ChatConversationQueryVariables>(ChatConversationDocument, options as any);
        }
export type ChatConversationQueryHookResult = ReturnType<typeof useChatConversationQuery>;
export type ChatConversationLazyQueryHookResult = ReturnType<typeof useChatConversationLazyQuery>;
export type ChatConversationSuspenseQueryHookResult = ReturnType<typeof useChatConversationSuspenseQuery>;
export type ChatConversationQueryResult = ApolloReactCommon.QueryResult<ChatConversationQuery, ChatConversationQueryVariables>;
export const ChatConversationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ChatConversations"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chatConversations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ChatConversationFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatConversationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatConversation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"otherUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"lastSeq"}},{"kind":"Field","name":{"kind":"Name","value":"lastReadSeq"}},{"kind":"Field","name":{"kind":"Name","value":"unreadCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seq"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"preview"}},{"kind":"Field","name":{"kind":"Name","value":"hasImage"}},{"kind":"Field","name":{"kind":"Name","value":"recalled"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useChatConversationsQuery__
 *
 * To run a query within a React component, call `useChatConversationsQuery` and pass it any options that fit your needs.
 * When your component renders, `useChatConversationsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useChatConversationsQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useChatConversationsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ChatConversationsQuery, ChatConversationsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ChatConversationsQuery, ChatConversationsQueryVariables>(ChatConversationsDocument, options);
      }
export function useChatConversationsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ChatConversationsQuery, ChatConversationsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ChatConversationsQuery, ChatConversationsQueryVariables>(ChatConversationsDocument, options);
        }
export function useChatConversationsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ChatConversationsQuery, ChatConversationsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ChatConversationsQuery, ChatConversationsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useChatConversationsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ChatConversationsQuery, ChatConversationsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ChatConversationsQuery | undefined, ChatConversationsQueryVariables>;
export function useChatConversationsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ChatConversationsQuery, ChatConversationsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ChatConversationsQuery, ChatConversationsQueryVariables>(ChatConversationsDocument, options as any);
        }
export type ChatConversationsQueryHookResult = ReturnType<typeof useChatConversationsQuery>;
export type ChatConversationsLazyQueryHookResult = ReturnType<typeof useChatConversationsLazyQuery>;
export type ChatConversationsSuspenseQueryHookResult = ReturnType<typeof useChatConversationsSuspenseQuery>;
export type ChatConversationsQueryResult = ApolloReactCommon.QueryResult<ChatConversationsQuery, ChatConversationsQueryVariables>;
export const StartChatImageUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"StartChatImageUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contentType"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contentLength"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startChatImageUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"contentType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contentType"}}},{"kind":"Argument","name":{"kind":"Name","value":"contentLength"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contentLength"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"uploadId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"contentType"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSeconds"}}]}}]}}]} as unknown as DocumentNode;
export type StartChatImageUploadMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<StartChatImageUploadMutation, StartChatImageUploadMutationVariables>) => Promise<any>;

/**
 * __useStartChatImageUploadMutation__
 *
 * To run a mutation, you first call `useStartChatImageUploadMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartChatImageUploadMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startChatImageUploadMutation, { data, loading, error }] = useStartChatImageUploadMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      contentType: // value for 'contentType'
 *      contentLength: // value for 'contentLength'
 *   },
 * });
 */
export function useStartChatImageUploadMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartChatImageUploadMutation, StartChatImageUploadMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<StartChatImageUploadMutation, StartChatImageUploadMutationVariables>(StartChatImageUploadDocument, options);
      }
export type StartChatImageUploadMutationHookResult = ReturnType<typeof useStartChatImageUploadMutation>;
export type StartChatImageUploadMutationResult = ApolloReactCommon.MutationResult<StartChatImageUploadMutation>;
export type StartChatImageUploadMutationOptions = ApolloReactCommon.MutationHookOptions<StartChatImageUploadMutation, StartChatImageUploadMutationVariables>;
export const MarkChatReadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MarkChatRead"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"upToSeq"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"markChatRead"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"upToSeq"},"value":{"kind":"Variable","name":{"kind":"Name","value":"upToSeq"}}}]}]}}]} as unknown as DocumentNode;
export type MarkChatReadMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<MarkChatReadMutation, MarkChatReadMutationVariables>) => Promise<any>;

/**
 * __useMarkChatReadMutation__
 *
 * To run a mutation, you first call `useMarkChatReadMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useMarkChatReadMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [markChatReadMutation, { data, loading, error }] = useMarkChatReadMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      upToSeq: // value for 'upToSeq'
 *   },
 * });
 */
export function useMarkChatReadMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<MarkChatReadMutation, MarkChatReadMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<MarkChatReadMutation, MarkChatReadMutationVariables>(MarkChatReadDocument, options);
      }
export type MarkChatReadMutationHookResult = ReturnType<typeof useMarkChatReadMutation>;
export type MarkChatReadMutationResult = ApolloReactCommon.MutationResult<MarkChatReadMutation>;
export type MarkChatReadMutationOptions = ApolloReactCommon.MutationHookOptions<MarkChatReadMutation, MarkChatReadMutationVariables>;
export const ChatMessagesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ChatMessages"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"afterSeq"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"beforeSeq"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chatMessages"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"afterSeq"},"value":{"kind":"Variable","name":{"kind":"Name","value":"afterSeq"}}},{"kind":"Argument","name":{"kind":"Name","value":"beforeSeq"},"value":{"kind":"Variable","name":{"kind":"Name","value":"beforeSeq"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ChatMessageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"conversationId"}},{"kind":"Field","name":{"kind":"Name","value":"seq"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"recalled"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"clientId"}}]}}]} as unknown as DocumentNode;

/**
 * __useChatMessagesQuery__
 *
 * To run a query within a React component, call `useChatMessagesQuery` and pass it any options that fit your needs.
 * When your component renders, `useChatMessagesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useChatMessagesQuery({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      afterSeq: // value for 'afterSeq'
 *      beforeSeq: // value for 'beforeSeq'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useChatMessagesQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ChatMessagesQuery, ChatMessagesQueryVariables> & ({ variables: ChatMessagesQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ChatMessagesQuery, ChatMessagesQueryVariables>(ChatMessagesDocument, options);
      }
export function useChatMessagesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ChatMessagesQuery, ChatMessagesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ChatMessagesQuery, ChatMessagesQueryVariables>(ChatMessagesDocument, options);
        }
export function useChatMessagesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ChatMessagesQuery, ChatMessagesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ChatMessagesQuery, ChatMessagesQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useChatMessagesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ChatMessagesQuery, ChatMessagesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ChatMessagesQuery | undefined, ChatMessagesQueryVariables>;
export function useChatMessagesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ChatMessagesQuery, ChatMessagesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ChatMessagesQuery, ChatMessagesQueryVariables>(ChatMessagesDocument, options as any);
        }
export type ChatMessagesQueryHookResult = ReturnType<typeof useChatMessagesQuery>;
export type ChatMessagesLazyQueryHookResult = ReturnType<typeof useChatMessagesLazyQuery>;
export type ChatMessagesSuspenseQueryHookResult = ReturnType<typeof useChatMessagesSuspenseQuery>;
export type ChatMessagesQueryResult = ApolloReactCommon.QueryResult<ChatMessagesQuery, ChatMessagesQueryVariables>;
export const OpenChatDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"OpenChat"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"friendId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"openChat"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"friendId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"friendId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ChatConversationFields"}},{"kind":"Field","name":{"kind":"Name","value":"canSend"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatConversationFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatConversation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"otherUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"lastSeq"}},{"kind":"Field","name":{"kind":"Name","value":"lastReadSeq"}},{"kind":"Field","name":{"kind":"Name","value":"unreadCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastMessage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seq"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"preview"}},{"kind":"Field","name":{"kind":"Name","value":"hasImage"}},{"kind":"Field","name":{"kind":"Name","value":"recalled"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}}]}}]}}]} as unknown as DocumentNode;
export type OpenChatMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<OpenChatMutation, OpenChatMutationVariables>) => Promise<any>;

/**
 * __useOpenChatMutation__
 *
 * To run a mutation, you first call `useOpenChatMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useOpenChatMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [openChatMutation, { data, loading, error }] = useOpenChatMutation({
 *   variables: {
 *      friendId: // value for 'friendId'
 *   },
 * });
 */
export function useOpenChatMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<OpenChatMutation, OpenChatMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<OpenChatMutation, OpenChatMutationVariables>(OpenChatDocument, options);
      }
export type OpenChatMutationHookResult = ReturnType<typeof useOpenChatMutation>;
export type OpenChatMutationResult = ApolloReactCommon.MutationResult<OpenChatMutation>;
export type OpenChatMutationOptions = ApolloReactCommon.MutationHookOptions<OpenChatMutation, OpenChatMutationVariables>;
export const RecallChatMessageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RecallChatMessage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recallChatMessage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"messageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"messageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ChatMessageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"conversationId"}},{"kind":"Field","name":{"kind":"Name","value":"seq"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"recalled"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"clientId"}}]}}]} as unknown as DocumentNode;
export type RecallChatMessageMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RecallChatMessageMutation, RecallChatMessageMutationVariables>) => Promise<any>;

/**
 * __useRecallChatMessageMutation__
 *
 * To run a mutation, you first call `useRecallChatMessageMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRecallChatMessageMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [recallChatMessageMutation, { data, loading, error }] = useRecallChatMessageMutation({
 *   variables: {
 *      messageId: // value for 'messageId'
 *   },
 * });
 */
export function useRecallChatMessageMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RecallChatMessageMutation, RecallChatMessageMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RecallChatMessageMutation, RecallChatMessageMutationVariables>(RecallChatMessageDocument, options);
      }
export type RecallChatMessageMutationHookResult = ReturnType<typeof useRecallChatMessageMutation>;
export type RecallChatMessageMutationResult = ApolloReactCommon.MutationResult<RecallChatMessageMutation>;
export type RecallChatMessageMutationOptions = ApolloReactCommon.MutationHookOptions<RecallChatMessageMutation, RecallChatMessageMutationVariables>;
export const SendChatMessageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendChatMessage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clientId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"body"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"imageUploadId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendChatMessage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"conversationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"conversationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"clientId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clientId"}}},{"kind":"Argument","name":{"kind":"Name","value":"body"},"value":{"kind":"Variable","name":{"kind":"Name","value":"body"}}},{"kind":"Argument","name":{"kind":"Name","value":"imageUploadId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"imageUploadId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ChatMessageFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ChatMessageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ChatMessage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"conversationId"}},{"kind":"Field","name":{"kind":"Name","value":"seq"}},{"kind":"Field","name":{"kind":"Name","value":"senderId"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"recalled"}},{"kind":"Field","name":{"kind":"Name","value":"sentAt"}},{"kind":"Field","name":{"kind":"Name","value":"clientId"}}]}}]} as unknown as DocumentNode;
export type SendChatMessageMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SendChatMessageMutation, SendChatMessageMutationVariables>) => Promise<any>;

/**
 * __useSendChatMessageMutation__
 *
 * To run a mutation, you first call `useSendChatMessageMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSendChatMessageMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [sendChatMessageMutation, { data, loading, error }] = useSendChatMessageMutation({
 *   variables: {
 *      conversationId: // value for 'conversationId'
 *      clientId: // value for 'clientId'
 *      body: // value for 'body'
 *      imageUploadId: // value for 'imageUploadId'
 *   },
 * });
 */
export function useSendChatMessageMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SendChatMessageMutation, SendChatMessageMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SendChatMessageMutation, SendChatMessageMutationVariables>(SendChatMessageDocument, options);
      }
export type SendChatMessageMutationHookResult = ReturnType<typeof useSendChatMessageMutation>;
export type SendChatMessageMutationResult = ApolloReactCommon.MutationResult<SendChatMessageMutation>;
export type SendChatMessageMutationOptions = ApolloReactCommon.MutationHookOptions<SendChatMessageMutation, SendChatMessageMutationVariables>;
export const ChatSocketTicketDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ChatSocketTicket"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chatSocketTicket"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ticket"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSeconds"}}]}}]}}]} as unknown as DocumentNode;
export type ChatSocketTicketMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ChatSocketTicketMutation, ChatSocketTicketMutationVariables>) => Promise<any>;

/**
 * __useChatSocketTicketMutation__
 *
 * To run a mutation, you first call `useChatSocketTicketMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useChatSocketTicketMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [chatSocketTicketMutation, { data, loading, error }] = useChatSocketTicketMutation({
 *   variables: {
 *   },
 * });
 */
export function useChatSocketTicketMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ChatSocketTicketMutation, ChatSocketTicketMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ChatSocketTicketMutation, ChatSocketTicketMutationVariables>(ChatSocketTicketDocument, options);
      }
export type ChatSocketTicketMutationHookResult = ReturnType<typeof useChatSocketTicketMutation>;
export type ChatSocketTicketMutationResult = ApolloReactCommon.MutationResult<ChatSocketTicketMutation>;
export type ChatSocketTicketMutationOptions = ApolloReactCommon.MutationHookOptions<ChatSocketTicketMutation, ChatSocketTicketMutationVariables>;
export const ChatUnreadCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ChatUnreadCount"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"chatUnreadCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useChatUnreadCountQuery__
 *
 * To run a query within a React component, call `useChatUnreadCountQuery` and pass it any options that fit your needs.
 * When your component renders, `useChatUnreadCountQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useChatUnreadCountQuery({
 *   variables: {
 *   },
 * });
 */
export function useChatUnreadCountQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>(ChatUnreadCountDocument, options);
      }
export function useChatUnreadCountLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>(ChatUnreadCountDocument, options);
        }
export function useChatUnreadCountSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useChatUnreadCountSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ChatUnreadCountQuery | undefined, ChatUnreadCountQueryVariables>;
export function useChatUnreadCountSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>(ChatUnreadCountDocument, options as any);
        }
export type ChatUnreadCountQueryHookResult = ReturnType<typeof useChatUnreadCountQuery>;
export type ChatUnreadCountLazyQueryHookResult = ReturnType<typeof useChatUnreadCountLazyQuery>;
export type ChatUnreadCountSuspenseQueryHookResult = ReturnType<typeof useChatUnreadCountSuspenseQuery>;
export type ChatUnreadCountQueryResult = ApolloReactCommon.QueryResult<ChatUnreadCountQuery, ChatUnreadCountQueryVariables>;
export const AdminContentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminContent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"kind"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ContentKind"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ContentStatus"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminContent"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"kind"},"value":{"kind":"Variable","name":{"kind":"Name","value":"kind"}}},{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContentReviewFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContentReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContentReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;

/**
 * __useAdminContentQuery__
 *
 * To run a query within a React component, call `useAdminContentQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminContentQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminContentQuery({
 *   variables: {
 *      kind: // value for 'kind'
 *      status: // value for 'status'
 *      title: // value for 'title'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useAdminContentQuery(baseOptions: ApolloReactHooks.QueryHookOptions<AdminContentQuery, AdminContentQueryVariables> & ({ variables: AdminContentQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AdminContentQuery, AdminContentQueryVariables>(AdminContentDocument, options);
      }
export function useAdminContentLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AdminContentQuery, AdminContentQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AdminContentQuery, AdminContentQueryVariables>(AdminContentDocument, options);
        }
export function useAdminContentSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AdminContentQuery, AdminContentQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminContentQuery, AdminContentQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminContentSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminContentQuery, AdminContentQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminContentQuery | undefined, AdminContentQueryVariables>;
export function useAdminContentSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminContentQuery, AdminContentQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AdminContentQuery, AdminContentQueryVariables>(AdminContentDocument, options as any);
        }
export type AdminContentQueryHookResult = ReturnType<typeof useAdminContentQuery>;
export type AdminContentLazyQueryHookResult = ReturnType<typeof useAdminContentLazyQuery>;
export type AdminContentSuspenseQueryHookResult = ReturnType<typeof useAdminContentSuspenseQuery>;
export type AdminContentQueryResult = ApolloReactCommon.QueryResult<AdminContentQuery, AdminContentQueryVariables>;
export const SubmitContentForReviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SubmitContentForReview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"kind"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ContentKind"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"submitContentForReview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"kind"},"value":{"kind":"Variable","name":{"kind":"Name","value":"kind"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContentReviewFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContentReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContentReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type SubmitContentForReviewMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SubmitContentForReviewMutation, SubmitContentForReviewMutationVariables>) => Promise<any>;

/**
 * __useSubmitContentForReviewMutation__
 *
 * To run a mutation, you first call `useSubmitContentForReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitContentForReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitContentForReviewMutation, { data, loading, error }] = useSubmitContentForReviewMutation({
 *   variables: {
 *      kind: // value for 'kind'
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSubmitContentForReviewMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SubmitContentForReviewMutation, SubmitContentForReviewMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SubmitContentForReviewMutation, SubmitContentForReviewMutationVariables>(SubmitContentForReviewDocument, options);
      }
export type SubmitContentForReviewMutationHookResult = ReturnType<typeof useSubmitContentForReviewMutation>;
export type SubmitContentForReviewMutationResult = ApolloReactCommon.MutationResult<SubmitContentForReviewMutation>;
export type SubmitContentForReviewMutationOptions = ApolloReactCommon.MutationHookOptions<SubmitContentForReviewMutation, SubmitContentForReviewMutationVariables>;
export const ApproveContentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ApproveContent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"kind"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ContentKind"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"approveContent"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"kind"},"value":{"kind":"Variable","name":{"kind":"Name","value":"kind"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContentReviewFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContentReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContentReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type ApproveContentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ApproveContentMutation, ApproveContentMutationVariables>) => Promise<any>;

/**
 * __useApproveContentMutation__
 *
 * To run a mutation, you first call `useApproveContentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useApproveContentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [approveContentMutation, { data, loading, error }] = useApproveContentMutation({
 *   variables: {
 *      kind: // value for 'kind'
 *      id: // value for 'id'
 *   },
 * });
 */
export function useApproveContentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ApproveContentMutation, ApproveContentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ApproveContentMutation, ApproveContentMutationVariables>(ApproveContentDocument, options);
      }
export type ApproveContentMutationHookResult = ReturnType<typeof useApproveContentMutation>;
export type ApproveContentMutationResult = ApolloReactCommon.MutationResult<ApproveContentMutation>;
export type ApproveContentMutationOptions = ApolloReactCommon.MutationHookOptions<ApproveContentMutation, ApproveContentMutationVariables>;
export const RejectContentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RejectContent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"kind"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ContentKind"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"note"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"rejectContent"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"kind"},"value":{"kind":"Variable","name":{"kind":"Name","value":"kind"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"note"},"value":{"kind":"Variable","name":{"kind":"Name","value":"note"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContentReviewFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContentReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContentReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type RejectContentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RejectContentMutation, RejectContentMutationVariables>) => Promise<any>;

/**
 * __useRejectContentMutation__
 *
 * To run a mutation, you first call `useRejectContentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRejectContentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [rejectContentMutation, { data, loading, error }] = useRejectContentMutation({
 *   variables: {
 *      kind: // value for 'kind'
 *      id: // value for 'id'
 *      note: // value for 'note'
 *   },
 * });
 */
export function useRejectContentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RejectContentMutation, RejectContentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RejectContentMutation, RejectContentMutationVariables>(RejectContentDocument, options);
      }
export type RejectContentMutationHookResult = ReturnType<typeof useRejectContentMutation>;
export type RejectContentMutationResult = ApolloReactCommon.MutationResult<RejectContentMutation>;
export type RejectContentMutationOptions = ApolloReactCommon.MutationHookOptions<RejectContentMutation, RejectContentMutationVariables>;
export const PublishContentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"PublishContent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"kind"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ContentKind"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publishContent"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"kind"},"value":{"kind":"Variable","name":{"kind":"Name","value":"kind"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContentReviewFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContentReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContentReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type PublishContentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<PublishContentMutation, PublishContentMutationVariables>) => Promise<any>;

/**
 * __usePublishContentMutation__
 *
 * To run a mutation, you first call `usePublishContentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `usePublishContentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [publishContentMutation, { data, loading, error }] = usePublishContentMutation({
 *   variables: {
 *      kind: // value for 'kind'
 *      id: // value for 'id'
 *   },
 * });
 */
export function usePublishContentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<PublishContentMutation, PublishContentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<PublishContentMutation, PublishContentMutationVariables>(PublishContentDocument, options);
      }
export type PublishContentMutationHookResult = ReturnType<typeof usePublishContentMutation>;
export type PublishContentMutationResult = ApolloReactCommon.MutationResult<PublishContentMutation>;
export type PublishContentMutationOptions = ApolloReactCommon.MutationHookOptions<PublishContentMutation, PublishContentMutationVariables>;
export const RestoreContentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RestoreContent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"kind"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ContentKind"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"restoreContent"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"kind"},"value":{"kind":"Variable","name":{"kind":"Name","value":"kind"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContentReviewFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContentReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContentReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type RestoreContentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RestoreContentMutation, RestoreContentMutationVariables>) => Promise<any>;

/**
 * __useRestoreContentMutation__
 *
 * To run a mutation, you first call `useRestoreContentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRestoreContentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [restoreContentMutation, { data, loading, error }] = useRestoreContentMutation({
 *   variables: {
 *      kind: // value for 'kind'
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRestoreContentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RestoreContentMutation, RestoreContentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RestoreContentMutation, RestoreContentMutationVariables>(RestoreContentDocument, options);
      }
export type RestoreContentMutationHookResult = ReturnType<typeof useRestoreContentMutation>;
export type RestoreContentMutationResult = ApolloReactCommon.MutationResult<RestoreContentMutation>;
export type RestoreContentMutationOptions = ApolloReactCommon.MutationHookOptions<RestoreContentMutation, RestoreContentMutationVariables>;
export const ArchiveContentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ArchiveContent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"kind"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ContentKind"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"archiveContent"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"kind"},"value":{"kind":"Variable","name":{"kind":"Name","value":"kind"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContentReviewFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContentReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContentReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type ArchiveContentMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ArchiveContentMutation, ArchiveContentMutationVariables>) => Promise<any>;

/**
 * __useArchiveContentMutation__
 *
 * To run a mutation, you first call `useArchiveContentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useArchiveContentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [archiveContentMutation, { data, loading, error }] = useArchiveContentMutation({
 *   variables: {
 *      kind: // value for 'kind'
 *      id: // value for 'id'
 *   },
 * });
 */
export function useArchiveContentMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ArchiveContentMutation, ArchiveContentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ArchiveContentMutation, ArchiveContentMutationVariables>(ArchiveContentDocument, options);
      }
export type ArchiveContentMutationHookResult = ReturnType<typeof useArchiveContentMutation>;
export type ArchiveContentMutationResult = ApolloReactCommon.MutationResult<ArchiveContentMutation>;
export type ArchiveContentMutationOptions = ApolloReactCommon.MutationHookOptions<ArchiveContentMutation, ArchiveContentMutationVariables>;
export const DictationCatalogueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DictationCatalogue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"topic"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"level"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"progress"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"order"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dictationCatalogue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"topic"},"value":{"kind":"Variable","name":{"kind":"Name","value":"topic"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"level"},"value":{"kind":"Variable","name":{"kind":"Name","value":"level"}}},{"kind":"Argument","name":{"kind":"Name","value":"progress"},"value":{"kind":"Variable","name":{"kind":"Name","value":"progress"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"Variable","name":{"kind":"Name","value":"order"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DictationLessonFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"continueLesson"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DictationLessonFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DictationLessonFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"DictationLesson"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"sentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"completedSentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"totalDurationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"lastPractisedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}}]}}]} as unknown as DocumentNode;

/**
 * __useDictationCatalogueQuery__
 *
 * To run a query within a React component, call `useDictationCatalogueQuery` and pass it any options that fit your needs.
 * When your component renders, `useDictationCatalogueQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDictationCatalogueQuery({
 *   variables: {
 *      topic: // value for 'topic'
 *      title: // value for 'title'
 *      level: // value for 'level'
 *      progress: // value for 'progress'
 *      order: // value for 'order'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useDictationCatalogueQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<DictationCatalogueQuery, DictationCatalogueQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<DictationCatalogueQuery, DictationCatalogueQueryVariables>(DictationCatalogueDocument, options);
      }
export function useDictationCatalogueLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<DictationCatalogueQuery, DictationCatalogueQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<DictationCatalogueQuery, DictationCatalogueQueryVariables>(DictationCatalogueDocument, options);
        }
export function useDictationCatalogueSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<DictationCatalogueQuery, DictationCatalogueQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationCatalogueQuery, DictationCatalogueQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationCatalogueSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationCatalogueQuery, DictationCatalogueQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationCatalogueQuery | undefined, DictationCatalogueQueryVariables>;
export function useDictationCatalogueSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationCatalogueQuery, DictationCatalogueQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<DictationCatalogueQuery, DictationCatalogueQueryVariables>(DictationCatalogueDocument, options as any);
        }
export type DictationCatalogueQueryHookResult = ReturnType<typeof useDictationCatalogueQuery>;
export type DictationCatalogueLazyQueryHookResult = ReturnType<typeof useDictationCatalogueLazyQuery>;
export type DictationCatalogueSuspenseQueryHookResult = ReturnType<typeof useDictationCatalogueSuspenseQuery>;
export type DictationCatalogueQueryResult = ApolloReactCommon.QueryResult<DictationCatalogueQuery, DictationCatalogueQueryVariables>;
export const DictationLessonsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DictationLessons"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"topic"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dictationLessons"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"topic"},"value":{"kind":"Variable","name":{"kind":"Name","value":"topic"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DictationLessonFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DictationLessonFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"DictationLesson"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"sentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"completedSentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"totalDurationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"lastPractisedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}}]}}]} as unknown as DocumentNode;

/**
 * __useDictationLessonsQuery__
 *
 * To run a query within a React component, call `useDictationLessonsQuery` and pass it any options that fit your needs.
 * When your component renders, `useDictationLessonsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDictationLessonsQuery({
 *   variables: {
 *      topic: // value for 'topic'
 *      title: // value for 'title'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useDictationLessonsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<DictationLessonsQuery, DictationLessonsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<DictationLessonsQuery, DictationLessonsQueryVariables>(DictationLessonsDocument, options);
      }
export function useDictationLessonsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<DictationLessonsQuery, DictationLessonsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<DictationLessonsQuery, DictationLessonsQueryVariables>(DictationLessonsDocument, options);
        }
export function useDictationLessonsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<DictationLessonsQuery, DictationLessonsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationLessonsQuery, DictationLessonsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationLessonsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationLessonsQuery, DictationLessonsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationLessonsQuery | undefined, DictationLessonsQueryVariables>;
export function useDictationLessonsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationLessonsQuery, DictationLessonsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<DictationLessonsQuery, DictationLessonsQueryVariables>(DictationLessonsDocument, options as any);
        }
export type DictationLessonsQueryHookResult = ReturnType<typeof useDictationLessonsQuery>;
export type DictationLessonsLazyQueryHookResult = ReturnType<typeof useDictationLessonsLazyQuery>;
export type DictationLessonsSuspenseQueryHookResult = ReturnType<typeof useDictationLessonsSuspenseQuery>;
export type DictationLessonsQueryResult = ApolloReactCommon.QueryResult<DictationLessonsQuery, DictationLessonsQueryVariables>;
export const DictationLessonDetailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DictationLessonDetail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dictationLesson"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"lesson"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DictationLessonFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"sentences"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"DictationSentenceFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DictationLessonFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"DictationLesson"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"sentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"completedSentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"totalDurationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"lastPractisedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"DictationSentenceFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"DictationSentence"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"translationVi"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"audioDurationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"audioStartMs"}},{"kind":"Field","name":{"kind":"Name","value":"audioEndMs"}},{"kind":"Field","name":{"kind":"Name","value":"bestAccuracyPercent"}}]}}]} as unknown as DocumentNode;

/**
 * __useDictationLessonDetailQuery__
 *
 * To run a query within a React component, call `useDictationLessonDetailQuery` and pass it any options that fit your needs.
 * When your component renders, `useDictationLessonDetailQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDictationLessonDetailQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDictationLessonDetailQuery(baseOptions: ApolloReactHooks.QueryHookOptions<DictationLessonDetailQuery, DictationLessonDetailQueryVariables> & ({ variables: DictationLessonDetailQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>(DictationLessonDetailDocument, options);
      }
export function useDictationLessonDetailLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>(DictationLessonDetailDocument, options);
        }
export function useDictationLessonDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationLessonDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationLessonDetailQuery | undefined, DictationLessonDetailQueryVariables>;
export function useDictationLessonDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>(DictationLessonDetailDocument, options as any);
        }
export type DictationLessonDetailQueryHookResult = ReturnType<typeof useDictationLessonDetailQuery>;
export type DictationLessonDetailLazyQueryHookResult = ReturnType<typeof useDictationLessonDetailLazyQuery>;
export type DictationLessonDetailSuspenseQueryHookResult = ReturnType<typeof useDictationLessonDetailSuspenseQuery>;
export type DictationLessonDetailQueryResult = ApolloReactCommon.QueryResult<DictationLessonDetailQuery, DictationLessonDetailQueryVariables>;
export const SubmitDictationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SubmitDictation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sentenceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"response"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"submissionId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"submitDictation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"sentenceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sentenceId"}}},{"kind":"Argument","name":{"kind":"Name","value":"response"},"value":{"kind":"Variable","name":{"kind":"Name","value":"response"}}},{"kind":"Argument","name":{"kind":"Name","value":"submissionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"submissionId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sentenceId"}},{"kind":"Field","name":{"kind":"Name","value":"correctText"}},{"kind":"Field","name":{"kind":"Name","value":"translationVi"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"correctWordCount"}},{"kind":"Field","name":{"kind":"Name","value":"totalWordCount"}},{"kind":"Field","name":{"kind":"Name","value":"cleared"}}]}}]}}]} as unknown as DocumentNode;
export type SubmitDictationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SubmitDictationMutation, SubmitDictationMutationVariables>) => Promise<any>;

/**
 * __useSubmitDictationMutation__
 *
 * To run a mutation, you first call `useSubmitDictationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitDictationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitDictationMutation, { data, loading, error }] = useSubmitDictationMutation({
 *   variables: {
 *      sentenceId: // value for 'sentenceId'
 *      response: // value for 'response'
 *      submissionId: // value for 'submissionId'
 *   },
 * });
 */
export function useSubmitDictationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SubmitDictationMutation, SubmitDictationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SubmitDictationMutation, SubmitDictationMutationVariables>(SubmitDictationDocument, options);
      }
export type SubmitDictationMutationHookResult = ReturnType<typeof useSubmitDictationMutation>;
export type SubmitDictationMutationResult = ApolloReactCommon.MutationResult<SubmitDictationMutation>;
export type SubmitDictationMutationOptions = ApolloReactCommon.MutationHookOptions<SubmitDictationMutation, SubmitDictationMutationVariables>;
export const DictationStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DictationStats"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"periodDays"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dictationStats"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"periodDays"},"value":{"kind":"Variable","name":{"kind":"Name","value":"periodDays"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"periodDays"}},{"kind":"Field","name":{"kind":"Name","value":"lessonsCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"averageAccuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"listeningSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"sentencesPractised"}},{"kind":"Field","name":{"kind":"Name","value":"streakDays"}},{"kind":"Field","name":{"kind":"Name","value":"activity"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"day"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}}]}},{"kind":"Field","name":{"kind":"Name","value":"missedWords"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"word"}},{"kind":"Field","name":{"kind":"Name","value":"missedCount"}},{"kind":"Field","name":{"kind":"Name","value":"correctCount"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}}]}},{"kind":"Field","name":{"kind":"Name","value":"difficultSentences"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sentenceId"}},{"kind":"Field","name":{"kind":"Name","value":"lessonId"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}}]}},{"kind":"Field","name":{"kind":"Name","value":"history"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"day"}},{"kind":"Field","name":{"kind":"Name","value":"lessonId"}},{"kind":"Field","name":{"kind":"Name","value":"lessonTitle"}},{"kind":"Field","name":{"kind":"Name","value":"sentenceCount"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"listeningSeconds"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useDictationStatsQuery__
 *
 * To run a query within a React component, call `useDictationStatsQuery` and pass it any options that fit your needs.
 * When your component renders, `useDictationStatsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDictationStatsQuery({
 *   variables: {
 *      periodDays: // value for 'periodDays'
 *   },
 * });
 */
export function useDictationStatsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<DictationStatsQuery, DictationStatsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<DictationStatsQuery, DictationStatsQueryVariables>(DictationStatsDocument, options);
      }
export function useDictationStatsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<DictationStatsQuery, DictationStatsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<DictationStatsQuery, DictationStatsQueryVariables>(DictationStatsDocument, options);
        }
export function useDictationStatsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<DictationStatsQuery, DictationStatsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationStatsQuery, DictationStatsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationStatsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationStatsQuery, DictationStatsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationStatsQuery | undefined, DictationStatsQueryVariables>;
export function useDictationStatsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationStatsQuery, DictationStatsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<DictationStatsQuery, DictationStatsQueryVariables>(DictationStatsDocument, options as any);
        }
export type DictationStatsQueryHookResult = ReturnType<typeof useDictationStatsQuery>;
export type DictationStatsLazyQueryHookResult = ReturnType<typeof useDictationStatsLazyQuery>;
export type DictationStatsSuspenseQueryHookResult = ReturnType<typeof useDictationStatsSuspenseQuery>;
export type DictationStatsQueryResult = ApolloReactCommon.QueryResult<DictationStatsQuery, DictationStatsQueryVariables>;
export const DictationMistakesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DictationMistakes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dictationMistakes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sentenceId"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"audioDurationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"audioStartMs"}},{"kind":"Field","name":{"kind":"Name","value":"audioEndMs"}},{"kind":"Field","name":{"kind":"Name","value":"lessonId"}},{"kind":"Field","name":{"kind":"Name","value":"lessonTitle"}},{"kind":"Field","name":{"kind":"Name","value":"bestAccuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastResponse"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useDictationMistakesQuery__
 *
 * To run a query within a React component, call `useDictationMistakesQuery` and pass it any options that fit your needs.
 * When your component renders, `useDictationMistakesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDictationMistakesQuery({
 *   variables: {
 *   },
 * });
 */
export function useDictationMistakesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<DictationMistakesQuery, DictationMistakesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<DictationMistakesQuery, DictationMistakesQueryVariables>(DictationMistakesDocument, options);
      }
export function useDictationMistakesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<DictationMistakesQuery, DictationMistakesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<DictationMistakesQuery, DictationMistakesQueryVariables>(DictationMistakesDocument, options);
        }
export function useDictationMistakesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<DictationMistakesQuery, DictationMistakesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationMistakesQuery, DictationMistakesQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationMistakesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationMistakesQuery, DictationMistakesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DictationMistakesQuery | undefined, DictationMistakesQueryVariables>;
export function useDictationMistakesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DictationMistakesQuery, DictationMistakesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<DictationMistakesQuery, DictationMistakesQueryVariables>(DictationMistakesDocument, options as any);
        }
export type DictationMistakesQueryHookResult = ReturnType<typeof useDictationMistakesQuery>;
export type DictationMistakesLazyQueryHookResult = ReturnType<typeof useDictationMistakesLazyQuery>;
export type DictationMistakesSuspenseQueryHookResult = ReturnType<typeof useDictationMistakesSuspenseQuery>;
export type DictationMistakesQueryResult = ApolloReactCommon.QueryResult<DictationMistakesQuery, DictationMistakesQueryVariables>;
export const AdminExamsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminExams"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ExamStatus"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"examType"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ExamType"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminExams"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}},{"kind":"Argument","name":{"kind":"Name","value":"examType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"examType"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AdminExamFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExamListItem"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"examType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateVariant"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"createdByUserId"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;

/**
 * __useAdminExamsQuery__
 *
 * To run a query within a React component, call `useAdminExamsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminExamsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminExamsQuery({
 *   variables: {
 *      status: // value for 'status'
 *      examType: // value for 'examType'
 *      title: // value for 'title'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useAdminExamsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AdminExamsQuery, AdminExamsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AdminExamsQuery, AdminExamsQueryVariables>(AdminExamsDocument, options);
      }
export function useAdminExamsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AdminExamsQuery, AdminExamsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AdminExamsQuery, AdminExamsQueryVariables>(AdminExamsDocument, options);
        }
export function useAdminExamsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AdminExamsQuery, AdminExamsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminExamsQuery, AdminExamsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminExamsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminExamsQuery, AdminExamsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminExamsQuery | undefined, AdminExamsQueryVariables>;
export function useAdminExamsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminExamsQuery, AdminExamsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AdminExamsQuery, AdminExamsQueryVariables>(AdminExamsDocument, options as any);
        }
export type AdminExamsQueryHookResult = ReturnType<typeof useAdminExamsQuery>;
export type AdminExamsLazyQueryHookResult = ReturnType<typeof useAdminExamsLazyQuery>;
export type AdminExamsSuspenseQueryHookResult = ReturnType<typeof useAdminExamsSuspenseQuery>;
export type AdminExamsQueryResult = ApolloReactCommon.QueryResult<AdminExamsQuery, AdminExamsQueryVariables>;
export const PublishExamDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"PublishExam"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publishExam"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AdminExamShellFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamShellFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Exam"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type PublishExamMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<PublishExamMutation, PublishExamMutationVariables>) => Promise<any>;

/**
 * __usePublishExamMutation__
 *
 * To run a mutation, you first call `usePublishExamMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `usePublishExamMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [publishExamMutation, { data, loading, error }] = usePublishExamMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function usePublishExamMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<PublishExamMutation, PublishExamMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<PublishExamMutation, PublishExamMutationVariables>(PublishExamDocument, options);
      }
export type PublishExamMutationHookResult = ReturnType<typeof usePublishExamMutation>;
export type PublishExamMutationResult = ApolloReactCommon.MutationResult<PublishExamMutation>;
export type PublishExamMutationOptions = ApolloReactCommon.MutationHookOptions<PublishExamMutation, PublishExamMutationVariables>;
export const RestoreExamDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RestoreExam"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"restoreExam"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AdminExamShellFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamShellFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Exam"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type RestoreExamMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RestoreExamMutation, RestoreExamMutationVariables>) => Promise<any>;

/**
 * __useRestoreExamMutation__
 *
 * To run a mutation, you first call `useRestoreExamMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRestoreExamMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [restoreExamMutation, { data, loading, error }] = useRestoreExamMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useRestoreExamMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RestoreExamMutation, RestoreExamMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RestoreExamMutation, RestoreExamMutationVariables>(RestoreExamDocument, options);
      }
export type RestoreExamMutationHookResult = ReturnType<typeof useRestoreExamMutation>;
export type RestoreExamMutationResult = ApolloReactCommon.MutationResult<RestoreExamMutation>;
export type RestoreExamMutationOptions = ApolloReactCommon.MutationHookOptions<RestoreExamMutation, RestoreExamMutationVariables>;
export const ArchiveExamDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ArchiveExam"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"archiveExam"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AdminExamShellFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamShellFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Exam"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type ArchiveExamMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ArchiveExamMutation, ArchiveExamMutationVariables>) => Promise<any>;

/**
 * __useArchiveExamMutation__
 *
 * To run a mutation, you first call `useArchiveExamMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useArchiveExamMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [archiveExamMutation, { data, loading, error }] = useArchiveExamMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useArchiveExamMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ArchiveExamMutation, ArchiveExamMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ArchiveExamMutation, ArchiveExamMutationVariables>(ArchiveExamDocument, options);
      }
export type ArchiveExamMutationHookResult = ReturnType<typeof useArchiveExamMutation>;
export type ArchiveExamMutationResult = ApolloReactCommon.MutationResult<ArchiveExamMutation>;
export type ArchiveExamMutationOptions = ApolloReactCommon.MutationHookOptions<ArchiveExamMutation, ArchiveExamMutationVariables>;
export const SubmitExamForReviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SubmitExamForReview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"submitExamForReview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AdminExamShellFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamShellFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Exam"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type SubmitExamForReviewMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SubmitExamForReviewMutation, SubmitExamForReviewMutationVariables>) => Promise<any>;

/**
 * __useSubmitExamForReviewMutation__
 *
 * To run a mutation, you first call `useSubmitExamForReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitExamForReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitExamForReviewMutation, { data, loading, error }] = useSubmitExamForReviewMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSubmitExamForReviewMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SubmitExamForReviewMutation, SubmitExamForReviewMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SubmitExamForReviewMutation, SubmitExamForReviewMutationVariables>(SubmitExamForReviewDocument, options);
      }
export type SubmitExamForReviewMutationHookResult = ReturnType<typeof useSubmitExamForReviewMutation>;
export type SubmitExamForReviewMutationResult = ApolloReactCommon.MutationResult<SubmitExamForReviewMutation>;
export type SubmitExamForReviewMutationOptions = ApolloReactCommon.MutationHookOptions<SubmitExamForReviewMutation, SubmitExamForReviewMutationVariables>;
export const ApproveExamDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ApproveExam"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"approveExam"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AdminExamShellFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamShellFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Exam"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type ApproveExamMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ApproveExamMutation, ApproveExamMutationVariables>) => Promise<any>;

/**
 * __useApproveExamMutation__
 *
 * To run a mutation, you first call `useApproveExamMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useApproveExamMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [approveExamMutation, { data, loading, error }] = useApproveExamMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useApproveExamMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ApproveExamMutation, ApproveExamMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ApproveExamMutation, ApproveExamMutationVariables>(ApproveExamDocument, options);
      }
export type ApproveExamMutationHookResult = ReturnType<typeof useApproveExamMutation>;
export type ApproveExamMutationResult = ApolloReactCommon.MutationResult<ApproveExamMutation>;
export type ApproveExamMutationOptions = ApolloReactCommon.MutationHookOptions<ApproveExamMutation, ApproveExamMutationVariables>;
export const RejectExamDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RejectExam"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"note"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"rejectExam"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"note"},"value":{"kind":"Variable","name":{"kind":"Name","value":"note"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AdminExamShellFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AdminExamShellFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Exam"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedForReviewAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewedAt"}},{"kind":"Field","name":{"kind":"Name","value":"reviewNote"}}]}}]} as unknown as DocumentNode;
export type RejectExamMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RejectExamMutation, RejectExamMutationVariables>) => Promise<any>;

/**
 * __useRejectExamMutation__
 *
 * To run a mutation, you first call `useRejectExamMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRejectExamMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [rejectExamMutation, { data, loading, error }] = useRejectExamMutation({
 *   variables: {
 *      id: // value for 'id'
 *      note: // value for 'note'
 *   },
 * });
 */
export function useRejectExamMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RejectExamMutation, RejectExamMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RejectExamMutation, RejectExamMutationVariables>(RejectExamDocument, options);
      }
export type RejectExamMutationHookResult = ReturnType<typeof useRejectExamMutation>;
export type RejectExamMutationResult = ApolloReactCommon.MutationResult<RejectExamMutation>;
export type RejectExamMutationOptions = ApolloReactCommon.MutationHookOptions<RejectExamMutation, RejectExamMutationVariables>;
export const ActiveExamAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ActiveExamAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"examId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"mode"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ExamAttemptMode"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"activeExamAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"examId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"examId"}}},{"kind":"Argument","name":{"kind":"Name","value":"mode"},"value":{"kind":"Variable","name":{"kind":"Name","value":"mode"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExamAttemptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExamAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExamAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deadlineAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scoredAt"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"convertedScore"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}},{"kind":"Field","name":{"kind":"Name","value":"examTitle"}},{"kind":"Field","name":{"kind":"Name","value":"mode"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useActiveExamAttemptQuery__
 *
 * To run a query within a React component, call `useActiveExamAttemptQuery` and pass it any options that fit your needs.
 * When your component renders, `useActiveExamAttemptQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useActiveExamAttemptQuery({
 *   variables: {
 *      examId: // value for 'examId'
 *      mode: // value for 'mode'
 *   },
 * });
 */
export function useActiveExamAttemptQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables> & ({ variables: ActiveExamAttemptQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>(ActiveExamAttemptDocument, options);
      }
export function useActiveExamAttemptLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>(ActiveExamAttemptDocument, options);
        }
export function useActiveExamAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useActiveExamAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ActiveExamAttemptQuery | undefined, ActiveExamAttemptQueryVariables>;
export function useActiveExamAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>(ActiveExamAttemptDocument, options as any);
        }
export type ActiveExamAttemptQueryHookResult = ReturnType<typeof useActiveExamAttemptQuery>;
export type ActiveExamAttemptLazyQueryHookResult = ReturnType<typeof useActiveExamAttemptLazyQuery>;
export type ActiveExamAttemptSuspenseQueryHookResult = ReturnType<typeof useActiveExamAttemptSuspenseQuery>;
export type ActiveExamAttemptQueryResult = ApolloReactCommon.QueryResult<ActiveExamAttemptQuery, ActiveExamAttemptQueryVariables>;
export const ExamDraftDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ExamDraft"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"examDraft"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"attemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"answers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionId"}},{"kind":"Field","name":{"kind":"Name","value":"selectedOptionIds"}},{"kind":"Field","name":{"kind":"Name","value":"textAnswer"}}]}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"savedAt"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useExamDraftQuery__
 *
 * To run a query within a React component, call `useExamDraftQuery` and pass it any options that fit your needs.
 * When your component renders, `useExamDraftQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useExamDraftQuery({
 *   variables: {
 *      attemptId: // value for 'attemptId'
 *   },
 * });
 */
export function useExamDraftQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ExamDraftQuery, ExamDraftQueryVariables> & ({ variables: ExamDraftQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ExamDraftQuery, ExamDraftQueryVariables>(ExamDraftDocument, options);
      }
export function useExamDraftLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ExamDraftQuery, ExamDraftQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ExamDraftQuery, ExamDraftQueryVariables>(ExamDraftDocument, options);
        }
export function useExamDraftSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ExamDraftQuery, ExamDraftQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamDraftQuery, ExamDraftQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamDraftSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamDraftQuery, ExamDraftQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamDraftQuery | undefined, ExamDraftQueryVariables>;
export function useExamDraftSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamDraftQuery, ExamDraftQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ExamDraftQuery, ExamDraftQueryVariables>(ExamDraftDocument, options as any);
        }
export type ExamDraftQueryHookResult = ReturnType<typeof useExamDraftQuery>;
export type ExamDraftLazyQueryHookResult = ReturnType<typeof useExamDraftLazyQuery>;
export type ExamDraftSuspenseQueryHookResult = ReturnType<typeof useExamDraftSuspenseQuery>;
export type ExamDraftQueryResult = ApolloReactCommon.QueryResult<ExamDraftQuery, ExamDraftQueryVariables>;
export const SaveExamDraftDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SaveExamDraft"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"version"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"answers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SubmitAnswerInput"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"saveExamDraft"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"attemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}}},{"kind":"Argument","name":{"kind":"Name","value":"version"},"value":{"kind":"Variable","name":{"kind":"Name","value":"version"}}},{"kind":"Argument","name":{"kind":"Name","value":"answers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"answers"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"answers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionId"}},{"kind":"Field","name":{"kind":"Name","value":"selectedOptionIds"}},{"kind":"Field","name":{"kind":"Name","value":"textAnswer"}}]}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"savedAt"}}]}}]}}]} as unknown as DocumentNode;
export type SaveExamDraftMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SaveExamDraftMutation, SaveExamDraftMutationVariables>) => Promise<any>;

/**
 * __useSaveExamDraftMutation__
 *
 * To run a mutation, you first call `useSaveExamDraftMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSaveExamDraftMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [saveExamDraftMutation, { data, loading, error }] = useSaveExamDraftMutation({
 *   variables: {
 *      attemptId: // value for 'attemptId'
 *      version: // value for 'version'
 *      answers: // value for 'answers'
 *   },
 * });
 */
export function useSaveExamDraftMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SaveExamDraftMutation, SaveExamDraftMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SaveExamDraftMutation, SaveExamDraftMutationVariables>(SaveExamDraftDocument, options);
      }
export type SaveExamDraftMutationHookResult = ReturnType<typeof useSaveExamDraftMutation>;
export type SaveExamDraftMutationResult = ApolloReactCommon.MutationResult<SaveExamDraftMutation>;
export type SaveExamDraftMutationOptions = ApolloReactCommon.MutationHookOptions<SaveExamDraftMutation, SaveExamDraftMutationVariables>;
export const StartExamAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"StartExamAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"examId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"StartExamAttemptInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startExamAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"examId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"examId"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExamAttemptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExamAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExamAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deadlineAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scoredAt"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"convertedScore"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}},{"kind":"Field","name":{"kind":"Name","value":"examTitle"}},{"kind":"Field","name":{"kind":"Name","value":"mode"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]} as unknown as DocumentNode;
export type StartExamAttemptMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<StartExamAttemptMutation, StartExamAttemptMutationVariables>) => Promise<any>;

/**
 * __useStartExamAttemptMutation__
 *
 * To run a mutation, you first call `useStartExamAttemptMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartExamAttemptMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startExamAttemptMutation, { data, loading, error }] = useStartExamAttemptMutation({
 *   variables: {
 *      examId: // value for 'examId'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useStartExamAttemptMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartExamAttemptMutation, StartExamAttemptMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<StartExamAttemptMutation, StartExamAttemptMutationVariables>(StartExamAttemptDocument, options);
      }
export type StartExamAttemptMutationHookResult = ReturnType<typeof useStartExamAttemptMutation>;
export type StartExamAttemptMutationResult = ApolloReactCommon.MutationResult<StartExamAttemptMutation>;
export type StartExamAttemptMutationOptions = ApolloReactCommon.MutationHookOptions<StartExamAttemptMutation, StartExamAttemptMutationVariables>;
export const AttemptPaperDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AttemptPaper"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attemptPaper"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"attemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"examType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateVariant"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"durationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"passScore"}},{"kind":"Field","name":{"kind":"Name","value":"versionNumber"}},{"kind":"Field","name":{"kind":"Name","value":"sections"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"scoredByCriteria"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"instruction"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"questionSets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"instruction"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"questions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"questionType"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"difficultyLevel"}},{"kind":"Field","name":{"kind":"Name","value":"skillType"}},{"kind":"Field","name":{"kind":"Name","value":"questionCategory"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"numberFrom"}},{"kind":"Field","name":{"kind":"Name","value":"numberTo"}},{"kind":"Field","name":{"kind":"Name","value":"choiceLimit"}},{"kind":"Field","name":{"kind":"Name","value":"taskType"}},{"kind":"Field","name":{"kind":"Name","value":"options"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"setOptions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useAttemptPaperQuery__
 *
 * To run a query within a React component, call `useAttemptPaperQuery` and pass it any options that fit your needs.
 * When your component renders, `useAttemptPaperQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAttemptPaperQuery({
 *   variables: {
 *      attemptId: // value for 'attemptId'
 *   },
 * });
 */
export function useAttemptPaperQuery(baseOptions: ApolloReactHooks.QueryHookOptions<AttemptPaperQuery, AttemptPaperQueryVariables> & ({ variables: AttemptPaperQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AttemptPaperQuery, AttemptPaperQueryVariables>(AttemptPaperDocument, options);
      }
export function useAttemptPaperLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AttemptPaperQuery, AttemptPaperQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AttemptPaperQuery, AttemptPaperQueryVariables>(AttemptPaperDocument, options);
        }
export function useAttemptPaperSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AttemptPaperQuery, AttemptPaperQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AttemptPaperQuery, AttemptPaperQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAttemptPaperSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AttemptPaperQuery, AttemptPaperQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AttemptPaperQuery | undefined, AttemptPaperQueryVariables>;
export function useAttemptPaperSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AttemptPaperQuery, AttemptPaperQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AttemptPaperQuery, AttemptPaperQueryVariables>(AttemptPaperDocument, options as any);
        }
export type AttemptPaperQueryHookResult = ReturnType<typeof useAttemptPaperQuery>;
export type AttemptPaperLazyQueryHookResult = ReturnType<typeof useAttemptPaperLazyQuery>;
export type AttemptPaperSuspenseQueryHookResult = ReturnType<typeof useAttemptPaperSuspenseQuery>;
export type AttemptPaperQueryResult = ApolloReactCommon.QueryResult<AttemptPaperQuery, AttemptPaperQueryVariables>;
export const SubmitExamAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SubmitExamAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"answers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SubmitAnswerInput"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"submitExamAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"attemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}}},{"kind":"Argument","name":{"kind":"Name","value":"answers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"answers"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExamAttemptFields"}},{"kind":"Field","name":{"kind":"Name","value":"questions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AttemptReviewFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"sections"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AttemptSectionScoreFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExamAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExamAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deadlineAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scoredAt"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"convertedScore"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}},{"kind":"Field","name":{"kind":"Name","value":"examTitle"}},{"kind":"Field","name":{"kind":"Name","value":"mode"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AttemptReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AttemptQuestionReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionId"}},{"kind":"Field","name":{"kind":"Name","value":"selectedOptionIds"}},{"kind":"Field","name":{"kind":"Name","value":"correctOptionIds"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"awardedRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}},{"kind":"Field","name":{"kind":"Name","value":"options"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"optionId"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}},{"kind":"Field","name":{"kind":"Name","value":"textAnswer"}},{"kind":"Field","name":{"kind":"Name","value":"acceptedAnswers"}},{"kind":"Field","name":{"kind":"Name","value":"numberFrom"}},{"kind":"Field","name":{"kind":"Name","value":"numberTo"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AttemptSectionScoreFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AttemptSectionScore"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"band"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}}]}}]} as unknown as DocumentNode;
export type SubmitExamAttemptMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SubmitExamAttemptMutation, SubmitExamAttemptMutationVariables>) => Promise<any>;

/**
 * __useSubmitExamAttemptMutation__
 *
 * To run a mutation, you first call `useSubmitExamAttemptMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitExamAttemptMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitExamAttemptMutation, { data, loading, error }] = useSubmitExamAttemptMutation({
 *   variables: {
 *      attemptId: // value for 'attemptId'
 *      answers: // value for 'answers'
 *   },
 * });
 */
export function useSubmitExamAttemptMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SubmitExamAttemptMutation, SubmitExamAttemptMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SubmitExamAttemptMutation, SubmitExamAttemptMutationVariables>(SubmitExamAttemptDocument, options);
      }
export type SubmitExamAttemptMutationHookResult = ReturnType<typeof useSubmitExamAttemptMutation>;
export type SubmitExamAttemptMutationResult = ApolloReactCommon.MutationResult<SubmitExamAttemptMutation>;
export type SubmitExamAttemptMutationOptions = ApolloReactCommon.MutationHookOptions<SubmitExamAttemptMutation, SubmitExamAttemptMutationVariables>;
export const ExamAttemptResultDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ExamAttemptResult"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"examAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExamAttemptFields"}},{"kind":"Field","name":{"kind":"Name","value":"questions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AttemptReviewFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"sections"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AttemptSectionScoreFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExamAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExamAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deadlineAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scoredAt"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"convertedScore"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}},{"kind":"Field","name":{"kind":"Name","value":"examTitle"}},{"kind":"Field","name":{"kind":"Name","value":"mode"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AttemptReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AttemptQuestionReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionId"}},{"kind":"Field","name":{"kind":"Name","value":"selectedOptionIds"}},{"kind":"Field","name":{"kind":"Name","value":"correctOptionIds"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"awardedRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}},{"kind":"Field","name":{"kind":"Name","value":"options"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"optionId"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}},{"kind":"Field","name":{"kind":"Name","value":"textAnswer"}},{"kind":"Field","name":{"kind":"Name","value":"acceptedAnswers"}},{"kind":"Field","name":{"kind":"Name","value":"numberFrom"}},{"kind":"Field","name":{"kind":"Name","value":"numberTo"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AttemptSectionScoreFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AttemptSectionScore"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"band"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useExamAttemptResultQuery__
 *
 * To run a query within a React component, call `useExamAttemptResultQuery` and pass it any options that fit your needs.
 * When your component renders, `useExamAttemptResultQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useExamAttemptResultQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useExamAttemptResultQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ExamAttemptResultQuery, ExamAttemptResultQueryVariables> & ({ variables: ExamAttemptResultQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>(ExamAttemptResultDocument, options);
      }
export function useExamAttemptResultLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>(ExamAttemptResultDocument, options);
        }
export function useExamAttemptResultSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamAttemptResultSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamAttemptResultQuery | undefined, ExamAttemptResultQueryVariables>;
export function useExamAttemptResultSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>(ExamAttemptResultDocument, options as any);
        }
export type ExamAttemptResultQueryHookResult = ReturnType<typeof useExamAttemptResultQuery>;
export type ExamAttemptResultLazyQueryHookResult = ReturnType<typeof useExamAttemptResultLazyQuery>;
export type ExamAttemptResultSuspenseQueryHookResult = ReturnType<typeof useExamAttemptResultSuspenseQuery>;
export type ExamAttemptResultQueryResult = ApolloReactCommon.QueryResult<ExamAttemptResultQuery, ExamAttemptResultQueryVariables>;
export const ExamAttemptHistoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ExamAttemptHistory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"examAttempts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ExamAttemptFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ExamAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ExamAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deadlineAt"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scoredAt"}},{"kind":"Field","name":{"kind":"Name","value":"rawScore"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"convertedScore"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}},{"kind":"Field","name":{"kind":"Name","value":"examTitle"}},{"kind":"Field","name":{"kind":"Name","value":"mode"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useExamAttemptHistoryQuery__
 *
 * To run a query within a React component, call `useExamAttemptHistoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useExamAttemptHistoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useExamAttemptHistoryQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useExamAttemptHistoryQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>(ExamAttemptHistoryDocument, options);
      }
export function useExamAttemptHistoryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>(ExamAttemptHistoryDocument, options);
        }
export function useExamAttemptHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamAttemptHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamAttemptHistoryQuery | undefined, ExamAttemptHistoryQueryVariables>;
export function useExamAttemptHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>(ExamAttemptHistoryDocument, options as any);
        }
export type ExamAttemptHistoryQueryHookResult = ReturnType<typeof useExamAttemptHistoryQuery>;
export type ExamAttemptHistoryLazyQueryHookResult = ReturnType<typeof useExamAttemptHistoryLazyQuery>;
export type ExamAttemptHistorySuspenseQueryHookResult = ReturnType<typeof useExamAttemptHistorySuspenseQuery>;
export type ExamAttemptHistoryQueryResult = ApolloReactCommon.QueryResult<ExamAttemptHistoryQuery, ExamAttemptHistoryQueryVariables>;
export const HeartbeatExamAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"HeartbeatExamAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"heartbeatExamAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"attemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}}}]}]}}]} as unknown as DocumentNode;
export type HeartbeatExamAttemptMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<HeartbeatExamAttemptMutation, HeartbeatExamAttemptMutationVariables>) => Promise<any>;

/**
 * __useHeartbeatExamAttemptMutation__
 *
 * To run a mutation, you first call `useHeartbeatExamAttemptMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useHeartbeatExamAttemptMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [heartbeatExamAttemptMutation, { data, loading, error }] = useHeartbeatExamAttemptMutation({
 *   variables: {
 *      attemptId: // value for 'attemptId'
 *   },
 * });
 */
export function useHeartbeatExamAttemptMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<HeartbeatExamAttemptMutation, HeartbeatExamAttemptMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<HeartbeatExamAttemptMutation, HeartbeatExamAttemptMutationVariables>(HeartbeatExamAttemptDocument, options);
      }
export type HeartbeatExamAttemptMutationHookResult = ReturnType<typeof useHeartbeatExamAttemptMutation>;
export type HeartbeatExamAttemptMutationResult = ApolloReactCommon.MutationResult<HeartbeatExamAttemptMutation>;
export type HeartbeatExamAttemptMutationOptions = ApolloReactCommon.MutationHookOptions<HeartbeatExamAttemptMutation, HeartbeatExamAttemptMutationVariables>;
export const ExamLibraryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ExamLibrary"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"examType"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ExamType"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"certificateType"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"CertificateType"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"certificateVariant"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"CertificateVariant"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"targetLevel"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TargetLevel"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sortBy"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"ExamSortBy"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"exams"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"examType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"examType"}}},{"kind":"Argument","name":{"kind":"Name","value":"certificateType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"certificateType"}}},{"kind":"Argument","name":{"kind":"Name","value":"certificateVariant"},"value":{"kind":"Variable","name":{"kind":"Name","value":"certificateVariant"}}},{"kind":"Argument","name":{"kind":"Name","value":"targetLevel"},"value":{"kind":"Variable","name":{"kind":"Name","value":"targetLevel"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"sortBy"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sortBy"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"examType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateVariant"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"durationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"passScore"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"bestScorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"attemptStatus"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useExamLibraryQuery__
 *
 * To run a query within a React component, call `useExamLibraryQuery` and pass it any options that fit your needs.
 * When your component renders, `useExamLibraryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useExamLibraryQuery({
 *   variables: {
 *      examType: // value for 'examType'
 *      certificateType: // value for 'certificateType'
 *      certificateVariant: // value for 'certificateVariant'
 *      targetLevel: // value for 'targetLevel'
 *      title: // value for 'title'
 *      sortBy: // value for 'sortBy'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useExamLibraryQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<ExamLibraryQuery, ExamLibraryQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ExamLibraryQuery, ExamLibraryQueryVariables>(ExamLibraryDocument, options);
      }
export function useExamLibraryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ExamLibraryQuery, ExamLibraryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ExamLibraryQuery, ExamLibraryQueryVariables>(ExamLibraryDocument, options);
        }
export function useExamLibrarySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ExamLibraryQuery, ExamLibraryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamLibraryQuery, ExamLibraryQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamLibrarySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamLibraryQuery, ExamLibraryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamLibraryQuery | undefined, ExamLibraryQueryVariables>;
export function useExamLibrarySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamLibraryQuery, ExamLibraryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ExamLibraryQuery, ExamLibraryQueryVariables>(ExamLibraryDocument, options as any);
        }
export type ExamLibraryQueryHookResult = ReturnType<typeof useExamLibraryQuery>;
export type ExamLibraryLazyQueryHookResult = ReturnType<typeof useExamLibraryLazyQuery>;
export type ExamLibrarySuspenseQueryHookResult = ReturnType<typeof useExamLibrarySuspenseQuery>;
export type ExamLibraryQueryResult = ApolloReactCommon.QueryResult<ExamLibraryQuery, ExamLibraryQueryVariables>;
export const ExamDetailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ExamDetail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"exam"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"examType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateType"}},{"kind":"Field","name":{"kind":"Name","value":"certificateVariant"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"durationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"maxRawScore"}},{"kind":"Field","name":{"kind":"Name","value":"passScore"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"publishedAt"}},{"kind":"Field","name":{"kind":"Name","value":"bestScorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"attemptStatus"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useExamDetailQuery__
 *
 * To run a query within a React component, call `useExamDetailQuery` and pass it any options that fit your needs.
 * When your component renders, `useExamDetailQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useExamDetailQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useExamDetailQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ExamDetailQuery, ExamDetailQueryVariables> & ({ variables: ExamDetailQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ExamDetailQuery, ExamDetailQueryVariables>(ExamDetailDocument, options);
      }
export function useExamDetailLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ExamDetailQuery, ExamDetailQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ExamDetailQuery, ExamDetailQueryVariables>(ExamDetailDocument, options);
        }
export function useExamDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ExamDetailQuery, ExamDetailQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamDetailQuery, ExamDetailQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamDetailQuery, ExamDetailQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamDetailQuery | undefined, ExamDetailQueryVariables>;
export function useExamDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamDetailQuery, ExamDetailQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ExamDetailQuery, ExamDetailQueryVariables>(ExamDetailDocument, options as any);
        }
export type ExamDetailQueryHookResult = ReturnType<typeof useExamDetailQuery>;
export type ExamDetailLazyQueryHookResult = ReturnType<typeof useExamDetailLazyQuery>;
export type ExamDetailSuspenseQueryHookResult = ReturnType<typeof useExamDetailSuspenseQuery>;
export type ExamDetailQueryResult = ApolloReactCommon.QueryResult<ExamDetailQuery, ExamDetailQueryVariables>;
export const PlacementExamDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"PlacementExam"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"placementExam"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"durationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __usePlacementExamQuery__
 *
 * To run a query within a React component, call `usePlacementExamQuery` and pass it any options that fit your needs.
 * When your component renders, `usePlacementExamQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePlacementExamQuery({
 *   variables: {
 *   },
 * });
 */
export function usePlacementExamQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<PlacementExamQuery, PlacementExamQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<PlacementExamQuery, PlacementExamQueryVariables>(PlacementExamDocument, options);
      }
export function usePlacementExamLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<PlacementExamQuery, PlacementExamQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<PlacementExamQuery, PlacementExamQueryVariables>(PlacementExamDocument, options);
        }
export function usePlacementExamSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<PlacementExamQuery, PlacementExamQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PlacementExamQuery, PlacementExamQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function usePlacementExamSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PlacementExamQuery, PlacementExamQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PlacementExamQuery | undefined, PlacementExamQueryVariables>;
export function usePlacementExamSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PlacementExamQuery, PlacementExamQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<PlacementExamQuery, PlacementExamQueryVariables>(PlacementExamDocument, options as any);
        }
export type PlacementExamQueryHookResult = ReturnType<typeof usePlacementExamQuery>;
export type PlacementExamLazyQueryHookResult = ReturnType<typeof usePlacementExamLazyQuery>;
export type PlacementExamSuspenseQueryHookResult = ReturnType<typeof usePlacementExamSuspenseQuery>;
export type PlacementExamQueryResult = ApolloReactCommon.QueryResult<PlacementExamQuery, PlacementExamQueryVariables>;
export const ExamOutlineDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ExamOutline"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"examId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"examOutline"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"examId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"examId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"sections"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sectionType"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}}]}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useExamOutlineQuery__
 *
 * To run a query within a React component, call `useExamOutlineQuery` and pass it any options that fit your needs.
 * When your component renders, `useExamOutlineQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useExamOutlineQuery({
 *   variables: {
 *      examId: // value for 'examId'
 *   },
 * });
 */
export function useExamOutlineQuery(baseOptions: ApolloReactHooks.QueryHookOptions<ExamOutlineQuery, ExamOutlineQueryVariables> & ({ variables: ExamOutlineQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<ExamOutlineQuery, ExamOutlineQueryVariables>(ExamOutlineDocument, options);
      }
export function useExamOutlineLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<ExamOutlineQuery, ExamOutlineQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<ExamOutlineQuery, ExamOutlineQueryVariables>(ExamOutlineDocument, options);
        }
export function useExamOutlineSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<ExamOutlineQuery, ExamOutlineQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamOutlineQuery, ExamOutlineQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamOutlineSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamOutlineQuery, ExamOutlineQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<ExamOutlineQuery | undefined, ExamOutlineQueryVariables>;
export function useExamOutlineSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<ExamOutlineQuery, ExamOutlineQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<ExamOutlineQuery, ExamOutlineQueryVariables>(ExamOutlineDocument, options as any);
        }
export type ExamOutlineQueryHookResult = ReturnType<typeof useExamOutlineQuery>;
export type ExamOutlineLazyQueryHookResult = ReturnType<typeof useExamOutlineLazyQuery>;
export type ExamOutlineSuspenseQueryHookResult = ReturnType<typeof useExamOutlineSuspenseQuery>;
export type ExamOutlineQueryResult = ApolloReactCommon.QueryResult<ExamOutlineQuery, ExamOutlineQueryVariables>;
export const FlashcardSetsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FlashcardSets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"scope"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"FlashcardSetScope"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"topic"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sortBy"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"flashcardCatalogueInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"topics"}},{"kind":"Field","name":{"kind":"Name","value":"totalDueCount"}}]}},{"kind":"Field","name":{"kind":"Name","value":"flashcardSets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"scope"},"value":{"kind":"Variable","name":{"kind":"Name","value":"scope"}}},{"kind":"Argument","name":{"kind":"Name","value":"topic"},"value":{"kind":"Variable","name":{"kind":"Name","value":"topic"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"sortBy"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sortBy"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FlashcardSetFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FlashcardSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FlashcardSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"cardCount"}},{"kind":"Field","name":{"kind":"Name","value":"dueCount"}},{"kind":"Field","name":{"kind":"Name","value":"masteredCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastStudiedAt"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"owner"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useFlashcardSetsQuery__
 *
 * To run a query within a React component, call `useFlashcardSetsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFlashcardSetsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFlashcardSetsQuery({
 *   variables: {
 *      scope: // value for 'scope'
 *      topic: // value for 'topic'
 *      title: // value for 'title'
 *      sortBy: // value for 'sortBy'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useFlashcardSetsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<FlashcardSetsQuery, FlashcardSetsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<FlashcardSetsQuery, FlashcardSetsQueryVariables>(FlashcardSetsDocument, options);
      }
export function useFlashcardSetsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<FlashcardSetsQuery, FlashcardSetsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<FlashcardSetsQuery, FlashcardSetsQueryVariables>(FlashcardSetsDocument, options);
        }
export function useFlashcardSetsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetsQuery, FlashcardSetsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardSetsQuery, FlashcardSetsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardSetsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetsQuery, FlashcardSetsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardSetsQuery | undefined, FlashcardSetsQueryVariables>;
export function useFlashcardSetsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetsQuery, FlashcardSetsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<FlashcardSetsQuery, FlashcardSetsQueryVariables>(FlashcardSetsDocument, options as any);
        }
export type FlashcardSetsQueryHookResult = ReturnType<typeof useFlashcardSetsQuery>;
export type FlashcardSetsLazyQueryHookResult = ReturnType<typeof useFlashcardSetsLazyQuery>;
export type FlashcardSetsSuspenseQueryHookResult = ReturnType<typeof useFlashcardSetsSuspenseQuery>;
export type FlashcardSetsQueryResult = ApolloReactCommon.QueryResult<FlashcardSetsQuery, FlashcardSetsQueryVariables>;
export const FlashcardSetSummaryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FlashcardSetSummary"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"flashcardSetSummary"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FlashcardSetFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FlashcardSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FlashcardSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"cardCount"}},{"kind":"Field","name":{"kind":"Name","value":"dueCount"}},{"kind":"Field","name":{"kind":"Name","value":"masteredCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastStudiedAt"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"owner"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useFlashcardSetSummaryQuery__
 *
 * To run a query within a React component, call `useFlashcardSetSummaryQuery` and pass it any options that fit your needs.
 * When your component renders, `useFlashcardSetSummaryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFlashcardSetSummaryQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useFlashcardSetSummaryQuery(baseOptions: ApolloReactHooks.QueryHookOptions<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables> & ({ variables: FlashcardSetSummaryQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>(FlashcardSetSummaryDocument, options);
      }
export function useFlashcardSetSummaryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>(FlashcardSetSummaryDocument, options);
        }
export function useFlashcardSetSummarySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardSetSummarySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardSetSummaryQuery | undefined, FlashcardSetSummaryQueryVariables>;
export function useFlashcardSetSummarySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>(FlashcardSetSummaryDocument, options as any);
        }
export type FlashcardSetSummaryQueryHookResult = ReturnType<typeof useFlashcardSetSummaryQuery>;
export type FlashcardSetSummaryLazyQueryHookResult = ReturnType<typeof useFlashcardSetSummaryLazyQuery>;
export type FlashcardSetSummarySuspenseQueryHookResult = ReturnType<typeof useFlashcardSetSummarySuspenseQuery>;
export type FlashcardSetSummaryQueryResult = ApolloReactCommon.QueryResult<FlashcardSetSummaryQuery, FlashcardSetSummaryQueryVariables>;
export const FlashcardSetDetailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FlashcardSetDetail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"flashcardSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"set"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FlashcardSetFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"cards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FlashcardFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FlashcardSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FlashcardSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"cardCount"}},{"kind":"Field","name":{"kind":"Name","value":"dueCount"}},{"kind":"Field","name":{"kind":"Name","value":"masteredCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastStudiedAt"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"canEdit"}},{"kind":"Field","name":{"kind":"Name","value":"owner"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Flashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"senseLabel"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUk"}},{"kind":"Field","name":{"kind":"Name","value":"audioUsUrl"}},{"kind":"Field","name":{"kind":"Name","value":"audioUkUrl"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}},{"kind":"Field","name":{"kind":"Name","value":"cefrLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"dueAt"}},{"kind":"Field","name":{"kind":"Name","value":"lapseCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useFlashcardSetDetailQuery__
 *
 * To run a query within a React component, call `useFlashcardSetDetailQuery` and pass it any options that fit your needs.
 * When your component renders, `useFlashcardSetDetailQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFlashcardSetDetailQuery({
 *   variables: {
 *      id: // value for 'id'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useFlashcardSetDetailQuery(baseOptions: ApolloReactHooks.QueryHookOptions<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables> & ({ variables: FlashcardSetDetailQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>(FlashcardSetDetailDocument, options);
      }
export function useFlashcardSetDetailLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>(FlashcardSetDetailDocument, options);
        }
export function useFlashcardSetDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardSetDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardSetDetailQuery | undefined, FlashcardSetDetailQueryVariables>;
export function useFlashcardSetDetailSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>(FlashcardSetDetailDocument, options as any);
        }
export type FlashcardSetDetailQueryHookResult = ReturnType<typeof useFlashcardSetDetailQuery>;
export type FlashcardSetDetailLazyQueryHookResult = ReturnType<typeof useFlashcardSetDetailLazyQuery>;
export type FlashcardSetDetailSuspenseQueryHookResult = ReturnType<typeof useFlashcardSetDetailSuspenseQuery>;
export type FlashcardSetDetailQueryResult = ApolloReactCommon.QueryResult<FlashcardSetDetailQuery, FlashcardSetDetailQueryVariables>;
export const FlashcardStudyQueueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FlashcardStudyQueue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"setId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"flashcardStudyQueue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"setId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"setId"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FlashcardFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Flashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"senseLabel"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUk"}},{"kind":"Field","name":{"kind":"Name","value":"audioUsUrl"}},{"kind":"Field","name":{"kind":"Name","value":"audioUkUrl"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}},{"kind":"Field","name":{"kind":"Name","value":"cefrLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"dueAt"}},{"kind":"Field","name":{"kind":"Name","value":"lapseCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useFlashcardStudyQueueQuery__
 *
 * To run a query within a React component, call `useFlashcardStudyQueueQuery` and pass it any options that fit your needs.
 * When your component renders, `useFlashcardStudyQueueQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFlashcardStudyQueueQuery({
 *   variables: {
 *      setId: // value for 'setId'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useFlashcardStudyQueueQuery(baseOptions: ApolloReactHooks.QueryHookOptions<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables> & ({ variables: FlashcardStudyQueueQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>(FlashcardStudyQueueDocument, options);
      }
export function useFlashcardStudyQueueLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>(FlashcardStudyQueueDocument, options);
        }
export function useFlashcardStudyQueueSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardStudyQueueSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardStudyQueueQuery | undefined, FlashcardStudyQueueQueryVariables>;
export function useFlashcardStudyQueueSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>(FlashcardStudyQueueDocument, options as any);
        }
export type FlashcardStudyQueueQueryHookResult = ReturnType<typeof useFlashcardStudyQueueQuery>;
export type FlashcardStudyQueueLazyQueryHookResult = ReturnType<typeof useFlashcardStudyQueueLazyQuery>;
export type FlashcardStudyQueueSuspenseQueryHookResult = ReturnType<typeof useFlashcardStudyQueueSuspenseQuery>;
export type FlashcardStudyQueueQueryResult = ApolloReactCommon.QueryResult<FlashcardStudyQueueQuery, FlashcardStudyQueueQueryVariables>;
export const RateFlashcardDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RateFlashcard"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"flashcardId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"rating"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ReviewRating"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"timeSpentSeconds"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"rateFlashcard"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"flashcardId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"flashcardId"}}},{"kind":"Argument","name":{"kind":"Name","value":"rating"},"value":{"kind":"Variable","name":{"kind":"Name","value":"rating"}}},{"kind":"Argument","name":{"kind":"Name","value":"timeSpentSeconds"},"value":{"kind":"Variable","name":{"kind":"Name","value":"timeSpentSeconds"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"flashcardId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"repetitions"}},{"kind":"Field","name":{"kind":"Name","value":"intervalDays"}},{"kind":"Field","name":{"kind":"Name","value":"dueAt"}},{"kind":"Field","name":{"kind":"Name","value":"lapseCount"}},{"kind":"Field","name":{"kind":"Name","value":"xpAwarded"}}]}}]}}]} as unknown as DocumentNode;
export type RateFlashcardMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RateFlashcardMutation, RateFlashcardMutationVariables>) => Promise<any>;

/**
 * __useRateFlashcardMutation__
 *
 * To run a mutation, you first call `useRateFlashcardMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRateFlashcardMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [rateFlashcardMutation, { data, loading, error }] = useRateFlashcardMutation({
 *   variables: {
 *      flashcardId: // value for 'flashcardId'
 *      rating: // value for 'rating'
 *      timeSpentSeconds: // value for 'timeSpentSeconds'
 *   },
 * });
 */
export function useRateFlashcardMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RateFlashcardMutation, RateFlashcardMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RateFlashcardMutation, RateFlashcardMutationVariables>(RateFlashcardDocument, options);
      }
export type RateFlashcardMutationHookResult = ReturnType<typeof useRateFlashcardMutation>;
export type RateFlashcardMutationResult = ApolloReactCommon.MutationResult<RateFlashcardMutation>;
export type RateFlashcardMutationOptions = ApolloReactCommon.MutationHookOptions<RateFlashcardMutation, RateFlashcardMutationVariables>;
export const FlashcardStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FlashcardStats"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"periodDays"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"flashcardStats"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"periodDays"},"value":{"kind":"Variable","name":{"kind":"Name","value":"periodDays"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"periodDays"}},{"kind":"Field","name":{"kind":"Name","value":"cardsStudied"}},{"kind":"Field","name":{"kind":"Name","value":"retentionPercent"}},{"kind":"Field","name":{"kind":"Name","value":"studySeconds"}},{"kind":"Field","name":{"kind":"Name","value":"streakDays"}},{"kind":"Field","name":{"kind":"Name","value":"activity"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"day"}},{"kind":"Field","name":{"kind":"Name","value":"cardCount"}}]}},{"kind":"Field","name":{"kind":"Name","value":"difficultCards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"flashcardId"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"setName"}},{"kind":"Field","name":{"kind":"Name","value":"lapseCount"}},{"kind":"Field","name":{"kind":"Name","value":"lastReviewed"}}]}},{"kind":"Field","name":{"kind":"Name","value":"history"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"day"}},{"kind":"Field","name":{"kind":"Name","value":"setId"}},{"kind":"Field","name":{"kind":"Name","value":"setName"}},{"kind":"Field","name":{"kind":"Name","value":"cardCount"}},{"kind":"Field","name":{"kind":"Name","value":"recallPercent"}},{"kind":"Field","name":{"kind":"Name","value":"studySeconds"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useFlashcardStatsQuery__
 *
 * To run a query within a React component, call `useFlashcardStatsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFlashcardStatsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFlashcardStatsQuery({
 *   variables: {
 *      periodDays: // value for 'periodDays'
 *   },
 * });
 */
export function useFlashcardStatsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<FlashcardStatsQuery, FlashcardStatsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<FlashcardStatsQuery, FlashcardStatsQueryVariables>(FlashcardStatsDocument, options);
      }
export function useFlashcardStatsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<FlashcardStatsQuery, FlashcardStatsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<FlashcardStatsQuery, FlashcardStatsQueryVariables>(FlashcardStatsDocument, options);
        }
export function useFlashcardStatsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<FlashcardStatsQuery, FlashcardStatsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardStatsQuery, FlashcardStatsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardStatsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardStatsQuery, FlashcardStatsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardStatsQuery | undefined, FlashcardStatsQueryVariables>;
export function useFlashcardStatsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardStatsQuery, FlashcardStatsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<FlashcardStatsQuery, FlashcardStatsQueryVariables>(FlashcardStatsDocument, options as any);
        }
export type FlashcardStatsQueryHookResult = ReturnType<typeof useFlashcardStatsQuery>;
export type FlashcardStatsLazyQueryHookResult = ReturnType<typeof useFlashcardStatsLazyQuery>;
export type FlashcardStatsSuspenseQueryHookResult = ReturnType<typeof useFlashcardStatsSuspenseQuery>;
export type FlashcardStatsQueryResult = ApolloReactCommon.QueryResult<FlashcardStatsQuery, FlashcardStatsQueryVariables>;
export const MyFlashcardSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MyFlashcardSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"myFlashcardSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardSetFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcardSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"sharedWith"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"cards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardFields"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useMyFlashcardSetQuery__
 *
 * To run a query within a React component, call `useMyFlashcardSetQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyFlashcardSetQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyFlashcardSetQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useMyFlashcardSetQuery(baseOptions: ApolloReactHooks.QueryHookOptions<MyFlashcardSetQuery, MyFlashcardSetQueryVariables> & ({ variables: MyFlashcardSetQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>(MyFlashcardSetDocument, options);
      }
export function useMyFlashcardSetLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>(MyFlashcardSetDocument, options);
        }
export function useMyFlashcardSetSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useMyFlashcardSetSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyFlashcardSetQuery | undefined, MyFlashcardSetQueryVariables>;
export function useMyFlashcardSetSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>(MyFlashcardSetDocument, options as any);
        }
export type MyFlashcardSetQueryHookResult = ReturnType<typeof useMyFlashcardSetQuery>;
export type MyFlashcardSetLazyQueryHookResult = ReturnType<typeof useMyFlashcardSetLazyQuery>;
export type MyFlashcardSetSuspenseQueryHookResult = ReturnType<typeof useMyFlashcardSetSuspenseQuery>;
export type MyFlashcardSetQueryResult = ApolloReactCommon.QueryResult<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>;
export const CreateMyFlashcardSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateMyFlashcardSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SavePersonalFlashcardSetInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createMyFlashcardSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardSetFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcardSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"sharedWith"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"cards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardFields"}}]}}]}}]} as unknown as DocumentNode;
export type CreateMyFlashcardSetMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CreateMyFlashcardSetMutation, CreateMyFlashcardSetMutationVariables>) => Promise<any>;

/**
 * __useCreateMyFlashcardSetMutation__
 *
 * To run a mutation, you first call `useCreateMyFlashcardSetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateMyFlashcardSetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createMyFlashcardSetMutation, { data, loading, error }] = useCreateMyFlashcardSetMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateMyFlashcardSetMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateMyFlashcardSetMutation, CreateMyFlashcardSetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateMyFlashcardSetMutation, CreateMyFlashcardSetMutationVariables>(CreateMyFlashcardSetDocument, options);
      }
export type CreateMyFlashcardSetMutationHookResult = ReturnType<typeof useCreateMyFlashcardSetMutation>;
export type CreateMyFlashcardSetMutationResult = ApolloReactCommon.MutationResult<CreateMyFlashcardSetMutation>;
export type CreateMyFlashcardSetMutationOptions = ApolloReactCommon.MutationHookOptions<CreateMyFlashcardSetMutation, CreateMyFlashcardSetMutationVariables>;
export const UpdateMyFlashcardSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateMyFlashcardSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SavePersonalFlashcardSetInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateMyFlashcardSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardSetFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcardSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"version"}},{"kind":"Field","name":{"kind":"Name","value":"sharedWith"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"cards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardFields"}}]}}]}}]} as unknown as DocumentNode;
export type UpdateMyFlashcardSetMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UpdateMyFlashcardSetMutation, UpdateMyFlashcardSetMutationVariables>) => Promise<any>;

/**
 * __useUpdateMyFlashcardSetMutation__
 *
 * To run a mutation, you first call `useUpdateMyFlashcardSetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateMyFlashcardSetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateMyFlashcardSetMutation, { data, loading, error }] = useUpdateMyFlashcardSetMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateMyFlashcardSetMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateMyFlashcardSetMutation, UpdateMyFlashcardSetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateMyFlashcardSetMutation, UpdateMyFlashcardSetMutationVariables>(UpdateMyFlashcardSetDocument, options);
      }
export type UpdateMyFlashcardSetMutationHookResult = ReturnType<typeof useUpdateMyFlashcardSetMutation>;
export type UpdateMyFlashcardSetMutationResult = ApolloReactCommon.MutationResult<UpdateMyFlashcardSetMutation>;
export type UpdateMyFlashcardSetMutationOptions = ApolloReactCommon.MutationHookOptions<UpdateMyFlashcardSetMutation, UpdateMyFlashcardSetMutationVariables>;
export const DeleteMyFlashcardSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteMyFlashcardSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteMyFlashcardSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode;
export type DeleteMyFlashcardSetMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<DeleteMyFlashcardSetMutation, DeleteMyFlashcardSetMutationVariables>) => Promise<any>;

/**
 * __useDeleteMyFlashcardSetMutation__
 *
 * To run a mutation, you first call `useDeleteMyFlashcardSetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteMyFlashcardSetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteMyFlashcardSetMutation, { data, loading, error }] = useDeleteMyFlashcardSetMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteMyFlashcardSetMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteMyFlashcardSetMutation, DeleteMyFlashcardSetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteMyFlashcardSetMutation, DeleteMyFlashcardSetMutationVariables>(DeleteMyFlashcardSetDocument, options);
      }
export type DeleteMyFlashcardSetMutationHookResult = ReturnType<typeof useDeleteMyFlashcardSetMutation>;
export type DeleteMyFlashcardSetMutationResult = ApolloReactCommon.MutationResult<DeleteMyFlashcardSetMutation>;
export type DeleteMyFlashcardSetMutationOptions = ApolloReactCommon.MutationHookOptions<DeleteMyFlashcardSetMutation, DeleteMyFlashcardSetMutationVariables>;
export const AddMyFlashcardDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddMyFlashcard"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"setId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcardInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addMyFlashcard"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"setId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"setId"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}}]}}]} as unknown as DocumentNode;
export type AddMyFlashcardMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<AddMyFlashcardMutation, AddMyFlashcardMutationVariables>) => Promise<any>;

/**
 * __useAddMyFlashcardMutation__
 *
 * To run a mutation, you first call `useAddMyFlashcardMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddMyFlashcardMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addMyFlashcardMutation, { data, loading, error }] = useAddMyFlashcardMutation({
 *   variables: {
 *      setId: // value for 'setId'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useAddMyFlashcardMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AddMyFlashcardMutation, AddMyFlashcardMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AddMyFlashcardMutation, AddMyFlashcardMutationVariables>(AddMyFlashcardDocument, options);
      }
export type AddMyFlashcardMutationHookResult = ReturnType<typeof useAddMyFlashcardMutation>;
export type AddMyFlashcardMutationResult = ApolloReactCommon.MutationResult<AddMyFlashcardMutation>;
export type AddMyFlashcardMutationOptions = ApolloReactCommon.MutationHookOptions<AddMyFlashcardMutation, AddMyFlashcardMutationVariables>;
export const UpdateMyFlashcardDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateMyFlashcard"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"setId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"cardId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcardInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateMyFlashcard"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"setId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"setId"}}},{"kind":"Argument","name":{"kind":"Name","value":"cardId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"cardId"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PersonalFlashcardFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PersonalFlashcardFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PersonalFlashcard"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"lemma"}},{"kind":"Field","name":{"kind":"Name","value":"definitionVi"}},{"kind":"Field","name":{"kind":"Name","value":"partOfSpeech"}},{"kind":"Field","name":{"kind":"Name","value":"ipaUs"}},{"kind":"Field","name":{"kind":"Name","value":"definitionEn"}},{"kind":"Field","name":{"kind":"Name","value":"exampleSentence"}},{"kind":"Field","name":{"kind":"Name","value":"exampleTranslationVi"}},{"kind":"Field","name":{"kind":"Name","value":"mnemonicTipVi"}}]}}]} as unknown as DocumentNode;
export type UpdateMyFlashcardMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UpdateMyFlashcardMutation, UpdateMyFlashcardMutationVariables>) => Promise<any>;

/**
 * __useUpdateMyFlashcardMutation__
 *
 * To run a mutation, you first call `useUpdateMyFlashcardMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateMyFlashcardMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateMyFlashcardMutation, { data, loading, error }] = useUpdateMyFlashcardMutation({
 *   variables: {
 *      setId: // value for 'setId'
 *      cardId: // value for 'cardId'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateMyFlashcardMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateMyFlashcardMutation, UpdateMyFlashcardMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateMyFlashcardMutation, UpdateMyFlashcardMutationVariables>(UpdateMyFlashcardDocument, options);
      }
export type UpdateMyFlashcardMutationHookResult = ReturnType<typeof useUpdateMyFlashcardMutation>;
export type UpdateMyFlashcardMutationResult = ApolloReactCommon.MutationResult<UpdateMyFlashcardMutation>;
export type UpdateMyFlashcardMutationOptions = ApolloReactCommon.MutationHookOptions<UpdateMyFlashcardMutation, UpdateMyFlashcardMutationVariables>;
export const DeleteMyFlashcardDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteMyFlashcard"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"setId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"cardId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteMyFlashcard"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"setId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"setId"}}},{"kind":"Argument","name":{"kind":"Name","value":"cardId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"cardId"}}}]}]}}]} as unknown as DocumentNode;
export type DeleteMyFlashcardMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<DeleteMyFlashcardMutation, DeleteMyFlashcardMutationVariables>) => Promise<any>;

/**
 * __useDeleteMyFlashcardMutation__
 *
 * To run a mutation, you first call `useDeleteMyFlashcardMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteMyFlashcardMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteMyFlashcardMutation, { data, loading, error }] = useDeleteMyFlashcardMutation({
 *   variables: {
 *      setId: // value for 'setId'
 *      cardId: // value for 'cardId'
 *   },
 * });
 */
export function useDeleteMyFlashcardMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteMyFlashcardMutation, DeleteMyFlashcardMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteMyFlashcardMutation, DeleteMyFlashcardMutationVariables>(DeleteMyFlashcardDocument, options);
      }
export type DeleteMyFlashcardMutationHookResult = ReturnType<typeof useDeleteMyFlashcardMutation>;
export type DeleteMyFlashcardMutationResult = ApolloReactCommon.MutationResult<DeleteMyFlashcardMutation>;
export type DeleteMyFlashcardMutationOptions = ApolloReactCommon.MutationHookOptions<DeleteMyFlashcardMutation, DeleteMyFlashcardMutationVariables>;
export const FlashcardTopicsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FlashcardTopics"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"flashcardCatalogueInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"topics"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useFlashcardTopicsQuery__
 *
 * To run a query within a React component, call `useFlashcardTopicsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFlashcardTopicsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFlashcardTopicsQuery({
 *   variables: {
 *   },
 * });
 */
export function useFlashcardTopicsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>(FlashcardTopicsDocument, options);
      }
export function useFlashcardTopicsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>(FlashcardTopicsDocument, options);
        }
export function useFlashcardTopicsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardTopicsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FlashcardTopicsQuery | undefined, FlashcardTopicsQueryVariables>;
export function useFlashcardTopicsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>(FlashcardTopicsDocument, options as any);
        }
export type FlashcardTopicsQueryHookResult = ReturnType<typeof useFlashcardTopicsQuery>;
export type FlashcardTopicsLazyQueryHookResult = ReturnType<typeof useFlashcardTopicsLazyQuery>;
export type FlashcardTopicsSuspenseQueryHookResult = ReturnType<typeof useFlashcardTopicsSuspenseQuery>;
export type FlashcardTopicsQueryResult = ApolloReactCommon.QueryResult<FlashcardTopicsQuery, FlashcardTopicsQueryVariables>;
export const BlockedUsersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"BlockedUsers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"blockedUsers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"blockedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useBlockedUsersQuery__
 *
 * To run a query within a React component, call `useBlockedUsersQuery` and pass it any options that fit your needs.
 * When your component renders, `useBlockedUsersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBlockedUsersQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useBlockedUsersQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<BlockedUsersQuery, BlockedUsersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<BlockedUsersQuery, BlockedUsersQueryVariables>(BlockedUsersDocument, options);
      }
export function useBlockedUsersLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<BlockedUsersQuery, BlockedUsersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<BlockedUsersQuery, BlockedUsersQueryVariables>(BlockedUsersDocument, options);
        }
export function useBlockedUsersSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<BlockedUsersQuery, BlockedUsersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlockedUsersQuery, BlockedUsersQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlockedUsersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlockedUsersQuery, BlockedUsersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<BlockedUsersQuery | undefined, BlockedUsersQueryVariables>;
export function useBlockedUsersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<BlockedUsersQuery, BlockedUsersQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<BlockedUsersQuery, BlockedUsersQueryVariables>(BlockedUsersDocument, options as any);
        }
export type BlockedUsersQueryHookResult = ReturnType<typeof useBlockedUsersQuery>;
export type BlockedUsersLazyQueryHookResult = ReturnType<typeof useBlockedUsersLazyQuery>;
export type BlockedUsersSuspenseQueryHookResult = ReturnType<typeof useBlockedUsersSuspenseQuery>;
export type BlockedUsersQueryResult = ApolloReactCommon.QueryResult<BlockedUsersQuery, BlockedUsersQueryVariables>;
export const SendFriendRequestDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendFriendRequest"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"addresseeId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendFriendRequest"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"addresseeId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"addresseeId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FriendRequestOutcomeFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FriendRequestOutcomeFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FriendRequestOutcome"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"requestedAt"}},{"kind":"Field","name":{"kind":"Name","value":"acceptedAt"}}]}}]} as unknown as DocumentNode;
export type SendFriendRequestMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SendFriendRequestMutation, SendFriendRequestMutationVariables>) => Promise<any>;

/**
 * __useSendFriendRequestMutation__
 *
 * To run a mutation, you first call `useSendFriendRequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSendFriendRequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [sendFriendRequestMutation, { data, loading, error }] = useSendFriendRequestMutation({
 *   variables: {
 *      addresseeId: // value for 'addresseeId'
 *   },
 * });
 */
export function useSendFriendRequestMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SendFriendRequestMutation, SendFriendRequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SendFriendRequestMutation, SendFriendRequestMutationVariables>(SendFriendRequestDocument, options);
      }
export type SendFriendRequestMutationHookResult = ReturnType<typeof useSendFriendRequestMutation>;
export type SendFriendRequestMutationResult = ApolloReactCommon.MutationResult<SendFriendRequestMutation>;
export type SendFriendRequestMutationOptions = ApolloReactCommon.MutationHookOptions<SendFriendRequestMutation, SendFriendRequestMutationVariables>;
export const AcceptFriendRequestDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AcceptFriendRequest"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"requestId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"acceptFriendRequest"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"requestId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"requestId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FriendRequestOutcomeFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FriendRequestOutcomeFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FriendRequestOutcome"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"requestedAt"}},{"kind":"Field","name":{"kind":"Name","value":"acceptedAt"}}]}}]} as unknown as DocumentNode;
export type AcceptFriendRequestMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<AcceptFriendRequestMutation, AcceptFriendRequestMutationVariables>) => Promise<any>;

/**
 * __useAcceptFriendRequestMutation__
 *
 * To run a mutation, you first call `useAcceptFriendRequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAcceptFriendRequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [acceptFriendRequestMutation, { data, loading, error }] = useAcceptFriendRequestMutation({
 *   variables: {
 *      requestId: // value for 'requestId'
 *   },
 * });
 */
export function useAcceptFriendRequestMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AcceptFriendRequestMutation, AcceptFriendRequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AcceptFriendRequestMutation, AcceptFriendRequestMutationVariables>(AcceptFriendRequestDocument, options);
      }
export type AcceptFriendRequestMutationHookResult = ReturnType<typeof useAcceptFriendRequestMutation>;
export type AcceptFriendRequestMutationResult = ApolloReactCommon.MutationResult<AcceptFriendRequestMutation>;
export type AcceptFriendRequestMutationOptions = ApolloReactCommon.MutationHookOptions<AcceptFriendRequestMutation, AcceptFriendRequestMutationVariables>;
export const WithdrawFriendRequestDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"WithdrawFriendRequest"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"requestId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"withdrawFriendRequest"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"requestId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"requestId"}}}]}]}}]} as unknown as DocumentNode;
export type WithdrawFriendRequestMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<WithdrawFriendRequestMutation, WithdrawFriendRequestMutationVariables>) => Promise<any>;

/**
 * __useWithdrawFriendRequestMutation__
 *
 * To run a mutation, you first call `useWithdrawFriendRequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useWithdrawFriendRequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [withdrawFriendRequestMutation, { data, loading, error }] = useWithdrawFriendRequestMutation({
 *   variables: {
 *      requestId: // value for 'requestId'
 *   },
 * });
 */
export function useWithdrawFriendRequestMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<WithdrawFriendRequestMutation, WithdrawFriendRequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<WithdrawFriendRequestMutation, WithdrawFriendRequestMutationVariables>(WithdrawFriendRequestDocument, options);
      }
export type WithdrawFriendRequestMutationHookResult = ReturnType<typeof useWithdrawFriendRequestMutation>;
export type WithdrawFriendRequestMutationResult = ApolloReactCommon.MutationResult<WithdrawFriendRequestMutation>;
export type WithdrawFriendRequestMutationOptions = ApolloReactCommon.MutationHookOptions<WithdrawFriendRequestMutation, WithdrawFriendRequestMutationVariables>;
export const UnfriendDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Unfriend"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unfriend"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}]}]}}]} as unknown as DocumentNode;
export type UnfriendMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UnfriendMutation, UnfriendMutationVariables>) => Promise<any>;

/**
 * __useUnfriendMutation__
 *
 * To run a mutation, you first call `useUnfriendMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnfriendMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unfriendMutation, { data, loading, error }] = useUnfriendMutation({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useUnfriendMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UnfriendMutation, UnfriendMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UnfriendMutation, UnfriendMutationVariables>(UnfriendDocument, options);
      }
export type UnfriendMutationHookResult = ReturnType<typeof useUnfriendMutation>;
export type UnfriendMutationResult = ApolloReactCommon.MutationResult<UnfriendMutation>;
export type UnfriendMutationOptions = ApolloReactCommon.MutationHookOptions<UnfriendMutation, UnfriendMutationVariables>;
export const BlockUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"BlockUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"blockUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}]}]}}]} as unknown as DocumentNode;
export type BlockUserMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<BlockUserMutation, BlockUserMutationVariables>) => Promise<any>;

/**
 * __useBlockUserMutation__
 *
 * To run a mutation, you first call `useBlockUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useBlockUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [blockUserMutation, { data, loading, error }] = useBlockUserMutation({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useBlockUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<BlockUserMutation, BlockUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<BlockUserMutation, BlockUserMutationVariables>(BlockUserDocument, options);
      }
export type BlockUserMutationHookResult = ReturnType<typeof useBlockUserMutation>;
export type BlockUserMutationResult = ApolloReactCommon.MutationResult<BlockUserMutation>;
export type BlockUserMutationOptions = ApolloReactCommon.MutationHookOptions<BlockUserMutation, BlockUserMutationVariables>;
export const UnblockUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UnblockUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unblockUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}]}]}}]} as unknown as DocumentNode;
export type UnblockUserMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<UnblockUserMutation, UnblockUserMutationVariables>) => Promise<any>;

/**
 * __useUnblockUserMutation__
 *
 * To run a mutation, you first call `useUnblockUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnblockUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unblockUserMutation, { data, loading, error }] = useUnblockUserMutation({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useUnblockUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UnblockUserMutation, UnblockUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UnblockUserMutation, UnblockUserMutationVariables>(UnblockUserDocument, options);
      }
export type UnblockUserMutationHookResult = ReturnType<typeof useUnblockUserMutation>;
export type UnblockUserMutationResult = ApolloReactCommon.MutationResult<UnblockUserMutation>;
export type UnblockUserMutationOptions = ApolloReactCommon.MutationHookOptions<UnblockUserMutation, UnblockUserMutationVariables>;
export const IncomingFriendRequestsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"IncomingFriendRequests"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"incomingFriendRequests"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FriendRequestFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FriendRequestFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FriendRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"requestedAt"}}]}}]} as unknown as DocumentNode;

/**
 * __useIncomingFriendRequestsQuery__
 *
 * To run a query within a React component, call `useIncomingFriendRequestsQuery` and pass it any options that fit your needs.
 * When your component renders, `useIncomingFriendRequestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useIncomingFriendRequestsQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useIncomingFriendRequestsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>(IncomingFriendRequestsDocument, options);
      }
export function useIncomingFriendRequestsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>(IncomingFriendRequestsDocument, options);
        }
export function useIncomingFriendRequestsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useIncomingFriendRequestsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<IncomingFriendRequestsQuery | undefined, IncomingFriendRequestsQueryVariables>;
export function useIncomingFriendRequestsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>(IncomingFriendRequestsDocument, options as any);
        }
export type IncomingFriendRequestsQueryHookResult = ReturnType<typeof useIncomingFriendRequestsQuery>;
export type IncomingFriendRequestsLazyQueryHookResult = ReturnType<typeof useIncomingFriendRequestsLazyQuery>;
export type IncomingFriendRequestsSuspenseQueryHookResult = ReturnType<typeof useIncomingFriendRequestsSuspenseQuery>;
export type IncomingFriendRequestsQueryResult = ApolloReactCommon.QueryResult<IncomingFriendRequestsQuery, IncomingFriendRequestsQueryVariables>;
export const OutgoingFriendRequestsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"OutgoingFriendRequests"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"outgoingFriendRequests"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FriendRequestFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FriendRequestFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"FriendRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"requestedAt"}}]}}]} as unknown as DocumentNode;

/**
 * __useOutgoingFriendRequestsQuery__
 *
 * To run a query within a React component, call `useOutgoingFriendRequestsQuery` and pass it any options that fit your needs.
 * When your component renders, `useOutgoingFriendRequestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useOutgoingFriendRequestsQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useOutgoingFriendRequestsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>(OutgoingFriendRequestsDocument, options);
      }
export function useOutgoingFriendRequestsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>(OutgoingFriendRequestsDocument, options);
        }
export function useOutgoingFriendRequestsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useOutgoingFriendRequestsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<OutgoingFriendRequestsQuery | undefined, OutgoingFriendRequestsQueryVariables>;
export function useOutgoingFriendRequestsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>(OutgoingFriendRequestsDocument, options as any);
        }
export type OutgoingFriendRequestsQueryHookResult = ReturnType<typeof useOutgoingFriendRequestsQuery>;
export type OutgoingFriendRequestsLazyQueryHookResult = ReturnType<typeof useOutgoingFriendRequestsLazyQuery>;
export type OutgoingFriendRequestsSuspenseQueryHookResult = ReturnType<typeof useOutgoingFriendRequestsSuspenseQuery>;
export type OutgoingFriendRequestsQueryResult = ApolloReactCommon.QueryResult<OutgoingFriendRequestsQuery, OutgoingFriendRequestsQueryVariables>;
export const FriendsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Friends"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"friends"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"friendsSince"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useFriendsQuery__
 *
 * To run a query within a React component, call `useFriendsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFriendsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFriendsQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useFriendsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<FriendsQuery, FriendsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<FriendsQuery, FriendsQueryVariables>(FriendsDocument, options);
      }
export function useFriendsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<FriendsQuery, FriendsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<FriendsQuery, FriendsQueryVariables>(FriendsDocument, options);
        }
export function useFriendsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<FriendsQuery, FriendsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FriendsQuery, FriendsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFriendsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FriendsQuery, FriendsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<FriendsQuery | undefined, FriendsQueryVariables>;
export function useFriendsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<FriendsQuery, FriendsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<FriendsQuery, FriendsQueryVariables>(FriendsDocument, options as any);
        }
export type FriendsQueryHookResult = ReturnType<typeof useFriendsQuery>;
export type FriendsLazyQueryHookResult = ReturnType<typeof useFriendsLazyQuery>;
export type FriendsSuspenseQueryHookResult = ReturnType<typeof useFriendsSuspenseQuery>;
export type FriendsQueryResult = ApolloReactCommon.QueryResult<FriendsQuery, FriendsQueryVariables>;
export const IncomingFriendRequestCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"IncomingFriendRequestCount"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"incomingFriendRequestCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useIncomingFriendRequestCountQuery__
 *
 * To run a query within a React component, call `useIncomingFriendRequestCountQuery` and pass it any options that fit your needs.
 * When your component renders, `useIncomingFriendRequestCountQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useIncomingFriendRequestCountQuery({
 *   variables: {
 *   },
 * });
 */
export function useIncomingFriendRequestCountQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>(IncomingFriendRequestCountDocument, options);
      }
export function useIncomingFriendRequestCountLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>(IncomingFriendRequestCountDocument, options);
        }
export function useIncomingFriendRequestCountSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useIncomingFriendRequestCountSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<IncomingFriendRequestCountQuery | undefined, IncomingFriendRequestCountQueryVariables>;
export function useIncomingFriendRequestCountSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>(IncomingFriendRequestCountDocument, options as any);
        }
export type IncomingFriendRequestCountQueryHookResult = ReturnType<typeof useIncomingFriendRequestCountQuery>;
export type IncomingFriendRequestCountLazyQueryHookResult = ReturnType<typeof useIncomingFriendRequestCountLazyQuery>;
export type IncomingFriendRequestCountSuspenseQueryHookResult = ReturnType<typeof useIncomingFriendRequestCountSuspenseQuery>;
export type IncomingFriendRequestCountQueryResult = ApolloReactCommon.QueryResult<IncomingFriendRequestCountQuery, IncomingFriendRequestCountQueryVariables>;
export const RelationshipDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Relationship"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relationship"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RelationshipFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RelationshipFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Relationship"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"requestId"}}]}}]} as unknown as DocumentNode;

/**
 * __useRelationshipQuery__
 *
 * To run a query within a React component, call `useRelationshipQuery` and pass it any options that fit your needs.
 * When your component renders, `useRelationshipQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useRelationshipQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useRelationshipQuery(baseOptions: ApolloReactHooks.QueryHookOptions<RelationshipQuery, RelationshipQueryVariables> & ({ variables: RelationshipQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<RelationshipQuery, RelationshipQueryVariables>(RelationshipDocument, options);
      }
export function useRelationshipLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<RelationshipQuery, RelationshipQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<RelationshipQuery, RelationshipQueryVariables>(RelationshipDocument, options);
        }
export function useRelationshipSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<RelationshipQuery, RelationshipQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<RelationshipQuery, RelationshipQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useRelationshipSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<RelationshipQuery, RelationshipQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<RelationshipQuery | undefined, RelationshipQueryVariables>;
export function useRelationshipSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<RelationshipQuery, RelationshipQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<RelationshipQuery, RelationshipQueryVariables>(RelationshipDocument, options as any);
        }
export type RelationshipQueryHookResult = ReturnType<typeof useRelationshipQuery>;
export type RelationshipLazyQueryHookResult = ReturnType<typeof useRelationshipLazyQuery>;
export type RelationshipSuspenseQueryHookResult = ReturnType<typeof useRelationshipSuspenseQuery>;
export type RelationshipQueryResult = ApolloReactCommon.QueryResult<RelationshipQuery, RelationshipQueryVariables>;
export const SearchLearnersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SearchLearners"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"q"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"searchLearners"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"q"},"value":{"kind":"Variable","name":{"kind":"Name","value":"q"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"relationship"}},{"kind":"Field","name":{"kind":"Name","value":"requestId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useSearchLearnersQuery__
 *
 * To run a query within a React component, call `useSearchLearnersQuery` and pass it any options that fit your needs.
 * When your component renders, `useSearchLearnersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSearchLearnersQuery({
 *   variables: {
 *      q: // value for 'q'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useSearchLearnersQuery(baseOptions: ApolloReactHooks.QueryHookOptions<SearchLearnersQuery, SearchLearnersQueryVariables> & ({ variables: SearchLearnersQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SearchLearnersQuery, SearchLearnersQueryVariables>(SearchLearnersDocument, options);
      }
export function useSearchLearnersLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SearchLearnersQuery, SearchLearnersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SearchLearnersQuery, SearchLearnersQueryVariables>(SearchLearnersDocument, options);
        }
export function useSearchLearnersSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<SearchLearnersQuery, SearchLearnersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SearchLearnersQuery, SearchLearnersQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSearchLearnersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SearchLearnersQuery, SearchLearnersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SearchLearnersQuery | undefined, SearchLearnersQueryVariables>;
export function useSearchLearnersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SearchLearnersQuery, SearchLearnersQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SearchLearnersQuery, SearchLearnersQueryVariables>(SearchLearnersDocument, options as any);
        }
export type SearchLearnersQueryHookResult = ReturnType<typeof useSearchLearnersQuery>;
export type SearchLearnersLazyQueryHookResult = ReturnType<typeof useSearchLearnersLazyQuery>;
export type SearchLearnersSuspenseQueryHookResult = ReturnType<typeof useSearchLearnersSuspenseQuery>;
export type SearchLearnersQueryResult = ApolloReactCommon.QueryResult<SearchLearnersQuery, SearchLearnersQueryVariables>;
export const UserWallDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"UserWall"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"postsPage"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"postsSize"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userWall"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"available"}},{"kind":"Field","name":{"kind":"Name","value":"friendCount"}},{"kind":"Field","name":{"kind":"Name","value":"relationship"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RelationshipFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"profile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"bannerUrl"}},{"kind":"Field","name":{"kind":"Name","value":"staff"}},{"kind":"Field","name":{"kind":"Name","value":"joinedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"posts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"postsPage"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"postsSize"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostPageFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogAuthorFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogAuthor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogTagFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogTag"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostSummaryFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostSummary"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"excerpt"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"likeCount"}},{"kind":"Field","name":{"kind":"Name","value":"commentCount"}},{"kind":"Field","name":{"kind":"Name","value":"likedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"savedByMe"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"editedAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogAuthorFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogTagFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BlogPostPageFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BlogPostPage"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BlogPostSummaryFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RelationshipFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Relationship"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"requestId"}}]}}]} as unknown as DocumentNode;

/**
 * __useUserWallQuery__
 *
 * To run a query within a React component, call `useUserWallQuery` and pass it any options that fit your needs.
 * When your component renders, `useUserWallQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useUserWallQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *      postsPage: // value for 'postsPage'
 *      postsSize: // value for 'postsSize'
 *   },
 * });
 */
export function useUserWallQuery(baseOptions: ApolloReactHooks.QueryHookOptions<UserWallQuery, UserWallQueryVariables> & ({ variables: UserWallQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<UserWallQuery, UserWallQueryVariables>(UserWallDocument, options);
      }
export function useUserWallLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<UserWallQuery, UserWallQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<UserWallQuery, UserWallQueryVariables>(UserWallDocument, options);
        }
export function useUserWallSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<UserWallQuery, UserWallQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<UserWallQuery, UserWallQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useUserWallSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<UserWallQuery, UserWallQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<UserWallQuery | undefined, UserWallQueryVariables>;
export function useUserWallSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<UserWallQuery, UserWallQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<UserWallQuery, UserWallQueryVariables>(UserWallDocument, options as any);
        }
export type UserWallQueryHookResult = ReturnType<typeof useUserWallQuery>;
export type UserWallLazyQueryHookResult = ReturnType<typeof useUserWallLazyQuery>;
export type UserWallSuspenseQueryHookResult = ReturnType<typeof useUserWallSuspenseQuery>;
export type UserWallQueryResult = ApolloReactCommon.QueryResult<UserWallQuery, UserWallQueryVariables>;
export const AdminGenerationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminGeneration"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"generationRequests"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"IntValue","value":"20"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"GenerationRequestFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}},{"kind":"Field","name":{"kind":"Name","value":"generationAllowance"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"limit"}},{"kind":"Field","name":{"kind":"Name","value":"used"}},{"kind":"Field","name":{"kind":"Name","value":"remaining"}},{"kind":"Field","name":{"kind":"Name","value":"inProgress"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"GenerationRequestFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"GenerationRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"stepIndex"}},{"kind":"Field","name":{"kind":"Name","value":"stepsTotal"}},{"kind":"Field","name":{"kind":"Name","value":"attempt"}},{"kind":"Field","name":{"kind":"Name","value":"brief"}},{"kind":"Field","name":{"kind":"Name","value":"requestedByName"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"failureCode"}},{"kind":"Field","name":{"kind":"Name","value":"failureMessage"}},{"kind":"Field","name":{"kind":"Name","value":"lastProblems"}},{"kind":"Field","name":{"kind":"Name","value":"resumeCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumable"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}}]}}]} as unknown as DocumentNode;

/**
 * __useAdminGenerationQuery__
 *
 * To run a query within a React component, call `useAdminGenerationQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminGenerationQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminGenerationQuery({
 *   variables: {
 *      page: // value for 'page'
 *   },
 * });
 */
export function useAdminGenerationQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AdminGenerationQuery, AdminGenerationQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AdminGenerationQuery, AdminGenerationQueryVariables>(AdminGenerationDocument, options);
      }
export function useAdminGenerationLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AdminGenerationQuery, AdminGenerationQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AdminGenerationQuery, AdminGenerationQueryVariables>(AdminGenerationDocument, options);
        }
export function useAdminGenerationSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AdminGenerationQuery, AdminGenerationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminGenerationQuery, AdminGenerationQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminGenerationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminGenerationQuery, AdminGenerationQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminGenerationQuery | undefined, AdminGenerationQueryVariables>;
export function useAdminGenerationSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminGenerationQuery, AdminGenerationQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AdminGenerationQuery, AdminGenerationQueryVariables>(AdminGenerationDocument, options as any);
        }
export type AdminGenerationQueryHookResult = ReturnType<typeof useAdminGenerationQuery>;
export type AdminGenerationLazyQueryHookResult = ReturnType<typeof useAdminGenerationLazyQuery>;
export type AdminGenerationSuspenseQueryHookResult = ReturnType<typeof useAdminGenerationSuspenseQuery>;
export type AdminGenerationQueryResult = ApolloReactCommon.QueryResult<AdminGenerationQuery, AdminGenerationQueryVariables>;
export const RequestGenerationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RequestGeneration"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"kind"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"GenerationKind"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"brief"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestGeneration"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"kind"},"value":{"kind":"Variable","name":{"kind":"Name","value":"kind"}}},{"kind":"Argument","name":{"kind":"Name","value":"brief"},"value":{"kind":"Variable","name":{"kind":"Name","value":"brief"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"GenerationRequestFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"GenerationRequestFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"GenerationRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"stepIndex"}},{"kind":"Field","name":{"kind":"Name","value":"stepsTotal"}},{"kind":"Field","name":{"kind":"Name","value":"attempt"}},{"kind":"Field","name":{"kind":"Name","value":"brief"}},{"kind":"Field","name":{"kind":"Name","value":"requestedByName"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"failureCode"}},{"kind":"Field","name":{"kind":"Name","value":"failureMessage"}},{"kind":"Field","name":{"kind":"Name","value":"lastProblems"}},{"kind":"Field","name":{"kind":"Name","value":"resumeCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumable"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}}]}}]} as unknown as DocumentNode;
export type RequestGenerationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RequestGenerationMutation, RequestGenerationMutationVariables>) => Promise<any>;

/**
 * __useRequestGenerationMutation__
 *
 * To run a mutation, you first call `useRequestGenerationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRequestGenerationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [requestGenerationMutation, { data, loading, error }] = useRequestGenerationMutation({
 *   variables: {
 *      kind: // value for 'kind'
 *      brief: // value for 'brief'
 *   },
 * });
 */
export function useRequestGenerationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RequestGenerationMutation, RequestGenerationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RequestGenerationMutation, RequestGenerationMutationVariables>(RequestGenerationDocument, options);
      }
export type RequestGenerationMutationHookResult = ReturnType<typeof useRequestGenerationMutation>;
export type RequestGenerationMutationResult = ApolloReactCommon.MutationResult<RequestGenerationMutation>;
export type RequestGenerationMutationOptions = ApolloReactCommon.MutationHookOptions<RequestGenerationMutation, RequestGenerationMutationVariables>;
export const ResumeGenerationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResumeGeneration"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resumeGeneration"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"GenerationRequestFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"GenerationRequestFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"GenerationRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"stepIndex"}},{"kind":"Field","name":{"kind":"Name","value":"stepsTotal"}},{"kind":"Field","name":{"kind":"Name","value":"attempt"}},{"kind":"Field","name":{"kind":"Name","value":"brief"}},{"kind":"Field","name":{"kind":"Name","value":"requestedByName"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"failureCode"}},{"kind":"Field","name":{"kind":"Name","value":"failureMessage"}},{"kind":"Field","name":{"kind":"Name","value":"lastProblems"}},{"kind":"Field","name":{"kind":"Name","value":"resumeCount"}},{"kind":"Field","name":{"kind":"Name","value":"resumable"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}}]}}]} as unknown as DocumentNode;
export type ResumeGenerationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<ResumeGenerationMutation, ResumeGenerationMutationVariables>) => Promise<any>;

/**
 * __useResumeGenerationMutation__
 *
 * To run a mutation, you first call `useResumeGenerationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useResumeGenerationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [resumeGenerationMutation, { data, loading, error }] = useResumeGenerationMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useResumeGenerationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ResumeGenerationMutation, ResumeGenerationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ResumeGenerationMutation, ResumeGenerationMutationVariables>(ResumeGenerationDocument, options);
      }
export type ResumeGenerationMutationHookResult = ReturnType<typeof useResumeGenerationMutation>;
export type ResumeGenerationMutationResult = ApolloReactCommon.MutationResult<ResumeGenerationMutation>;
export type ResumeGenerationMutationOptions = ApolloReactCommon.MutationHookOptions<ResumeGenerationMutation, ResumeGenerationMutationVariables>;
export const LearningPurposesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"LearningPurposes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"learningPurposes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"purposeCode"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useLearningPurposesQuery__
 *
 * To run a query within a React component, call `useLearningPurposesQuery` and pass it any options that fit your needs.
 * When your component renders, `useLearningPurposesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLearningPurposesQuery({
 *   variables: {
 *   },
 * });
 */
export function useLearningPurposesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<LearningPurposesQuery, LearningPurposesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<LearningPurposesQuery, LearningPurposesQueryVariables>(LearningPurposesDocument, options);
      }
export function useLearningPurposesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<LearningPurposesQuery, LearningPurposesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<LearningPurposesQuery, LearningPurposesQueryVariables>(LearningPurposesDocument, options);
        }
export function useLearningPurposesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<LearningPurposesQuery, LearningPurposesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LearningPurposesQuery, LearningPurposesQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useLearningPurposesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LearningPurposesQuery, LearningPurposesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LearningPurposesQuery | undefined, LearningPurposesQueryVariables>;
export function useLearningPurposesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LearningPurposesQuery, LearningPurposesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<LearningPurposesQuery, LearningPurposesQueryVariables>(LearningPurposesDocument, options as any);
        }
export type LearningPurposesQueryHookResult = ReturnType<typeof useLearningPurposesQuery>;
export type LearningPurposesLazyQueryHookResult = ReturnType<typeof useLearningPurposesLazyQuery>;
export type LearningPurposesSuspenseQueryHookResult = ReturnType<typeof useLearningPurposesSuspenseQuery>;
export type LearningPurposesQueryResult = ApolloReactCommon.QueryResult<LearningPurposesQuery, LearningPurposesQueryVariables>;
export const SelectLearningPurposesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SelectLearningPurposes"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"purposeIds"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"selectLearningPurposes"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"purposeIds"},"value":{"kind":"Variable","name":{"kind":"Name","value":"purposeIds"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OnboardingStateFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OnboardingStateFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OnboardingState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"learningPurposeIds"}},{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}},{"kind":"Field","name":{"kind":"Name","value":"placementAttemptId"}}]}}]} as unknown as DocumentNode;
export type SelectLearningPurposesMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SelectLearningPurposesMutation, SelectLearningPurposesMutationVariables>) => Promise<any>;

/**
 * __useSelectLearningPurposesMutation__
 *
 * To run a mutation, you first call `useSelectLearningPurposesMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSelectLearningPurposesMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [selectLearningPurposesMutation, { data, loading, error }] = useSelectLearningPurposesMutation({
 *   variables: {
 *      purposeIds: // value for 'purposeIds'
 *   },
 * });
 */
export function useSelectLearningPurposesMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SelectLearningPurposesMutation, SelectLearningPurposesMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SelectLearningPurposesMutation, SelectLearningPurposesMutationVariables>(SelectLearningPurposesDocument, options);
      }
export type SelectLearningPurposesMutationHookResult = ReturnType<typeof useSelectLearningPurposesMutation>;
export type SelectLearningPurposesMutationResult = ApolloReactCommon.MutationResult<SelectLearningPurposesMutation>;
export type SelectLearningPurposesMutationOptions = ApolloReactCommon.MutationHookOptions<SelectLearningPurposesMutation, SelectLearningPurposesMutationVariables>;
export const SetCertificateTargetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SetCertificateTarget"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"certificateType"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TargetCertificate"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"setCertificateTarget"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"certificateType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"certificateType"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OnboardingStateFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OnboardingStateFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OnboardingState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"learningPurposeIds"}},{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}},{"kind":"Field","name":{"kind":"Name","value":"placementAttemptId"}}]}}]} as unknown as DocumentNode;
export type SetCertificateTargetMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SetCertificateTargetMutation, SetCertificateTargetMutationVariables>) => Promise<any>;

/**
 * __useSetCertificateTargetMutation__
 *
 * To run a mutation, you first call `useSetCertificateTargetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSetCertificateTargetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [setCertificateTargetMutation, { data, loading, error }] = useSetCertificateTargetMutation({
 *   variables: {
 *      certificateType: // value for 'certificateType'
 *   },
 * });
 */
export function useSetCertificateTargetMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SetCertificateTargetMutation, SetCertificateTargetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SetCertificateTargetMutation, SetCertificateTargetMutationVariables>(SetCertificateTargetDocument, options);
      }
export type SetCertificateTargetMutationHookResult = ReturnType<typeof useSetCertificateTargetMutation>;
export type SetCertificateTargetMutationResult = ApolloReactCommon.MutationResult<SetCertificateTargetMutation>;
export type SetCertificateTargetMutationOptions = ApolloReactCommon.MutationHookOptions<SetCertificateTargetMutation, SetCertificateTargetMutationVariables>;
export const SetCurrentLevelDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SetCurrentLevel"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"level"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CefrLevel"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"setCurrentLevel"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"level"},"value":{"kind":"Variable","name":{"kind":"Name","value":"level"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OnboardingStateFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OnboardingStateFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OnboardingState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"learningPurposeIds"}},{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}},{"kind":"Field","name":{"kind":"Name","value":"placementAttemptId"}}]}}]} as unknown as DocumentNode;
export type SetCurrentLevelMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SetCurrentLevelMutation, SetCurrentLevelMutationVariables>) => Promise<any>;

/**
 * __useSetCurrentLevelMutation__
 *
 * To run a mutation, you first call `useSetCurrentLevelMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSetCurrentLevelMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [setCurrentLevelMutation, { data, loading, error }] = useSetCurrentLevelMutation({
 *   variables: {
 *      level: // value for 'level'
 *   },
 * });
 */
export function useSetCurrentLevelMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SetCurrentLevelMutation, SetCurrentLevelMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SetCurrentLevelMutation, SetCurrentLevelMutationVariables>(SetCurrentLevelDocument, options);
      }
export type SetCurrentLevelMutationHookResult = ReturnType<typeof useSetCurrentLevelMutation>;
export type SetCurrentLevelMutationResult = ApolloReactCommon.MutationResult<SetCurrentLevelMutation>;
export type SetCurrentLevelMutationOptions = ApolloReactCommon.MutationHookOptions<SetCurrentLevelMutation, SetCurrentLevelMutationVariables>;
export const SetLearningGoalDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SetLearningGoal"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LearningGoalInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"setLearningGoal"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OnboardingStateFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OnboardingStateFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OnboardingState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"learningPurposeIds"}},{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}},{"kind":"Field","name":{"kind":"Name","value":"placementAttemptId"}}]}}]} as unknown as DocumentNode;
export type SetLearningGoalMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SetLearningGoalMutation, SetLearningGoalMutationVariables>) => Promise<any>;

/**
 * __useSetLearningGoalMutation__
 *
 * To run a mutation, you first call `useSetLearningGoalMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSetLearningGoalMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [setLearningGoalMutation, { data, loading, error }] = useSetLearningGoalMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSetLearningGoalMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SetLearningGoalMutation, SetLearningGoalMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SetLearningGoalMutation, SetLearningGoalMutationVariables>(SetLearningGoalDocument, options);
      }
export type SetLearningGoalMutationHookResult = ReturnType<typeof useSetLearningGoalMutation>;
export type SetLearningGoalMutationResult = ApolloReactCommon.MutationResult<SetLearningGoalMutation>;
export type SetLearningGoalMutationOptions = ApolloReactCommon.MutationHookOptions<SetLearningGoalMutation, SetLearningGoalMutationVariables>;
export const SelectTargetSkillsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SelectTargetSkills"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"skills"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LearningSkill"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"selectTargetSkills"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"skills"},"value":{"kind":"Variable","name":{"kind":"Name","value":"skills"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OnboardingStateFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OnboardingStateFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OnboardingState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"learningPurposeIds"}},{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}},{"kind":"Field","name":{"kind":"Name","value":"placementAttemptId"}}]}}]} as unknown as DocumentNode;
export type SelectTargetSkillsMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SelectTargetSkillsMutation, SelectTargetSkillsMutationVariables>) => Promise<any>;

/**
 * __useSelectTargetSkillsMutation__
 *
 * To run a mutation, you first call `useSelectTargetSkillsMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSelectTargetSkillsMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [selectTargetSkillsMutation, { data, loading, error }] = useSelectTargetSkillsMutation({
 *   variables: {
 *      skills: // value for 'skills'
 *   },
 * });
 */
export function useSelectTargetSkillsMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SelectTargetSkillsMutation, SelectTargetSkillsMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SelectTargetSkillsMutation, SelectTargetSkillsMutationVariables>(SelectTargetSkillsDocument, options);
      }
export type SelectTargetSkillsMutationHookResult = ReturnType<typeof useSelectTargetSkillsMutation>;
export type SelectTargetSkillsMutationResult = ApolloReactCommon.MutationResult<SelectTargetSkillsMutation>;
export type SelectTargetSkillsMutationOptions = ApolloReactCommon.MutationHookOptions<SelectTargetSkillsMutation, SelectTargetSkillsMutationVariables>;
export const CompleteOnboardingDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CompleteOnboarding"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"completeOnboarding"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"OnboardingStateFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"OnboardingStateFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OnboardingState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"learningPurposeIds"}},{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}},{"kind":"Field","name":{"kind":"Name","value":"placementAttemptId"}}]}}]} as unknown as DocumentNode;
export type CompleteOnboardingMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CompleteOnboardingMutation, CompleteOnboardingMutationVariables>) => Promise<any>;

/**
 * __useCompleteOnboardingMutation__
 *
 * To run a mutation, you first call `useCompleteOnboardingMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCompleteOnboardingMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [completeOnboardingMutation, { data, loading, error }] = useCompleteOnboardingMutation({
 *   variables: {
 *   },
 * });
 */
export function useCompleteOnboardingMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CompleteOnboardingMutation, CompleteOnboardingMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CompleteOnboardingMutation, CompleteOnboardingMutationVariables>(CompleteOnboardingDocument, options);
      }
export type CompleteOnboardingMutationHookResult = ReturnType<typeof useCompleteOnboardingMutation>;
export type CompleteOnboardingMutationResult = ApolloReactCommon.MutationResult<CompleteOnboardingMutation>;
export type CompleteOnboardingMutationOptions = ApolloReactCommon.MutationHookOptions<CompleteOnboardingMutation, CompleteOnboardingMutationVariables>;
export const PlacementIeltsPapersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"PlacementIeltsPapers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"exams"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"examType"},"value":{"kind":"EnumValue","value":"MOCK"}},{"kind":"Argument","name":{"kind":"Name","value":"certificateType"},"value":{"kind":"EnumValue","value":"IELTS"}},{"kind":"Argument","name":{"kind":"Name","value":"sortBy"},"value":{"kind":"EnumValue","value":"NEWEST"}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"IntValue","value":"0"}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"IntValue","value":"20"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"certificateVariant"}},{"kind":"Field","name":{"kind":"Name","value":"attemptStatus"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __usePlacementIeltsPapersQuery__
 *
 * To run a query within a React component, call `usePlacementIeltsPapersQuery` and pass it any options that fit your needs.
 * When your component renders, `usePlacementIeltsPapersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePlacementIeltsPapersQuery({
 *   variables: {
 *   },
 * });
 */
export function usePlacementIeltsPapersQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>(PlacementIeltsPapersDocument, options);
      }
export function usePlacementIeltsPapersLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>(PlacementIeltsPapersDocument, options);
        }
export function usePlacementIeltsPapersSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function usePlacementIeltsPapersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<PlacementIeltsPapersQuery | undefined, PlacementIeltsPapersQueryVariables>;
export function usePlacementIeltsPapersSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>(PlacementIeltsPapersDocument, options as any);
        }
export type PlacementIeltsPapersQueryHookResult = ReturnType<typeof usePlacementIeltsPapersQuery>;
export type PlacementIeltsPapersLazyQueryHookResult = ReturnType<typeof usePlacementIeltsPapersLazyQuery>;
export type PlacementIeltsPapersSuspenseQueryHookResult = ReturnType<typeof usePlacementIeltsPapersSuspenseQuery>;
export type PlacementIeltsPapersQueryResult = ApolloReactCommon.QueryResult<PlacementIeltsPapersQuery, PlacementIeltsPapersQueryVariables>;
export const SpeakingPromptsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SpeakingPrompts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"category"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"speakingPrompts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"category"},"value":{"kind":"Variable","name":{"kind":"Name","value":"category"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpeakingPromptFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpeakingPromptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpeakingPrompt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"referenceText"}},{"kind":"Field","name":{"kind":"Name","value":"ipaTranscript"}},{"kind":"Field","name":{"kind":"Name","value":"translationVi"}},{"kind":"Field","name":{"kind":"Name","value":"phonemeTarget"}},{"kind":"Field","name":{"kind":"Name","value":"tips"}},{"kind":"Field","name":{"kind":"Name","value":"bestScorePercent"}}]}}]} as unknown as DocumentNode;

/**
 * __useSpeakingPromptsQuery__
 *
 * To run a query within a React component, call `useSpeakingPromptsQuery` and pass it any options that fit your needs.
 * When your component renders, `useSpeakingPromptsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSpeakingPromptsQuery({
 *   variables: {
 *      category: // value for 'category'
 *      title: // value for 'title'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useSpeakingPromptsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>(SpeakingPromptsDocument, options);
      }
export function useSpeakingPromptsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>(SpeakingPromptsDocument, options);
        }
export function useSpeakingPromptsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSpeakingPromptsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SpeakingPromptsQuery | undefined, SpeakingPromptsQueryVariables>;
export function useSpeakingPromptsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>(SpeakingPromptsDocument, options as any);
        }
export type SpeakingPromptsQueryHookResult = ReturnType<typeof useSpeakingPromptsQuery>;
export type SpeakingPromptsLazyQueryHookResult = ReturnType<typeof useSpeakingPromptsLazyQuery>;
export type SpeakingPromptsSuspenseQueryHookResult = ReturnType<typeof useSpeakingPromptsSuspenseQuery>;
export type SpeakingPromptsQueryResult = ApolloReactCommon.QueryResult<SpeakingPromptsQuery, SpeakingPromptsQueryVariables>;
export const SpeakingPromptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SpeakingPrompt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"speakingPrompt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpeakingPromptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpeakingPromptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpeakingPrompt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"referenceText"}},{"kind":"Field","name":{"kind":"Name","value":"ipaTranscript"}},{"kind":"Field","name":{"kind":"Name","value":"translationVi"}},{"kind":"Field","name":{"kind":"Name","value":"phonemeTarget"}},{"kind":"Field","name":{"kind":"Name","value":"tips"}},{"kind":"Field","name":{"kind":"Name","value":"bestScorePercent"}}]}}]} as unknown as DocumentNode;

/**
 * __useSpeakingPromptQuery__
 *
 * To run a query within a React component, call `useSpeakingPromptQuery` and pass it any options that fit your needs.
 * When your component renders, `useSpeakingPromptQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSpeakingPromptQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSpeakingPromptQuery(baseOptions: ApolloReactHooks.QueryHookOptions<SpeakingPromptQuery, SpeakingPromptQueryVariables> & ({ variables: SpeakingPromptQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SpeakingPromptQuery, SpeakingPromptQueryVariables>(SpeakingPromptDocument, options);
      }
export function useSpeakingPromptLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SpeakingPromptQuery, SpeakingPromptQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SpeakingPromptQuery, SpeakingPromptQueryVariables>(SpeakingPromptDocument, options);
        }
export function useSpeakingPromptSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<SpeakingPromptQuery, SpeakingPromptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SpeakingPromptQuery, SpeakingPromptQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSpeakingPromptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SpeakingPromptQuery, SpeakingPromptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SpeakingPromptQuery | undefined, SpeakingPromptQueryVariables>;
export function useSpeakingPromptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SpeakingPromptQuery, SpeakingPromptQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SpeakingPromptQuery, SpeakingPromptQueryVariables>(SpeakingPromptDocument, options as any);
        }
export type SpeakingPromptQueryHookResult = ReturnType<typeof useSpeakingPromptQuery>;
export type SpeakingPromptLazyQueryHookResult = ReturnType<typeof useSpeakingPromptLazyQuery>;
export type SpeakingPromptSuspenseQueryHookResult = ReturnType<typeof useSpeakingPromptSuspenseQuery>;
export type SpeakingPromptQueryResult = ApolloReactCommon.QueryResult<SpeakingPromptQuery, SpeakingPromptQueryVariables>;
export const SpeakingAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SpeakingAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"speakingAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpeakingAttemptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpeakingAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpeakingAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"speakingPromptId"}},{"kind":"Field","name":{"kind":"Name","value":"promptTitle"}},{"kind":"Field","name":{"kind":"Name","value":"referenceText"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"recognizedText"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"fluencyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"completenessPercent"}},{"kind":"Field","name":{"kind":"Name","value":"prosodyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"pronunciationPercent"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"assessedAt"}},{"kind":"Field","name":{"kind":"Name","value":"words"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"word"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"errorType"}},{"kind":"Field","name":{"kind":"Name","value":"offsetMs"}},{"kind":"Field","name":{"kind":"Name","value":"durationMs"}},{"kind":"Field","name":{"kind":"Name","value":"phonemes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"phoneme"}},{"kind":"Field","name":{"kind":"Name","value":"accuracy"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useSpeakingAttemptQuery__
 *
 * To run a query within a React component, call `useSpeakingAttemptQuery` and pass it any options that fit your needs.
 * When your component renders, `useSpeakingAttemptQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSpeakingAttemptQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSpeakingAttemptQuery(baseOptions: ApolloReactHooks.QueryHookOptions<SpeakingAttemptQuery, SpeakingAttemptQueryVariables> & ({ variables: SpeakingAttemptQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>(SpeakingAttemptDocument, options);
      }
export function useSpeakingAttemptLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>(SpeakingAttemptDocument, options);
        }
export function useSpeakingAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSpeakingAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SpeakingAttemptQuery | undefined, SpeakingAttemptQueryVariables>;
export function useSpeakingAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>(SpeakingAttemptDocument, options as any);
        }
export type SpeakingAttemptQueryHookResult = ReturnType<typeof useSpeakingAttemptQuery>;
export type SpeakingAttemptLazyQueryHookResult = ReturnType<typeof useSpeakingAttemptLazyQuery>;
export type SpeakingAttemptSuspenseQueryHookResult = ReturnType<typeof useSpeakingAttemptSuspenseQuery>;
export type SpeakingAttemptQueryResult = ApolloReactCommon.QueryResult<SpeakingAttemptQuery, SpeakingAttemptQueryVariables>;
export const SpeakingAttemptsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SpeakingAttempts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"promptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"speakingAttempts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"promptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"promptId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpeakingAttemptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpeakingAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpeakingAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"speakingPromptId"}},{"kind":"Field","name":{"kind":"Name","value":"promptTitle"}},{"kind":"Field","name":{"kind":"Name","value":"referenceText"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"recognizedText"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"fluencyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"completenessPercent"}},{"kind":"Field","name":{"kind":"Name","value":"prosodyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"pronunciationPercent"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"assessedAt"}},{"kind":"Field","name":{"kind":"Name","value":"words"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"word"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"errorType"}},{"kind":"Field","name":{"kind":"Name","value":"offsetMs"}},{"kind":"Field","name":{"kind":"Name","value":"durationMs"}},{"kind":"Field","name":{"kind":"Name","value":"phonemes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"phoneme"}},{"kind":"Field","name":{"kind":"Name","value":"accuracy"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useSpeakingAttemptsQuery__
 *
 * To run a query within a React component, call `useSpeakingAttemptsQuery` and pass it any options that fit your needs.
 * When your component renders, `useSpeakingAttemptsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSpeakingAttemptsQuery({
 *   variables: {
 *      promptId: // value for 'promptId'
 *   },
 * });
 */
export function useSpeakingAttemptsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables> & ({ variables: SpeakingAttemptsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>(SpeakingAttemptsDocument, options);
      }
export function useSpeakingAttemptsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>(SpeakingAttemptsDocument, options);
        }
export function useSpeakingAttemptsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSpeakingAttemptsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<SpeakingAttemptsQuery | undefined, SpeakingAttemptsQueryVariables>;
export function useSpeakingAttemptsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>(SpeakingAttemptsDocument, options as any);
        }
export type SpeakingAttemptsQueryHookResult = ReturnType<typeof useSpeakingAttemptsQuery>;
export type SpeakingAttemptsLazyQueryHookResult = ReturnType<typeof useSpeakingAttemptsLazyQuery>;
export type SpeakingAttemptsSuspenseQueryHookResult = ReturnType<typeof useSpeakingAttemptsSuspenseQuery>;
export type SpeakingAttemptsQueryResult = ApolloReactCommon.QueryResult<SpeakingAttemptsQuery, SpeakingAttemptsQueryVariables>;
export const StartSpeakingAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"StartSpeakingAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"promptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contentType"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contentLength"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startSpeakingAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"promptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"promptId"}}},{"kind":"Argument","name":{"kind":"Name","value":"contentType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contentType"}}},{"kind":"Argument","name":{"kind":"Name","value":"contentLength"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contentLength"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attemptId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"contentType"}},{"kind":"Field","name":{"kind":"Name","value":"expiresInSeconds"}}]}}]}}]} as unknown as DocumentNode;
export type StartSpeakingAttemptMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<StartSpeakingAttemptMutation, StartSpeakingAttemptMutationVariables>) => Promise<any>;

/**
 * __useStartSpeakingAttemptMutation__
 *
 * To run a mutation, you first call `useStartSpeakingAttemptMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartSpeakingAttemptMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startSpeakingAttemptMutation, { data, loading, error }] = useStartSpeakingAttemptMutation({
 *   variables: {
 *      promptId: // value for 'promptId'
 *      contentType: // value for 'contentType'
 *      contentLength: // value for 'contentLength'
 *   },
 * });
 */
export function useStartSpeakingAttemptMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartSpeakingAttemptMutation, StartSpeakingAttemptMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<StartSpeakingAttemptMutation, StartSpeakingAttemptMutationVariables>(StartSpeakingAttemptDocument, options);
      }
export type StartSpeakingAttemptMutationHookResult = ReturnType<typeof useStartSpeakingAttemptMutation>;
export type StartSpeakingAttemptMutationResult = ApolloReactCommon.MutationResult<StartSpeakingAttemptMutation>;
export type StartSpeakingAttemptMutationOptions = ApolloReactCommon.MutationHookOptions<StartSpeakingAttemptMutation, StartSpeakingAttemptMutationVariables>;
export const SubmitSpeakingAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SubmitSpeakingAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"submitSpeakingAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"attemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpeakingAttemptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpeakingAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpeakingAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"speakingPromptId"}},{"kind":"Field","name":{"kind":"Name","value":"promptTitle"}},{"kind":"Field","name":{"kind":"Name","value":"referenceText"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"audioUrl"}},{"kind":"Field","name":{"kind":"Name","value":"recognizedText"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"fluencyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"completenessPercent"}},{"kind":"Field","name":{"kind":"Name","value":"prosodyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"pronunciationPercent"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"assessedAt"}},{"kind":"Field","name":{"kind":"Name","value":"words"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"word"}},{"kind":"Field","name":{"kind":"Name","value":"accuracyPercent"}},{"kind":"Field","name":{"kind":"Name","value":"errorType"}},{"kind":"Field","name":{"kind":"Name","value":"offsetMs"}},{"kind":"Field","name":{"kind":"Name","value":"durationMs"}},{"kind":"Field","name":{"kind":"Name","value":"phonemes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"phoneme"}},{"kind":"Field","name":{"kind":"Name","value":"accuracy"}}]}}]}}]}}]} as unknown as DocumentNode;
export type SubmitSpeakingAttemptMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SubmitSpeakingAttemptMutation, SubmitSpeakingAttemptMutationVariables>) => Promise<any>;

/**
 * __useSubmitSpeakingAttemptMutation__
 *
 * To run a mutation, you first call `useSubmitSpeakingAttemptMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitSpeakingAttemptMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitSpeakingAttemptMutation, { data, loading, error }] = useSubmitSpeakingAttemptMutation({
 *   variables: {
 *      attemptId: // value for 'attemptId'
 *   },
 * });
 */
export function useSubmitSpeakingAttemptMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SubmitSpeakingAttemptMutation, SubmitSpeakingAttemptMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SubmitSpeakingAttemptMutation, SubmitSpeakingAttemptMutationVariables>(SubmitSpeakingAttemptDocument, options);
      }
export type SubmitSpeakingAttemptMutationHookResult = ReturnType<typeof useSubmitSpeakingAttemptMutation>;
export type SubmitSpeakingAttemptMutationResult = ApolloReactCommon.MutationResult<SubmitSpeakingAttemptMutation>;
export type SubmitSpeakingAttemptMutationOptions = ApolloReactCommon.MutationHookOptions<SubmitSpeakingAttemptMutation, SubmitSpeakingAttemptMutationVariables>;
export const DailyPathDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DailyPath"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dailyPath"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"streakDays"}},{"kind":"Field","name":{"kind":"Name","value":"totalXp"}},{"kind":"Field","name":{"kind":"Name","value":"level"}},{"kind":"Field","name":{"kind":"Name","value":"xpIntoLevel"}},{"kind":"Field","name":{"kind":"Name","value":"levelCostXp"}},{"kind":"Field","name":{"kind":"Name","value":"tasks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"targetId"}},{"kind":"Field","name":{"kind":"Name","value":"partId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"order"}},{"kind":"Field","name":{"kind":"Name","value":"unitsRemaining"}},{"kind":"Field","name":{"kind":"Name","value":"unitsDoneToday"}},{"kind":"Field","name":{"kind":"Name","value":"completionPercent"}},{"kind":"Field","name":{"kind":"Name","value":"xpReward"}}]}},{"kind":"Field","name":{"kind":"Name","value":"quests"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"progress"}},{"kind":"Field","name":{"kind":"Name","value":"target"}},{"kind":"Field","name":{"kind":"Name","value":"completed"}}]}},{"kind":"Field","name":{"kind":"Name","value":"roadmapStageTitle"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useDailyPathQuery__
 *
 * To run a query within a React component, call `useDailyPathQuery` and pass it any options that fit your needs.
 * When your component renders, `useDailyPathQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDailyPathQuery({
 *   variables: {
 *   },
 * });
 */
export function useDailyPathQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<DailyPathQuery, DailyPathQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<DailyPathQuery, DailyPathQueryVariables>(DailyPathDocument, options);
      }
export function useDailyPathLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<DailyPathQuery, DailyPathQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<DailyPathQuery, DailyPathQueryVariables>(DailyPathDocument, options);
        }
export function useDailyPathSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<DailyPathQuery, DailyPathQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DailyPathQuery, DailyPathQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDailyPathSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DailyPathQuery, DailyPathQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<DailyPathQuery | undefined, DailyPathQueryVariables>;
export function useDailyPathSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<DailyPathQuery, DailyPathQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<DailyPathQuery, DailyPathQueryVariables>(DailyPathDocument, options as any);
        }
export type DailyPathQueryHookResult = ReturnType<typeof useDailyPathQuery>;
export type DailyPathLazyQueryHookResult = ReturnType<typeof useDailyPathLazyQuery>;
export type DailyPathSuspenseQueryHookResult = ReturnType<typeof useDailyPathSuspenseQuery>;
export type DailyPathQueryResult = ApolloReactCommon.QueryResult<DailyPathQuery, DailyPathQueryVariables>;
export const QuizzesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Quizzes"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"category"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"quizzes"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"category"},"value":{"kind":"Variable","name":{"kind":"Name","value":"category"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuizFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Quiz"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"passingScorePercent"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"bestScorePercent"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useQuizzesQuery__
 *
 * To run a query within a React component, call `useQuizzesQuery` and pass it any options that fit your needs.
 * When your component renders, `useQuizzesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useQuizzesQuery({
 *   variables: {
 *      category: // value for 'category'
 *      title: // value for 'title'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useQuizzesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<QuizzesQuery, QuizzesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<QuizzesQuery, QuizzesQueryVariables>(QuizzesDocument, options);
      }
export function useQuizzesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<QuizzesQuery, QuizzesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<QuizzesQuery, QuizzesQueryVariables>(QuizzesDocument, options);
        }
export function useQuizzesSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<QuizzesQuery, QuizzesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizzesQuery, QuizzesQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizzesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizzesQuery, QuizzesQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizzesQuery | undefined, QuizzesQueryVariables>;
export function useQuizzesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizzesQuery, QuizzesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<QuizzesQuery, QuizzesQueryVariables>(QuizzesDocument, options as any);
        }
export type QuizzesQueryHookResult = ReturnType<typeof useQuizzesQuery>;
export type QuizzesLazyQueryHookResult = ReturnType<typeof useQuizzesLazyQuery>;
export type QuizzesSuspenseQueryHookResult = ReturnType<typeof useQuizzesSuspenseQuery>;
export type QuizzesQueryResult = ApolloReactCommon.QueryResult<QuizzesQuery, QuizzesQueryVariables>;
export const QuizSummaryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"QuizSummary"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"quizSummary"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuizFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Quiz"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"passingScorePercent"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"bestScorePercent"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useQuizSummaryQuery__
 *
 * To run a query within a React component, call `useQuizSummaryQuery` and pass it any options that fit your needs.
 * When your component renders, `useQuizSummaryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useQuizSummaryQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useQuizSummaryQuery(baseOptions: ApolloReactHooks.QueryHookOptions<QuizSummaryQuery, QuizSummaryQueryVariables> & ({ variables: QuizSummaryQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<QuizSummaryQuery, QuizSummaryQueryVariables>(QuizSummaryDocument, options);
      }
export function useQuizSummaryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<QuizSummaryQuery, QuizSummaryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<QuizSummaryQuery, QuizSummaryQueryVariables>(QuizSummaryDocument, options);
        }
export function useQuizSummarySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<QuizSummaryQuery, QuizSummaryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizSummaryQuery, QuizSummaryQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizSummarySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizSummaryQuery, QuizSummaryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizSummaryQuery | undefined, QuizSummaryQueryVariables>;
export function useQuizSummarySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizSummaryQuery, QuizSummaryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<QuizSummaryQuery, QuizSummaryQueryVariables>(QuizSummaryDocument, options as any);
        }
export type QuizSummaryQueryHookResult = ReturnType<typeof useQuizSummaryQuery>;
export type QuizSummaryLazyQueryHookResult = ReturnType<typeof useQuizSummaryLazyQuery>;
export type QuizSummarySuspenseQueryHookResult = ReturnType<typeof useQuizSummarySuspenseQuery>;
export type QuizSummaryQueryResult = ApolloReactCommon.QueryResult<QuizSummaryQuery, QuizSummaryQueryVariables>;
export const QuizAttemptHistoryDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"QuizAttemptHistory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"quizId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"quizAttemptHistory"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"quizId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"quizId"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"quizId"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"passed"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useQuizAttemptHistoryQuery__
 *
 * To run a query within a React component, call `useQuizAttemptHistoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useQuizAttemptHistoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useQuizAttemptHistoryQuery({
 *   variables: {
 *      quizId: // value for 'quizId'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useQuizAttemptHistoryQuery(baseOptions: ApolloReactHooks.QueryHookOptions<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables> & ({ variables: QuizAttemptHistoryQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>(QuizAttemptHistoryDocument, options);
      }
export function useQuizAttemptHistoryLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>(QuizAttemptHistoryDocument, options);
        }
export function useQuizAttemptHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizAttemptHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizAttemptHistoryQuery | undefined, QuizAttemptHistoryQueryVariables>;
export function useQuizAttemptHistorySuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>(QuizAttemptHistoryDocument, options as any);
        }
export type QuizAttemptHistoryQueryHookResult = ReturnType<typeof useQuizAttemptHistoryQuery>;
export type QuizAttemptHistoryLazyQueryHookResult = ReturnType<typeof useQuizAttemptHistoryLazyQuery>;
export type QuizAttemptHistorySuspenseQueryHookResult = ReturnType<typeof useQuizAttemptHistorySuspenseQuery>;
export type QuizAttemptHistoryQueryResult = ApolloReactCommon.QueryResult<QuizAttemptHistoryQuery, QuizAttemptHistoryQueryVariables>;
export const StartQuizAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"StartQuizAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"quizId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startQuizAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"quizId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"quizId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuizAttemptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuizAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"quizId"}},{"kind":"Field","name":{"kind":"Name","value":"quizTitle"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"maxScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"passed"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}}]}}]} as unknown as DocumentNode;
export type StartQuizAttemptMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<StartQuizAttemptMutation, StartQuizAttemptMutationVariables>) => Promise<any>;

/**
 * __useStartQuizAttemptMutation__
 *
 * To run a mutation, you first call `useStartQuizAttemptMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartQuizAttemptMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startQuizAttemptMutation, { data, loading, error }] = useStartQuizAttemptMutation({
 *   variables: {
 *      quizId: // value for 'quizId'
 *   },
 * });
 */
export function useStartQuizAttemptMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartQuizAttemptMutation, StartQuizAttemptMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<StartQuizAttemptMutation, StartQuizAttemptMutationVariables>(StartQuizAttemptDocument, options);
      }
export type StartQuizAttemptMutationHookResult = ReturnType<typeof useStartQuizAttemptMutation>;
export type StartQuizAttemptMutationResult = ApolloReactCommon.MutationResult<StartQuizAttemptMutation>;
export type StartQuizAttemptMutationOptions = ApolloReactCommon.MutationHookOptions<StartQuizAttemptMutation, StartQuizAttemptMutationVariables>;
export const QuizPaperDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"QuizPaper"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"quizPaper"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"attemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attemptId"}},{"kind":"Field","name":{"kind":"Name","value":"quizId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"timeLimitSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"questions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"questionType"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"prompt"}},{"kind":"Field","name":{"kind":"Name","value":"points"}},{"kind":"Field","name":{"kind":"Name","value":"beforeText"}},{"kind":"Field","name":{"kind":"Name","value":"afterText"}},{"kind":"Field","name":{"kind":"Name","value":"originalSentence"}},{"kind":"Field","name":{"kind":"Name","value":"rewriteKeyword"}},{"kind":"Field","name":{"kind":"Name","value":"options"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"label"}},{"kind":"Field","name":{"kind":"Name","value":"content"}}]}},{"kind":"Field","name":{"kind":"Name","value":"wordBank"}},{"kind":"Field","name":{"kind":"Name","value":"scrambledWords"}},{"kind":"Field","name":{"kind":"Name","value":"leftTexts"}},{"kind":"Field","name":{"kind":"Name","value":"rightTexts"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useQuizPaperQuery__
 *
 * To run a query within a React component, call `useQuizPaperQuery` and pass it any options that fit your needs.
 * When your component renders, `useQuizPaperQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useQuizPaperQuery({
 *   variables: {
 *      attemptId: // value for 'attemptId'
 *   },
 * });
 */
export function useQuizPaperQuery(baseOptions: ApolloReactHooks.QueryHookOptions<QuizPaperQuery, QuizPaperQueryVariables> & ({ variables: QuizPaperQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<QuizPaperQuery, QuizPaperQueryVariables>(QuizPaperDocument, options);
      }
export function useQuizPaperLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<QuizPaperQuery, QuizPaperQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<QuizPaperQuery, QuizPaperQueryVariables>(QuizPaperDocument, options);
        }
export function useQuizPaperSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<QuizPaperQuery, QuizPaperQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizPaperQuery, QuizPaperQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizPaperSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizPaperQuery, QuizPaperQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizPaperQuery | undefined, QuizPaperQueryVariables>;
export function useQuizPaperSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizPaperQuery, QuizPaperQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<QuizPaperQuery, QuizPaperQueryVariables>(QuizPaperDocument, options as any);
        }
export type QuizPaperQueryHookResult = ReturnType<typeof useQuizPaperQuery>;
export type QuizPaperLazyQueryHookResult = ReturnType<typeof useQuizPaperLazyQuery>;
export type QuizPaperSuspenseQueryHookResult = ReturnType<typeof useQuizPaperSuspenseQuery>;
export type QuizPaperQueryResult = ApolloReactCommon.QueryResult<QuizPaperQuery, QuizPaperQueryVariables>;
export const QuizAttemptResultDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"QuizAttemptResult"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"quizAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuizAttemptFields"}},{"kind":"Field","name":{"kind":"Name","value":"reviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuizReviewFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuizAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"quizId"}},{"kind":"Field","name":{"kind":"Name","value":"quizTitle"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"maxScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"passed"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuizQuestionReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionId"}},{"kind":"Field","name":{"kind":"Name","value":"questionType"}},{"kind":"Field","name":{"kind":"Name","value":"prompt"}},{"kind":"Field","name":{"kind":"Name","value":"userAnswerText"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerText"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"pointsEarned"}},{"kind":"Field","name":{"kind":"Name","value":"pointsPossible"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}}]} as unknown as DocumentNode;

/**
 * __useQuizAttemptResultQuery__
 *
 * To run a query within a React component, call `useQuizAttemptResultQuery` and pass it any options that fit your needs.
 * When your component renders, `useQuizAttemptResultQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useQuizAttemptResultQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useQuizAttemptResultQuery(baseOptions: ApolloReactHooks.QueryHookOptions<QuizAttemptResultQuery, QuizAttemptResultQueryVariables> & ({ variables: QuizAttemptResultQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>(QuizAttemptResultDocument, options);
      }
export function useQuizAttemptResultLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>(QuizAttemptResultDocument, options);
        }
export function useQuizAttemptResultSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizAttemptResultSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<QuizAttemptResultQuery | undefined, QuizAttemptResultQueryVariables>;
export function useQuizAttemptResultSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>(QuizAttemptResultDocument, options as any);
        }
export type QuizAttemptResultQueryHookResult = ReturnType<typeof useQuizAttemptResultQuery>;
export type QuizAttemptResultLazyQueryHookResult = ReturnType<typeof useQuizAttemptResultLazyQuery>;
export type QuizAttemptResultSuspenseQueryHookResult = ReturnType<typeof useQuizAttemptResultSuspenseQuery>;
export type QuizAttemptResultQueryResult = ApolloReactCommon.QueryResult<QuizAttemptResultQuery, QuizAttemptResultQueryVariables>;
export const SubmitQuizAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SubmitQuizAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"answers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"QuizAnswerInput"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"submitQuizAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"attemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"attemptId"}}},{"kind":"Argument","name":{"kind":"Name","value":"answers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"answers"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuizAttemptFields"}},{"kind":"Field","name":{"kind":"Name","value":"reviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"QuizReviewFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuizAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"quizId"}},{"kind":"Field","name":{"kind":"Name","value":"quizTitle"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}},{"kind":"Field","name":{"kind":"Name","value":"submittedAt"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"maxScore"}},{"kind":"Field","name":{"kind":"Name","value":"scorePercentage"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerCount"}},{"kind":"Field","name":{"kind":"Name","value":"questionCount"}},{"kind":"Field","name":{"kind":"Name","value":"passed"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"QuizReviewFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"QuizQuestionReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"questionId"}},{"kind":"Field","name":{"kind":"Name","value":"questionType"}},{"kind":"Field","name":{"kind":"Name","value":"prompt"}},{"kind":"Field","name":{"kind":"Name","value":"userAnswerText"}},{"kind":"Field","name":{"kind":"Name","value":"correctAnswerText"}},{"kind":"Field","name":{"kind":"Name","value":"correct"}},{"kind":"Field","name":{"kind":"Name","value":"pointsEarned"}},{"kind":"Field","name":{"kind":"Name","value":"pointsPossible"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}}]} as unknown as DocumentNode;
export type SubmitQuizAttemptMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SubmitQuizAttemptMutation, SubmitQuizAttemptMutationVariables>) => Promise<any>;

/**
 * __useSubmitQuizAttemptMutation__
 *
 * To run a mutation, you first call `useSubmitQuizAttemptMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitQuizAttemptMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitQuizAttemptMutation, { data, loading, error }] = useSubmitQuizAttemptMutation({
 *   variables: {
 *      attemptId: // value for 'attemptId'
 *      answers: // value for 'answers'
 *   },
 * });
 */
export function useSubmitQuizAttemptMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SubmitQuizAttemptMutation, SubmitQuizAttemptMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SubmitQuizAttemptMutation, SubmitQuizAttemptMutationVariables>(SubmitQuizAttemptDocument, options);
      }
export type SubmitQuizAttemptMutationHookResult = ReturnType<typeof useSubmitQuizAttemptMutation>;
export type SubmitQuizAttemptMutationResult = ApolloReactCommon.MutationResult<SubmitQuizAttemptMutation>;
export type SubmitQuizAttemptMutationOptions = ApolloReactCommon.MutationHookOptions<SubmitQuizAttemptMutation, SubmitQuizAttemptMutationVariables>;
export const LearnerRoadmapDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"LearnerRoadmap"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"roadmap"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RoadmapFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RoadmapFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Roadmap"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"goalType"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificate"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"startLevel"}},{"kind":"Field","name":{"kind":"Name","value":"startScore"}},{"kind":"Field","name":{"kind":"Name","value":"dailyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"adjusting"}},{"kind":"Field","name":{"kind":"Name","value":"pendingReason"}},{"kind":"Field","name":{"kind":"Name","value":"failureCode"}},{"kind":"Field","name":{"kind":"Name","value":"schedule"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}},{"kind":"Field","name":{"kind":"Name","value":"stages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"fromLevel"}},{"kind":"Field","name":{"kind":"Name","value":"toLevel"}},{"kind":"Field","name":{"kind":"Name","value":"focusSkills"}},{"kind":"Field","name":{"kind":"Name","value":"plannedStart"}},{"kind":"Field","name":{"kind":"Name","value":"plannedEnd"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"percentDone"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"contentId"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"skill"}},{"kind":"Field","name":{"kind":"Name","value":"required"}},{"kind":"Field","name":{"kind":"Name","value":"targetPercent"}},{"kind":"Field","name":{"kind":"Name","value":"plannedWeek"}},{"kind":"Field","name":{"kind":"Name","value":"estimatedMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"percentDone"}},{"kind":"Field","name":{"kind":"Name","value":"done"}}]}},{"kind":"Field","name":{"kind":"Name","value":"milestone"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"requiredScore"}},{"kind":"Field","name":{"kind":"Name","value":"requiredLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"resultScore"}},{"kind":"Field","name":{"kind":"Name","value":"resultLevel"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}},{"kind":"Field","name":{"kind":"Name","value":"achievedAt"}},{"kind":"Field","name":{"kind":"Name","value":"ready"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"adjustments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useLearnerRoadmapQuery__
 *
 * To run a query within a React component, call `useLearnerRoadmapQuery` and pass it any options that fit your needs.
 * When your component renders, `useLearnerRoadmapQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLearnerRoadmapQuery({
 *   variables: {
 *   },
 * });
 */
export function useLearnerRoadmapQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>(LearnerRoadmapDocument, options);
      }
export function useLearnerRoadmapLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>(LearnerRoadmapDocument, options);
        }
export function useLearnerRoadmapSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useLearnerRoadmapSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LearnerRoadmapQuery | undefined, LearnerRoadmapQueryVariables>;
export function useLearnerRoadmapSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>(LearnerRoadmapDocument, options as any);
        }
export type LearnerRoadmapQueryHookResult = ReturnType<typeof useLearnerRoadmapQuery>;
export type LearnerRoadmapLazyQueryHookResult = ReturnType<typeof useLearnerRoadmapLazyQuery>;
export type LearnerRoadmapSuspenseQueryHookResult = ReturnType<typeof useLearnerRoadmapSuspenseQuery>;
export type LearnerRoadmapQueryResult = ApolloReactCommon.QueryResult<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>;
export const CreateRoadmapDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateRoadmap"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createRoadmap"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RoadmapFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RoadmapFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Roadmap"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"goalType"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificate"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"startLevel"}},{"kind":"Field","name":{"kind":"Name","value":"startScore"}},{"kind":"Field","name":{"kind":"Name","value":"dailyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"adjusting"}},{"kind":"Field","name":{"kind":"Name","value":"pendingReason"}},{"kind":"Field","name":{"kind":"Name","value":"failureCode"}},{"kind":"Field","name":{"kind":"Name","value":"schedule"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}},{"kind":"Field","name":{"kind":"Name","value":"stages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"fromLevel"}},{"kind":"Field","name":{"kind":"Name","value":"toLevel"}},{"kind":"Field","name":{"kind":"Name","value":"focusSkills"}},{"kind":"Field","name":{"kind":"Name","value":"plannedStart"}},{"kind":"Field","name":{"kind":"Name","value":"plannedEnd"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"percentDone"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"contentId"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"skill"}},{"kind":"Field","name":{"kind":"Name","value":"required"}},{"kind":"Field","name":{"kind":"Name","value":"targetPercent"}},{"kind":"Field","name":{"kind":"Name","value":"plannedWeek"}},{"kind":"Field","name":{"kind":"Name","value":"estimatedMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"percentDone"}},{"kind":"Field","name":{"kind":"Name","value":"done"}}]}},{"kind":"Field","name":{"kind":"Name","value":"milestone"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"requiredScore"}},{"kind":"Field","name":{"kind":"Name","value":"requiredLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"resultScore"}},{"kind":"Field","name":{"kind":"Name","value":"resultLevel"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}},{"kind":"Field","name":{"kind":"Name","value":"achievedAt"}},{"kind":"Field","name":{"kind":"Name","value":"ready"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"adjustments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode;
export type CreateRoadmapMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CreateRoadmapMutation, CreateRoadmapMutationVariables>) => Promise<any>;

/**
 * __useCreateRoadmapMutation__
 *
 * To run a mutation, you first call `useCreateRoadmapMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateRoadmapMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createRoadmapMutation, { data, loading, error }] = useCreateRoadmapMutation({
 *   variables: {
 *   },
 * });
 */
export function useCreateRoadmapMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateRoadmapMutation, CreateRoadmapMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateRoadmapMutation, CreateRoadmapMutationVariables>(CreateRoadmapDocument, options);
      }
export type CreateRoadmapMutationHookResult = ReturnType<typeof useCreateRoadmapMutation>;
export type CreateRoadmapMutationResult = ApolloReactCommon.MutationResult<CreateRoadmapMutation>;
export type CreateRoadmapMutationOptions = ApolloReactCommon.MutationHookOptions<CreateRoadmapMutation, CreateRoadmapMutationVariables>;
export const AbandonRoadmapDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AbandonRoadmap"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abandonRoadmap"}}]}}]} as unknown as DocumentNode;
export type AbandonRoadmapMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<AbandonRoadmapMutation, AbandonRoadmapMutationVariables>) => Promise<any>;

/**
 * __useAbandonRoadmapMutation__
 *
 * To run a mutation, you first call `useAbandonRoadmapMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAbandonRoadmapMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [abandonRoadmapMutation, { data, loading, error }] = useAbandonRoadmapMutation({
 *   variables: {
 *   },
 * });
 */
export function useAbandonRoadmapMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<AbandonRoadmapMutation, AbandonRoadmapMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<AbandonRoadmapMutation, AbandonRoadmapMutationVariables>(AbandonRoadmapDocument, options);
      }
export type AbandonRoadmapMutationHookResult = ReturnType<typeof useAbandonRoadmapMutation>;
export type AbandonRoadmapMutationResult = ApolloReactCommon.MutationResult<AbandonRoadmapMutation>;
export type AbandonRoadmapMutationOptions = ApolloReactCommon.MutationHookOptions<AbandonRoadmapMutation, AbandonRoadmapMutationVariables>;
export const RecordMilestoneSittingDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RecordMilestoneSitting"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"milestoneId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"examAttemptId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recordMilestoneSitting"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"milestoneId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"milestoneId"}}},{"kind":"Argument","name":{"kind":"Name","value":"examAttemptId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"examAttemptId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RoadmapFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RoadmapFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Roadmap"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"goalType"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificate"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"startLevel"}},{"kind":"Field","name":{"kind":"Name","value":"startScore"}},{"kind":"Field","name":{"kind":"Name","value":"dailyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"adjusting"}},{"kind":"Field","name":{"kind":"Name","value":"pendingReason"}},{"kind":"Field","name":{"kind":"Name","value":"failureCode"}},{"kind":"Field","name":{"kind":"Name","value":"schedule"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}},{"kind":"Field","name":{"kind":"Name","value":"stages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"fromLevel"}},{"kind":"Field","name":{"kind":"Name","value":"toLevel"}},{"kind":"Field","name":{"kind":"Name","value":"focusSkills"}},{"kind":"Field","name":{"kind":"Name","value":"plannedStart"}},{"kind":"Field","name":{"kind":"Name","value":"plannedEnd"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"percentDone"}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"contentId"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"skill"}},{"kind":"Field","name":{"kind":"Name","value":"required"}},{"kind":"Field","name":{"kind":"Name","value":"targetPercent"}},{"kind":"Field","name":{"kind":"Name","value":"plannedWeek"}},{"kind":"Field","name":{"kind":"Name","value":"estimatedMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"percentDone"}},{"kind":"Field","name":{"kind":"Name","value":"done"}}]}},{"kind":"Field","name":{"kind":"Name","value":"milestone"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"requiredScore"}},{"kind":"Field","name":{"kind":"Name","value":"requiredLevel"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"resultScore"}},{"kind":"Field","name":{"kind":"Name","value":"resultLevel"}},{"kind":"Field","name":{"kind":"Name","value":"attemptCount"}},{"kind":"Field","name":{"kind":"Name","value":"achievedAt"}},{"kind":"Field","name":{"kind":"Name","value":"ready"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"adjustments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode;
export type RecordMilestoneSittingMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<RecordMilestoneSittingMutation, RecordMilestoneSittingMutationVariables>) => Promise<any>;

/**
 * __useRecordMilestoneSittingMutation__
 *
 * To run a mutation, you first call `useRecordMilestoneSittingMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRecordMilestoneSittingMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [recordMilestoneSittingMutation, { data, loading, error }] = useRecordMilestoneSittingMutation({
 *   variables: {
 *      milestoneId: // value for 'milestoneId'
 *      examAttemptId: // value for 'examAttemptId'
 *   },
 * });
 */
export function useRecordMilestoneSittingMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RecordMilestoneSittingMutation, RecordMilestoneSittingMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RecordMilestoneSittingMutation, RecordMilestoneSittingMutationVariables>(RecordMilestoneSittingDocument, options);
      }
export type RecordMilestoneSittingMutationHookResult = ReturnType<typeof useRecordMilestoneSittingMutation>;
export type RecordMilestoneSittingMutationResult = ApolloReactCommon.MutationResult<RecordMilestoneSittingMutation>;
export type RecordMilestoneSittingMutationOptions = ApolloReactCommon.MutationHookOptions<RecordMilestoneSittingMutation, RecordMilestoneSittingMutationVariables>;
export const LatestLevelCheckDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"LatestLevelCheck"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"latestLevelCheck"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"LevelCheckFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"LevelCheckFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"LevelCheck"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"speakingSkipped"}},{"kind":"Field","name":{"kind":"Name","value":"vocabLevel"}},{"kind":"Field","name":{"kind":"Name","value":"listeningLevel"}},{"kind":"Field","name":{"kind":"Name","value":"speakingLevel"}},{"kind":"Field","name":{"kind":"Name","value":"provisionalLevel"}},{"kind":"Field","name":{"kind":"Name","value":"resultLevel"}},{"kind":"Field","name":{"kind":"Name","value":"startedAt"}},{"kind":"Field","name":{"kind":"Name","value":"scoredAt"}}]}}]} as unknown as DocumentNode;

/**
 * __useLatestLevelCheckQuery__
 *
 * To run a query within a React component, call `useLatestLevelCheckQuery` and pass it any options that fit your needs.
 * When your component renders, `useLatestLevelCheckQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLatestLevelCheckQuery({
 *   variables: {
 *   },
 * });
 */
export function useLatestLevelCheckQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>(LatestLevelCheckDocument, options);
      }
export function useLatestLevelCheckLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>(LatestLevelCheckDocument, options);
        }
export function useLatestLevelCheckSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useLatestLevelCheckSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<LatestLevelCheckQuery | undefined, LatestLevelCheckQueryVariables>;
export function useLatestLevelCheckSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>(LatestLevelCheckDocument, options as any);
        }
export type LatestLevelCheckQueryHookResult = ReturnType<typeof useLatestLevelCheckQuery>;
export type LatestLevelCheckLazyQueryHookResult = ReturnType<typeof useLatestLevelCheckLazyQuery>;
export type LatestLevelCheckSuspenseQueryHookResult = ReturnType<typeof useLatestLevelCheckSuspenseQuery>;
export type LatestLevelCheckQueryResult = ApolloReactCommon.QueryResult<LatestLevelCheckQuery, LatestLevelCheckQueryVariables>;
export const StartLevelCheckDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"StartLevelCheck"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startLevelCheck"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"examAttemptId"}},{"kind":"Field","name":{"kind":"Name","value":"examId"}},{"kind":"Field","name":{"kind":"Name","value":"resumed"}}]}}]}}]} as unknown as DocumentNode;
export type StartLevelCheckMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<StartLevelCheckMutation, StartLevelCheckMutationVariables>) => Promise<any>;

/**
 * __useStartLevelCheckMutation__
 *
 * To run a mutation, you first call `useStartLevelCheckMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartLevelCheckMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startLevelCheckMutation, { data, loading, error }] = useStartLevelCheckMutation({
 *   variables: {
 *   },
 * });
 */
export function useStartLevelCheckMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartLevelCheckMutation, StartLevelCheckMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<StartLevelCheckMutation, StartLevelCheckMutationVariables>(StartLevelCheckDocument, options);
      }
export type StartLevelCheckMutationHookResult = ReturnType<typeof useStartLevelCheckMutation>;
export type StartLevelCheckMutationResult = ApolloReactCommon.MutationResult<StartLevelCheckMutation>;
export type StartLevelCheckMutationOptions = ApolloReactCommon.MutationHookOptions<StartLevelCheckMutation, StartLevelCheckMutationVariables>;
export const MySupportTicketsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MySupportTickets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"mySupportTickets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SupportTicketFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SupportTicketFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SupportTicket"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"reporterId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"handledBy"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"version"}}]}}]} as unknown as DocumentNode;

/**
 * __useMySupportTicketsQuery__
 *
 * To run a query within a React component, call `useMySupportTicketsQuery` and pass it any options that fit your needs.
 * When your component renders, `useMySupportTicketsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMySupportTicketsQuery({
 *   variables: {
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useMySupportTicketsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MySupportTicketsQuery, MySupportTicketsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MySupportTicketsQuery, MySupportTicketsQueryVariables>(MySupportTicketsDocument, options);
      }
export function useMySupportTicketsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MySupportTicketsQuery, MySupportTicketsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MySupportTicketsQuery, MySupportTicketsQueryVariables>(MySupportTicketsDocument, options);
        }
export function useMySupportTicketsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MySupportTicketsQuery, MySupportTicketsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MySupportTicketsQuery, MySupportTicketsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useMySupportTicketsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MySupportTicketsQuery, MySupportTicketsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MySupportTicketsQuery | undefined, MySupportTicketsQueryVariables>;
export function useMySupportTicketsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MySupportTicketsQuery, MySupportTicketsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MySupportTicketsQuery, MySupportTicketsQueryVariables>(MySupportTicketsDocument, options as any);
        }
export type MySupportTicketsQueryHookResult = ReturnType<typeof useMySupportTicketsQuery>;
export type MySupportTicketsLazyQueryHookResult = ReturnType<typeof useMySupportTicketsLazyQuery>;
export type MySupportTicketsSuspenseQueryHookResult = ReturnType<typeof useMySupportTicketsSuspenseQuery>;
export type MySupportTicketsQueryResult = ApolloReactCommon.QueryResult<MySupportTicketsQuery, MySupportTicketsQueryVariables>;
export const AdminSupportTicketsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminSupportTickets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"SupportTicketStatus"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminSupportTickets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SupportTicketFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SupportTicketFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SupportTicket"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"reporterId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"handledBy"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"version"}}]}}]} as unknown as DocumentNode;

/**
 * __useAdminSupportTicketsQuery__
 *
 * To run a query within a React component, call `useAdminSupportTicketsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminSupportTicketsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminSupportTicketsQuery({
 *   variables: {
 *      status: // value for 'status'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useAdminSupportTicketsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>(AdminSupportTicketsDocument, options);
      }
export function useAdminSupportTicketsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>(AdminSupportTicketsDocument, options);
        }
export function useAdminSupportTicketsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminSupportTicketsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<AdminSupportTicketsQuery | undefined, AdminSupportTicketsQueryVariables>;
export function useAdminSupportTicketsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>(AdminSupportTicketsDocument, options as any);
        }
export type AdminSupportTicketsQueryHookResult = ReturnType<typeof useAdminSupportTicketsQuery>;
export type AdminSupportTicketsLazyQueryHookResult = ReturnType<typeof useAdminSupportTicketsLazyQuery>;
export type AdminSupportTicketsSuspenseQueryHookResult = ReturnType<typeof useAdminSupportTicketsSuspenseQuery>;
export type AdminSupportTicketsQueryResult = ApolloReactCommon.QueryResult<AdminSupportTicketsQuery, AdminSupportTicketsQueryVariables>;
export const CreateSupportTicketDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateSupportTicket"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateSupportTicketInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createSupportTicket"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SupportTicketFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SupportTicketFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SupportTicket"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"reporterId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"handledBy"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"version"}}]}}]} as unknown as DocumentNode;
export type CreateSupportTicketMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CreateSupportTicketMutation, CreateSupportTicketMutationVariables>) => Promise<any>;

/**
 * __useCreateSupportTicketMutation__
 *
 * To run a mutation, you first call `useCreateSupportTicketMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateSupportTicketMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createSupportTicketMutation, { data, loading, error }] = useCreateSupportTicketMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateSupportTicketMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateSupportTicketMutation, CreateSupportTicketMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateSupportTicketMutation, CreateSupportTicketMutationVariables>(CreateSupportTicketDocument, options);
      }
export type CreateSupportTicketMutationHookResult = ReturnType<typeof useCreateSupportTicketMutation>;
export type CreateSupportTicketMutationResult = ApolloReactCommon.MutationResult<CreateSupportTicketMutation>;
export type CreateSupportTicketMutationOptions = ApolloReactCommon.MutationHookOptions<CreateSupportTicketMutation, CreateSupportTicketMutationVariables>;
export const StartSupportImageUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"StartSupportImageUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contentType"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contentLength"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"startSupportImageUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contentType"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contentType"}}},{"kind":"Argument","name":{"kind":"Name","value":"contentLength"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contentLength"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imageId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"contentType"}}]}}]}}]} as unknown as DocumentNode;
export type StartSupportImageUploadMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<StartSupportImageUploadMutation, StartSupportImageUploadMutationVariables>) => Promise<any>;

/**
 * __useStartSupportImageUploadMutation__
 *
 * To run a mutation, you first call `useStartSupportImageUploadMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartSupportImageUploadMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startSupportImageUploadMutation, { data, loading, error }] = useStartSupportImageUploadMutation({
 *   variables: {
 *      contentType: // value for 'contentType'
 *      contentLength: // value for 'contentLength'
 *   },
 * });
 */
export function useStartSupportImageUploadMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<StartSupportImageUploadMutation, StartSupportImageUploadMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<StartSupportImageUploadMutation, StartSupportImageUploadMutationVariables>(StartSupportImageUploadDocument, options);
      }
export type StartSupportImageUploadMutationHookResult = ReturnType<typeof useStartSupportImageUploadMutation>;
export type StartSupportImageUploadMutationResult = ApolloReactCommon.MutationResult<StartSupportImageUploadMutation>;
export type StartSupportImageUploadMutationOptions = ApolloReactCommon.MutationHookOptions<StartSupportImageUploadMutation, StartSupportImageUploadMutationVariables>;
export const HandleSupportTicketDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"HandleSupportTicket"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"HandleSupportTicketInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"handleSupportTicket"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SupportTicketFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SupportTicketFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SupportTicket"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"reporterId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"imageUrl"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"handledBy"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"version"}}]}}]} as unknown as DocumentNode;
export type HandleSupportTicketMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<HandleSupportTicketMutation, HandleSupportTicketMutationVariables>) => Promise<any>;

/**
 * __useHandleSupportTicketMutation__
 *
 * To run a mutation, you first call `useHandleSupportTicketMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useHandleSupportTicketMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [handleSupportTicketMutation, { data, loading, error }] = useHandleSupportTicketMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useHandleSupportTicketMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<HandleSupportTicketMutation, HandleSupportTicketMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<HandleSupportTicketMutation, HandleSupportTicketMutationVariables>(HandleSupportTicketDocument, options);
      }
export type HandleSupportTicketMutationHookResult = ReturnType<typeof useHandleSupportTicketMutation>;
export type HandleSupportTicketMutationResult = ApolloReactCommon.MutationResult<HandleSupportTicketMutation>;
export type HandleSupportTicketMutationOptions = ApolloReactCommon.MutationHookOptions<HandleSupportTicketMutation, HandleSupportTicketMutationVariables>;
export const MyTourStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MyTourStatus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"myTourStatus"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"completed"}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useMyTourStatusQuery__
 *
 * To run a query within a React component, call `useMyTourStatusQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyTourStatusQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyTourStatusQuery({
 *   variables: {
 *   },
 * });
 */
export function useMyTourStatusQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MyTourStatusQuery, MyTourStatusQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MyTourStatusQuery, MyTourStatusQueryVariables>(MyTourStatusDocument, options);
      }
export function useMyTourStatusLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MyTourStatusQuery, MyTourStatusQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MyTourStatusQuery, MyTourStatusQueryVariables>(MyTourStatusDocument, options);
        }
export function useMyTourStatusSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<MyTourStatusQuery, MyTourStatusQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyTourStatusQuery, MyTourStatusQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useMyTourStatusSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyTourStatusQuery, MyTourStatusQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<MyTourStatusQuery | undefined, MyTourStatusQueryVariables>;
export function useMyTourStatusSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyTourStatusQuery, MyTourStatusQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MyTourStatusQuery, MyTourStatusQueryVariables>(MyTourStatusDocument, options as any);
        }
export type MyTourStatusQueryHookResult = ReturnType<typeof useMyTourStatusQuery>;
export type MyTourStatusLazyQueryHookResult = ReturnType<typeof useMyTourStatusLazyQuery>;
export type MyTourStatusSuspenseQueryHookResult = ReturnType<typeof useMyTourStatusSuspenseQuery>;
export type MyTourStatusQueryResult = ApolloReactCommon.QueryResult<MyTourStatusQuery, MyTourStatusQueryVariables>;
export const CompleteMyTourDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CompleteMyTour"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"completeMyTour"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"completed"}}]}}]}}]} as unknown as DocumentNode;
export type CompleteMyTourMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<CompleteMyTourMutation, CompleteMyTourMutationVariables>) => Promise<any>;

/**
 * __useCompleteMyTourMutation__
 *
 * To run a mutation, you first call `useCompleteMyTourMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCompleteMyTourMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [completeMyTourMutation, { data, loading, error }] = useCompleteMyTourMutation({
 *   variables: {
 *   },
 * });
 */
export function useCompleteMyTourMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CompleteMyTourMutation, CompleteMyTourMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CompleteMyTourMutation, CompleteMyTourMutationVariables>(CompleteMyTourDocument, options);
      }
export type CompleteMyTourMutationHookResult = ReturnType<typeof useCompleteMyTourMutation>;
export type CompleteMyTourMutationResult = ApolloReactCommon.MutationResult<CompleteMyTourMutation>;
export type CompleteMyTourMutationOptions = ApolloReactCommon.MutationHookOptions<CompleteMyTourMutation, CompleteMyTourMutationVariables>;
export const TranslationSetsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TranslationSets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"topic"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"size"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"translationSets"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"topic"},"value":{"kind":"Variable","name":{"kind":"Name","value":"topic"}}},{"kind":"Argument","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"Variable","name":{"kind":"Name","value":"size"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TranslationSetFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"page"}},{"kind":"Field","name":{"kind":"Name","value":"size"}},{"kind":"Field","name":{"kind":"Name","value":"totalItems"}},{"kind":"Field","name":{"kind":"Name","value":"totalPages"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TranslationSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TranslationSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"gradedCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useTranslationSetsQuery__
 *
 * To run a query within a React component, call `useTranslationSetsQuery` and pass it any options that fit your needs.
 * When your component renders, `useTranslationSetsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTranslationSetsQuery({
 *   variables: {
 *      topic: // value for 'topic'
 *      title: // value for 'title'
 *      page: // value for 'page'
 *      size: // value for 'size'
 *   },
 * });
 */
export function useTranslationSetsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<TranslationSetsQuery, TranslationSetsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TranslationSetsQuery, TranslationSetsQueryVariables>(TranslationSetsDocument, options);
      }
export function useTranslationSetsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TranslationSetsQuery, TranslationSetsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TranslationSetsQuery, TranslationSetsQueryVariables>(TranslationSetsDocument, options);
        }
export function useTranslationSetsSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TranslationSetsQuery, TranslationSetsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TranslationSetsQuery, TranslationSetsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTranslationSetsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TranslationSetsQuery, TranslationSetsQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TranslationSetsQuery | undefined, TranslationSetsQueryVariables>;
export function useTranslationSetsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TranslationSetsQuery, TranslationSetsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TranslationSetsQuery, TranslationSetsQueryVariables>(TranslationSetsDocument, options as any);
        }
export type TranslationSetsQueryHookResult = ReturnType<typeof useTranslationSetsQuery>;
export type TranslationSetsLazyQueryHookResult = ReturnType<typeof useTranslationSetsLazyQuery>;
export type TranslationSetsSuspenseQueryHookResult = ReturnType<typeof useTranslationSetsSuspenseQuery>;
export type TranslationSetsQueryResult = ApolloReactCommon.QueryResult<TranslationSetsQuery, TranslationSetsQueryVariables>;
export const TranslationSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TranslationSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"translationSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"set"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TranslationSetFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"items"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"orderNo"}},{"kind":"Field","name":{"kind":"Name","value":"sourceVi"}},{"kind":"Field","name":{"kind":"Name","value":"latestAttempt"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"score"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TranslationSetFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TranslationSet"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"topic"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"itemCount"}},{"kind":"Field","name":{"kind":"Name","value":"gradedCount"}}]}}]} as unknown as DocumentNode;

/**
 * __useTranslationSetQuery__
 *
 * To run a query within a React component, call `useTranslationSetQuery` and pass it any options that fit your needs.
 * When your component renders, `useTranslationSetQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTranslationSetQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useTranslationSetQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TranslationSetQuery, TranslationSetQueryVariables> & ({ variables: TranslationSetQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TranslationSetQuery, TranslationSetQueryVariables>(TranslationSetDocument, options);
      }
export function useTranslationSetLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TranslationSetQuery, TranslationSetQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TranslationSetQuery, TranslationSetQueryVariables>(TranslationSetDocument, options);
        }
export function useTranslationSetSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TranslationSetQuery, TranslationSetQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TranslationSetQuery, TranslationSetQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTranslationSetSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TranslationSetQuery, TranslationSetQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TranslationSetQuery | undefined, TranslationSetQueryVariables>;
export function useTranslationSetSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TranslationSetQuery, TranslationSetQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TranslationSetQuery, TranslationSetQueryVariables>(TranslationSetDocument, options as any);
        }
export type TranslationSetQueryHookResult = ReturnType<typeof useTranslationSetQuery>;
export type TranslationSetLazyQueryHookResult = ReturnType<typeof useTranslationSetLazyQuery>;
export type TranslationSetSuspenseQueryHookResult = ReturnType<typeof useTranslationSetSuspenseQuery>;
export type TranslationSetQueryResult = ApolloReactCommon.QueryResult<TranslationSetQuery, TranslationSetQueryVariables>;
export const TranslationAttemptDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"TranslationAttempt"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"translationAttempt"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TranslationAttemptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TranslationAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TranslationAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"setId"}},{"kind":"Field","name":{"kind":"Name","value":"itemId"}},{"kind":"Field","name":{"kind":"Name","value":"sourceVi"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"referenceEn"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"gradedAt"}},{"kind":"Field","name":{"kind":"Name","value":"feedback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verdict"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"improved"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"meaning"}},{"kind":"Field","name":{"kind":"Name","value":"grammar"}},{"kind":"Field","name":{"kind":"Name","value":"vocabulary"}},{"kind":"Field","name":{"kind":"Name","value":"naturalness"}}]}},{"kind":"Field","name":{"kind":"Name","value":"errors"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"original"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useTranslationAttemptQuery__
 *
 * To run a query within a React component, call `useTranslationAttemptQuery` and pass it any options that fit your needs.
 * When your component renders, `useTranslationAttemptQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useTranslationAttemptQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useTranslationAttemptQuery(baseOptions: ApolloReactHooks.QueryHookOptions<TranslationAttemptQuery, TranslationAttemptQueryVariables> & ({ variables: TranslationAttemptQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<TranslationAttemptQuery, TranslationAttemptQueryVariables>(TranslationAttemptDocument, options);
      }
export function useTranslationAttemptLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<TranslationAttemptQuery, TranslationAttemptQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<TranslationAttemptQuery, TranslationAttemptQueryVariables>(TranslationAttemptDocument, options);
        }
export function useTranslationAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<TranslationAttemptQuery, TranslationAttemptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TranslationAttemptQuery, TranslationAttemptQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTranslationAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TranslationAttemptQuery, TranslationAttemptQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<TranslationAttemptQuery | undefined, TranslationAttemptQueryVariables>;
export function useTranslationAttemptSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<TranslationAttemptQuery, TranslationAttemptQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<TranslationAttemptQuery, TranslationAttemptQueryVariables>(TranslationAttemptDocument, options as any);
        }
export type TranslationAttemptQueryHookResult = ReturnType<typeof useTranslationAttemptQuery>;
export type TranslationAttemptLazyQueryHookResult = ReturnType<typeof useTranslationAttemptLazyQuery>;
export type TranslationAttemptSuspenseQueryHookResult = ReturnType<typeof useTranslationAttemptSuspenseQuery>;
export type TranslationAttemptQueryResult = ApolloReactCommon.QueryResult<TranslationAttemptQuery, TranslationAttemptQueryVariables>;
export const SubmitTranslationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SubmitTranslation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"itemId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"response"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"submitTranslation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"itemId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"itemId"}}},{"kind":"Argument","name":{"kind":"Name","value":"response"},"value":{"kind":"Variable","name":{"kind":"Name","value":"response"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TranslationAttemptFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TranslationAttemptFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"TranslationAttempt"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"setId"}},{"kind":"Field","name":{"kind":"Name","value":"itemId"}},{"kind":"Field","name":{"kind":"Name","value":"sourceVi"}},{"kind":"Field","name":{"kind":"Name","value":"response"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"score"}},{"kind":"Field","name":{"kind":"Name","value":"errorCode"}},{"kind":"Field","name":{"kind":"Name","value":"referenceEn"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"gradedAt"}},{"kind":"Field","name":{"kind":"Name","value":"feedback"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verdict"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"improved"}},{"kind":"Field","name":{"kind":"Name","value":"parts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"meaning"}},{"kind":"Field","name":{"kind":"Name","value":"grammar"}},{"kind":"Field","name":{"kind":"Name","value":"vocabulary"}},{"kind":"Field","name":{"kind":"Name","value":"naturalness"}}]}},{"kind":"Field","name":{"kind":"Name","value":"errors"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"original"}},{"kind":"Field","name":{"kind":"Name","value":"correction"}},{"kind":"Field","name":{"kind":"Name","value":"explanation"}}]}}]}}]}}]} as unknown as DocumentNode;
export type SubmitTranslationMutationFn = (options?: ApolloReactCommon.MutationFunctionOptions<SubmitTranslationMutation, SubmitTranslationMutationVariables>) => Promise<any>;

/**
 * __useSubmitTranslationMutation__
 *
 * To run a mutation, you first call `useSubmitTranslationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitTranslationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitTranslationMutation, { data, loading, error }] = useSubmitTranslationMutation({
 *   variables: {
 *      itemId: // value for 'itemId'
 *      response: // value for 'response'
 *   },
 * });
 */
export function useSubmitTranslationMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<SubmitTranslationMutation, SubmitTranslationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<SubmitTranslationMutation, SubmitTranslationMutationVariables>(SubmitTranslationDocument, options);
      }
export type SubmitTranslationMutationHookResult = ReturnType<typeof useSubmitTranslationMutation>;
export type SubmitTranslationMutationResult = ApolloReactCommon.MutationResult<SubmitTranslationMutation>;
export type SubmitTranslationMutationOptions = ApolloReactCommon.MutationHookOptions<SubmitTranslationMutation, SubmitTranslationMutationVariables>;
export const CurrentUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CurrentUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"gender"}},{"kind":"Field","name":{"kind":"Name","value":"birthDate"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"bannerUrl"}},{"kind":"Field","name":{"kind":"Name","value":"onboardingStep"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"onboardingState"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"certificateLearner"}},{"kind":"Field","name":{"kind":"Name","value":"currentLevel"}},{"kind":"Field","name":{"kind":"Name","value":"targetCertificateType"}},{"kind":"Field","name":{"kind":"Name","value":"targetScore"}},{"kind":"Field","name":{"kind":"Name","value":"targetDate"}},{"kind":"Field","name":{"kind":"Name","value":"targetLevel"}},{"kind":"Field","name":{"kind":"Name","value":"dailyStudyMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"targetSkills"}},{"kind":"Field","name":{"kind":"Name","value":"placementAttemptId"}}]}}]}}]}}]} as unknown as DocumentNode;

/**
 * __useCurrentUserQuery__
 *
 * To run a query within a React component, call `useCurrentUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentUserQuery({
 *   variables: {
 *   },
 * });
 */
export function useCurrentUserQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options);
      }
export function useCurrentUserLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options);
        }
export function useCurrentUserSuspenseQuery(baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<CurrentUserQuery, CurrentUserQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useCurrentUserSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>): ApolloReactHooks.UseSuspenseQueryResult<CurrentUserQuery | undefined, CurrentUserQueryVariables>;
export function useCurrentUserSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options as any);
        }
export type CurrentUserQueryHookResult = ReturnType<typeof useCurrentUserQuery>;
export type CurrentUserLazyQueryHookResult = ReturnType<typeof useCurrentUserLazyQuery>;
export type CurrentUserSuspenseQueryHookResult = ReturnType<typeof useCurrentUserSuspenseQuery>;
export type CurrentUserQueryResult = ApolloReactCommon.QueryResult<CurrentUserQuery, CurrentUserQueryVariables>;