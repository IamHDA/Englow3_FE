/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
import type * as Types from "./schemaTypes";

import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type AvatarPresetsQueryVariables = Exact<{ [key: string]: never }>;

export type AvatarPresetsQuery = {
  avatarPresets: Array<{ id: string; url: string }>;
};

export type ChooseAvatarMutationVariables = Exact<{
  preset: string | number;
}>;

export type ChooseAvatarMutation = {
  chooseAvatar: { id: string; avatarUrl: string | null };
};

export type UpdateProfileMutationVariables = Exact<{
  input: Types.UpdateProfileInput;
}>;

export type UpdateProfileMutation = {
  updateProfile: {
    id: string;
    email: string;
    fullName: string;
    displayName: string;
    gender: Types.Gender | null;
    birthDate: string | null;
    avatarUrl: string | null;
    bannerUrl: string | null;
    onboardingStep: Types.OnboardingStep;
    onboardingState: {
      certificateLearner: boolean;
      currentLevel: Types.CefrLevel | null;
      targetCertificateType: string | null;
      targetScore: number | null;
      targetDate: string | null;
      targetLevel: Types.CefrLevel | null;
      dailyStudyMinutes: number | null;
      targetSkills: Array<Types.LearningSkill>;
    } | null;
  };
};

export type AdminOverviewQueryVariables = Exact<{ [key: string]: never }>;

export type AdminOverviewQuery = {
  adminOverview: {
    pendingReviewTotal: number;
    learners: number;
    newLearners: number;
    activeLearners: number;
    cardReviews: number;
    dictationSentences: number;
    quizzesSubmitted: number;
    examsSubmitted: number;
    periodDays: number;
    content: Array<{
      kind: Types.OverviewContentKind;
      drafts: number;
      pendingReview: number;
      published: number;
    }>;
  };
};

export type TutorMessageFieldsFragment = {
  id: string;
  orderNo: number;
  role: Types.TutorMessageRole;
  status: Types.TutorMessageStatus;
  content: string | null;
  errorCode: string | null;
  model: string | null;
  reported: boolean;
  createdAt: string;
  answeredAt: string | null;
  revision: number;
  restartCount: number;
  summary: boolean | null;
  correction: string | null;
  reportStatus: string | null;
  sources: Array<{
    label: string;
    resourceId: string;
    title: string;
    versionNumber: number;
    excerpt: string;
  }>;
};

export type TutorConversationSummaryFieldsFragment = {
  id: string;
  title: string;
  topic: string | null;
  messageCount: number;
  lastMessageAt: string;
  createdAt: string;
  archivedAt: string | null;
  useLearningContext: boolean;
  quizAttemptId: string | null;
  quizQuestionId: string | null;
  assessmentAttemptId: string | null;
  examAttemptId: string | null;
  examQuestionId: string | null;
};

export type TutorConversationQueryVariables = Exact<{
  id: string | number;
}>;

export type TutorConversationQuery = {
  tutorConversation: {
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type SendTutorMessageMutationVariables = Exact<{
  conversationId?: string | number | null | undefined;
  message: string;
  topic?: string | null | undefined;
  clientMessageId?: string | number | null | undefined;
  mode?: string | null | undefined;
  personalized?: boolean | null | undefined;
  quizAttemptId?: string | number | null | undefined;
  quizQuestionId?: string | number | null | undefined;
  assessmentAttemptId?: string | number | null | undefined;
  examAttemptId?: string | number | null | undefined;
  examQuestionId?: string | number | null | undefined;
}>;

export type SendTutorMessageMutation = {
  sendTutorMessage: {
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type ArchiveTutorConversationMutationVariables = Exact<{
  id: string | number;
}>;

export type ArchiveTutorConversationMutation = {
  archiveTutorConversation: {
    id: string;
    title: string;
    topic: string | null;
    messageCount: number;
    lastMessageAt: string;
    createdAt: string;
    archivedAt: string | null;
    useLearningContext: boolean;
    quizAttemptId: string | null;
    quizQuestionId: string | null;
    assessmentAttemptId: string | null;
    examAttemptId: string | null;
    examQuestionId: string | null;
  };
};

export type ReportTutorMessageMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  note?: string | null | undefined;
}>;

export type ReportTutorMessageMutation = {
  reportTutorMessage: {
    id: string;
    orderNo: number;
    role: Types.TutorMessageRole;
    status: Types.TutorMessageStatus;
    content: string | null;
    errorCode: string | null;
    model: string | null;
    reported: boolean;
    createdAt: string;
    answeredAt: string | null;
    revision: number;
    restartCount: number;
    summary: boolean | null;
    correction: string | null;
    reportStatus: string | null;
    sources: Array<{
      label: string;
      resourceId: string;
      title: string;
      versionNumber: number;
      excerpt: string;
    }>;
  };
};

export type TutorUsageQueryVariables = Exact<{ [key: string]: never }>;

export type TutorUsageQuery = {
  tutorUsage: {
    enabled: boolean;
    limit: number;
    used: number;
    remaining: number;
    resetsAt: string;
    maxMessageLength: number;
    streaming: boolean;
    voice: boolean;
    allowedModes: Array<string>;
    supportedContexts: Array<string>;
    memorySupported: boolean;
  };
};

export type TutorHistoryQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
  search?: string | null | undefined;
  archived?: boolean | null | undefined;
}>;

export type TutorHistoryQuery = {
  tutorHistory: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    }>;
  };
};

export type TutorMessagesQueryVariables = Exact<{
  id: string | number;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type TutorMessagesQuery = {
  tutorMessages: {
    page: number;
    totalPages: number;
    totalElements: number;
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type TutorReplyQueryVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
}>;

export type TutorReplyQuery = {
  tutorReply: {
    id: string;
    orderNo: number;
    role: Types.TutorMessageRole;
    status: Types.TutorMessageStatus;
    content: string | null;
    errorCode: string | null;
    model: string | null;
    reported: boolean;
    createdAt: string;
    answeredAt: string | null;
    revision: number;
    restartCount: number;
    summary: boolean | null;
    correction: string | null;
    reportStatus: string | null;
    sources: Array<{
      label: string;
      resourceId: string;
      title: string;
      versionNumber: number;
      excerpt: string;
    }>;
  };
};

export type TutorReceiptQueryVariables = Exact<{
  clientMessageId: string | number;
}>;

export type TutorReceiptQuery = {
  tutorReceipt: {
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type RetryTutorReplyMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  clientMessageId: string | number;
}>;

export type RetryTutorReplyMutation = {
  retryTutorReply: {
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type RegenerateTutorReplyMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  clientMessageId: string | number;
}>;

export type RegenerateTutorReplyMutation = {
  regenerateTutorReply: {
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type CancelTutorReplyMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
}>;

export type CancelTutorReplyMutation = {
  cancelTutorReply: {
    id: string;
    orderNo: number;
    role: Types.TutorMessageRole;
    status: Types.TutorMessageStatus;
    content: string | null;
    errorCode: string | null;
    model: string | null;
    reported: boolean;
    createdAt: string;
    answeredAt: string | null;
    revision: number;
    restartCount: number;
    summary: boolean | null;
    correction: string | null;
    reportStatus: string | null;
    sources: Array<{
      label: string;
      resourceId: string;
      title: string;
      versionNumber: number;
      excerpt: string;
    }>;
  };
};

export type RestoreTutorConversationMutationVariables = Exact<{
  id: string | number;
}>;

export type RestoreTutorConversationMutation = {
  restoreTutorConversation: {
    id: string;
    title: string;
    topic: string | null;
    messageCount: number;
    lastMessageAt: string;
    createdAt: string;
    archivedAt: string | null;
    useLearningContext: boolean;
    quizAttemptId: string | null;
    quizQuestionId: string | null;
    assessmentAttemptId: string | null;
    examAttemptId: string | null;
    examQuestionId: string | null;
  };
};

export type RenameTutorConversationMutationVariables = Exact<{
  id: string | number;
  title: string;
}>;

export type RenameTutorConversationMutation = {
  renameTutorConversation: {
    id: string;
    title: string;
    topic: string | null;
    messageCount: number;
    lastMessageAt: string;
    createdAt: string;
    archivedAt: string | null;
    useLearningContext: boolean;
    quizAttemptId: string | null;
    quizQuestionId: string | null;
    assessmentAttemptId: string | null;
    examAttemptId: string | null;
    examQuestionId: string | null;
  };
};

export type TutorResourceFieldsFragment = {
  id: string;
  documentId: string;
  versionNumber: number;
  title: string;
  body: string;
  status: string;
  authorId: string;
  reviewNote: string | null;
  rowVersion: number;
};

export type TutorReportFieldsFragment = {
  id: string;
  messageId: string;
  revision: number;
  question: string | null;
  answer: string | null;
  learnerNote: string | null;
  status: string;
  assignedTo: string | null;
  reviewerNote: string | null;
  correction: string | null;
  createdAt: string;
  resolvedAt: string | null;
};

export type TutorResourcesQueryVariables = Exact<{
  status?: string | null | undefined;
  page?: number | null | undefined;
}>;

export type TutorResourcesQuery = {
  tutorResources: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      documentId: string;
      versionNumber: number;
      title: string;
      body: string;
      status: string;
      authorId: string;
      reviewNote: string | null;
      rowVersion: number;
    }>;
  };
};

export type TutorResourceQueryVariables = Exact<{
  id: string | number;
}>;

export type TutorResourceQuery = {
  tutorResource: {
    id: string;
    documentId: string;
    versionNumber: number;
    title: string;
    body: string;
    status: string;
    authorId: string;
    reviewNote: string | null;
    rowVersion: number;
  };
};

export type TutorReportsQueryVariables = Exact<{
  status?: string | null | undefined;
  page?: number | null | undefined;
}>;

export type TutorReportsQuery = {
  tutorReports: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      messageId: string;
      revision: number;
      question: string | null;
      answer: string | null;
      learnerNote: string | null;
      status: string;
      assignedTo: string | null;
      reviewerNote: string | null;
      correction: string | null;
      createdAt: string;
      resolvedAt: string | null;
    }>;
  };
};

export type TutorReportQueryVariables = Exact<{
  id: string | number;
}>;

export type TutorReportQuery = {
  tutorReport: {
    id: string;
    messageId: string;
    revision: number;
    question: string | null;
    answer: string | null;
    learnerNote: string | null;
    status: string;
    assignedTo: string | null;
    reviewerNote: string | null;
    correction: string | null;
    createdAt: string;
    resolvedAt: string | null;
  };
};

export type TutorStaffMembersQueryVariables = Exact<{ [key: string]: never }>;

export type TutorStaffMembersQuery = {
  tutorStaffMembers: Array<{ id: string; displayName: string }>;
};

export type CreateTutorResourceMutationVariables = Exact<{
  input: Types.TutorResourceInput;
}>;

export type CreateTutorResourceMutation = {
  createTutorResource: {
    id: string;
    documentId: string;
    versionNumber: number;
    title: string;
    body: string;
    status: string;
    authorId: string;
    reviewNote: string | null;
    rowVersion: number;
  };
};

export type UpdateTutorResourceMutationVariables = Exact<{
  id: string | number;
  input: Types.TutorResourceInput;
}>;

export type UpdateTutorResourceMutation = {
  updateTutorResource: {
    id: string;
    documentId: string;
    versionNumber: number;
    title: string;
    body: string;
    status: string;
    authorId: string;
    reviewNote: string | null;
    rowVersion: number;
  };
};

export type ReviewTutorResourceMutationVariables = Exact<{
  id: string | number;
  input: Types.TutorReviewInput;
}>;

export type ReviewTutorResourceMutation = {
  reviewTutorResource: {
    id: string;
    documentId: string;
    versionNumber: number;
    title: string;
    body: string;
    status: string;
    authorId: string;
    reviewNote: string | null;
    rowVersion: number;
  };
};

export type ReviewTutorReportMutationVariables = Exact<{
  id: string | number;
  input: Types.TutorReviewInput;
}>;

export type ReviewTutorReportMutation = {
  reviewTutorReport: {
    id: string;
    messageId: string;
    revision: number;
    question: string | null;
    answer: string | null;
    learnerNote: string | null;
    status: string;
    assignedTo: string | null;
    reviewerNote: string | null;
    correction: string | null;
    createdAt: string;
    resolvedAt: string | null;
  };
};

export type TutorOperationsQueryVariables = Exact<{ [key: string]: never }>;

export type TutorOperationsQuery = {
  tutorOperations: {
    pending: number;
    running: number;
    completedToday: number;
    failedToday: number;
    oldestPendingAt: string | null;
    scope: string;
    metrics: {
      samples: number;
      queueP95Ms: number | null;
      completionP95Ms: number | null;
      knownInputTokens: number;
      knownOutputTokens: number;
      unknownUsageJobs: number;
      failures: Array<{ code: string; count: number }>;
    } | null;
  };
};

export type TutorReplyHistoryQueryVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
}>;

export type TutorReplyHistoryQuery = {
  tutorReplyHistory: {
    currentRevision: number;
    canSelect: boolean;
    items: Array<{
      revision: number;
      status: string;
      content: string | null;
      model: string | null;
      correction: string | null;
    }>;
  };
};

export type SelectTutorReplyMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  revision: number;
  clientMessageId: string | number;
}>;

export type SelectTutorReplyMutation = {
  selectTutorReply: {
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type BranchTutorConversationMutationVariables = Exact<{
  conversationId: string | number;
  messageId: string | number;
  message: string;
  clientMessageId: string | number;
  personalized?: boolean | null | undefined;
}>;

export type BranchTutorConversationMutation = {
  branchTutorConversation: {
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type TutorPolicyQueryVariables = Exact<{ [key: string]: never }>;

export type TutorPolicyQuery = {
  tutorPolicy: {
    accepting: boolean;
    allowedModes: Array<string>;
    version: number;
    environmentEnabled: boolean;
    model: string;
    dailyLimit: number;
    streamingEnabled: boolean;
    voiceEnabled: boolean;
  };
};

export type UpdateTutorPolicyMutationVariables = Exact<{
  input: Types.TutorPolicyInput;
}>;

export type UpdateTutorPolicyMutation = {
  updateTutorPolicy: {
    accepting: boolean;
    allowedModes: Array<string>;
    version: number;
    environmentEnabled: boolean;
    model: string;
    dailyLimit: number;
    streamingEnabled: boolean;
    voiceEnabled: boolean;
  };
};

export type TutorMemoryQueryVariables = Exact<{
  conversationId: string | number;
}>;

export type TutorMemoryQuery = {
  tutorMemory: {
    enabled: boolean;
    content: string | null;
    throughOrder: number;
    remainingMessages: number;
    pendingMessageId: string | null;
    batchSize: number;
  };
};

export type SummarizeTutorConversationMutationVariables = Exact<{
  conversationId: string | number;
  clientMessageId: string | number;
}>;

export type SummarizeTutorConversationMutation = {
  summarizeTutorConversation: {
    conversation: {
      id: string;
      title: string;
      topic: string | null;
      messageCount: number;
      lastMessageAt: string;
      createdAt: string;
      archivedAt: string | null;
      useLearningContext: boolean;
      quizAttemptId: string | null;
      quizQuestionId: string | null;
      assessmentAttemptId: string | null;
      examAttemptId: string | null;
      examQuestionId: string | null;
    };
    messages: Array<{
      id: string;
      orderNo: number;
      role: Types.TutorMessageRole;
      status: Types.TutorMessageStatus;
      content: string | null;
      errorCode: string | null;
      model: string | null;
      reported: boolean;
      createdAt: string;
      answeredAt: string | null;
      revision: number;
      restartCount: number;
      summary: boolean | null;
      correction: string | null;
      reportStatus: string | null;
      sources: Array<{
        label: string;
        resourceId: string;
        title: string;
        versionNumber: number;
        excerpt: string;
      }>;
    }>;
  };
};

export type ClearTutorMemoryMutationVariables = Exact<{
  conversationId: string | number;
}>;

export type ClearTutorMemoryMutation = { clearTutorMemory: boolean };

export type AssessmentTaskFieldsFragment = {
  id: string;
  skill: Types.AssessmentSkill;
  title: string;
  taskType: string;
  instructions: string;
  rubricNotes: string | null;
  sampleAnswer: string | null;
  minimumWords: number;
  timeLimitSeconds: number;
  status: Types.AssessmentTaskStatus;
  reviewNote: string | null;
  version: number;
  targetLevel: Types.CefrLevel | null;
  purpose: Types.AssessmentTaskPurpose;
  certificateType: Types.CertificateType | null;
  imageUrl: string | null;
};

export type AssessmentAttemptFieldsFragment = {
  id: string;
  taskId: string;
  skill: Types.AssessmentSkill;
  status: Types.AssessmentAttemptStatus;
  answerText: string;
  audioUrl: string | null;
  recognizedText: string | null;
  report: string | null;
  source: string | null;
  errorCode: string | null;
  wordCount: number;
  version: number;
  createdAt: string;
  submittedAt: string | null;
  assessedAt: string | null;
  learnerId: string | null;
  learnerName: string | null;
  task: {
    id: string;
    skill: Types.AssessmentSkill;
    title: string;
    taskType: string;
    instructions: string;
    rubricNotes: string | null;
    sampleAnswer: string | null;
    minimumWords: number;
    timeLimitSeconds: number;
    status: Types.AssessmentTaskStatus;
    reviewNote: string | null;
    version: number;
    targetLevel: Types.CefrLevel | null;
    purpose: Types.AssessmentTaskPurpose;
    certificateType: Types.CertificateType | null;
    imageUrl: string | null;
  };
};

export type AssessmentWorkloadQueryVariables = Exact<{ [key: string]: never }>;

export type AssessmentWorkloadQuery = {
  assessmentWorkload: {
    drafts: number;
    rejected: number;
    pendingReview: number;
    published: number;
    needsReview: number;
    failed: number;
    completed: number;
  };
};

export type AssessmentAuthoringTaskDetailQueryVariables = Exact<{
  id: string | number;
}>;

export type AssessmentAuthoringTaskDetailQuery = {
  authoringAssessmentTask: {
    id: string;
    skill: Types.AssessmentSkill;
    title: string;
    taskType: string;
    instructions: string;
    rubricNotes: string | null;
    sampleAnswer: string | null;
    minimumWords: number;
    timeLimitSeconds: number;
    status: Types.AssessmentTaskStatus;
    reviewNote: string | null;
    version: number;
    targetLevel: Types.CefrLevel | null;
    purpose: Types.AssessmentTaskPurpose;
    certificateType: Types.CertificateType | null;
    imageUrl: string | null;
  };
};

export type AssessmentReviewsQueryVariables = Exact<{
  id: string | number;
}>;

export type AssessmentReviewsQuery = {
  assessmentReviews: Array<{
    id: string;
    reviewerId: string;
    reviewerName: string | null;
    previousReport: string | null;
    report: string;
    note: string;
    createdAt: string;
  }>;
};

export type AssessmentCatalogQueryVariables = Exact<{
  skill?: Types.AssessmentSkill | null | undefined;
  page?: number | null | undefined;
}>;

export type AssessmentCatalogQuery = {
  assessmentCapabilities: {
    automaticWriting: boolean;
    automaticSpeaking: boolean;
    humanReview: boolean;
  };
  assessmentTasks: {
    page: number;
    totalPages: number;
    totalItems: number;
    items: Array<{
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    }>;
  };
};

export type AssessmentTaskDetailQueryVariables = Exact<{
  id: string | number;
}>;

export type AssessmentTaskDetailQuery = {
  assessmentTask: {
    id: string;
    skill: Types.AssessmentSkill;
    title: string;
    taskType: string;
    instructions: string;
    rubricNotes: string | null;
    sampleAnswer: string | null;
    minimumWords: number;
    timeLimitSeconds: number;
    status: Types.AssessmentTaskStatus;
    reviewNote: string | null;
    version: number;
    targetLevel: Types.CefrLevel | null;
    purpose: Types.AssessmentTaskPurpose;
    certificateType: Types.CertificateType | null;
    imageUrl: string | null;
  };
  assessmentCapabilities: {
    automaticWriting: boolean;
    automaticSpeaking: boolean;
    humanReview: boolean;
  };
};

export type AssessmentAttemptDetailQueryVariables = Exact<{
  id: string | number;
}>;

export type AssessmentAttemptDetailQuery = {
  assessmentAttempt: {
    id: string;
    taskId: string;
    skill: Types.AssessmentSkill;
    status: Types.AssessmentAttemptStatus;
    answerText: string;
    audioUrl: string | null;
    recognizedText: string | null;
    report: string | null;
    source: string | null;
    errorCode: string | null;
    wordCount: number;
    version: number;
    createdAt: string;
    submittedAt: string | null;
    assessedAt: string | null;
    learnerId: string | null;
    learnerName: string | null;
    task: {
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    };
  };
};

export type AssessmentHistoryQueryVariables = Exact<{
  taskId?: string | number | null | undefined;
  skill?: Types.AssessmentSkill | null | undefined;
  status?: Types.AssessmentAttemptStatus | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
}>;

export type AssessmentHistoryQuery = {
  assessmentHistory: {
    page: number;
    totalPages: number;
    totalItems: number;
    items: Array<{
      id: string;
      taskId: string;
      skill: Types.AssessmentSkill;
      status: Types.AssessmentAttemptStatus;
      answerText: string;
      audioUrl: string | null;
      recognizedText: string | null;
      report: string | null;
      source: string | null;
      errorCode: string | null;
      wordCount: number;
      version: number;
      createdAt: string;
      submittedAt: string | null;
      assessedAt: string | null;
      learnerId: string | null;
      learnerName: string | null;
      task: {
        id: string;
        skill: Types.AssessmentSkill;
        title: string;
        taskType: string;
        instructions: string;
        rubricNotes: string | null;
        sampleAnswer: string | null;
        minimumWords: number;
        timeLimitSeconds: number;
        status: Types.AssessmentTaskStatus;
        reviewNote: string | null;
        version: number;
        targetLevel: Types.CefrLevel | null;
        purpose: Types.AssessmentTaskPurpose;
        certificateType: Types.CertificateType | null;
        imageUrl: string | null;
      };
    }>;
  };
};

export type AssessmentAuthoringQueryVariables = Exact<{
  skill?: Types.AssessmentSkill | null | undefined;
  status?: Types.AssessmentTaskStatus | null | undefined;
  page?: number | null | undefined;
}>;

export type AssessmentAuthoringQuery = {
  authoringAssessmentTasks: {
    page: number;
    totalPages: number;
    totalItems: number;
    items: Array<{
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    }>;
  };
};

export type AssessmentReviewQueueQueryVariables = Exact<{
  status?: Types.AssessmentAttemptStatus | null | undefined;
  skill?: Types.AssessmentSkill | null | undefined;
  term?: string | null | undefined;
  oldest?: boolean | null | undefined;
  page?: number | null | undefined;
}>;

export type AssessmentReviewQueueQuery = {
  assessmentSubmissions: {
    page: number;
    totalPages: number;
    totalItems: number;
    items: Array<{
      id: string;
      skill: Types.AssessmentSkill;
      status: Types.AssessmentAttemptStatus;
      submittedAt: string | null;
      version: number;
      learnerId: string;
      learnerName: string | null;
      task: { id: string; title: string };
    }>;
  };
};

export type AssessmentSubmissionDetailQueryVariables = Exact<{
  id: string | number;
}>;

export type AssessmentSubmissionDetailQuery = {
  assessmentSubmission: {
    id: string;
    taskId: string;
    skill: Types.AssessmentSkill;
    status: Types.AssessmentAttemptStatus;
    answerText: string;
    audioUrl: string | null;
    recognizedText: string | null;
    report: string | null;
    source: string | null;
    errorCode: string | null;
    wordCount: number;
    version: number;
    createdAt: string;
    submittedAt: string | null;
    assessedAt: string | null;
    learnerId: string | null;
    learnerName: string | null;
    task: {
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    };
  };
};

export type AssessmentStartMutationVariables = Exact<{
  taskId: string | number;
  clientKey: string | number;
  contentType?: string | null | undefined;
  contentLength?: number | null | undefined;
}>;

export type AssessmentStartMutation = {
  startAssessment: {
    uploadUrl: string | null;
    attempt: {
      id: string;
      taskId: string;
      skill: Types.AssessmentSkill;
      status: Types.AssessmentAttemptStatus;
      answerText: string;
      audioUrl: string | null;
      recognizedText: string | null;
      report: string | null;
      source: string | null;
      errorCode: string | null;
      wordCount: number;
      version: number;
      createdAt: string;
      submittedAt: string | null;
      assessedAt: string | null;
      learnerId: string | null;
      learnerName: string | null;
      task: {
        id: string;
        skill: Types.AssessmentSkill;
        title: string;
        taskType: string;
        instructions: string;
        rubricNotes: string | null;
        sampleAnswer: string | null;
        minimumWords: number;
        timeLimitSeconds: number;
        status: Types.AssessmentTaskStatus;
        reviewNote: string | null;
        version: number;
        targetLevel: Types.CefrLevel | null;
        purpose: Types.AssessmentTaskPurpose;
        certificateType: Types.CertificateType | null;
        imageUrl: string | null;
      };
    };
  };
};

export type AssessmentSaveDraftMutationVariables = Exact<{
  id: string | number;
  answerText: string;
  version: number;
}>;

export type AssessmentSaveDraftMutation = {
  saveAssessmentDraft: {
    id: string;
    taskId: string;
    skill: Types.AssessmentSkill;
    status: Types.AssessmentAttemptStatus;
    answerText: string;
    audioUrl: string | null;
    recognizedText: string | null;
    report: string | null;
    source: string | null;
    errorCode: string | null;
    wordCount: number;
    version: number;
    createdAt: string;
    submittedAt: string | null;
    assessedAt: string | null;
    learnerId: string | null;
    learnerName: string | null;
    task: {
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    };
  };
};

export type AssessmentSubmitMutationVariables = Exact<{
  id: string | number;
}>;

export type AssessmentSubmitMutation = {
  submitAssessment: {
    id: string;
    taskId: string;
    skill: Types.AssessmentSkill;
    status: Types.AssessmentAttemptStatus;
    answerText: string;
    audioUrl: string | null;
    recognizedText: string | null;
    report: string | null;
    source: string | null;
    errorCode: string | null;
    wordCount: number;
    version: number;
    createdAt: string;
    submittedAt: string | null;
    assessedAt: string | null;
    learnerId: string | null;
    learnerName: string | null;
    task: {
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    };
  };
};

export type AssessmentRetryMutationVariables = Exact<{
  id: string | number;
}>;

export type AssessmentRetryMutation = {
  retryAssessment: {
    id: string;
    taskId: string;
    skill: Types.AssessmentSkill;
    status: Types.AssessmentAttemptStatus;
    answerText: string;
    audioUrl: string | null;
    recognizedText: string | null;
    report: string | null;
    source: string | null;
    errorCode: string | null;
    wordCount: number;
    version: number;
    createdAt: string;
    submittedAt: string | null;
    assessedAt: string | null;
    learnerId: string | null;
    learnerName: string | null;
    task: {
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    };
  };
};

export type AssessmentRequestReviewMutationVariables = Exact<{
  id: string | number;
}>;

export type AssessmentRequestReviewMutation = {
  requestAssessmentReview: {
    id: string;
    taskId: string;
    skill: Types.AssessmentSkill;
    status: Types.AssessmentAttemptStatus;
    answerText: string;
    audioUrl: string | null;
    recognizedText: string | null;
    report: string | null;
    source: string | null;
    errorCode: string | null;
    wordCount: number;
    version: number;
    createdAt: string;
    submittedAt: string | null;
    assessedAt: string | null;
    learnerId: string | null;
    learnerName: string | null;
    task: {
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    };
  };
};

export type AssessmentCreateTaskMutationVariables = Exact<{
  input: Types.AssessmentTaskInput;
}>;

export type AssessmentCreateTaskMutation = {
  createAssessmentTask: {
    id: string;
    skill: Types.AssessmentSkill;
    title: string;
    taskType: string;
    instructions: string;
    rubricNotes: string | null;
    sampleAnswer: string | null;
    minimumWords: number;
    timeLimitSeconds: number;
    status: Types.AssessmentTaskStatus;
    reviewNote: string | null;
    version: number;
    targetLevel: Types.CefrLevel | null;
    purpose: Types.AssessmentTaskPurpose;
    certificateType: Types.CertificateType | null;
    imageUrl: string | null;
  };
};

export type AssessmentEditTaskMutationVariables = Exact<{
  id: string | number;
  version: number;
  input: Types.AssessmentTaskInput;
}>;

export type AssessmentEditTaskMutation = {
  editAssessmentTask: {
    id: string;
    skill: Types.AssessmentSkill;
    title: string;
    taskType: string;
    instructions: string;
    rubricNotes: string | null;
    sampleAnswer: string | null;
    minimumWords: number;
    timeLimitSeconds: number;
    status: Types.AssessmentTaskStatus;
    reviewNote: string | null;
    version: number;
    targetLevel: Types.CefrLevel | null;
    purpose: Types.AssessmentTaskPurpose;
    certificateType: Types.CertificateType | null;
    imageUrl: string | null;
  };
};

export type AssessmentTransitionTaskMutationVariables = Exact<{
  id: string | number;
  action: string;
  note?: string | null | undefined;
}>;

export type AssessmentTransitionTaskMutation = {
  transitionAssessmentTask: {
    id: string;
    skill: Types.AssessmentSkill;
    title: string;
    taskType: string;
    instructions: string;
    rubricNotes: string | null;
    sampleAnswer: string | null;
    minimumWords: number;
    timeLimitSeconds: number;
    status: Types.AssessmentTaskStatus;
    reviewNote: string | null;
    version: number;
    targetLevel: Types.CefrLevel | null;
    purpose: Types.AssessmentTaskPurpose;
    certificateType: Types.CertificateType | null;
    imageUrl: string | null;
  };
};

export type AssessmentGradeMutationVariables = Exact<{
  id: string | number;
  report: string;
  note: string;
  transcript?: string | null | undefined;
  version: number;
}>;

export type AssessmentGradeMutation = {
  gradeAssessment: {
    id: string;
    taskId: string;
    skill: Types.AssessmentSkill;
    status: Types.AssessmentAttemptStatus;
    answerText: string;
    audioUrl: string | null;
    recognizedText: string | null;
    report: string | null;
    source: string | null;
    errorCode: string | null;
    wordCount: number;
    version: number;
    createdAt: string;
    submittedAt: string | null;
    assessedAt: string | null;
    learnerId: string | null;
    learnerName: string | null;
    task: {
      id: string;
      skill: Types.AssessmentSkill;
      title: string;
      taskType: string;
      instructions: string;
      rubricNotes: string | null;
      sampleAnswer: string | null;
      minimumWords: number;
      timeLimitSeconds: number;
      status: Types.AssessmentTaskStatus;
      reviewNote: string | null;
      version: number;
      targetLevel: Types.CefrLevel | null;
      purpose: Types.AssessmentTaskPurpose;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    };
  };
};

export type AssessmentNotificationsQueryVariables = Exact<{
  page?: number | null | undefined;
}>;

export type AssessmentNotificationsQuery = {
  assessmentNotifications: {
    page: number;
    totalPages: number;
    totalItems: number;
    items: Array<{
      attemptId: string;
      title: string;
      skill: Types.AssessmentSkill;
      version: number;
      assessedAt: string;
    }>;
  };
};

export type AssessmentReadResultMutationVariables = Exact<{
  id: string | number;
  version: number;
}>;

export type AssessmentReadResultMutation = { readAssessmentResult: boolean };

export type AssessmentRemoveTaskImageMutationVariables = Exact<{
  id: string | number;
}>;

export type AssessmentRemoveTaskImageMutation = {
  removeAssessmentTaskImage: {
    id: string;
    skill: Types.AssessmentSkill;
    title: string;
    taskType: string;
    instructions: string;
    rubricNotes: string | null;
    sampleAnswer: string | null;
    minimumWords: number;
    timeLimitSeconds: number;
    status: Types.AssessmentTaskStatus;
    reviewNote: string | null;
    version: number;
    targetLevel: Types.CefrLevel | null;
    purpose: Types.AssessmentTaskPurpose;
    certificateType: Types.CertificateType | null;
    imageUrl: string | null;
  };
};

export type AssessmentAssignmentFieldsFragment = {
  attemptId: string;
  reviewerId: string | null;
  reviewerName: string | null;
  version: number;
  history: Array<{
    id: string;
    assignedByUserId: string | null;
    reviewerId: string | null;
    note: string;
    createdAt: string;
  }>;
};

export type AssessmentAssignmentQueryVariables = Exact<{
  id: string | number;
}>;

export type AssessmentAssignmentQuery = {
  assessmentAssignment: {
    attemptId: string;
    reviewerId: string | null;
    reviewerName: string | null;
    version: number;
    history: Array<{
      id: string;
      assignedByUserId: string | null;
      reviewerId: string | null;
      note: string;
      createdAt: string;
    }>;
  };
  assessmentReviewers: Array<{ id: string; displayName: string }>;
};

export type AssignAssessmentMutationVariables = Exact<{
  id: string | number;
  reviewerId?: string | number | null | undefined;
  version: number;
  note: string;
}>;

export type AssignAssessmentMutation = {
  assignAssessment: {
    attemptId: string;
    reviewerId: string | null;
    reviewerName: string | null;
    version: number;
    history: Array<{
      id: string;
      assignedByUserId: string | null;
      reviewerId: string | null;
      note: string;
      createdAt: string;
    }>;
  };
};

export type AdminBlogActionsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type AdminBlogActionsQuery = {
  adminBlogActions: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      targetType: Types.BlogTargetType;
      targetId: string;
      action: Types.BlogModerationAction;
      reason: string;
      createdAt: string;
      moderator: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    }>;
  };
};

export type AdminModerateBlogMutationVariables = Exact<{
  type: Types.BlogTargetType;
  id: string | number;
  action: Types.BlogModerationAction;
  reason: string;
}>;

export type AdminModerateBlogMutation = {
  adminModerateBlog: {
    targetType: Types.BlogTargetType;
    targetId: string;
    targetStatus: Types.BlogTargetStatus;
    author: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
    content: {
      title: string | null;
      body: string;
      postId: string | null;
      createdAt: string;
      images: Array<{ id: string; url: string }>;
      tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    } | null;
    reports: Array<{
      id: string;
      reason: Types.BlogReportReason;
      detail: string | null;
      status: Types.BlogReportStatus;
      resolutionNote: string | null;
      createdAt: string;
      resolvedAt: string | null;
      reporter: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    }>;
    actions: Array<{
      id: string;
      action: Types.BlogModerationAction;
      reason: string;
      createdAt: string;
      moderator: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    }>;
  };
};

export type AdminBlogQueueQueryVariables = Exact<{
  type?: Types.BlogTargetType | null | undefined;
  sort?: Types.BlogQueueSort | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type AdminBlogQueueQuery = {
  adminBlogQueue: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      targetType: Types.BlogTargetType;
      targetId: string;
      title: string | null;
      excerpt: string | null;
      targetStatus: Types.BlogTargetStatus;
      openReports: number;
      reasons: Array<Types.BlogReportReason>;
      firstReportedAt: string;
      lastReportedAt: string;
      author: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    }>;
  };
};

export type BlogModerationTargetFieldsFragment = {
  targetType: Types.BlogTargetType;
  targetId: string;
  targetStatus: Types.BlogTargetStatus;
  author: {
    userId: string;
    displayName: string;
    avatarUrl: string | null;
  } | null;
  content: {
    title: string | null;
    body: string;
    postId: string | null;
    createdAt: string;
    images: Array<{ id: string; url: string }>;
    tags: Array<{ kind: Types.BlogTagKind; value: string }>;
  } | null;
  reports: Array<{
    id: string;
    reason: Types.BlogReportReason;
    detail: string | null;
    status: Types.BlogReportStatus;
    resolutionNote: string | null;
    createdAt: string;
    resolvedAt: string | null;
    reporter: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
  }>;
  actions: Array<{
    id: string;
    action: Types.BlogModerationAction;
    reason: string;
    createdAt: string;
    moderator: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
  }>;
};

export type AdminBlogTargetQueryVariables = Exact<{
  type: Types.BlogTargetType;
  id: string | number;
}>;

export type AdminBlogTargetQuery = {
  adminBlogTarget: {
    targetType: Types.BlogTargetType;
    targetId: string;
    targetStatus: Types.BlogTargetStatus;
    author: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
    content: {
      title: string | null;
      body: string;
      postId: string | null;
      createdAt: string;
      images: Array<{ id: string; url: string }>;
      tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    } | null;
    reports: Array<{
      id: string;
      reason: Types.BlogReportReason;
      detail: string | null;
      status: Types.BlogReportStatus;
      resolutionNote: string | null;
      createdAt: string;
      resolvedAt: string | null;
      reporter: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    }>;
    actions: Array<{
      id: string;
      action: Types.BlogModerationAction;
      reason: string;
      createdAt: string;
      moderator: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    }>;
  };
};

export type CreateBlogCommentMutationVariables = Exact<{
  postId: string | number;
  body: string;
}>;

export type CreateBlogCommentMutation = {
  createBlogComment: {
    id: string;
    postId: string;
    body: string;
    status: Types.BlogCommentStatus;
    canEdit: boolean;
    createdAt: string;
    editedAt: string | null;
    author: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
  };
};

export type UpdateBlogCommentMutationVariables = Exact<{
  id: string | number;
  body: string;
}>;

export type UpdateBlogCommentMutation = {
  updateBlogComment: {
    id: string;
    postId: string;
    body: string;
    status: Types.BlogCommentStatus;
    canEdit: boolean;
    createdAt: string;
    editedAt: string | null;
    author: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
  };
};

export type DeleteBlogCommentMutationVariables = Exact<{
  id: string | number;
}>;

export type DeleteBlogCommentMutation = { deleteBlogComment: boolean };

export type BlogCommentsQueryVariables = Exact<{
  postId: string | number;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type BlogCommentsQuery = {
  blogComments: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      postId: string;
      body: string;
      status: Types.BlogCommentStatus;
      canEdit: boolean;
      createdAt: string;
      editedAt: string | null;
      author: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    }>;
  };
};

export type BlogAuthorFieldsFragment = {
  userId: string;
  displayName: string;
  avatarUrl: string | null;
};

export type BlogTagFieldsFragment = { kind: Types.BlogTagKind; value: string };

export type BlogPostSummaryFieldsFragment = {
  id: string;
  title: string;
  excerpt: string;
  status: Types.BlogPostStatus;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
  savedByMe: boolean;
  createdAt: string;
  editedAt: string | null;
  author: {
    userId: string;
    displayName: string;
    avatarUrl: string | null;
  } | null;
  tags: Array<{ kind: Types.BlogTagKind; value: string }>;
};

export type BlogPostPageFieldsFragment = {
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
  items: Array<{
    id: string;
    title: string;
    excerpt: string;
    status: Types.BlogPostStatus;
    likeCount: number;
    commentCount: number;
    likedByMe: boolean;
    savedByMe: boolean;
    createdAt: string;
    editedAt: string | null;
    author: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
    tags: Array<{ kind: Types.BlogTagKind; value: string }>;
  }>;
};

export type BlogPostFieldsFragment = {
  id: string;
  title: string;
  body: string;
  status: Types.BlogPostStatus;
  version: number;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
  canEdit: boolean;
  canInteract: boolean;
  createdAt: string;
  editedAt: string | null;
  moderationNote: string | null;
  author: {
    userId: string;
    displayName: string;
    avatarUrl: string | null;
  } | null;
  tags: Array<{ kind: Types.BlogTagKind; value: string }>;
  images: Array<{ id: string; url: string }>;
};

export type BlogCommentFieldsFragment = {
  id: string;
  postId: string;
  body: string;
  status: Types.BlogCommentStatus;
  canEdit: boolean;
  createdAt: string;
  editedAt: string | null;
  author: {
    userId: string;
    displayName: string;
    avatarUrl: string | null;
  } | null;
};

export type StartBlogImageUploadMutationVariables = Exact<{
  contentType: string;
  contentLength: number;
}>;

export type StartBlogImageUploadMutation = {
  startBlogImageUpload: {
    imageId: string;
    uploadUrl: string;
    contentType: string;
    expiresInSeconds: number;
    reference: string;
  };
};

export type LikeBlogPostMutationVariables = Exact<{
  id: string | number;
}>;

export type LikeBlogPostMutation = {
  likeBlogPost: { liked: boolean; likeCount: number };
};

export type UnlikeBlogPostMutationVariables = Exact<{
  id: string | number;
}>;

export type UnlikeBlogPostMutation = {
  unlikeBlogPost: { liked: boolean; likeCount: number };
};

export type CreateBlogPostMutationVariables = Exact<{
  input: Types.SaveBlogPostInput;
}>;

export type CreateBlogPostMutation = {
  createBlogPost: {
    id: string;
    title: string;
    body: string;
    status: Types.BlogPostStatus;
    version: number;
    likeCount: number;
    commentCount: number;
    likedByMe: boolean;
    canEdit: boolean;
    canInteract: boolean;
    createdAt: string;
    editedAt: string | null;
    moderationNote: string | null;
    author: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
    tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    images: Array<{ id: string; url: string }>;
  };
};

export type UpdateBlogPostMutationVariables = Exact<{
  id: string | number;
  input: Types.SaveBlogPostInput;
  version: number;
}>;

export type UpdateBlogPostMutation = {
  updateBlogPost: {
    id: string;
    title: string;
    body: string;
    status: Types.BlogPostStatus;
    version: number;
    likeCount: number;
    commentCount: number;
    likedByMe: boolean;
    canEdit: boolean;
    canInteract: boolean;
    createdAt: string;
    editedAt: string | null;
    moderationNote: string | null;
    author: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
    tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    images: Array<{ id: string; url: string }>;
  };
};

export type DeleteBlogPostMutationVariables = Exact<{
  id: string | number;
}>;

export type DeleteBlogPostMutation = { deleteBlogPost: boolean };

export type BlogPostQueryVariables = Exact<{
  id: string | number;
}>;

export type BlogPostQuery = {
  blogPost: {
    id: string;
    title: string;
    body: string;
    status: Types.BlogPostStatus;
    version: number;
    likeCount: number;
    commentCount: number;
    likedByMe: boolean;
    canEdit: boolean;
    canInteract: boolean;
    createdAt: string;
    editedAt: string | null;
    moderationNote: string | null;
    author: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
    tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    images: Array<{ id: string; url: string }>;
  };
};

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

export type BlogPostsQuery = {
  blogPosts: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      title: string;
      excerpt: string;
      status: Types.BlogPostStatus;
      likeCount: number;
      commentCount: number;
      likedByMe: boolean;
      savedByMe: boolean;
      createdAt: string;
      editedAt: string | null;
      author: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
      tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    }>;
  };
};

export type BlogRecommendationsQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;

export type BlogRecommendationsQuery = {
  blogRecommendations: Array<{
    kind: Types.BlogRecommendationKind;
    matchedTags: Array<{ kind: Types.BlogTagKind; value: string }>;
    post: {
      id: string;
      title: string;
      excerpt: string;
      status: Types.BlogPostStatus;
      likeCount: number;
      commentCount: number;
      likedByMe: boolean;
      savedByMe: boolean;
      createdAt: string;
      editedAt: string | null;
      author: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
      tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    };
  }>;
};

export type ReportBlogPostMutationVariables = Exact<{
  id: string | number;
  reason: Types.BlogReportReason;
  detail?: string | null | undefined;
}>;

export type ReportBlogPostMutation = {
  reportBlogPost: { id: string; status: Types.BlogReportStatus };
};

export type ReportBlogCommentMutationVariables = Exact<{
  id: string | number;
  reason: Types.BlogReportReason;
  detail?: string | null | undefined;
}>;

export type ReportBlogCommentMutation = {
  reportBlogComment: { id: string; status: Types.BlogReportStatus };
};

export type SaveBlogPostMutationVariables = Exact<{
  id: string | number;
}>;

export type SaveBlogPostMutation = {
  saveBlogPost: { postId: string; saved: boolean };
};

export type UnsaveBlogPostMutationVariables = Exact<{
  id: string | number;
}>;

export type UnsaveBlogPostMutation = {
  unsaveBlogPost: { postId: string; saved: boolean };
};

export type SavedBlogPostsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type SavedBlogPostsQuery = {
  savedBlogPosts: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      title: string;
      excerpt: string;
      status: Types.BlogPostStatus;
      likeCount: number;
      commentCount: number;
      likedByMe: boolean;
      savedByMe: boolean;
      createdAt: string;
      editedAt: string | null;
      author: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
      tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    }>;
  };
};

export type BlogSavedCountQueryVariables = Exact<{ [key: string]: never }>;

export type BlogSavedCountQuery = { savedBlogPosts: { totalItems: number } };

export type BlogSearchSuggestQueryVariables = Exact<{
  q: string;
  size?: number | null | undefined;
}>;

export type BlogSearchSuggestQuery = {
  blogPosts: {
    totalItems: number;
    items: Array<{
      id: string;
      title: string;
      createdAt: string;
      tags: Array<{ kind: Types.BlogTagKind; value: string }>;
    }>;
  };
};

export type BlogTagCatalogueQueryVariables = Exact<{ [key: string]: never }>;

export type BlogTagCatalogueQuery = {
  blogTagCatalogue: {
    skills: Array<string>;
    levels: Array<string>;
    certificates: Array<string>;
  };
};

export type ChatConversationQueryVariables = Exact<{
  id: string | number;
}>;

export type ChatConversationQuery = {
  chatConversation: {
    canSend: boolean | null;
    id: string;
    lastSeq: number;
    lastReadSeq: number;
    unreadCount: number;
    otherUser: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
    lastMessage: {
      seq: number;
      senderId: string | null;
      preview: string | null;
      hasImage: boolean;
      recalled: boolean;
      sentAt: string;
    } | null;
  };
};

export type ChatConversationFieldsFragment = {
  id: string;
  lastSeq: number;
  lastReadSeq: number;
  unreadCount: number;
  otherUser: {
    userId: string;
    displayName: string;
    avatarUrl: string | null;
  } | null;
  lastMessage: {
    seq: number;
    senderId: string | null;
    preview: string | null;
    hasImage: boolean;
    recalled: boolean;
    sentAt: string;
  } | null;
};

export type ChatConversationsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type ChatConversationsQuery = {
  chatConversations: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      lastSeq: number;
      lastReadSeq: number;
      unreadCount: number;
      otherUser: {
        userId: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
      lastMessage: {
        seq: number;
        senderId: string | null;
        preview: string | null;
        hasImage: boolean;
        recalled: boolean;
        sentAt: string;
      } | null;
    }>;
  };
};

export type StartChatImageUploadMutationVariables = Exact<{
  conversationId: string | number;
  contentType: string;
  contentLength: number;
}>;

export type StartChatImageUploadMutation = {
  startChatImageUpload: {
    uploadId: string;
    uploadUrl: string;
    contentType: string;
    expiresInSeconds: number;
  };
};

export type MarkChatReadMutationVariables = Exact<{
  conversationId: string | number;
  upToSeq: number;
}>;

export type MarkChatReadMutation = { markChatRead: boolean };

export type ChatMessageFieldsFragment = {
  id: string;
  conversationId: string;
  seq: number;
  senderId: string | null;
  body: string | null;
  imageUrl: string | null;
  recalled: boolean;
  sentAt: string;
  clientId: string | null;
};

export type ChatMessagesQueryVariables = Exact<{
  conversationId: string | number;
  afterSeq?: number | null | undefined;
  beforeSeq?: number | null | undefined;
  limit?: number | null | undefined;
}>;

export type ChatMessagesQuery = {
  chatMessages: Array<{
    id: string;
    conversationId: string;
    seq: number;
    senderId: string | null;
    body: string | null;
    imageUrl: string | null;
    recalled: boolean;
    sentAt: string;
    clientId: string | null;
  }>;
};

export type OpenChatMutationVariables = Exact<{
  friendId: string | number;
}>;

export type OpenChatMutation = {
  openChat: {
    canSend: boolean | null;
    id: string;
    lastSeq: number;
    lastReadSeq: number;
    unreadCount: number;
    otherUser: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
    } | null;
    lastMessage: {
      seq: number;
      senderId: string | null;
      preview: string | null;
      hasImage: boolean;
      recalled: boolean;
      sentAt: string;
    } | null;
  };
};

export type RecallChatMessageMutationVariables = Exact<{
  messageId: string | number;
}>;

export type RecallChatMessageMutation = {
  recallChatMessage: {
    id: string;
    conversationId: string;
    seq: number;
    senderId: string | null;
    body: string | null;
    imageUrl: string | null;
    recalled: boolean;
    sentAt: string;
    clientId: string | null;
  };
};

export type SendChatMessageMutationVariables = Exact<{
  conversationId: string | number;
  clientId: string;
  body?: string | null | undefined;
  imageUploadId?: string | number | null | undefined;
}>;

export type SendChatMessageMutation = {
  sendChatMessage: {
    id: string;
    conversationId: string;
    seq: number;
    senderId: string | null;
    body: string | null;
    imageUrl: string | null;
    recalled: boolean;
    sentAt: string;
    clientId: string | null;
  };
};

export type ChatSocketTicketMutationVariables = Exact<{ [key: string]: never }>;

export type ChatSocketTicketMutation = {
  chatSocketTicket: { ticket: string; expiresInSeconds: number };
};

export type ChatUnreadCountQueryVariables = Exact<{ [key: string]: never }>;

export type ChatUnreadCountQuery = { chatUnreadCount: number };

export type ContentReviewFieldsFragment = {
  id: string;
  slug: string;
  title: string;
  status: Types.ContentStatus;
  itemCount: number | null;
  createdAt: string;
  publishedAt: string | null;
  submittedForReviewAt: string | null;
  reviewedAt: string | null;
  reviewNote: string | null;
};

export type AdminContentQueryVariables = Exact<{
  kind: Types.ContentKind;
  status?: Types.ContentStatus | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type AdminContentQuery = {
  adminContent: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      slug: string;
      title: string;
      status: Types.ContentStatus;
      itemCount: number | null;
      createdAt: string;
      publishedAt: string | null;
      submittedForReviewAt: string | null;
      reviewedAt: string | null;
      reviewNote: string | null;
    }>;
  };
};

export type SubmitContentForReviewMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;

export type SubmitContentForReviewMutation = {
  submitContentForReview: {
    id: string;
    slug: string;
    title: string;
    status: Types.ContentStatus;
    itemCount: number | null;
    createdAt: string;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type ApproveContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;

export type ApproveContentMutation = {
  approveContent: {
    id: string;
    slug: string;
    title: string;
    status: Types.ContentStatus;
    itemCount: number | null;
    createdAt: string;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type RejectContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
  note: string;
}>;

export type RejectContentMutation = {
  rejectContent: {
    id: string;
    slug: string;
    title: string;
    status: Types.ContentStatus;
    itemCount: number | null;
    createdAt: string;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type PublishContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;

export type PublishContentMutation = {
  publishContent: {
    id: string;
    slug: string;
    title: string;
    status: Types.ContentStatus;
    itemCount: number | null;
    createdAt: string;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type RestoreContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;

export type RestoreContentMutation = {
  restoreContent: {
    id: string;
    slug: string;
    title: string;
    status: Types.ContentStatus;
    itemCount: number | null;
    createdAt: string;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type ArchiveContentMutationVariables = Exact<{
  kind: Types.ContentKind;
  id: string | number;
}>;

export type ArchiveContentMutation = {
  archiveContent: {
    id: string;
    slug: string;
    title: string;
    status: Types.ContentStatus;
    itemCount: number | null;
    createdAt: string;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type DictationLessonFieldsFragment = {
  id: string;
  slug: string;
  title: string;
  topic: string;
  targetLevel: string | null;
  sentenceCount: number;
  completedSentenceCount: number;
  totalDurationSeconds: number;
  lastPractisedAt: string | null;
  publishedAt: string | null;
};

export type DictationSentenceFieldsFragment = {
  id: string;
  orderNo: number;
  text: string;
  translationVi: string | null;
  audioUrl: string;
  audioDurationSeconds: number;
  audioStartMs: number | null;
  audioEndMs: number | null;
  bestAccuracyPercent: number | null;
};

export type DictationCatalogueQueryVariables = Exact<{
  topic?: string | null | undefined;
  title?: string | null | undefined;
  level?: string | null | undefined;
  progress?: string | null | undefined;
  order?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type DictationCatalogueQuery = {
  dictationCatalogue: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      slug: string;
      title: string;
      topic: string;
      targetLevel: string | null;
      sentenceCount: number;
      completedSentenceCount: number;
      totalDurationSeconds: number;
      lastPractisedAt: string | null;
      publishedAt: string | null;
    }>;
    continueLesson: {
      id: string;
      slug: string;
      title: string;
      topic: string;
      targetLevel: string | null;
      sentenceCount: number;
      completedSentenceCount: number;
      totalDurationSeconds: number;
      lastPractisedAt: string | null;
      publishedAt: string | null;
    } | null;
  };
};

export type DictationLessonsQueryVariables = Exact<{
  topic?: string | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type DictationLessonsQuery = {
  dictationLessons: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      slug: string;
      title: string;
      topic: string;
      targetLevel: string | null;
      sentenceCount: number;
      completedSentenceCount: number;
      totalDurationSeconds: number;
      lastPractisedAt: string | null;
      publishedAt: string | null;
    }>;
  };
};

export type DictationLessonDetailQueryVariables = Exact<{
  id: string | number;
}>;

export type DictationLessonDetailQuery = {
  dictationLesson: {
    lesson: {
      id: string;
      slug: string;
      title: string;
      topic: string;
      targetLevel: string | null;
      sentenceCount: number;
      completedSentenceCount: number;
      totalDurationSeconds: number;
      lastPractisedAt: string | null;
      publishedAt: string | null;
    };
    sentences: Array<{
      id: string;
      orderNo: number;
      text: string;
      translationVi: string | null;
      audioUrl: string;
      audioDurationSeconds: number;
      audioStartMs: number | null;
      audioEndMs: number | null;
      bestAccuracyPercent: number | null;
    }>;
  };
};

export type SubmitDictationMutationVariables = Exact<{
  sentenceId: string | number;
  response: string;
  submissionId?: string | number | null | undefined;
}>;

export type SubmitDictationMutation = {
  submitDictation: {
    sentenceId: string;
    correctText: string;
    translationVi: string | null;
    response: string;
    accuracyPercent: number;
    correctWordCount: number;
    totalWordCount: number;
    cleared: boolean;
  };
};

export type DictationStatsQueryVariables = Exact<{
  periodDays?: number | null | undefined;
}>;

export type DictationStatsQuery = {
  dictationStats: {
    periodDays: number;
    lessonsCompleted: number;
    averageAccuracyPercent: number;
    listeningSeconds: number;
    sentencesPractised: number;
    streakDays: number;
    activity: Array<{
      day: string;
      accuracyPercent: number;
      attemptCount: number;
    }>;
    missedWords: Array<{
      word: string;
      missedCount: number;
      correctCount: number;
      accuracyPercent: number;
    }>;
    difficultSentences: Array<{
      sentenceId: string;
      lessonId: string;
      text: string;
      topic: string;
      accuracyPercent: number;
      attemptCount: number;
    }>;
    history: Array<{
      day: string;
      lessonId: string;
      lessonTitle: string;
      sentenceCount: number;
      accuracyPercent: number;
      listeningSeconds: number;
    }>;
  };
};

export type DictationMistakesQueryVariables = Exact<{ [key: string]: never }>;

export type DictationMistakesQuery = {
  dictationMistakes: Array<{
    sentenceId: string;
    audioUrl: string;
    audioDurationSeconds: number;
    audioStartMs: number | null;
    audioEndMs: number | null;
    lessonId: string;
    lessonTitle: string;
    bestAccuracyPercent: number;
    attemptCount: number;
    lastResponse: string | null;
  }>;
};

export type AdminExamFieldsFragment = {
  id: string;
  title: string;
  examType: Types.ExamType;
  certificateType: Types.CertificateType | null;
  certificateVariant: Types.CertificateVariant | null;
  targetLevel: Types.TargetLevel | null;
  status: Types.ExamStatus;
  versionNumber: number;
  createdByUserId: string;
  publishedAt: string | null;
  createdAt: string;
  submittedForReviewAt: string | null;
  reviewNote: string | null;
};

export type AdminExamsQueryVariables = Exact<{
  status?: Types.ExamStatus | null | undefined;
  examType?: Types.ExamType | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type AdminExamsQuery = {
  adminExams: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      title: string;
      examType: Types.ExamType;
      certificateType: Types.CertificateType | null;
      certificateVariant: Types.CertificateVariant | null;
      targetLevel: Types.TargetLevel | null;
      status: Types.ExamStatus;
      versionNumber: number;
      createdByUserId: string;
      publishedAt: string | null;
      createdAt: string;
      submittedForReviewAt: string | null;
      reviewNote: string | null;
    }>;
  };
};

export type AdminExamShellFieldsFragment = {
  id: string;
  title: string;
  status: Types.ExamStatus;
  versionNumber: number;
  publishedAt: string | null;
  submittedForReviewAt: string | null;
  reviewedAt: string | null;
  reviewNote: string | null;
};

export type PublishExamMutationVariables = Exact<{
  id: string | number;
}>;

export type PublishExamMutation = {
  publishExam: {
    id: string;
    title: string;
    status: Types.ExamStatus;
    versionNumber: number;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type RestoreExamMutationVariables = Exact<{
  id: string | number;
}>;

export type RestoreExamMutation = {
  restoreExam: {
    id: string;
    title: string;
    status: Types.ExamStatus;
    versionNumber: number;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type ArchiveExamMutationVariables = Exact<{
  id: string | number;
}>;

export type ArchiveExamMutation = {
  archiveExam: {
    id: string;
    title: string;
    status: Types.ExamStatus;
    versionNumber: number;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type SubmitExamForReviewMutationVariables = Exact<{
  id: string | number;
}>;

export type SubmitExamForReviewMutation = {
  submitExamForReview: {
    id: string;
    title: string;
    status: Types.ExamStatus;
    versionNumber: number;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type ApproveExamMutationVariables = Exact<{
  id: string | number;
}>;

export type ApproveExamMutation = {
  approveExam: {
    id: string;
    title: string;
    status: Types.ExamStatus;
    versionNumber: number;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type RejectExamMutationVariables = Exact<{
  id: string | number;
  note: string;
}>;

export type RejectExamMutation = {
  rejectExam: {
    id: string;
    title: string;
    status: Types.ExamStatus;
    versionNumber: number;
    publishedAt: string | null;
    submittedForReviewAt: string | null;
    reviewedAt: string | null;
    reviewNote: string | null;
  };
};

export type ExamAttemptFieldsFragment = {
  deadlineAt: string | null;
  id: string;
  examId: string;
  status: Types.ExamAttemptStatus;
  startedAt: string;
  expiresAt: string;
  submittedAt: string | null;
  scoredAt: string | null;
  rawScore: number | null;
  maxRawScore: number;
  scorePercentage: number | null;
  convertedScore: number | null;
  correctAnswerCount: number | null;
  questionCount: number;
  resumed: boolean;
  examTitle: string | null;
  mode: Types.ExamAttemptMode;
  timeLimitSeconds: number | null;
  parts: Array<{
    id: string;
    sectionType: string | null;
    title: string | null;
  }>;
};

export type StartFullTestPaperMutationVariables = Exact<{
  sittingId: string | number;
  onOpen?: Types.OpenAttemptChoice | null | undefined;
}>;

export type StartFullTestPaperMutation = {
  startFullTestPaper: {
    deadlineAt: string | null;
    id: string;
    examId: string;
    status: Types.ExamAttemptStatus;
    startedAt: string;
    expiresAt: string;
    submittedAt: string | null;
    scoredAt: string | null;
    rawScore: number | null;
    maxRawScore: number;
    scorePercentage: number | null;
    convertedScore: number | null;
    correctAnswerCount: number | null;
    questionCount: number;
    resumed: boolean;
    examTitle: string | null;
    mode: Types.ExamAttemptMode;
    timeLimitSeconds: number | null;
    parts: Array<{
      id: string;
      sectionType: string | null;
      title: string | null;
    }>;
  };
};

export type ActiveExamAttemptQueryVariables = Exact<{
  examId: string | number;
  mode: Types.ExamAttemptMode;
}>;

export type ActiveExamAttemptQuery = {
  activeExamAttempt: {
    deadlineAt: string | null;
    id: string;
    examId: string;
    status: Types.ExamAttemptStatus;
    startedAt: string;
    expiresAt: string;
    submittedAt: string | null;
    scoredAt: string | null;
    rawScore: number | null;
    maxRawScore: number;
    scorePercentage: number | null;
    convertedScore: number | null;
    correctAnswerCount: number | null;
    questionCount: number;
    resumed: boolean;
    examTitle: string | null;
    mode: Types.ExamAttemptMode;
    timeLimitSeconds: number | null;
    parts: Array<{
      id: string;
      sectionType: string | null;
      title: string | null;
    }>;
  } | null;
};

export type ExamDraftQueryVariables = Exact<{
  attemptId: string | number;
}>;

export type ExamDraftQuery = {
  examDraft: {
    version: number;
    savedAt: string;
    answers: Array<{
      questionId: string;
      selectedOptionIds: Array<string>;
      textAnswer: string | null;
    }>;
  };
};

export type SaveExamDraftMutationVariables = Exact<{
  attemptId: string | number;
  version: number;
  answers: Array<Types.SubmitAnswerInput> | Types.SubmitAnswerInput;
}>;

export type SaveExamDraftMutation = {
  saveExamDraft: {
    version: number;
    savedAt: string;
    answers: Array<{
      questionId: string;
      selectedOptionIds: Array<string>;
      textAnswer: string | null;
    }>;
  };
};

export type AttemptReviewFieldsFragment = {
  questionId: string;
  selectedOptionIds: Array<string>;
  correctOptionIds: Array<string>;
  correct: boolean;
  awardedRawScore: number;
  explanation: string | null;
  textAnswer: string | null;
  acceptedAnswers: Array<string>;
  numberFrom: number;
  numberTo: number;
  options: Array<{
    optionId: string;
    correct: boolean;
    explanation: string | null;
  }>;
};

export type AttemptSectionScoreFieldsFragment = {
  sectionType: string;
  rawScore: number | null;
  maxRawScore: number;
  band: number | null;
  correctAnswerCount: number | null;
  questionCount: number;
};

export type StartExamAttemptMutationVariables = Exact<{
  examId: string | number;
  input?: Types.StartExamAttemptInput | null | undefined;
}>;

export type StartExamAttemptMutation = {
  startExamAttempt: {
    deadlineAt: string | null;
    id: string;
    examId: string;
    status: Types.ExamAttemptStatus;
    startedAt: string;
    expiresAt: string;
    submittedAt: string | null;
    scoredAt: string | null;
    rawScore: number | null;
    maxRawScore: number;
    scorePercentage: number | null;
    convertedScore: number | null;
    correctAnswerCount: number | null;
    questionCount: number;
    resumed: boolean;
    examTitle: string | null;
    mode: Types.ExamAttemptMode;
    timeLimitSeconds: number | null;
    parts: Array<{
      id: string;
      sectionType: string | null;
      title: string | null;
    }>;
  };
};

export type AttemptPaperQueryVariables = Exact<{
  attemptId: string | number;
}>;

export type AttemptPaperQuery = {
  attemptPaper: {
    id: string;
    title: string;
    description: string;
    examType: Types.ExamType;
    certificateType: Types.CertificateType | null;
    certificateVariant: Types.CertificateVariant | null;
    targetLevel: Types.TargetLevel | null;
    durationSeconds: number;
    maxRawScore: number;
    passScore: number | null;
    versionNumber: number;
    sections: Array<{
      id: string;
      sectionType: string;
      orderNo: number;
      maxRawScore: number;
      scoredByCriteria: boolean;
      timeLimitSeconds: number | null;
      parts: Array<{
        id: string;
        orderNo: number;
        title: string;
        instruction: string | null;
        content: string | null;
        audioUrl: string | null;
        imageUrl: string | null;
        questionSets: Array<{
          id: string;
          title: string | null;
          instruction: string | null;
          orderNo: number;
          content: string | null;
          audioUrl: string | null;
          imageUrl: string | null;
          questions: Array<{
            id: string;
            questionType: Types.ExamQuestionType;
            content: string;
            difficultyLevel: string;
            skillType: string;
            questionCategory: string | null;
            orderNo: number;
            maxRawScore: number;
            numberFrom: number;
            numberTo: number;
            choiceLimit: number;
            options: Array<{ id: string; content: string; orderNo: number }>;
          }>;
          setOptions: Array<{
            id: string;
            label: string;
            content: string | null;
            orderNo: number;
          }>;
        }>;
      }>;
    }>;
  };
};

export type SubmitExamAttemptMutationVariables = Exact<{
  attemptId: string | number;
  answers: Array<Types.SubmitAnswerInput> | Types.SubmitAnswerInput;
}>;

export type SubmitExamAttemptMutation = {
  submitExamAttempt: {
    deadlineAt: string | null;
    id: string;
    examId: string;
    status: Types.ExamAttemptStatus;
    startedAt: string;
    expiresAt: string;
    submittedAt: string | null;
    scoredAt: string | null;
    rawScore: number | null;
    maxRawScore: number;
    scorePercentage: number | null;
    convertedScore: number | null;
    correctAnswerCount: number | null;
    questionCount: number;
    resumed: boolean;
    examTitle: string | null;
    mode: Types.ExamAttemptMode;
    timeLimitSeconds: number | null;
    questions: Array<{
      questionId: string;
      selectedOptionIds: Array<string>;
      correctOptionIds: Array<string>;
      correct: boolean;
      awardedRawScore: number;
      explanation: string | null;
      textAnswer: string | null;
      acceptedAnswers: Array<string>;
      numberFrom: number;
      numberTo: number;
      options: Array<{
        optionId: string;
        correct: boolean;
        explanation: string | null;
      }>;
    }>;
    sections: Array<{
      sectionType: string;
      rawScore: number | null;
      maxRawScore: number;
      band: number | null;
      correctAnswerCount: number | null;
      questionCount: number;
    }>;
    parts: Array<{
      id: string;
      sectionType: string | null;
      title: string | null;
    }>;
  };
};

export type ExamAttemptResultQueryVariables = Exact<{
  id: string | number;
}>;

export type ExamAttemptResultQuery = {
  examAttempt: {
    deadlineAt: string | null;
    id: string;
    examId: string;
    status: Types.ExamAttemptStatus;
    startedAt: string;
    expiresAt: string;
    submittedAt: string | null;
    scoredAt: string | null;
    rawScore: number | null;
    maxRawScore: number;
    scorePercentage: number | null;
    convertedScore: number | null;
    correctAnswerCount: number | null;
    questionCount: number;
    resumed: boolean;
    examTitle: string | null;
    mode: Types.ExamAttemptMode;
    timeLimitSeconds: number | null;
    questions: Array<{
      questionId: string;
      selectedOptionIds: Array<string>;
      correctOptionIds: Array<string>;
      correct: boolean;
      awardedRawScore: number;
      explanation: string | null;
      textAnswer: string | null;
      acceptedAnswers: Array<string>;
      numberFrom: number;
      numberTo: number;
      options: Array<{
        optionId: string;
        correct: boolean;
        explanation: string | null;
      }>;
    }>;
    sections: Array<{
      sectionType: string;
      rawScore: number | null;
      maxRawScore: number;
      band: number | null;
      correctAnswerCount: number | null;
      questionCount: number;
    }>;
    parts: Array<{
      id: string;
      sectionType: string | null;
      title: string | null;
    }>;
  };
};

export type ExamAttemptHistoryQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type ExamAttemptHistoryQuery = {
  examAttempts: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      deadlineAt: string | null;
      id: string;
      examId: string;
      status: Types.ExamAttemptStatus;
      startedAt: string;
      expiresAt: string;
      submittedAt: string | null;
      scoredAt: string | null;
      rawScore: number | null;
      maxRawScore: number;
      scorePercentage: number | null;
      convertedScore: number | null;
      correctAnswerCount: number | null;
      questionCount: number;
      resumed: boolean;
      examTitle: string | null;
      mode: Types.ExamAttemptMode;
      timeLimitSeconds: number | null;
      parts: Array<{
        id: string;
        sectionType: string | null;
        title: string | null;
      }>;
    }>;
  };
};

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

export type ExamLibraryQuery = {
  exams: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      title: string;
      description: string;
      examType: Types.ExamType;
      certificateType: Types.CertificateType | null;
      certificateVariant: Types.CertificateVariant | null;
      targetLevel: Types.TargetLevel | null;
      durationSeconds: number;
      maxRawScore: number;
      passScore: number | null;
      questionCount: number;
      status: Types.ExamStatus;
      publishedAt: string | null;
      bestScorePercentage: number | null;
      attemptStatus: Types.LearnerAttemptStatus;
    }>;
  };
};

export type ExamDetailQueryVariables = Exact<{
  id: string | number;
}>;

export type ExamDetailQuery = {
  exam: {
    id: string;
    title: string;
    description: string;
    examType: Types.ExamType;
    certificateType: Types.CertificateType | null;
    certificateVariant: Types.CertificateVariant | null;
    targetLevel: Types.TargetLevel | null;
    durationSeconds: number;
    maxRawScore: number;
    passScore: number | null;
    questionCount: number;
    status: Types.ExamStatus;
    publishedAt: string | null;
    bestScorePercentage: number | null;
    attemptStatus: Types.LearnerAttemptStatus;
  } | null;
};

export type PlacementExamQueryVariables = Exact<{ [key: string]: never }>;

export type PlacementExamQuery = {
  placementExam: {
    id: string;
    title: string;
    description: string;
    durationSeconds: number;
    questionCount: number;
  };
};

export type ExamOutlineQueryVariables = Exact<{
  examId: string | number;
}>;

export type ExamOutlineQuery = {
  examOutline: {
    examId: string;
    sections: Array<{
      id: string;
      sectionType: string;
      orderNo: number;
      parts: Array<{
        id: string;
        orderNo: number;
        title: string;
        questionCount: number;
      }>;
    }>;
  };
};

export type IeltsFullTestCatalogueQueryVariables = Exact<{
  [key: string]: never;
}>;

export type IeltsFullTestCatalogueQuery = {
  fullTests: Array<{
    id: string;
    title: string;
    description: string;
    certificateVariant: Types.CertificateVariant;
  }>;
  myFullTestSittings: Array<{
    id: string;
    fullTestId: string;
    status: Types.FullTestSittingStatus;
    overallBand: number | null;
    provisionalBand: number | null;
  }>;
};

export type FlashcardSetFieldsFragment = {
  id: string;
  slug: string;
  name: string;
  description: string;
  topic: string;
  targetLevel: string | null;
  cardCount: number;
  dueCount: number;
  masteredCount: number;
  lastStudiedAt: string | null;
  kind: Types.FlashcardSetKind;
  visibility: Types.FlashcardSetVisibility;
  canEdit: boolean;
  owner: { id: string; displayName: string; avatarUrl: string | null } | null;
};

export type FlashcardFieldsFragment = {
  id: string;
  orderNo: number;
  lemma: string;
  partOfSpeech: string | null;
  senseLabel: string | null;
  ipaUs: string | null;
  ipaUk: string | null;
  audioUsUrl: string | null;
  audioUkUrl: string | null;
  definitionEn: string | null;
  definitionVi: string;
  exampleSentence: string | null;
  exampleTranslationVi: string | null;
  mnemonicTipVi: string | null;
  cefrLevel: string | null;
  status: Types.FlashcardReviewStatus;
  dueAt: string | null;
  lapseCount: number;
};

export type FlashcardSetsQueryVariables = Exact<{
  scope?: Types.FlashcardSetScope | null | undefined;
  topic?: string | null | undefined;
  title?: string | null | undefined;
  sortBy?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type FlashcardSetsQuery = {
  flashcardCatalogueInfo: { topics: Array<string>; totalDueCount: number };
  flashcardSets: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      slug: string;
      name: string;
      description: string;
      topic: string;
      targetLevel: string | null;
      cardCount: number;
      dueCount: number;
      masteredCount: number;
      lastStudiedAt: string | null;
      kind: Types.FlashcardSetKind;
      visibility: Types.FlashcardSetVisibility;
      canEdit: boolean;
      owner: {
        id: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    }>;
  };
};

export type FlashcardSetSummaryQueryVariables = Exact<{
  id: string | number;
}>;

export type FlashcardSetSummaryQuery = {
  flashcardSetSummary: {
    id: string;
    slug: string;
    name: string;
    description: string;
    topic: string;
    targetLevel: string | null;
    cardCount: number;
    dueCount: number;
    masteredCount: number;
    lastStudiedAt: string | null;
    kind: Types.FlashcardSetKind;
    visibility: Types.FlashcardSetVisibility;
    canEdit: boolean;
    owner: { id: string; displayName: string; avatarUrl: string | null } | null;
  };
};

export type FlashcardSetDetailQueryVariables = Exact<{
  id: string | number;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type FlashcardSetDetailQuery = {
  flashcardSet: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    set: {
      id: string;
      slug: string;
      name: string;
      description: string;
      topic: string;
      targetLevel: string | null;
      cardCount: number;
      dueCount: number;
      masteredCount: number;
      lastStudiedAt: string | null;
      kind: Types.FlashcardSetKind;
      visibility: Types.FlashcardSetVisibility;
      canEdit: boolean;
      owner: {
        id: string;
        displayName: string;
        avatarUrl: string | null;
      } | null;
    };
    cards: Array<{
      id: string;
      orderNo: number;
      lemma: string;
      partOfSpeech: string | null;
      senseLabel: string | null;
      ipaUs: string | null;
      ipaUk: string | null;
      audioUsUrl: string | null;
      audioUkUrl: string | null;
      definitionEn: string | null;
      definitionVi: string;
      exampleSentence: string | null;
      exampleTranslationVi: string | null;
      mnemonicTipVi: string | null;
      cefrLevel: string | null;
      status: Types.FlashcardReviewStatus;
      dueAt: string | null;
      lapseCount: number;
    }>;
  };
};

export type FlashcardStudyQueueQueryVariables = Exact<{
  setId: string | number;
  limit?: number | null | undefined;
}>;

export type FlashcardStudyQueueQuery = {
  flashcardStudyQueue: Array<{
    id: string;
    orderNo: number;
    lemma: string;
    partOfSpeech: string | null;
    senseLabel: string | null;
    ipaUs: string | null;
    ipaUk: string | null;
    audioUsUrl: string | null;
    audioUkUrl: string | null;
    definitionEn: string | null;
    definitionVi: string;
    exampleSentence: string | null;
    exampleTranslationVi: string | null;
    mnemonicTipVi: string | null;
    cefrLevel: string | null;
    status: Types.FlashcardReviewStatus;
    dueAt: string | null;
    lapseCount: number;
  }>;
};

export type RateFlashcardMutationVariables = Exact<{
  flashcardId: string | number;
  rating: Types.ReviewRating;
  timeSpentSeconds: number;
}>;

export type RateFlashcardMutation = {
  rateFlashcard: {
    flashcardId: string;
    status: Types.FlashcardReviewStatus;
    repetitions: number;
    intervalDays: number;
    dueAt: string;
    lapseCount: number;
    xpAwarded: number;
  };
};

export type FlashcardStatsQueryVariables = Exact<{
  periodDays?: number | null | undefined;
}>;

export type FlashcardStatsQuery = {
  flashcardStats: {
    periodDays: number;
    cardsStudied: number;
    retentionPercent: number;
    studySeconds: number;
    streakDays: number;
    activity: Array<{ day: string; cardCount: number }>;
    difficultCards: Array<{
      flashcardId: string;
      lemma: string;
      setName: string;
      lapseCount: number;
      lastReviewed: string | null;
    }>;
    history: Array<{
      day: string;
      setId: string;
      setName: string;
      cardCount: number;
      recallPercent: number;
      studySeconds: number;
    }>;
  };
};

export type PersonalFlashcardFieldsFragment = {
  id: string;
  orderNo: number;
  lemma: string;
  definitionVi: string;
  partOfSpeech: string | null;
  ipaUs: string | null;
  definitionEn: string | null;
  exampleSentence: string | null;
  exampleTranslationVi: string | null;
  mnemonicTipVi: string | null;
};

export type PersonalFlashcardSetFieldsFragment = {
  id: string;
  name: string;
  description: string;
  topic: string;
  targetLevel: string | null;
  visibility: Types.FlashcardSetVisibility;
  version: number;
  sharedWith: Array<{
    id: string;
    displayName: string;
    avatarUrl: string | null;
  }>;
  cards: Array<{
    id: string;
    orderNo: number;
    lemma: string;
    definitionVi: string;
    partOfSpeech: string | null;
    ipaUs: string | null;
    definitionEn: string | null;
    exampleSentence: string | null;
    exampleTranslationVi: string | null;
    mnemonicTipVi: string | null;
  }>;
};

export type MyFlashcardSetQueryVariables = Exact<{
  id: string | number;
}>;

export type MyFlashcardSetQuery = {
  myFlashcardSet: {
    id: string;
    name: string;
    description: string;
    topic: string;
    targetLevel: string | null;
    visibility: Types.FlashcardSetVisibility;
    version: number;
    sharedWith: Array<{
      id: string;
      displayName: string;
      avatarUrl: string | null;
    }>;
    cards: Array<{
      id: string;
      orderNo: number;
      lemma: string;
      definitionVi: string;
      partOfSpeech: string | null;
      ipaUs: string | null;
      definitionEn: string | null;
      exampleSentence: string | null;
      exampleTranslationVi: string | null;
      mnemonicTipVi: string | null;
    }>;
  };
};

export type CreateMyFlashcardSetMutationVariables = Exact<{
  input: Types.SavePersonalFlashcardSetInput;
}>;

export type CreateMyFlashcardSetMutation = {
  createMyFlashcardSet: {
    id: string;
    name: string;
    description: string;
    topic: string;
    targetLevel: string | null;
    visibility: Types.FlashcardSetVisibility;
    version: number;
    sharedWith: Array<{
      id: string;
      displayName: string;
      avatarUrl: string | null;
    }>;
    cards: Array<{
      id: string;
      orderNo: number;
      lemma: string;
      definitionVi: string;
      partOfSpeech: string | null;
      ipaUs: string | null;
      definitionEn: string | null;
      exampleSentence: string | null;
      exampleTranslationVi: string | null;
      mnemonicTipVi: string | null;
    }>;
  };
};

export type UpdateMyFlashcardSetMutationVariables = Exact<{
  id: string | number;
  input: Types.SavePersonalFlashcardSetInput;
}>;

export type UpdateMyFlashcardSetMutation = {
  updateMyFlashcardSet: {
    id: string;
    name: string;
    description: string;
    topic: string;
    targetLevel: string | null;
    visibility: Types.FlashcardSetVisibility;
    version: number;
    sharedWith: Array<{
      id: string;
      displayName: string;
      avatarUrl: string | null;
    }>;
    cards: Array<{
      id: string;
      orderNo: number;
      lemma: string;
      definitionVi: string;
      partOfSpeech: string | null;
      ipaUs: string | null;
      definitionEn: string | null;
      exampleSentence: string | null;
      exampleTranslationVi: string | null;
      mnemonicTipVi: string | null;
    }>;
  };
};

export type DeleteMyFlashcardSetMutationVariables = Exact<{
  id: string | number;
}>;

export type DeleteMyFlashcardSetMutation = { deleteMyFlashcardSet: boolean };

export type AddMyFlashcardMutationVariables = Exact<{
  setId: string | number;
  input: Types.PersonalFlashcardInput;
}>;

export type AddMyFlashcardMutation = {
  addMyFlashcard: {
    id: string;
    orderNo: number;
    lemma: string;
    definitionVi: string;
    partOfSpeech: string | null;
    ipaUs: string | null;
    definitionEn: string | null;
    exampleSentence: string | null;
    exampleTranslationVi: string | null;
    mnemonicTipVi: string | null;
  };
};

export type UpdateMyFlashcardMutationVariables = Exact<{
  setId: string | number;
  cardId: string | number;
  input: Types.PersonalFlashcardInput;
}>;

export type UpdateMyFlashcardMutation = {
  updateMyFlashcard: {
    id: string;
    orderNo: number;
    lemma: string;
    definitionVi: string;
    partOfSpeech: string | null;
    ipaUs: string | null;
    definitionEn: string | null;
    exampleSentence: string | null;
    exampleTranslationVi: string | null;
    mnemonicTipVi: string | null;
  };
};

export type DeleteMyFlashcardMutationVariables = Exact<{
  setId: string | number;
  cardId: string | number;
}>;

export type DeleteMyFlashcardMutation = { deleteMyFlashcard: boolean };

export type FlashcardTopicsQueryVariables = Exact<{ [key: string]: never }>;

export type FlashcardTopicsQuery = {
  flashcardCatalogueInfo: { topics: Array<string> };
};

export type BlockedUsersQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type BlockedUsersQuery = {
  blockedUsers: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      userId: string;
      displayName: string;
      avatarUrl: string | null;
      blockedAt: string;
    }>;
  };
};

export type FriendRequestOutcomeFieldsFragment = {
  requestId: string;
  userId: string;
  status: Types.FriendRequestStatus;
  requestedAt: string;
  acceptedAt: string | null;
};

export type SendFriendRequestMutationVariables = Exact<{
  addresseeId: string | number;
}>;

export type SendFriendRequestMutation = {
  sendFriendRequest: {
    requestId: string;
    userId: string;
    status: Types.FriendRequestStatus;
    requestedAt: string;
    acceptedAt: string | null;
  };
};

export type AcceptFriendRequestMutationVariables = Exact<{
  requestId: string | number;
}>;

export type AcceptFriendRequestMutation = {
  acceptFriendRequest: {
    requestId: string;
    userId: string;
    status: Types.FriendRequestStatus;
    requestedAt: string;
    acceptedAt: string | null;
  };
};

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

export type FriendRequestFieldsFragment = {
  requestId: string;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  requestedAt: string;
};

export type IncomingFriendRequestsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type IncomingFriendRequestsQuery = {
  incomingFriendRequests: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      requestId: string;
      userId: string;
      displayName: string;
      avatarUrl: string | null;
      requestedAt: string;
    }>;
  };
};

export type OutgoingFriendRequestsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type OutgoingFriendRequestsQuery = {
  outgoingFriendRequests: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      requestId: string;
      userId: string;
      displayName: string;
      avatarUrl: string | null;
      requestedAt: string;
    }>;
  };
};

export type FriendsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type FriendsQuery = {
  friends: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      userId: string;
      displayName: string;
      avatarUrl: string | null;
      friendsSince: string;
    }>;
  };
};

export type IncomingFriendRequestCountQueryVariables = Exact<{
  [key: string]: never;
}>;

export type IncomingFriendRequestCountQuery = {
  incomingFriendRequestCount: number;
};

export type RelationshipFieldsFragment = {
  userId: string;
  status: Types.RelationshipStatus;
  requestId: string | null;
};

export type RelationshipQueryVariables = Exact<{
  userId: string | number;
}>;

export type RelationshipQuery = {
  relationship: {
    userId: string;
    status: Types.RelationshipStatus;
    requestId: string | null;
  };
};

export type SearchLearnersQueryVariables = Exact<{
  q: string;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type SearchLearnersQuery = {
  searchLearners: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      userId: string;
      displayName: string;
      avatarUrl: string | null;
      relationship: Types.RelationshipStatus;
      requestId: string | null;
    }>;
  };
};

export type UserWallQueryVariables = Exact<{
  userId: string | number;
  postsPage?: number | null | undefined;
  postsSize?: number | null | undefined;
}>;

export type UserWallQuery = {
  userWall: {
    userId: string;
    available: boolean;
    friendCount: number | null;
    relationship: {
      userId: string;
      status: Types.RelationshipStatus;
      requestId: string | null;
    };
    profile: {
      userId: string;
      displayName: string;
      avatarUrl: string | null;
      bannerUrl: string | null;
      staff: boolean;
      joinedAt: string;
    } | null;
    posts: {
      page: number;
      size: number;
      totalItems: number;
      totalPages: number;
      items: Array<{
        id: string;
        title: string;
        excerpt: string;
        status: Types.BlogPostStatus;
        likeCount: number;
        commentCount: number;
        likedByMe: boolean;
        savedByMe: boolean;
        createdAt: string;
        editedAt: string | null;
        author: {
          userId: string;
          displayName: string;
          avatarUrl: string | null;
        } | null;
        tags: Array<{ kind: Types.BlogTagKind; value: string }>;
      }>;
    } | null;
  };
};

export type AdminFullTestFieldsFragment = {
  id: string;
  title: string;
  description: string;
  certificateVariant: Types.CertificateVariant;
  examId: string;
  writingTask1Id: string;
  writingTask2Id: string;
  speakingPart1Id: string;
  speakingPart2Id: string;
  speakingPart3Id: string;
  status: Types.ExamStatus;
  reviewNote: string | null;
  publishedAt: string | null;
  version: number;
};

export type AdminFullTestsQueryVariables = Exact<{ [key: string]: never }>;

export type AdminFullTestsQuery = {
  adminFullTests: Array<{
    id: string;
    title: string;
    description: string;
    certificateVariant: Types.CertificateVariant;
    examId: string;
    writingTask1Id: string;
    writingTask2Id: string;
    speakingPart1Id: string;
    speakingPart2Id: string;
    speakingPart3Id: string;
    status: Types.ExamStatus;
    reviewNote: string | null;
    publishedAt: string | null;
    version: number;
  }>;
};

export type FullTestComponentsQueryVariables = Exact<{ [key: string]: never }>;

export type FullTestComponentsQuery = {
  papers: {
    items: Array<{
      id: string;
      title: string;
      certificateType: Types.CertificateType | null;
      certificateVariant: Types.CertificateVariant | null;
    }>;
  };
  writingTasks: {
    items: Array<{
      id: string;
      title: string;
      taskType: string;
      certificateType: Types.CertificateType | null;
      imageUrl: string | null;
    }>;
  };
  speakingTasks: {
    items: Array<{
      id: string;
      title: string;
      taskType: string;
      certificateType: Types.CertificateType | null;
    }>;
  };
};

export type SaveFullTestMutationVariables = Exact<{
  id?: string | number | null | undefined;
  input: Types.SaveFullTestInput;
}>;

export type SaveFullTestMutation = {
  saveFullTest: {
    id: string;
    title: string;
    description: string;
    certificateVariant: Types.CertificateVariant;
    examId: string;
    writingTask1Id: string;
    writingTask2Id: string;
    speakingPart1Id: string;
    speakingPart2Id: string;
    speakingPart3Id: string;
    status: Types.ExamStatus;
    reviewNote: string | null;
    publishedAt: string | null;
    version: number;
  };
};

export type SubmitFullTestForReviewMutationVariables = Exact<{
  id: string | number;
}>;

export type SubmitFullTestForReviewMutation = {
  submitFullTestForReview: {
    id: string;
    title: string;
    description: string;
    certificateVariant: Types.CertificateVariant;
    examId: string;
    writingTask1Id: string;
    writingTask2Id: string;
    speakingPart1Id: string;
    speakingPart2Id: string;
    speakingPart3Id: string;
    status: Types.ExamStatus;
    reviewNote: string | null;
    publishedAt: string | null;
    version: number;
  };
};

export type ApproveFullTestMutationVariables = Exact<{
  id: string | number;
}>;

export type ApproveFullTestMutation = {
  approveFullTest: {
    id: string;
    title: string;
    description: string;
    certificateVariant: Types.CertificateVariant;
    examId: string;
    writingTask1Id: string;
    writingTask2Id: string;
    speakingPart1Id: string;
    speakingPart2Id: string;
    speakingPart3Id: string;
    status: Types.ExamStatus;
    reviewNote: string | null;
    publishedAt: string | null;
    version: number;
  };
};

export type RejectFullTestMutationVariables = Exact<{
  id: string | number;
  note: string;
}>;

export type RejectFullTestMutation = {
  rejectFullTest: {
    id: string;
    title: string;
    description: string;
    certificateVariant: Types.CertificateVariant;
    examId: string;
    writingTask1Id: string;
    writingTask2Id: string;
    speakingPart1Id: string;
    speakingPart2Id: string;
    speakingPart3Id: string;
    status: Types.ExamStatus;
    reviewNote: string | null;
    publishedAt: string | null;
    version: number;
  };
};

export type ArchiveFullTestMutationVariables = Exact<{
  id: string | number;
}>;

export type ArchiveFullTestMutation = {
  archiveFullTest: {
    id: string;
    title: string;
    description: string;
    certificateVariant: Types.CertificateVariant;
    examId: string;
    writingTask1Id: string;
    writingTask2Id: string;
    speakingPart1Id: string;
    speakingPart2Id: string;
    speakingPart3Id: string;
    status: Types.ExamStatus;
    reviewNote: string | null;
    publishedAt: string | null;
    version: number;
  };
};

export type FullTestSittingFieldsFragment = {
  id: string;
  fullTestId: string;
  title: string;
  status: Types.FullTestSittingStatus;
  startedAt: string;
  deadlineAt: string;
  gradesDueAt: string;
  completedAt: string | null;
  examId: string;
  examAttemptId: string | null;
  listeningBand: number | null;
  readingBand: number | null;
  writingBand: number | null;
  speakingBand: number | null;
  provisionalBand: number | null;
  overallBand: number | null;
  bandRevision: number;
  revisedAt: string | null;
  parts: Array<{
    slot: Types.FullTestSlot;
    taskId: string;
    attemptId: string | null;
    grading: Types.FullTestPartGrading | null;
  }>;
};

export type FullTestLibraryQueryVariables = Exact<{
  page?: number | null | undefined;
}>;

export type FullTestLibraryQuery = {
  fullTests: Array<{
    id: string;
    title: string;
    description: string;
    certificateVariant: Types.CertificateVariant;
    examId: string;
    writingTask1Id: string;
    writingTask2Id: string;
    speakingPart1Id: string;
    speakingPart2Id: string;
    speakingPart3Id: string;
  }>;
  myFullTestSittings: Array<{
    id: string;
    fullTestId: string;
    title: string;
    status: Types.FullTestSittingStatus;
    startedAt: string;
    deadlineAt: string;
    gradesDueAt: string;
    completedAt: string | null;
    examId: string;
    examAttemptId: string | null;
    listeningBand: number | null;
    readingBand: number | null;
    writingBand: number | null;
    speakingBand: number | null;
    provisionalBand: number | null;
    overallBand: number | null;
    bandRevision: number;
    revisedAt: string | null;
    parts: Array<{
      slot: Types.FullTestSlot;
      taskId: string;
      attemptId: string | null;
      grading: Types.FullTestPartGrading | null;
    }>;
  }>;
};

export type StartFullTestAssessmentMutationVariables = Exact<{
  sittingId: string | number;
  slot: Types.FullTestSlot;
  taskId: string | number;
  contentType?: string | null | undefined;
  contentLength?: number | null | undefined;
}>;

export type StartFullTestAssessmentMutation = {
  startFullTestAssessment: { attemptId: string; uploadUrl: string | null };
};

export type FullTestSittingQueryVariables = Exact<{
  id: string | number;
}>;

export type FullTestSittingQuery = {
  fullTestSitting: {
    id: string;
    fullTestId: string;
    title: string;
    status: Types.FullTestSittingStatus;
    startedAt: string;
    deadlineAt: string;
    gradesDueAt: string;
    completedAt: string | null;
    examId: string;
    examAttemptId: string | null;
    listeningBand: number | null;
    readingBand: number | null;
    writingBand: number | null;
    speakingBand: number | null;
    provisionalBand: number | null;
    overallBand: number | null;
    bandRevision: number;
    revisedAt: string | null;
    parts: Array<{
      slot: Types.FullTestSlot;
      taskId: string;
      attemptId: string | null;
      grading: Types.FullTestPartGrading | null;
    }>;
  };
};

export type StartFullTestMutationVariables = Exact<{
  fullTestId: string | number;
}>;

export type StartFullTestMutation = {
  startFullTest: {
    id: string;
    fullTestId: string;
    title: string;
    status: Types.FullTestSittingStatus;
    startedAt: string;
    deadlineAt: string;
    gradesDueAt: string;
    completedAt: string | null;
    examId: string;
    examAttemptId: string | null;
    listeningBand: number | null;
    readingBand: number | null;
    writingBand: number | null;
    speakingBand: number | null;
    provisionalBand: number | null;
    overallBand: number | null;
    bandRevision: number;
    revisedAt: string | null;
    parts: Array<{
      slot: Types.FullTestSlot;
      taskId: string;
      attemptId: string | null;
      grading: Types.FullTestPartGrading | null;
    }>;
  };
};

export type PlacementFullTestsQueryVariables = Exact<{ [key: string]: never }>;

export type PlacementFullTestsQuery = {
  fullTests: Array<{
    id: string;
    certificateVariant: Types.CertificateVariant;
  }>;
};

export type GenerationRequestFieldsFragment = {
  id: string;
  kind: Types.GenerationKind;
  status: Types.GenerationStatus;
  step: string | null;
  stepIndex: number;
  stepsTotal: number;
  attempt: number;
  brief: string | null;
  requestedByName: string | null;
  title: string | null;
  examId: string | null;
  failureCode: string | null;
  failureMessage: string | null;
  lastProblems: Array<string>;
  resumeCount: number;
  resumable: boolean;
  createdAt: string;
  completedAt: string | null;
};

export type AdminGenerationQueryVariables = Exact<{
  page?: number | null | undefined;
}>;

export type AdminGenerationQuery = {
  generationRequests: {
    page: number;
    totalPages: number;
    items: Array<{
      id: string;
      kind: Types.GenerationKind;
      status: Types.GenerationStatus;
      step: string | null;
      stepIndex: number;
      stepsTotal: number;
      attempt: number;
      brief: string | null;
      requestedByName: string | null;
      title: string | null;
      examId: string | null;
      failureCode: string | null;
      failureMessage: string | null;
      lastProblems: Array<string>;
      resumeCount: number;
      resumable: boolean;
      createdAt: string;
      completedAt: string | null;
    }>;
  };
  generationAllowance: {
    limit: number;
    used: number;
    remaining: number;
    inProgress: boolean;
  };
};

export type RequestGenerationMutationVariables = Exact<{
  kind: Types.GenerationKind;
  brief?: string | null | undefined;
}>;

export type RequestGenerationMutation = {
  requestGeneration: {
    id: string;
    kind: Types.GenerationKind;
    status: Types.GenerationStatus;
    step: string | null;
    stepIndex: number;
    stepsTotal: number;
    attempt: number;
    brief: string | null;
    requestedByName: string | null;
    title: string | null;
    examId: string | null;
    failureCode: string | null;
    failureMessage: string | null;
    lastProblems: Array<string>;
    resumeCount: number;
    resumable: boolean;
    createdAt: string;
    completedAt: string | null;
  };
};

export type ResumeGenerationMutationVariables = Exact<{
  id: string | number;
}>;

export type ResumeGenerationMutation = {
  resumeGeneration: {
    id: string;
    kind: Types.GenerationKind;
    status: Types.GenerationStatus;
    step: string | null;
    stepIndex: number;
    stepsTotal: number;
    attempt: number;
    brief: string | null;
    requestedByName: string | null;
    title: string | null;
    examId: string | null;
    failureCode: string | null;
    failureMessage: string | null;
    lastProblems: Array<string>;
    resumeCount: number;
    resumable: boolean;
    createdAt: string;
    completedAt: string | null;
  };
};

export type LearningPurposesQueryVariables = Exact<{ [key: string]: never }>;

export type LearningPurposesQuery = {
  learningPurposes: Array<{
    id: number;
    purposeCode: string;
    displayName: string;
  }>;
};

export type OnboardingStateFieldsFragment = {
  step: Types.OnboardingStep;
  learningPurposeIds: Array<number>;
  certificateLearner: boolean;
  targetCertificateType: string | null;
  currentLevel: Types.CefrLevel | null;
  targetScore: number | null;
  targetDate: string | null;
  targetLevel: Types.CefrLevel | null;
  dailyStudyMinutes: number | null;
  targetSkills: Array<Types.LearningSkill>;
  placementAttemptId: string | null;
};

export type SelectLearningPurposesMutationVariables = Exact<{
  purposeIds: Array<number> | number;
}>;

export type SelectLearningPurposesMutation = {
  selectLearningPurposes: {
    step: Types.OnboardingStep;
    learningPurposeIds: Array<number>;
    certificateLearner: boolean;
    targetCertificateType: string | null;
    currentLevel: Types.CefrLevel | null;
    targetScore: number | null;
    targetDate: string | null;
    targetLevel: Types.CefrLevel | null;
    dailyStudyMinutes: number | null;
    targetSkills: Array<Types.LearningSkill>;
    placementAttemptId: string | null;
  };
};

export type SetCertificateTargetMutationVariables = Exact<{
  certificateType: Types.TargetCertificate;
}>;

export type SetCertificateTargetMutation = {
  setCertificateTarget: {
    step: Types.OnboardingStep;
    learningPurposeIds: Array<number>;
    certificateLearner: boolean;
    targetCertificateType: string | null;
    currentLevel: Types.CefrLevel | null;
    targetScore: number | null;
    targetDate: string | null;
    targetLevel: Types.CefrLevel | null;
    dailyStudyMinutes: number | null;
    targetSkills: Array<Types.LearningSkill>;
    placementAttemptId: string | null;
  };
};

export type SetCurrentLevelMutationVariables = Exact<{
  level: Types.CefrLevel;
}>;

export type SetCurrentLevelMutation = {
  setCurrentLevel: {
    step: Types.OnboardingStep;
    learningPurposeIds: Array<number>;
    certificateLearner: boolean;
    targetCertificateType: string | null;
    currentLevel: Types.CefrLevel | null;
    targetScore: number | null;
    targetDate: string | null;
    targetLevel: Types.CefrLevel | null;
    dailyStudyMinutes: number | null;
    targetSkills: Array<Types.LearningSkill>;
    placementAttemptId: string | null;
  };
};

export type SetLearningGoalMutationVariables = Exact<{
  input: Types.LearningGoalInput;
}>;

export type SetLearningGoalMutation = {
  setLearningGoal: {
    step: Types.OnboardingStep;
    learningPurposeIds: Array<number>;
    certificateLearner: boolean;
    targetCertificateType: string | null;
    currentLevel: Types.CefrLevel | null;
    targetScore: number | null;
    targetDate: string | null;
    targetLevel: Types.CefrLevel | null;
    dailyStudyMinutes: number | null;
    targetSkills: Array<Types.LearningSkill>;
    placementAttemptId: string | null;
  };
};

export type SelectTargetSkillsMutationVariables = Exact<{
  skills: Array<Types.LearningSkill> | Types.LearningSkill;
}>;

export type SelectTargetSkillsMutation = {
  selectTargetSkills: {
    step: Types.OnboardingStep;
    learningPurposeIds: Array<number>;
    certificateLearner: boolean;
    targetCertificateType: string | null;
    currentLevel: Types.CefrLevel | null;
    targetScore: number | null;
    targetDate: string | null;
    targetLevel: Types.CefrLevel | null;
    dailyStudyMinutes: number | null;
    targetSkills: Array<Types.LearningSkill>;
    placementAttemptId: string | null;
  };
};

export type CompleteOnboardingMutationVariables = Exact<{
  [key: string]: never;
}>;

export type CompleteOnboardingMutation = {
  completeOnboarding: {
    step: Types.OnboardingStep;
    learningPurposeIds: Array<number>;
    certificateLearner: boolean;
    targetCertificateType: string | null;
    currentLevel: Types.CefrLevel | null;
    targetScore: number | null;
    targetDate: string | null;
    targetLevel: Types.CefrLevel | null;
    dailyStudyMinutes: number | null;
    targetSkills: Array<Types.LearningSkill>;
    placementAttemptId: string | null;
  };
};

export type SpeakingPromptFieldsFragment = {
  id: string;
  slug: string;
  title: string;
  category: string;
  targetLevel: string | null;
  referenceText: string;
  ipaTranscript: string | null;
  translationVi: string | null;
  phonemeTarget: string | null;
  tips: Array<string>;
  bestScorePercent: number | null;
};

export type SpeakingAttemptFieldsFragment = {
  id: string;
  speakingPromptId: string;
  promptTitle: string;
  referenceText: string;
  status: Types.SpeakingAttemptStatus;
  audioUrl: string;
  recognizedText: string | null;
  accuracyPercent: number | null;
  fluencyPercent: number | null;
  completenessPercent: number | null;
  prosodyPercent: number | null;
  pronunciationPercent: number | null;
  errorCode: string | null;
  createdAt: string;
  assessedAt: string | null;
  words: Array<{
    orderNo: number;
    word: string;
    accuracyPercent: number | null;
    errorType: string | null;
    offsetMs: number | null;
    durationMs: number | null;
    phonemes: Array<{ phoneme: string; accuracy: number | null }>;
  }>;
};

export type SpeakingPromptsQueryVariables = Exact<{
  category?: string | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type SpeakingPromptsQuery = {
  speakingPrompts: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      slug: string;
      title: string;
      category: string;
      targetLevel: string | null;
      referenceText: string;
      ipaTranscript: string | null;
      translationVi: string | null;
      phonemeTarget: string | null;
      tips: Array<string>;
      bestScorePercent: number | null;
    }>;
  };
};

export type SpeakingPromptQueryVariables = Exact<{
  id: string | number;
}>;

export type SpeakingPromptQuery = {
  speakingPrompt: {
    id: string;
    slug: string;
    title: string;
    category: string;
    targetLevel: string | null;
    referenceText: string;
    ipaTranscript: string | null;
    translationVi: string | null;
    phonemeTarget: string | null;
    tips: Array<string>;
    bestScorePercent: number | null;
  };
};

export type SpeakingAttemptQueryVariables = Exact<{
  id: string | number;
}>;

export type SpeakingAttemptQuery = {
  speakingAttempt: {
    id: string;
    speakingPromptId: string;
    promptTitle: string;
    referenceText: string;
    status: Types.SpeakingAttemptStatus;
    audioUrl: string;
    recognizedText: string | null;
    accuracyPercent: number | null;
    fluencyPercent: number | null;
    completenessPercent: number | null;
    prosodyPercent: number | null;
    pronunciationPercent: number | null;
    errorCode: string | null;
    createdAt: string;
    assessedAt: string | null;
    words: Array<{
      orderNo: number;
      word: string;
      accuracyPercent: number | null;
      errorType: string | null;
      offsetMs: number | null;
      durationMs: number | null;
      phonemes: Array<{ phoneme: string; accuracy: number | null }>;
    }>;
  };
};

export type SpeakingAttemptsQueryVariables = Exact<{
  promptId: string | number;
}>;

export type SpeakingAttemptsQuery = {
  speakingAttempts: Array<{
    id: string;
    speakingPromptId: string;
    promptTitle: string;
    referenceText: string;
    status: Types.SpeakingAttemptStatus;
    audioUrl: string;
    recognizedText: string | null;
    accuracyPercent: number | null;
    fluencyPercent: number | null;
    completenessPercent: number | null;
    prosodyPercent: number | null;
    pronunciationPercent: number | null;
    errorCode: string | null;
    createdAt: string;
    assessedAt: string | null;
    words: Array<{
      orderNo: number;
      word: string;
      accuracyPercent: number | null;
      errorType: string | null;
      offsetMs: number | null;
      durationMs: number | null;
      phonemes: Array<{ phoneme: string; accuracy: number | null }>;
    }>;
  }>;
};

export type StartSpeakingAttemptMutationVariables = Exact<{
  promptId: string | number;
  contentType: string;
  contentLength: number;
}>;

export type StartSpeakingAttemptMutation = {
  startSpeakingAttempt: {
    attemptId: string;
    uploadUrl: string;
    contentType: string;
    expiresInSeconds: number;
  };
};

export type SubmitSpeakingAttemptMutationVariables = Exact<{
  attemptId: string | number;
}>;

export type SubmitSpeakingAttemptMutation = {
  submitSpeakingAttempt: {
    id: string;
    speakingPromptId: string;
    promptTitle: string;
    referenceText: string;
    status: Types.SpeakingAttemptStatus;
    audioUrl: string;
    recognizedText: string | null;
    accuracyPercent: number | null;
    fluencyPercent: number | null;
    completenessPercent: number | null;
    prosodyPercent: number | null;
    pronunciationPercent: number | null;
    errorCode: string | null;
    createdAt: string;
    assessedAt: string | null;
    words: Array<{
      orderNo: number;
      word: string;
      accuracyPercent: number | null;
      errorType: string | null;
      offsetMs: number | null;
      durationMs: number | null;
      phonemes: Array<{ phoneme: string; accuracy: number | null }>;
    }>;
  };
};

export type DailyPathQueryVariables = Exact<{ [key: string]: never }>;

export type DailyPathQuery = {
  dailyPath: {
    streakDays: number;
    totalXp: number;
    level: number;
    xpIntoLevel: number;
    levelCostXp: number;
    roadmapStageTitle: string | null;
    tasks: Array<{
      kind: Types.DailyTaskKind;
      status: Types.DailyTaskStatus;
      targetId: string;
      partId: string | null;
      title: string;
      order: number;
      unitsRemaining: number;
      unitsDoneToday: number;
      completionPercent: number | null;
      xpReward: number;
    }>;
    quests: Array<{
      kind: Types.DailyQuestKind;
      progress: number;
      target: number;
      completed: boolean;
    }>;
  };
};

export type QuizFieldsFragment = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  targetLevel: string | null;
  timeLimitSeconds: number;
  passingScorePercent: number;
  questionCount: number;
  bestScorePercent: number | null;
  attemptCount: number;
};

export type QuizAttemptFieldsFragment = {
  id: string;
  quizId: string;
  quizTitle: string;
  status: Types.QuizAttemptStatus;
  startedAt: string;
  expiresAt: string;
  submittedAt: string | null;
  score: number | null;
  maxScore: number;
  scorePercentage: number | null;
  correctAnswerCount: number | null;
  questionCount: number;
  passed: boolean | null;
  resumed: boolean;
};

export type QuizReviewFieldsFragment = {
  questionId: string;
  questionType: Types.QuizQuestionType;
  prompt: string;
  userAnswerText: string;
  correctAnswerText: string;
  correct: boolean;
  pointsEarned: number;
  pointsPossible: number;
  explanation: string;
};

export type QuizzesQueryVariables = Exact<{
  category?: string | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type QuizzesQuery = {
  quizzes: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      slug: string;
      title: string;
      description: string;
      category: string;
      targetLevel: string | null;
      timeLimitSeconds: number;
      passingScorePercent: number;
      questionCount: number;
      bestScorePercent: number | null;
      attemptCount: number;
    }>;
  };
};

export type StartQuizAttemptMutationVariables = Exact<{
  quizId: string | number;
}>;

export type StartQuizAttemptMutation = {
  startQuizAttempt: {
    id: string;
    quizId: string;
    quizTitle: string;
    status: Types.QuizAttemptStatus;
    startedAt: string;
    expiresAt: string;
    submittedAt: string | null;
    score: number | null;
    maxScore: number;
    scorePercentage: number | null;
    correctAnswerCount: number | null;
    questionCount: number;
    passed: boolean | null;
    resumed: boolean;
  };
};

export type QuizPaperQueryVariables = Exact<{
  attemptId: string | number;
}>;

export type QuizPaperQuery = {
  quizPaper: {
    attemptId: string;
    quizId: string;
    title: string;
    description: string;
    timeLimitSeconds: number;
    expiresAt: string;
    questions: Array<{
      id: string;
      orderNo: number;
      questionType: Types.QuizQuestionType;
      title: string;
      prompt: string;
      points: number;
      beforeText: string | null;
      afterText: string | null;
      originalSentence: string | null;
      rewriteKeyword: string | null;
      wordBank: Array<string>;
      scrambledWords: Array<string>;
      leftTexts: Array<string>;
      rightTexts: Array<string>;
      options: Array<{
        id: string;
        orderNo: number;
        label: string;
        content: string;
      }>;
    }>;
  };
};

export type SubmitQuizAttemptMutationVariables = Exact<{
  attemptId: string | number;
  answers: Array<Types.QuizAnswerInput> | Types.QuizAnswerInput;
}>;

export type SubmitQuizAttemptMutation = {
  submitQuizAttempt: {
    id: string;
    quizId: string;
    quizTitle: string;
    status: Types.QuizAttemptStatus;
    startedAt: string;
    expiresAt: string;
    submittedAt: string | null;
    score: number | null;
    maxScore: number;
    scorePercentage: number | null;
    correctAnswerCount: number | null;
    questionCount: number;
    passed: boolean | null;
    resumed: boolean;
    reviews: Array<{
      questionId: string;
      questionType: Types.QuizQuestionType;
      prompt: string;
      userAnswerText: string;
      correctAnswerText: string;
      correct: boolean;
      pointsEarned: number;
      pointsPossible: number;
      explanation: string;
    }>;
  };
};

export type RoadmapFieldsFragment = {
  id: string;
  status: Types.RoadmapStatus;
  goalType: Types.RoadmapGoalType;
  targetCertificate: string | null;
  targetScore: number | null;
  targetLevel: Types.CefrLevel | null;
  targetDate: string | null;
  startLevel: Types.CefrLevel;
  startScore: number | null;
  dailyMinutes: number | null;
  adjusting: boolean;
  pendingReason: Types.AdjustmentReason | null;
  failureCode: string | null;
  schedule: Types.RoadmapSchedule;
  createdAt: string;
  completedAt: string | null;
  stages: Array<{
    id: string;
    orderNo: number;
    title: string;
    summary: string;
    fromLevel: Types.CefrLevel;
    toLevel: Types.CefrLevel;
    focusSkills: Array<string>;
    plannedStart: string;
    plannedEnd: string;
    status: Types.RoadmapStageStatus;
    percentDone: number;
    items: Array<{
      id: string;
      kind: Types.RoadmapContentKind;
      contentId: string;
      examId: string | null;
      title: string;
      skill: string | null;
      required: boolean;
      targetPercent: number;
      plannedWeek: number;
      estimatedMinutes: number;
      percentDone: number;
      done: boolean;
    }>;
    milestone: {
      id: string;
      kind: Types.MilestoneKind;
      examId: string | null;
      requiredScore: number | null;
      requiredLevel: Types.CefrLevel | null;
      status: Types.MilestoneStatus;
      resultScore: number | null;
      resultLevel: Types.CefrLevel | null;
      attemptCount: number;
      achievedAt: string | null;
      ready: boolean;
    } | null;
  }>;
  adjustments: Array<{ reason: Types.AdjustmentReason; createdAt: string }>;
};

export type LevelCheckFieldsFragment = {
  examAttemptId: string;
  examId: string;
  status: Types.LevelCheckStatus;
  speakingSkipped: boolean;
  vocabLevel: Types.CefrLevel | null;
  listeningLevel: Types.CefrLevel | null;
  speakingLevel: Types.CefrLevel | null;
  provisionalLevel: Types.CefrLevel | null;
  resultLevel: Types.CefrLevel | null;
  startedAt: string;
  scoredAt: string | null;
};

export type LearnerRoadmapQueryVariables = Exact<{ [key: string]: never }>;

export type LearnerRoadmapQuery = {
  roadmap: {
    id: string;
    status: Types.RoadmapStatus;
    goalType: Types.RoadmapGoalType;
    targetCertificate: string | null;
    targetScore: number | null;
    targetLevel: Types.CefrLevel | null;
    targetDate: string | null;
    startLevel: Types.CefrLevel;
    startScore: number | null;
    dailyMinutes: number | null;
    adjusting: boolean;
    pendingReason: Types.AdjustmentReason | null;
    failureCode: string | null;
    schedule: Types.RoadmapSchedule;
    createdAt: string;
    completedAt: string | null;
    stages: Array<{
      id: string;
      orderNo: number;
      title: string;
      summary: string;
      fromLevel: Types.CefrLevel;
      toLevel: Types.CefrLevel;
      focusSkills: Array<string>;
      plannedStart: string;
      plannedEnd: string;
      status: Types.RoadmapStageStatus;
      percentDone: number;
      items: Array<{
        id: string;
        kind: Types.RoadmapContentKind;
        contentId: string;
        examId: string | null;
        title: string;
        skill: string | null;
        required: boolean;
        targetPercent: number;
        plannedWeek: number;
        estimatedMinutes: number;
        percentDone: number;
        done: boolean;
      }>;
      milestone: {
        id: string;
        kind: Types.MilestoneKind;
        examId: string | null;
        requiredScore: number | null;
        requiredLevel: Types.CefrLevel | null;
        status: Types.MilestoneStatus;
        resultScore: number | null;
        resultLevel: Types.CefrLevel | null;
        attemptCount: number;
        achievedAt: string | null;
        ready: boolean;
      } | null;
    }>;
    adjustments: Array<{ reason: Types.AdjustmentReason; createdAt: string }>;
  } | null;
};

export type CreateRoadmapMutationVariables = Exact<{ [key: string]: never }>;

export type CreateRoadmapMutation = {
  createRoadmap: {
    id: string;
    status: Types.RoadmapStatus;
    goalType: Types.RoadmapGoalType;
    targetCertificate: string | null;
    targetScore: number | null;
    targetLevel: Types.CefrLevel | null;
    targetDate: string | null;
    startLevel: Types.CefrLevel;
    startScore: number | null;
    dailyMinutes: number | null;
    adjusting: boolean;
    pendingReason: Types.AdjustmentReason | null;
    failureCode: string | null;
    schedule: Types.RoadmapSchedule;
    createdAt: string;
    completedAt: string | null;
    stages: Array<{
      id: string;
      orderNo: number;
      title: string;
      summary: string;
      fromLevel: Types.CefrLevel;
      toLevel: Types.CefrLevel;
      focusSkills: Array<string>;
      plannedStart: string;
      plannedEnd: string;
      status: Types.RoadmapStageStatus;
      percentDone: number;
      items: Array<{
        id: string;
        kind: Types.RoadmapContentKind;
        contentId: string;
        examId: string | null;
        title: string;
        skill: string | null;
        required: boolean;
        targetPercent: number;
        plannedWeek: number;
        estimatedMinutes: number;
        percentDone: number;
        done: boolean;
      }>;
      milestone: {
        id: string;
        kind: Types.MilestoneKind;
        examId: string | null;
        requiredScore: number | null;
        requiredLevel: Types.CefrLevel | null;
        status: Types.MilestoneStatus;
        resultScore: number | null;
        resultLevel: Types.CefrLevel | null;
        attemptCount: number;
        achievedAt: string | null;
        ready: boolean;
      } | null;
    }>;
    adjustments: Array<{ reason: Types.AdjustmentReason; createdAt: string }>;
  };
};

export type AbandonRoadmapMutationVariables = Exact<{ [key: string]: never }>;

export type AbandonRoadmapMutation = { abandonRoadmap: boolean };

export type RecordMilestoneSittingMutationVariables = Exact<{
  milestoneId: string | number;
  examAttemptId: string | number;
}>;

export type RecordMilestoneSittingMutation = {
  recordMilestoneSitting: {
    id: string;
    status: Types.RoadmapStatus;
    goalType: Types.RoadmapGoalType;
    targetCertificate: string | null;
    targetScore: number | null;
    targetLevel: Types.CefrLevel | null;
    targetDate: string | null;
    startLevel: Types.CefrLevel;
    startScore: number | null;
    dailyMinutes: number | null;
    adjusting: boolean;
    pendingReason: Types.AdjustmentReason | null;
    failureCode: string | null;
    schedule: Types.RoadmapSchedule;
    createdAt: string;
    completedAt: string | null;
    stages: Array<{
      id: string;
      orderNo: number;
      title: string;
      summary: string;
      fromLevel: Types.CefrLevel;
      toLevel: Types.CefrLevel;
      focusSkills: Array<string>;
      plannedStart: string;
      plannedEnd: string;
      status: Types.RoadmapStageStatus;
      percentDone: number;
      items: Array<{
        id: string;
        kind: Types.RoadmapContentKind;
        contentId: string;
        examId: string | null;
        title: string;
        skill: string | null;
        required: boolean;
        targetPercent: number;
        plannedWeek: number;
        estimatedMinutes: number;
        percentDone: number;
        done: boolean;
      }>;
      milestone: {
        id: string;
        kind: Types.MilestoneKind;
        examId: string | null;
        requiredScore: number | null;
        requiredLevel: Types.CefrLevel | null;
        status: Types.MilestoneStatus;
        resultScore: number | null;
        resultLevel: Types.CefrLevel | null;
        attemptCount: number;
        achievedAt: string | null;
        ready: boolean;
      } | null;
    }>;
    adjustments: Array<{ reason: Types.AdjustmentReason; createdAt: string }>;
  };
};

export type LatestLevelCheckQueryVariables = Exact<{ [key: string]: never }>;

export type LatestLevelCheckQuery = {
  latestLevelCheck: {
    examAttemptId: string;
    examId: string;
    status: Types.LevelCheckStatus;
    speakingSkipped: boolean;
    vocabLevel: Types.CefrLevel | null;
    listeningLevel: Types.CefrLevel | null;
    speakingLevel: Types.CefrLevel | null;
    provisionalLevel: Types.CefrLevel | null;
    resultLevel: Types.CefrLevel | null;
    startedAt: string;
    scoredAt: string | null;
  } | null;
};

export type StartLevelCheckMutationVariables = Exact<{ [key: string]: never }>;

export type StartLevelCheckMutation = {
  startLevelCheck: { examAttemptId: string; examId: string; resumed: boolean };
};

export type MyTourStatusQueryVariables = Exact<{ [key: string]: never }>;

export type MyTourStatusQuery = { myTourStatus: { completed: boolean } };

export type CompleteMyTourMutationVariables = Exact<{ [key: string]: never }>;

export type CompleteMyTourMutation = { completeMyTour: { completed: boolean } };

export type TranslationSetFieldsFragment = {
  id: string;
  slug: string;
  title: string;
  topic: string;
  targetLevel: string | null;
  description: string | null;
  itemCount: number;
  gradedCount: number;
};

export type TranslationAttemptFieldsFragment = {
  id: string;
  setId: string;
  itemId: string;
  sourceVi: string;
  response: string;
  status: Types.TranslationAttemptStatus;
  score: number | null;
  errorCode: string | null;
  referenceEn: string | null;
  notes: string | null;
  createdAt: string;
  gradedAt: string | null;
  feedback: {
    verdict: Types.TranslationVerdict;
    summary: string;
    improved: string;
    parts: {
      meaning: number;
      grammar: number;
      vocabulary: number;
      naturalness: number;
    };
    errors: Array<{
      type: Types.TranslationMistakeType;
      original: string;
      correction: string;
      explanation: string;
    }>;
  } | null;
};

export type TranslationSetsQueryVariables = Exact<{
  topic?: string | null | undefined;
  title?: string | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type TranslationSetsQuery = {
  translationSets: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      slug: string;
      title: string;
      topic: string;
      targetLevel: string | null;
      description: string | null;
      itemCount: number;
      gradedCount: number;
    }>;
  };
};

export type TranslationSetQueryVariables = Exact<{
  id: string | number;
}>;

export type TranslationSetQuery = {
  translationSet: {
    set: {
      id: string;
      slug: string;
      title: string;
      topic: string;
      targetLevel: string | null;
      description: string | null;
      itemCount: number;
      gradedCount: number;
    };
    items: Array<{
      id: string;
      orderNo: number;
      sourceVi: string;
      latestAttempt: {
        id: string;
        status: Types.TranslationAttemptStatus;
        score: number | null;
      } | null;
    }>;
  };
};

export type TranslationAttemptQueryVariables = Exact<{
  id: string | number;
}>;

export type TranslationAttemptQuery = {
  translationAttempt: {
    id: string;
    setId: string;
    itemId: string;
    sourceVi: string;
    response: string;
    status: Types.TranslationAttemptStatus;
    score: number | null;
    errorCode: string | null;
    referenceEn: string | null;
    notes: string | null;
    createdAt: string;
    gradedAt: string | null;
    feedback: {
      verdict: Types.TranslationVerdict;
      summary: string;
      improved: string;
      parts: {
        meaning: number;
        grammar: number;
        vocabulary: number;
        naturalness: number;
      };
      errors: Array<{
        type: Types.TranslationMistakeType;
        original: string;
        correction: string;
        explanation: string;
      }>;
    } | null;
  };
};

export type SubmitTranslationMutationVariables = Exact<{
  itemId: string | number;
  response: string;
}>;

export type SubmitTranslationMutation = {
  submitTranslation: {
    id: string;
    setId: string;
    itemId: string;
    sourceVi: string;
    response: string;
    status: Types.TranslationAttemptStatus;
    score: number | null;
    errorCode: string | null;
    referenceEn: string | null;
    notes: string | null;
    createdAt: string;
    gradedAt: string | null;
    feedback: {
      verdict: Types.TranslationVerdict;
      summary: string;
      improved: string;
      parts: {
        meaning: number;
        grammar: number;
        vocabulary: number;
        naturalness: number;
      };
      errors: Array<{
        type: Types.TranslationMistakeType;
        original: string;
        correction: string;
        explanation: string;
      }>;
    } | null;
  };
};

export type CurrentUserQueryVariables = Exact<{ [key: string]: never }>;

export type CurrentUserQuery = {
  me: {
    id: string;
    email: string;
    fullName: string;
    displayName: string;
    gender: Types.Gender | null;
    birthDate: string | null;
    avatarUrl: string | null;
    bannerUrl: string | null;
    onboardingStep: Types.OnboardingStep;
    role: Types.Role;
    onboardingState: {
      certificateLearner: boolean;
      currentLevel: Types.CefrLevel | null;
      targetCertificateType: string | null;
      targetScore: number | null;
      targetDate: string | null;
      targetLevel: Types.CefrLevel | null;
      dailyStudyMinutes: number | null;
      targetSkills: Array<Types.LearningSkill>;
      placementAttemptId: string | null;
    } | null;
  };
};

export const TutorMessageFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorMessageFieldsFragment, unknown>;
export const TutorConversationSummaryFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorConversationSummaryFieldsFragment, unknown>;
export const TutorResourceFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorResourceFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorResource" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "documentId" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "authorId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "rowVersion" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorResourceFieldsFragment, unknown>;
export const TutorReportFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorReportFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorReport" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "messageId" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "question" } },
          { kind: "Field", name: { kind: "Name", value: "answer" } },
          { kind: "Field", name: { kind: "Name", value: "learnerNote" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "assignedTo" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerNote" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorReportFieldsFragment, unknown>;
export const AssessmentTaskFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AssessmentTaskFieldsFragment, unknown>;
export const AssessmentAttemptFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AssessmentAttemptFieldsFragment, unknown>;
export const AssessmentAssignmentFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAssignmentFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAssignment" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "attemptId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerName" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "history" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "assignedByUserId" },
                },
                { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
                { kind: "Field", name: { kind: "Name", value: "note" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AssessmentAssignmentFieldsFragment, unknown>;
export const BlogAuthorFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogAuthorFieldsFragment, unknown>;
export const BlogTagFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogTagFieldsFragment, unknown>;
export const BlogModerationTargetFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogModerationTargetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogModerationTarget" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "targetType" } },
          { kind: "Field", name: { kind: "Name", value: "targetId" } },
          { kind: "Field", name: { kind: "Name", value: "targetStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "content" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "body" } },
                { kind: "Field", name: { kind: "Name", value: "postId" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "images" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "tags" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogTagFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "reports" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "detail" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "resolutionNote" },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reporter" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogAuthorFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "actions" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "action" } },
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "moderator" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogAuthorFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogModerationTargetFieldsFragment, unknown>;
export const BlogPostSummaryFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "excerpt" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "savedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogPostSummaryFieldsFragment, unknown>;
export const BlogPostPageFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostPageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostPage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "page" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "totalItems" } },
          { kind: "Field", name: { kind: "Name", value: "totalPages" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "items" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostSummaryFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "excerpt" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "savedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogPostPageFieldsFragment, unknown>;
export const BlogPostFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPost" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          { kind: "Field", name: { kind: "Name", value: "canInteract" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          { kind: "Field", name: { kind: "Name", value: "moderationNote" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogPostFieldsFragment, unknown>;
export const BlogCommentFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogCommentFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogComment" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "postId" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogCommentFieldsFragment, unknown>;
export const ChatConversationFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ChatConversationFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatConversation" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "otherUser" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "lastSeq" } },
          { kind: "Field", name: { kind: "Name", value: "lastReadSeq" } },
          { kind: "Field", name: { kind: "Name", value: "unreadCount" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "lastMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "seq" } },
                { kind: "Field", name: { kind: "Name", value: "senderId" } },
                { kind: "Field", name: { kind: "Name", value: "preview" } },
                { kind: "Field", name: { kind: "Name", value: "hasImage" } },
                { kind: "Field", name: { kind: "Name", value: "recalled" } },
                { kind: "Field", name: { kind: "Name", value: "sentAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChatConversationFieldsFragment, unknown>;
export const ChatMessageFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ChatMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "conversationId" } },
          { kind: "Field", name: { kind: "Name", value: "seq" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recalled" } },
          { kind: "Field", name: { kind: "Name", value: "sentAt" } },
          { kind: "Field", name: { kind: "Name", value: "clientId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChatMessageFieldsFragment, unknown>;
export const ContentReviewFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ContentReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ContentReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ContentReviewFieldsFragment, unknown>;
export const DictationLessonFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DictationLessonFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "DictationLesson" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "sentenceCount" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completedSentenceCount" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "totalDurationSeconds" },
          },
          { kind: "Field", name: { kind: "Name", value: "lastPractisedAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DictationLessonFieldsFragment, unknown>;
export const DictationSentenceFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DictationSentenceFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "DictationSentence" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "text" } },
          { kind: "Field", name: { kind: "Name", value: "translationVi" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioDurationSeconds" },
          },
          { kind: "Field", name: { kind: "Name", value: "audioStartMs" } },
          { kind: "Field", name: { kind: "Name", value: "audioEndMs" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "bestAccuracyPercent" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DictationSentenceFieldsFragment, unknown>;
export const AdminExamFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamListItem" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "examType" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "createdByUserId" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminExamFieldsFragment, unknown>;
export const AdminExamShellFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamShellFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Exam" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminExamShellFieldsFragment, unknown>;
export const ExamAttemptFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ExamAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          { kind: "Field", name: { kind: "Name", value: "convertedScore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
          { kind: "Field", name: { kind: "Name", value: "examTitle" } },
          { kind: "Field", name: { kind: "Name", value: "mode" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sectionType" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ExamAttemptFieldsFragment, unknown>;
export const AttemptReviewFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AttemptReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AttemptQuestionReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "questionId" } },
          { kind: "Field", name: { kind: "Name", value: "selectedOptionIds" } },
          { kind: "Field", name: { kind: "Name", value: "correctOptionIds" } },
          { kind: "Field", name: { kind: "Name", value: "correct" } },
          { kind: "Field", name: { kind: "Name", value: "awardedRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "explanation" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "options" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "optionId" } },
                { kind: "Field", name: { kind: "Name", value: "correct" } },
                { kind: "Field", name: { kind: "Name", value: "explanation" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "textAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "acceptedAnswers" } },
          { kind: "Field", name: { kind: "Name", value: "numberFrom" } },
          { kind: "Field", name: { kind: "Name", value: "numberTo" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AttemptReviewFieldsFragment, unknown>;
export const AttemptSectionScoreFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AttemptSectionScoreFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AttemptSectionScore" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "sectionType" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "band" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AttemptSectionScoreFieldsFragment, unknown>;
export const FlashcardSetFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FlashcardSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FlashcardSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "cardCount" } },
          { kind: "Field", name: { kind: "Name", value: "dueCount" } },
          { kind: "Field", name: { kind: "Name", value: "masteredCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastStudiedAt" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FlashcardSetFieldsFragment, unknown>;
export const FlashcardFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Flashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "senseLabel" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUk" } },
          { kind: "Field", name: { kind: "Name", value: "audioUsUrl" } },
          { kind: "Field", name: { kind: "Name", value: "audioUkUrl" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
          { kind: "Field", name: { kind: "Name", value: "cefrLevel" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "dueAt" } },
          { kind: "Field", name: { kind: "Name", value: "lapseCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FlashcardFieldsFragment, unknown>;
export const PersonalFlashcardFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PersonalFlashcardFieldsFragment, unknown>;
export const PersonalFlashcardSetFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcardSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sharedWith" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "cards" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PersonalFlashcardSetFieldsFragment, unknown>;
export const FriendRequestOutcomeFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FriendRequestOutcomeFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FriendRequestOutcome" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "requestedAt" } },
          { kind: "Field", name: { kind: "Name", value: "acceptedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FriendRequestOutcomeFieldsFragment, unknown>;
export const FriendRequestFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FriendRequestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FriendRequest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
          { kind: "Field", name: { kind: "Name", value: "requestedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FriendRequestFieldsFragment, unknown>;
export const RelationshipFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RelationshipFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Relationship" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RelationshipFieldsFragment, unknown>;
export const AdminFullTestFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminFullTestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask1Id" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart1Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart3Id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminFullTestFieldsFragment, unknown>;
export const FullTestSittingFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FullTestSittingFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTestSitting" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "fullTestId" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "gradesDueAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slot" } },
                { kind: "Field", name: { kind: "Name", value: "taskId" } },
                { kind: "Field", name: { kind: "Name", value: "attemptId" } },
                { kind: "Field", name: { kind: "Name", value: "grading" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "listeningBand" } },
          { kind: "Field", name: { kind: "Name", value: "readingBand" } },
          { kind: "Field", name: { kind: "Name", value: "writingBand" } },
          { kind: "Field", name: { kind: "Name", value: "speakingBand" } },
          { kind: "Field", name: { kind: "Name", value: "provisionalBand" } },
          { kind: "Field", name: { kind: "Name", value: "overallBand" } },
          { kind: "Field", name: { kind: "Name", value: "bandRevision" } },
          { kind: "Field", name: { kind: "Name", value: "revisedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FullTestSittingFieldsFragment, unknown>;
export const GenerationRequestFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GenerationRequestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "GenerationRequest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "step" } },
          { kind: "Field", name: { kind: "Name", value: "stepIndex" } },
          { kind: "Field", name: { kind: "Name", value: "stepsTotal" } },
          { kind: "Field", name: { kind: "Name", value: "attempt" } },
          { kind: "Field", name: { kind: "Name", value: "brief" } },
          { kind: "Field", name: { kind: "Name", value: "requestedByName" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "failureCode" } },
          { kind: "Field", name: { kind: "Name", value: "failureMessage" } },
          { kind: "Field", name: { kind: "Name", value: "lastProblems" } },
          { kind: "Field", name: { kind: "Name", value: "resumeCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumable" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GenerationRequestFieldsFragment, unknown>;
export const OnboardingStateFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "OnboardingStateFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "OnboardingState" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "step" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "learningPurposeIds" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateLearner" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "targetCertificateType" },
          },
          { kind: "Field", name: { kind: "Name", value: "currentLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "dailyStudyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "targetSkills" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "placementAttemptId" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<OnboardingStateFieldsFragment, unknown>;
export const SpeakingPromptFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpeakingPromptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpeakingPrompt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "category" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "referenceText" } },
          { kind: "Field", name: { kind: "Name", value: "ipaTranscript" } },
          { kind: "Field", name: { kind: "Name", value: "translationVi" } },
          { kind: "Field", name: { kind: "Name", value: "phonemeTarget" } },
          { kind: "Field", name: { kind: "Name", value: "tips" } },
          { kind: "Field", name: { kind: "Name", value: "bestScorePercent" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpeakingPromptFieldsFragment, unknown>;
export const SpeakingAttemptFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpeakingAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpeakingAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPromptId" } },
          { kind: "Field", name: { kind: "Name", value: "promptTitle" } },
          { kind: "Field", name: { kind: "Name", value: "referenceText" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "accuracyPercent" } },
          { kind: "Field", name: { kind: "Name", value: "fluencyPercent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completenessPercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "prosodyPercent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "pronunciationPercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "words" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "orderNo" } },
                { kind: "Field", name: { kind: "Name", value: "word" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "accuracyPercent" },
                },
                { kind: "Field", name: { kind: "Name", value: "errorType" } },
                { kind: "Field", name: { kind: "Name", value: "offsetMs" } },
                { kind: "Field", name: { kind: "Name", value: "durationMs" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "phonemes" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "phoneme" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accuracy" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpeakingAttemptFieldsFragment, unknown>;
export const QuizFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "QuizFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Quiz" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "category" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "passingScorePercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "bestScorePercent" } },
          { kind: "Field", name: { kind: "Name", value: "attemptCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<QuizFieldsFragment, unknown>;
export const QuizAttemptFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "QuizAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "QuizAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "quizId" } },
          { kind: "Field", name: { kind: "Name", value: "quizTitle" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "score" } },
          { kind: "Field", name: { kind: "Name", value: "maxScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "passed" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<QuizAttemptFieldsFragment, unknown>;
export const QuizReviewFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "QuizReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "QuizQuestionReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "questionId" } },
          { kind: "Field", name: { kind: "Name", value: "questionType" } },
          { kind: "Field", name: { kind: "Name", value: "prompt" } },
          { kind: "Field", name: { kind: "Name", value: "userAnswerText" } },
          { kind: "Field", name: { kind: "Name", value: "correctAnswerText" } },
          { kind: "Field", name: { kind: "Name", value: "correct" } },
          { kind: "Field", name: { kind: "Name", value: "pointsEarned" } },
          { kind: "Field", name: { kind: "Name", value: "pointsPossible" } },
          { kind: "Field", name: { kind: "Name", value: "explanation" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<QuizReviewFieldsFragment, unknown>;
export const RoadmapFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoadmapFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Roadmap" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "goalType" } },
          { kind: "Field", name: { kind: "Name", value: "targetCertificate" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "startLevel" } },
          { kind: "Field", name: { kind: "Name", value: "startScore" } },
          { kind: "Field", name: { kind: "Name", value: "dailyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "adjusting" } },
          { kind: "Field", name: { kind: "Name", value: "pendingReason" } },
          { kind: "Field", name: { kind: "Name", value: "failureCode" } },
          { kind: "Field", name: { kind: "Name", value: "schedule" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "stages" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orderNo" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "summary" } },
                { kind: "Field", name: { kind: "Name", value: "fromLevel" } },
                { kind: "Field", name: { kind: "Name", value: "toLevel" } },
                { kind: "Field", name: { kind: "Name", value: "focusSkills" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "plannedStart" },
                },
                { kind: "Field", name: { kind: "Name", value: "plannedEnd" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "percentDone" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "contentId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "required" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "plannedWeek" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "estimatedMinutes" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "percentDone" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "done" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "milestone" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requiredScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requiredLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "resultScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "resultLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "attemptCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "achievedAt" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "ready" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adjustments" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RoadmapFieldsFragment, unknown>;
export const LevelCheckFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LevelCheckFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "LevelCheck" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "speakingSkipped" } },
          { kind: "Field", name: { kind: "Name", value: "vocabLevel" } },
          { kind: "Field", name: { kind: "Name", value: "listeningLevel" } },
          { kind: "Field", name: { kind: "Name", value: "speakingLevel" } },
          { kind: "Field", name: { kind: "Name", value: "provisionalLevel" } },
          { kind: "Field", name: { kind: "Name", value: "resultLevel" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LevelCheckFieldsFragment, unknown>;
export const TranslationSetFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TranslationSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TranslationSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "gradedCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TranslationSetFieldsFragment, unknown>;
export const TranslationAttemptFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TranslationAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TranslationAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "setId" } },
          { kind: "Field", name: { kind: "Name", value: "itemId" } },
          { kind: "Field", name: { kind: "Name", value: "sourceVi" } },
          { kind: "Field", name: { kind: "Name", value: "response" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "score" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "referenceEn" } },
          { kind: "Field", name: { kind: "Name", value: "notes" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "gradedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "feedback" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "verdict" } },
                { kind: "Field", name: { kind: "Name", value: "summary" } },
                { kind: "Field", name: { kind: "Name", value: "improved" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "parts" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meaning" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "grammar" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "vocabulary" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "naturalness" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "errors" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "original" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "correction" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "explanation" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TranslationAttemptFieldsFragment, unknown>;
export const AvatarPresetsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AvatarPresets" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "avatarPresets" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AvatarPresetsQuery, AvatarPresetsQueryVariables>;
export const ChooseAvatarDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ChooseAvatar" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "preset" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "chooseAvatar" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "preset" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "preset" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ChooseAvatarMutation,
  ChooseAvatarMutationVariables
>;
export const UpdateProfileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateProfile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "UpdateProfileInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateProfile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "fullName" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "gender" } },
                { kind: "Field", name: { kind: "Name", value: "birthDate" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                { kind: "Field", name: { kind: "Name", value: "bannerUrl" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "onboardingStep" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "onboardingState" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "certificateLearner" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetCertificateType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetDate" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dailyStudyMinutes" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetSkills" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateProfileMutation,
  UpdateProfileMutationVariables
>;
export const AdminOverviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminOverview" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminOverview" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "content" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "drafts" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "pendingReview" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "published" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "pendingReviewTotal" },
                },
                { kind: "Field", name: { kind: "Name", value: "learners" } },
                { kind: "Field", name: { kind: "Name", value: "newLearners" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "activeLearners" },
                },
                { kind: "Field", name: { kind: "Name", value: "cardReviews" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dictationSentences" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "quizzesSubmitted" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "examsSubmitted" },
                },
                { kind: "Field", name: { kind: "Name", value: "periodDays" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminOverviewQuery, AdminOverviewQueryVariables>;
export const TutorConversationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorConversation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorConversation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TutorConversationQuery,
  TutorConversationQueryVariables
>;
export const SendTutorMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SendTutorMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "message" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "topic" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientMessageId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "mode" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "personalized" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "quizAttemptId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "quizQuestionId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "examAttemptId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "examQuestionId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sendTutorMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "message" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "message" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "topic" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "topic" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientMessageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientMessageId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "mode" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "mode" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "personalized" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "personalized" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "quizAttemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "quizAttemptId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "quizQuestionId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "quizQuestionId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "assessmentAttemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "assessmentAttemptId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "examAttemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "examAttemptId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "examQuestionId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "examQuestionId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SendTutorMessageMutation,
  SendTutorMessageMutationVariables
>;
export const ArchiveTutorConversationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ArchiveTutorConversation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveTutorConversation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: {
                    kind: "Name",
                    value: "TutorConversationSummaryFields",
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ArchiveTutorConversationMutation,
  ArchiveTutorConversationMutationVariables
>;
export const ReportTutorMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReportTutorMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "note" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reportTutorMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "note" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "note" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorMessageFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReportTutorMessageMutation,
  ReportTutorMessageMutationVariables
>;
export const TutorUsageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorUsage" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorUsage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "enabled" } },
                { kind: "Field", name: { kind: "Name", value: "limit" } },
                { kind: "Field", name: { kind: "Name", value: "used" } },
                { kind: "Field", name: { kind: "Name", value: "remaining" } },
                { kind: "Field", name: { kind: "Name", value: "resetsAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "maxMessageLength" },
                },
                { kind: "Field", name: { kind: "Name", value: "streaming" } },
                { kind: "Field", name: { kind: "Name", value: "voice" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "allowedModes" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "supportedContexts" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "memorySupported" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorUsageQuery, TutorUsageQueryVariables>;
export const TutorHistoryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorHistory" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "archived" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorHistory" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "archived" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "archived" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorHistoryQuery, TutorHistoryQueryVariables>;
export const TutorMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "totalElements" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorMessagesQuery, TutorMessagesQueryVariables>;
export const TutorReplyDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorReply" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorReply" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorMessageFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorReplyQuery, TutorReplyQueryVariables>;
export const TutorReceiptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorReceipt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientMessageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorReceipt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientMessageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientMessageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorReceiptQuery, TutorReceiptQueryVariables>;
export const RetryTutorReplyDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RetryTutorReply" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientMessageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "retryTutorReply" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientMessageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientMessageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RetryTutorReplyMutation,
  RetryTutorReplyMutationVariables
>;
export const RegenerateTutorReplyDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RegenerateTutorReply" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientMessageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "regenerateTutorReply" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientMessageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientMessageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RegenerateTutorReplyMutation,
  RegenerateTutorReplyMutationVariables
>;
export const CancelTutorReplyDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CancelTutorReply" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "cancelTutorReply" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorMessageFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CancelTutorReplyMutation,
  CancelTutorReplyMutationVariables
>;
export const RestoreTutorConversationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RestoreTutorConversation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "restoreTutorConversation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: {
                    kind: "Name",
                    value: "TutorConversationSummaryFields",
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RestoreTutorConversationMutation,
  RestoreTutorConversationMutationVariables
>;
export const RenameTutorConversationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RenameTutorConversation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "renameTutorConversation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: {
                    kind: "Name",
                    value: "TutorConversationSummaryFields",
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RenameTutorConversationMutation,
  RenameTutorConversationMutationVariables
>;
export const TutorResourcesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorResources" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorResources" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorResourceFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorResourceFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorResource" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "documentId" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "authorId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "rowVersion" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorResourcesQuery, TutorResourcesQueryVariables>;
export const TutorResourceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorResource" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorResource" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorResourceFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorResourceFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorResource" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "documentId" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "authorId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "rowVersion" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorResourceQuery, TutorResourceQueryVariables>;
export const TutorReportsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorReports" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorReports" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorReportFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorReportFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorReport" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "messageId" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "question" } },
          { kind: "Field", name: { kind: "Name", value: "answer" } },
          { kind: "Field", name: { kind: "Name", value: "learnerNote" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "assignedTo" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerNote" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorReportsQuery, TutorReportsQueryVariables>;
export const TutorReportDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorReport" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorReport" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorReportFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorReportFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorReport" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "messageId" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "question" } },
          { kind: "Field", name: { kind: "Name", value: "answer" } },
          { kind: "Field", name: { kind: "Name", value: "learnerNote" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "assignedTo" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerNote" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorReportQuery, TutorReportQueryVariables>;
export const TutorStaffMembersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorStaffMembers" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorStaffMembers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TutorStaffMembersQuery,
  TutorStaffMembersQueryVariables
>;
export const CreateTutorResourceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateTutorResource" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "TutorResourceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createTutorResource" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorResourceFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorResourceFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorResource" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "documentId" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "authorId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "rowVersion" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateTutorResourceMutation,
  CreateTutorResourceMutationVariables
>;
export const UpdateTutorResourceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateTutorResource" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "TutorResourceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateTutorResource" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorResourceFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorResourceFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorResource" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "documentId" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "authorId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "rowVersion" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateTutorResourceMutation,
  UpdateTutorResourceMutationVariables
>;
export const ReviewTutorResourceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReviewTutorResource" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "TutorReviewInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewTutorResource" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorResourceFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorResourceFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorResource" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "documentId" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "authorId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "rowVersion" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewTutorResourceMutation,
  ReviewTutorResourceMutationVariables
>;
export const ReviewTutorReportDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReviewTutorReport" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "TutorReviewInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewTutorReport" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TutorReportFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorReportFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorReport" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "messageId" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "question" } },
          { kind: "Field", name: { kind: "Name", value: "answer" } },
          { kind: "Field", name: { kind: "Name", value: "learnerNote" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "assignedTo" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerNote" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewTutorReportMutation,
  ReviewTutorReportMutationVariables
>;
export const TutorOperationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorOperations" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorOperations" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "pending" } },
                { kind: "Field", name: { kind: "Name", value: "running" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "completedToday" },
                },
                { kind: "Field", name: { kind: "Name", value: "failedToday" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "oldestPendingAt" },
                },
                { kind: "Field", name: { kind: "Name", value: "scope" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "metrics" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "samples" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "queueP95Ms" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "completionP95Ms" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "knownInputTokens" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "knownOutputTokens" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "unknownUsageJobs" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "failures" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "code" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "count" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TutorOperationsQuery,
  TutorOperationsQueryVariables
>;
export const TutorReplyHistoryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorReplyHistory" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorReplyHistory" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "currentRevision" },
                },
                { kind: "Field", name: { kind: "Name", value: "canSelect" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "revision" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "content" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "model" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "correction" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TutorReplyHistoryQuery,
  TutorReplyHistoryQueryVariables
>;
export const SelectTutorReplyDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SelectTutorReply" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "revision" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientMessageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "selectTutorReply" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "revision" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "revision" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientMessageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientMessageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SelectTutorReplyMutation,
  SelectTutorReplyMutationVariables
>;
export const BranchTutorConversationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "BranchTutorConversation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "message" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientMessageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "personalized" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "branchTutorConversation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "message" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "message" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientMessageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientMessageId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "personalized" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "personalized" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  BranchTutorConversationMutation,
  BranchTutorConversationMutationVariables
>;
export const TutorPolicyDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorPolicy" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorPolicy" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "accepting" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "allowedModes" },
                },
                { kind: "Field", name: { kind: "Name", value: "version" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "environmentEnabled" },
                },
                { kind: "Field", name: { kind: "Name", value: "model" } },
                { kind: "Field", name: { kind: "Name", value: "dailyLimit" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "streamingEnabled" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "voiceEnabled" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorPolicyQuery, TutorPolicyQueryVariables>;
export const UpdateTutorPolicyDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateTutorPolicy" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "TutorPolicyInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateTutorPolicy" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "accepting" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "allowedModes" },
                },
                { kind: "Field", name: { kind: "Name", value: "version" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "environmentEnabled" },
                },
                { kind: "Field", name: { kind: "Name", value: "model" } },
                { kind: "Field", name: { kind: "Name", value: "dailyLimit" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "streamingEnabled" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "voiceEnabled" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateTutorPolicyMutation,
  UpdateTutorPolicyMutationVariables
>;
export const TutorMemoryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TutorMemory" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tutorMemory" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "enabled" } },
                { kind: "Field", name: { kind: "Name", value: "content" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "throughOrder" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "remainingMessages" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "pendingMessageId" },
                },
                { kind: "Field", name: { kind: "Name", value: "batchSize" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TutorMemoryQuery, TutorMemoryQueryVariables>;
export const SummarizeTutorConversationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SummarizeTutorConversation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientMessageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "summarizeTutorConversation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientMessageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientMessageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "conversation" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "TutorConversationSummaryFields",
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "messages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TutorMessageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorConversationSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorConversationSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "messageCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "useLearningContext" },
          },
          { kind: "Field", name: { kind: "Name", value: "quizAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "quizQuestionId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttemptId" },
          },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examQuestionId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TutorMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TutorMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "model" } },
          { kind: "Field", name: { kind: "Name", value: "reported" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "answeredAt" } },
          { kind: "Field", name: { kind: "Name", value: "revision" } },
          { kind: "Field", name: { kind: "Name", value: "restartCount" } },
          { kind: "Field", name: { kind: "Name", value: "summary" } },
          { kind: "Field", name: { kind: "Name", value: "correction" } },
          { kind: "Field", name: { kind: "Name", value: "reportStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sources" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "resourceId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                { kind: "Field", name: { kind: "Name", value: "excerpt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SummarizeTutorConversationMutation,
  SummarizeTutorConversationMutationVariables
>;
export const ClearTutorMemoryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ClearTutorMemory" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "clearTutorMemory" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ClearTutorMemoryMutation,
  ClearTutorMemoryMutationVariables
>;
export const AssessmentWorkloadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentWorkload" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentWorkload" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "drafts" } },
                { kind: "Field", name: { kind: "Name", value: "rejected" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "pendingReview" },
                },
                { kind: "Field", name: { kind: "Name", value: "published" } },
                { kind: "Field", name: { kind: "Name", value: "needsReview" } },
                { kind: "Field", name: { kind: "Name", value: "failed" } },
                { kind: "Field", name: { kind: "Name", value: "completed" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentWorkloadQuery,
  AssessmentWorkloadQueryVariables
>;
export const AssessmentAuthoringTaskDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentAuthoringTaskDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "authoringAssessmentTask" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentAuthoringTaskDetailQuery,
  AssessmentAuthoringTaskDetailQueryVariables
>;
export const AssessmentReviewsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentReviews" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentReviews" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviewerName" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "previousReport" },
                },
                { kind: "Field", name: { kind: "Name", value: "report" } },
                { kind: "Field", name: { kind: "Name", value: "note" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentReviewsQuery,
  AssessmentReviewsQueryVariables
>;
export const AssessmentCatalogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentCatalog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "skill" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "AssessmentSkill" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentCapabilities" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "automaticWriting" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "automaticSpeaking" },
                },
                { kind: "Field", name: { kind: "Name", value: "humanReview" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentTasks" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "skill" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "skill" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "AssessmentTaskFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentCatalogQuery,
  AssessmentCatalogQueryVariables
>;
export const AssessmentTaskDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentTaskDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentTask" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentCapabilities" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "automaticWriting" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "automaticSpeaking" },
                },
                { kind: "Field", name: { kind: "Name", value: "humanReview" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentTaskDetailQuery,
  AssessmentTaskDetailQueryVariables
>;
export const AssessmentAttemptDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentAttemptDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentAttemptDetailQuery,
  AssessmentAttemptDetailQueryVariables
>;
export const AssessmentHistoryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentHistory" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "taskId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "skill" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "AssessmentSkill" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "AssessmentAttemptStatus" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentHistory" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "taskId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "taskId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "skill" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "skill" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "AssessmentAttemptFields",
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentHistoryQuery,
  AssessmentHistoryQueryVariables
>;
export const AssessmentAuthoringDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentAuthoring" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "skill" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "AssessmentSkill" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "AssessmentTaskStatus" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "authoringAssessmentTasks" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "skill" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "skill" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "AssessmentTaskFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentAuthoringQuery,
  AssessmentAuthoringQueryVariables
>;
export const AssessmentReviewQueueDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentReviewQueue" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "AssessmentAttemptStatus" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "skill" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "AssessmentSkill" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "term" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "oldest" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentSubmissions" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "skill" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "skill" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "term" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "term" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "oldest" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "oldest" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "submittedAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "version" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "learnerId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "learnerName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "task" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "title" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentReviewQueueQuery,
  AssessmentReviewQueueQueryVariables
>;
export const AssessmentSubmissionDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentSubmissionDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentSubmission" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentSubmissionDetailQuery,
  AssessmentSubmissionDetailQueryVariables
>;
export const AssessmentStartDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentStart" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "taskId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientKey" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentType" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentLength" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startAssessment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "taskId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "taskId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientKey" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientKey" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentLength" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentLength" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "attempt" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "AssessmentAttemptFields",
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "uploadUrl" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentStartMutation,
  AssessmentStartMutationVariables
>;
export const AssessmentSaveDraftDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentSaveDraft" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "answerText" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "saveAssessmentDraft" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "answerText" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "answerText" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentSaveDraftMutation,
  AssessmentSaveDraftMutationVariables
>;
export const AssessmentSubmitDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentSubmit" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitAssessment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentSubmitMutation,
  AssessmentSubmitMutationVariables
>;
export const AssessmentRetryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentRetry" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "retryAssessment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentRetryMutation,
  AssessmentRetryMutationVariables
>;
export const AssessmentRequestReviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentRequestReview" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "requestAssessmentReview" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentRequestReviewMutation,
  AssessmentRequestReviewMutationVariables
>;
export const AssessmentCreateTaskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentCreateTask" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "AssessmentTaskInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createAssessmentTask" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentCreateTaskMutation,
  AssessmentCreateTaskMutationVariables
>;
export const AssessmentEditTaskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentEditTask" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "AssessmentTaskInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editAssessmentTask" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentEditTaskMutation,
  AssessmentEditTaskMutationVariables
>;
export const AssessmentTransitionTaskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentTransitionTask" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "action" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "note" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "transitionAssessmentTask" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "action" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "action" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "note" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "note" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentTransitionTaskMutation,
  AssessmentTransitionTaskMutationVariables
>;
export const AssessmentGradeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentGrade" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "report" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "note" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "transcript" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "gradeAssessment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "report" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "report" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "note" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "note" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "transcript" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "transcript" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "taskId" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "task" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "answerText" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "report" } },
          { kind: "Field", name: { kind: "Name", value: "source" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "wordCount" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          { kind: "Field", name: { kind: "Name", value: "learnerId" } },
          { kind: "Field", name: { kind: "Name", value: "learnerName" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentGradeMutation,
  AssessmentGradeMutationVariables
>;
export const AssessmentNotificationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentNotifications" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentNotifications" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "attemptId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "version" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "assessedAt" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentNotificationsQuery,
  AssessmentNotificationsQueryVariables
>;
export const AssessmentReadResultDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentReadResult" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "readAssessmentResult" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentReadResultMutation,
  AssessmentReadResultMutationVariables
>;
export const AssessmentRemoveTaskImageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssessmentRemoveTaskImage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "removeAssessmentTaskImage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentTaskFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentTaskFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentTask" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "skill" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "taskType" } },
          { kind: "Field", name: { kind: "Name", value: "instructions" } },
          { kind: "Field", name: { kind: "Name", value: "rubricNotes" } },
          { kind: "Field", name: { kind: "Name", value: "sampleAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "minimumWords" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "purpose" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentRemoveTaskImageMutation,
  AssessmentRemoveTaskImageMutationVariables
>;
export const AssessmentAssignmentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AssessmentAssignment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentAssignment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAssignmentFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "assessmentReviewers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAssignmentFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAssignment" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "attemptId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerName" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "history" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "assignedByUserId" },
                },
                { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
                { kind: "Field", name: { kind: "Name", value: "note" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssessmentAssignmentQuery,
  AssessmentAssignmentQueryVariables
>;
export const AssignAssessmentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AssignAssessment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "reviewerId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "note" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "assignAssessment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "reviewerId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "reviewerId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "note" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "note" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssessmentAssignmentFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssessmentAssignmentFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AssessmentAssignment" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "attemptId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
          { kind: "Field", name: { kind: "Name", value: "reviewerName" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "history" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "assignedByUserId" },
                },
                { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
                { kind: "Field", name: { kind: "Name", value: "note" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AssignAssessmentMutation,
  AssignAssessmentMutationVariables
>;
export const AdminBlogActionsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminBlogActions" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminBlogActions" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "action" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "reason" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "moderator" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "FragmentSpread",
                              name: { kind: "Name", value: "BlogAuthorFields" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AdminBlogActionsQuery,
  AdminBlogActionsQueryVariables
>;
export const AdminModerateBlogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AdminModerateBlog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "type" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "BlogTargetType" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "action" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "BlogModerationAction" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "reason" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminModerateBlog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "type" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "type" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "action" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "action" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "reason" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "reason" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogModerationTargetFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogModerationTargetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogModerationTarget" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "targetType" } },
          { kind: "Field", name: { kind: "Name", value: "targetId" } },
          { kind: "Field", name: { kind: "Name", value: "targetStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "content" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "body" } },
                { kind: "Field", name: { kind: "Name", value: "postId" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "images" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "tags" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogTagFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "reports" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "detail" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "resolutionNote" },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reporter" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogAuthorFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "actions" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "action" } },
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "moderator" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogAuthorFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AdminModerateBlogMutation,
  AdminModerateBlogMutationVariables
>;
export const AdminBlogQueueDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminBlogQueue" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "type" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "BlogTargetType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sort" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "BlogQueueSort" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminBlogQueue" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "type" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "type" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sort" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sort" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "excerpt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetStatus" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "openReports" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "reasons" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstReportedAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastReportedAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "author" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "FragmentSpread",
                              name: { kind: "Name", value: "BlogAuthorFields" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminBlogQueueQuery, AdminBlogQueueQueryVariables>;
export const AdminBlogTargetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminBlogTarget" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "type" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "BlogTargetType" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminBlogTarget" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "type" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "type" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogModerationTargetFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogModerationTargetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogModerationTarget" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "targetType" } },
          { kind: "Field", name: { kind: "Name", value: "targetId" } },
          { kind: "Field", name: { kind: "Name", value: "targetStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "content" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "body" } },
                { kind: "Field", name: { kind: "Name", value: "postId" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "images" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "tags" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogTagFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "reports" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "detail" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "resolutionNote" },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reporter" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogAuthorFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "actions" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "action" } },
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "moderator" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogAuthorFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AdminBlogTargetQuery,
  AdminBlogTargetQueryVariables
>;
export const CreateBlogCommentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateBlogComment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "postId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "body" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createBlogComment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "postId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "postId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "body" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "body" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogCommentFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogCommentFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogComment" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "postId" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateBlogCommentMutation,
  CreateBlogCommentMutationVariables
>;
export const UpdateBlogCommentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateBlogComment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "body" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateBlogComment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "body" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "body" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogCommentFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogCommentFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogComment" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "postId" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateBlogCommentMutation,
  UpdateBlogCommentMutationVariables
>;
export const DeleteBlogCommentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteBlogComment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteBlogComment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteBlogCommentMutation,
  DeleteBlogCommentMutationVariables
>;
export const BlogCommentsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlogComments" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "postId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blogComments" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "postId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "postId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogCommentFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogCommentFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogComment" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "postId" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogCommentsQuery, BlogCommentsQueryVariables>;
export const StartBlogImageUploadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartBlogImageUpload" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentType" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentLength" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startBlogImageUpload" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentLength" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentLength" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "imageId" } },
                { kind: "Field", name: { kind: "Name", value: "uploadUrl" } },
                { kind: "Field", name: { kind: "Name", value: "contentType" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "expiresInSeconds" },
                },
                { kind: "Field", name: { kind: "Name", value: "reference" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartBlogImageUploadMutation,
  StartBlogImageUploadMutationVariables
>;
export const LikeBlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "LikeBlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "likeBlogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "liked" } },
                { kind: "Field", name: { kind: "Name", value: "likeCount" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  LikeBlogPostMutation,
  LikeBlogPostMutationVariables
>;
export const UnlikeBlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UnlikeBlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "unlikeBlogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "liked" } },
                { kind: "Field", name: { kind: "Name", value: "likeCount" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UnlikeBlogPostMutation,
  UnlikeBlogPostMutationVariables
>;
export const CreateBlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateBlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "SaveBlogPostInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createBlogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPost" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          { kind: "Field", name: { kind: "Name", value: "canInteract" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          { kind: "Field", name: { kind: "Name", value: "moderationNote" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateBlogPostMutation,
  CreateBlogPostMutationVariables
>;
export const UpdateBlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateBlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "SaveBlogPostInput" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateBlogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPost" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          { kind: "Field", name: { kind: "Name", value: "canInteract" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          { kind: "Field", name: { kind: "Name", value: "moderationNote" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateBlogPostMutation,
  UpdateBlogPostMutationVariables
>;
export const DeleteBlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteBlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteBlogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteBlogPostMutation,
  DeleteBlogPostMutationVariables
>;
export const BlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPost" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          { kind: "Field", name: { kind: "Name", value: "canInteract" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          { kind: "Field", name: { kind: "Name", value: "moderationNote" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogPostQuery, BlogPostQueryVariables>;
export const BlogPostsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlogPosts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "q" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "skill" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "level" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "certificate" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "authorId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sort" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "BlogPostSort" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blogPosts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "q" },
                value: { kind: "Variable", name: { kind: "Name", value: "q" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "skill" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "skill" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "level" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "level" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "certificate" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "certificate" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "authorId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "authorId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sort" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sort" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostPageFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "excerpt" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "savedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostPageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostPage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "page" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "totalItems" } },
          { kind: "Field", name: { kind: "Name", value: "totalPages" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "items" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostSummaryFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogPostsQuery, BlogPostsQueryVariables>;
export const BlogRecommendationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlogRecommendations" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blogRecommendations" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "limit" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "matchedTags" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogTagFields" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "post" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogPostSummaryFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "excerpt" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "savedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  BlogRecommendationsQuery,
  BlogRecommendationsQueryVariables
>;
export const ReportBlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReportBlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "reason" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "BlogReportReason" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "detail" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reportBlogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "reason" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "reason" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "detail" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "detail" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReportBlogPostMutation,
  ReportBlogPostMutationVariables
>;
export const ReportBlogCommentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReportBlogComment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "reason" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "BlogReportReason" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "detail" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reportBlogComment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "reason" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "reason" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "detail" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "detail" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReportBlogCommentMutation,
  ReportBlogCommentMutationVariables
>;
export const SaveBlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SaveBlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "saveBlogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "postId" } },
                { kind: "Field", name: { kind: "Name", value: "saved" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SaveBlogPostMutation,
  SaveBlogPostMutationVariables
>;
export const UnsaveBlogPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UnsaveBlogPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "unsaveBlogPost" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "postId" } },
                { kind: "Field", name: { kind: "Name", value: "saved" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UnsaveBlogPostMutation,
  UnsaveBlogPostMutationVariables
>;
export const SavedBlogPostsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SavedBlogPosts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "savedBlogPosts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostPageFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "excerpt" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "savedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostPageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostPage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "page" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "totalItems" } },
          { kind: "Field", name: { kind: "Name", value: "totalPages" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "items" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostSummaryFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SavedBlogPostsQuery, SavedBlogPostsQueryVariables>;
export const BlogSavedCountDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlogSavedCount" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "savedBlogPosts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: { kind: "IntValue", value: "1" },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogSavedCountQuery, BlogSavedCountQueryVariables>;
export const BlogSearchSuggestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlogSearchSuggest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "q" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blogPosts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "q" },
                value: { kind: "Variable", name: { kind: "Name", value: "q" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sort" },
                value: { kind: "EnumValue", value: "NEWEST" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: { kind: "IntValue", value: "0" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "tags" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "FragmentSpread",
                              name: { kind: "Name", value: "BlogTagFields" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  BlogSearchSuggestQuery,
  BlogSearchSuggestQueryVariables
>;
export const BlogTagCatalogueDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlogTagCatalogue" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blogTagCatalogue" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "skills" } },
                { kind: "Field", name: { kind: "Name", value: "levels" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "certificates" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  BlogTagCatalogueQuery,
  BlogTagCatalogueQueryVariables
>;
export const ChatConversationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChatConversation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "chatConversation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ChatConversationFields" },
                },
                { kind: "Field", name: { kind: "Name", value: "canSend" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ChatConversationFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatConversation" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "otherUser" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "lastSeq" } },
          { kind: "Field", name: { kind: "Name", value: "lastReadSeq" } },
          { kind: "Field", name: { kind: "Name", value: "unreadCount" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "lastMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "seq" } },
                { kind: "Field", name: { kind: "Name", value: "senderId" } },
                { kind: "Field", name: { kind: "Name", value: "preview" } },
                { kind: "Field", name: { kind: "Name", value: "hasImage" } },
                { kind: "Field", name: { kind: "Name", value: "recalled" } },
                { kind: "Field", name: { kind: "Name", value: "sentAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ChatConversationQuery,
  ChatConversationQueryVariables
>;
export const ChatConversationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChatConversations" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "chatConversations" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "ChatConversationFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ChatConversationFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatConversation" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "otherUser" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "lastSeq" } },
          { kind: "Field", name: { kind: "Name", value: "lastReadSeq" } },
          { kind: "Field", name: { kind: "Name", value: "unreadCount" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "lastMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "seq" } },
                { kind: "Field", name: { kind: "Name", value: "senderId" } },
                { kind: "Field", name: { kind: "Name", value: "preview" } },
                { kind: "Field", name: { kind: "Name", value: "hasImage" } },
                { kind: "Field", name: { kind: "Name", value: "recalled" } },
                { kind: "Field", name: { kind: "Name", value: "sentAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ChatConversationsQuery,
  ChatConversationsQueryVariables
>;
export const StartChatImageUploadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartChatImageUpload" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentType" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentLength" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startChatImageUpload" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentLength" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentLength" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "uploadId" } },
                { kind: "Field", name: { kind: "Name", value: "uploadUrl" } },
                { kind: "Field", name: { kind: "Name", value: "contentType" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "expiresInSeconds" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartChatImageUploadMutation,
  StartChatImageUploadMutationVariables
>;
export const MarkChatReadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "MarkChatRead" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "upToSeq" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "markChatRead" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "upToSeq" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "upToSeq" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  MarkChatReadMutation,
  MarkChatReadMutationVariables
>;
export const ChatMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChatMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "afterSeq" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "beforeSeq" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "chatMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "afterSeq" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "afterSeq" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "beforeSeq" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "beforeSeq" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "limit" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ChatMessageFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ChatMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "conversationId" } },
          { kind: "Field", name: { kind: "Name", value: "seq" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recalled" } },
          { kind: "Field", name: { kind: "Name", value: "sentAt" } },
          { kind: "Field", name: { kind: "Name", value: "clientId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChatMessagesQuery, ChatMessagesQueryVariables>;
export const OpenChatDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "OpenChat" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "friendId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "openChat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "friendId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "friendId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ChatConversationFields" },
                },
                { kind: "Field", name: { kind: "Name", value: "canSend" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ChatConversationFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatConversation" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "otherUser" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "lastSeq" } },
          { kind: "Field", name: { kind: "Name", value: "lastReadSeq" } },
          { kind: "Field", name: { kind: "Name", value: "unreadCount" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "lastMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "seq" } },
                { kind: "Field", name: { kind: "Name", value: "senderId" } },
                { kind: "Field", name: { kind: "Name", value: "preview" } },
                { kind: "Field", name: { kind: "Name", value: "hasImage" } },
                { kind: "Field", name: { kind: "Name", value: "recalled" } },
                { kind: "Field", name: { kind: "Name", value: "sentAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<OpenChatMutation, OpenChatMutationVariables>;
export const RecallChatMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RecallChatMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "recallChatMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ChatMessageFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ChatMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "conversationId" } },
          { kind: "Field", name: { kind: "Name", value: "seq" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recalled" } },
          { kind: "Field", name: { kind: "Name", value: "sentAt" } },
          { kind: "Field", name: { kind: "Name", value: "clientId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RecallChatMessageMutation,
  RecallChatMessageMutationVariables
>;
export const SendChatMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SendChatMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "conversationId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "clientId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "body" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "imageUploadId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sendChatMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "conversationId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "conversationId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "clientId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "body" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "body" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "imageUploadId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "imageUploadId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ChatMessageFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ChatMessageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatMessage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "conversationId" } },
          { kind: "Field", name: { kind: "Name", value: "seq" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "imageUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recalled" } },
          { kind: "Field", name: { kind: "Name", value: "sentAt" } },
          { kind: "Field", name: { kind: "Name", value: "clientId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SendChatMessageMutation,
  SendChatMessageMutationVariables
>;
export const ChatSocketTicketDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ChatSocketTicket" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "chatSocketTicket" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "ticket" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "expiresInSeconds" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ChatSocketTicketMutation,
  ChatSocketTicketMutationVariables
>;
export const ChatUnreadCountDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChatUnreadCount" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUnreadCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ChatUnreadCountQuery,
  ChatUnreadCountQueryVariables
>;
export const AdminContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "kind" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ContentKind" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ContentStatus" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminContent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "kind" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "kind" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "ContentReviewFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ContentReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ContentReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminContentQuery, AdminContentQueryVariables>;
export const SubmitContentForReviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitContentForReview" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "kind" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ContentKind" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitContentForReview" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "kind" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "kind" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ContentReviewFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ContentReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ContentReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitContentForReviewMutation,
  SubmitContentForReviewMutationVariables
>;
export const ApproveContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApproveContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "kind" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ContentKind" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "approveContent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "kind" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "kind" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ContentReviewFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ContentReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ContentReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApproveContentMutation,
  ApproveContentMutationVariables
>;
export const RejectContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RejectContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "kind" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ContentKind" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "note" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "rejectContent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "kind" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "kind" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "note" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "note" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ContentReviewFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ContentReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ContentReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RejectContentMutation,
  RejectContentMutationVariables
>;
export const PublishContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "PublishContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "kind" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ContentKind" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "publishContent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "kind" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "kind" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ContentReviewFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ContentReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ContentReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  PublishContentMutation,
  PublishContentMutationVariables
>;
export const RestoreContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RestoreContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "kind" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ContentKind" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "restoreContent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "kind" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "kind" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ContentReviewFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ContentReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ContentReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RestoreContentMutation,
  RestoreContentMutationVariables
>;
export const ArchiveContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ArchiveContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "kind" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ContentKind" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveContent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "kind" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "kind" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ContentReviewFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ContentReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ContentReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ArchiveContentMutation,
  ArchiveContentMutationVariables
>;
export const DictationCatalogueDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DictationCatalogue" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "topic" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "level" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "progress" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "order" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "dictationCatalogue" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "topic" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "topic" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "level" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "level" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "progress" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "progress" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "order" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "order" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "DictationLessonFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "continueLesson" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "DictationLessonFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DictationLessonFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "DictationLesson" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "sentenceCount" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completedSentenceCount" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "totalDurationSeconds" },
          },
          { kind: "Field", name: { kind: "Name", value: "lastPractisedAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DictationCatalogueQuery,
  DictationCatalogueQueryVariables
>;
export const DictationLessonsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DictationLessons" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "topic" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "dictationLessons" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "topic" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "topic" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "DictationLessonFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DictationLessonFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "DictationLesson" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "sentenceCount" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completedSentenceCount" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "totalDurationSeconds" },
          },
          { kind: "Field", name: { kind: "Name", value: "lastPractisedAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DictationLessonsQuery,
  DictationLessonsQueryVariables
>;
export const DictationLessonDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DictationLessonDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "dictationLesson" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "lesson" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "DictationLessonFields" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sentences" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "DictationSentenceFields",
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DictationLessonFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "DictationLesson" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "sentenceCount" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completedSentenceCount" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "totalDurationSeconds" },
          },
          { kind: "Field", name: { kind: "Name", value: "lastPractisedAt" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DictationSentenceFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "DictationSentence" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "text" } },
          { kind: "Field", name: { kind: "Name", value: "translationVi" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioDurationSeconds" },
          },
          { kind: "Field", name: { kind: "Name", value: "audioStartMs" } },
          { kind: "Field", name: { kind: "Name", value: "audioEndMs" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "bestAccuracyPercent" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DictationLessonDetailQuery,
  DictationLessonDetailQueryVariables
>;
export const SubmitDictationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitDictation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sentenceId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "response" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "submissionId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitDictation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sentenceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sentenceId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "response" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "response" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "submissionId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "submissionId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "sentenceId" } },
                { kind: "Field", name: { kind: "Name", value: "correctText" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "translationVi" },
                },
                { kind: "Field", name: { kind: "Name", value: "response" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "accuracyPercent" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "correctWordCount" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "totalWordCount" },
                },
                { kind: "Field", name: { kind: "Name", value: "cleared" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitDictationMutation,
  SubmitDictationMutationVariables
>;
export const DictationStatsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DictationStats" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "periodDays" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "dictationStats" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "periodDays" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "periodDays" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "periodDays" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "lessonsCompleted" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "averageAccuracyPercent" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listeningSeconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sentencesPractised" },
                },
                { kind: "Field", name: { kind: "Name", value: "streakDays" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "activity" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "day" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accuracyPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "attemptCount" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "missedWords" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "word" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "missedCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "correctCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accuracyPercent" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "difficultSentences" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "sentenceId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lessonId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "text" } },
                      { kind: "Field", name: { kind: "Name", value: "topic" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accuracyPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "attemptCount" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "history" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "day" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lessonId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lessonTitle" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "sentenceCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accuracyPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "listeningSeconds" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DictationStatsQuery, DictationStatsQueryVariables>;
export const DictationMistakesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DictationMistakes" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "dictationMistakes" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "sentenceId" } },
                { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "audioDurationSeconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "audioStartMs" },
                },
                { kind: "Field", name: { kind: "Name", value: "audioEndMs" } },
                { kind: "Field", name: { kind: "Name", value: "lessonId" } },
                { kind: "Field", name: { kind: "Name", value: "lessonTitle" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "bestAccuracyPercent" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "attemptCount" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "lastResponse" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DictationMistakesQuery,
  DictationMistakesQueryVariables
>;
export const AdminExamsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminExams" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ExamStatus" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "examType" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ExamType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminExams" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "examType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "examType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "AdminExamFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamListItem" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "examType" } },
          { kind: "Field", name: { kind: "Name", value: "certificateType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "createdByUserId" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminExamsQuery, AdminExamsQueryVariables>;
export const PublishExamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "PublishExam" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "publishExam" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminExamShellFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamShellFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Exam" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PublishExamMutation, PublishExamMutationVariables>;
export const RestoreExamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RestoreExam" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "restoreExam" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminExamShellFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamShellFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Exam" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RestoreExamMutation, RestoreExamMutationVariables>;
export const ArchiveExamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ArchiveExam" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveExam" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminExamShellFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamShellFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Exam" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ArchiveExamMutation, ArchiveExamMutationVariables>;
export const SubmitExamForReviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitExamForReview" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitExamForReview" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminExamShellFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamShellFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Exam" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitExamForReviewMutation,
  SubmitExamForReviewMutationVariables
>;
export const ApproveExamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApproveExam" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "approveExam" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminExamShellFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamShellFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Exam" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApproveExamMutation, ApproveExamMutationVariables>;
export const RejectExamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RejectExam" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "note" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "rejectExam" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "note" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "note" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminExamShellFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminExamShellFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Exam" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "versionNumber" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "submittedForReviewAt" },
          },
          { kind: "Field", name: { kind: "Name", value: "reviewedAt" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RejectExamMutation, RejectExamMutationVariables>;
export const StartFullTestPaperDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartFullTestPaper" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sittingId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "onOpen" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "OpenAttemptChoice" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startFullTestPaper" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sittingId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sittingId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "onOpen" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "onOpen" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ExamAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ExamAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          { kind: "Field", name: { kind: "Name", value: "convertedScore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
          { kind: "Field", name: { kind: "Name", value: "examTitle" } },
          { kind: "Field", name: { kind: "Name", value: "mode" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sectionType" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartFullTestPaperMutation,
  StartFullTestPaperMutationVariables
>;
export const ActiveExamAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ActiveExamAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "examId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "mode" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ExamAttemptMode" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "activeExamAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "examId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "examId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "mode" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "mode" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ExamAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ExamAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          { kind: "Field", name: { kind: "Name", value: "convertedScore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
          { kind: "Field", name: { kind: "Name", value: "examTitle" } },
          { kind: "Field", name: { kind: "Name", value: "mode" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sectionType" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ActiveExamAttemptQuery,
  ActiveExamAttemptQueryVariables
>;
export const ExamDraftDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ExamDraft" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "attemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "examDraft" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "attemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "attemptId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "answers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "questionId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "selectedOptionIds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "textAnswer" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "version" } },
                { kind: "Field", name: { kind: "Name", value: "savedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ExamDraftQuery, ExamDraftQueryVariables>;
export const SaveExamDraftDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SaveExamDraft" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "attemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "answers" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "SubmitAnswerInput" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "saveExamDraft" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "attemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "attemptId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "answers" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "answers" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "answers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "questionId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "selectedOptionIds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "textAnswer" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "version" } },
                { kind: "Field", name: { kind: "Name", value: "savedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SaveExamDraftMutation,
  SaveExamDraftMutationVariables
>;
export const StartExamAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartExamAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "examId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "StartExamAttemptInput" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startExamAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "examId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "examId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ExamAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ExamAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          { kind: "Field", name: { kind: "Name", value: "convertedScore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
          { kind: "Field", name: { kind: "Name", value: "examTitle" } },
          { kind: "Field", name: { kind: "Name", value: "mode" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sectionType" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartExamAttemptMutation,
  StartExamAttemptMutationVariables
>;
export const AttemptPaperDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AttemptPaper" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "attemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "attemptPaper" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "attemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "attemptId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "examType" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "certificateType" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "certificateVariant" },
                },
                { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "durationSeconds" },
                },
                { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
                { kind: "Field", name: { kind: "Name", value: "passScore" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "versionNumber" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sections" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "sectionType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "orderNo" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "maxRawScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "scoredByCriteria" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "timeLimitSeconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "parts" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "orderNo" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "title" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "instruction" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "content" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "audioUrl" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "imageUrl" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "questionSets" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "id" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "title" },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "instruction",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "orderNo" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "content" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "audioUrl" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "imageUrl" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "questions" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "id" },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "questionType",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "content",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "difficultyLevel",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "skillType",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "questionCategory",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "orderNo",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "maxRawScore",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "numberFrom",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "numberTo",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "choiceLimit",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "options",
                                          },
                                          selectionSet: {
                                            kind: "SelectionSet",
                                            selections: [
                                              {
                                                kind: "Field",
                                                name: {
                                                  kind: "Name",
                                                  value: "id",
                                                },
                                              },
                                              {
                                                kind: "Field",
                                                name: {
                                                  kind: "Name",
                                                  value: "content",
                                                },
                                              },
                                              {
                                                kind: "Field",
                                                name: {
                                                  kind: "Name",
                                                  value: "orderNo",
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "setOptions" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "id" },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "label",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "content",
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: {
                                            kind: "Name",
                                            value: "orderNo",
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AttemptPaperQuery, AttemptPaperQueryVariables>;
export const SubmitExamAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitExamAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "attemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "answers" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "SubmitAnswerInput" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitExamAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "attemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "attemptId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "answers" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "answers" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ExamAttemptFields" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "questions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "AttemptReviewFields" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sections" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "AttemptSectionScoreFields",
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ExamAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          { kind: "Field", name: { kind: "Name", value: "convertedScore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
          { kind: "Field", name: { kind: "Name", value: "examTitle" } },
          { kind: "Field", name: { kind: "Name", value: "mode" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sectionType" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AttemptReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AttemptQuestionReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "questionId" } },
          { kind: "Field", name: { kind: "Name", value: "selectedOptionIds" } },
          { kind: "Field", name: { kind: "Name", value: "correctOptionIds" } },
          { kind: "Field", name: { kind: "Name", value: "correct" } },
          { kind: "Field", name: { kind: "Name", value: "awardedRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "explanation" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "options" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "optionId" } },
                { kind: "Field", name: { kind: "Name", value: "correct" } },
                { kind: "Field", name: { kind: "Name", value: "explanation" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "textAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "acceptedAnswers" } },
          { kind: "Field", name: { kind: "Name", value: "numberFrom" } },
          { kind: "Field", name: { kind: "Name", value: "numberTo" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AttemptSectionScoreFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AttemptSectionScore" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "sectionType" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "band" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitExamAttemptMutation,
  SubmitExamAttemptMutationVariables
>;
export const ExamAttemptResultDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ExamAttemptResult" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "examAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ExamAttemptFields" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "questions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "AttemptReviewFields" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sections" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "AttemptSectionScoreFields",
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ExamAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          { kind: "Field", name: { kind: "Name", value: "convertedScore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
          { kind: "Field", name: { kind: "Name", value: "examTitle" } },
          { kind: "Field", name: { kind: "Name", value: "mode" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sectionType" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AttemptReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AttemptQuestionReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "questionId" } },
          { kind: "Field", name: { kind: "Name", value: "selectedOptionIds" } },
          { kind: "Field", name: { kind: "Name", value: "correctOptionIds" } },
          { kind: "Field", name: { kind: "Name", value: "correct" } },
          { kind: "Field", name: { kind: "Name", value: "awardedRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "explanation" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "options" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "optionId" } },
                { kind: "Field", name: { kind: "Name", value: "correct" } },
                { kind: "Field", name: { kind: "Name", value: "explanation" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "textAnswer" } },
          { kind: "Field", name: { kind: "Name", value: "acceptedAnswers" } },
          { kind: "Field", name: { kind: "Name", value: "numberFrom" } },
          { kind: "Field", name: { kind: "Name", value: "numberTo" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AttemptSectionScoreFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "AttemptSectionScore" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "sectionType" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "band" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ExamAttemptResultQuery,
  ExamAttemptResultQueryVariables
>;
export const ExamAttemptHistoryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ExamAttemptHistory" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "examAttempts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "ExamAttemptFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ExamAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ExamAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
          { kind: "Field", name: { kind: "Name", value: "rawScore" } },
          { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          { kind: "Field", name: { kind: "Name", value: "convertedScore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
          { kind: "Field", name: { kind: "Name", value: "examTitle" } },
          { kind: "Field", name: { kind: "Name", value: "mode" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sectionType" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ExamAttemptHistoryQuery,
  ExamAttemptHistoryQueryVariables
>;
export const HeartbeatExamAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "HeartbeatExamAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "attemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "heartbeatExamAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "attemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "attemptId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  HeartbeatExamAttemptMutation,
  HeartbeatExamAttemptMutationVariables
>;
export const ExamLibraryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ExamLibrary" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "examType" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ExamType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "certificateType" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "CertificateType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "certificateVariant" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "CertificateVariant" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "targetLevel" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "TargetLevel" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortBy" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ExamSortBy" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "exams" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "examType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "examType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "certificateType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "certificateType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "certificateVariant" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "certificateVariant" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "targetLevel" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "targetLevel" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sortBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sortBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "certificateType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "certificateVariant" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "durationSeconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "maxRawScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "passScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "questionCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "publishedAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "bestScorePercentage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "attemptStatus" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ExamLibraryQuery, ExamLibraryQueryVariables>;
export const ExamDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ExamDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "exam" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "examType" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "certificateType" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "certificateVariant" },
                },
                { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "durationSeconds" },
                },
                { kind: "Field", name: { kind: "Name", value: "maxRawScore" } },
                { kind: "Field", name: { kind: "Name", value: "passScore" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "questionCount" },
                },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "bestScorePercentage" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "attemptStatus" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ExamDetailQuery, ExamDetailQueryVariables>;
export const PlacementExamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "PlacementExam" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "placementExam" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "durationSeconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "questionCount" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PlacementExamQuery, PlacementExamQueryVariables>;
export const ExamOutlineDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ExamOutline" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "examId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "examOutline" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "examId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "examId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "examId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sections" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "sectionType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "orderNo" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "parts" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "orderNo" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "title" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "questionCount" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ExamOutlineQuery, ExamOutlineQueryVariables>;
export const IeltsFullTestCatalogueDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "IeltsFullTestCatalogue" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fullTests" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "certificateVariant" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "myFullTestSittings" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: { kind: "IntValue", value: "0" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: { kind: "IntValue", value: "50" },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "fullTestId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "overallBand" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "provisionalBand" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  IeltsFullTestCatalogueQuery,
  IeltsFullTestCatalogueQueryVariables
>;
export const FlashcardSetsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FlashcardSets" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "scope" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FlashcardSetScope" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "topic" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "flashcardCatalogueInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "topics" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "totalDueCount" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "flashcardSets" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "scope" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "scope" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "topic" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "topic" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sortBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sortBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "FlashcardSetFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FlashcardSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FlashcardSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "cardCount" } },
          { kind: "Field", name: { kind: "Name", value: "dueCount" } },
          { kind: "Field", name: { kind: "Name", value: "masteredCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastStudiedAt" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FlashcardSetsQuery, FlashcardSetsQueryVariables>;
export const FlashcardSetSummaryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FlashcardSetSummary" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "flashcardSetSummary" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FlashcardSetFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FlashcardSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FlashcardSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "cardCount" } },
          { kind: "Field", name: { kind: "Name", value: "dueCount" } },
          { kind: "Field", name: { kind: "Name", value: "masteredCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastStudiedAt" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FlashcardSetSummaryQuery,
  FlashcardSetSummaryQueryVariables
>;
export const FlashcardSetDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FlashcardSetDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "flashcardSet" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "set" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "FlashcardSetFields" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "cards" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "FlashcardFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FlashcardSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FlashcardSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "cardCount" } },
          { kind: "Field", name: { kind: "Name", value: "dueCount" } },
          { kind: "Field", name: { kind: "Name", value: "masteredCount" } },
          { kind: "Field", name: { kind: "Name", value: "lastStudiedAt" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "canEdit" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Flashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "senseLabel" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUk" } },
          { kind: "Field", name: { kind: "Name", value: "audioUsUrl" } },
          { kind: "Field", name: { kind: "Name", value: "audioUkUrl" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
          { kind: "Field", name: { kind: "Name", value: "cefrLevel" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "dueAt" } },
          { kind: "Field", name: { kind: "Name", value: "lapseCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FlashcardSetDetailQuery,
  FlashcardSetDetailQueryVariables
>;
export const FlashcardStudyQueueDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FlashcardStudyQueue" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "setId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "flashcardStudyQueue" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "setId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "setId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "limit" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FlashcardFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Flashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "senseLabel" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUk" } },
          { kind: "Field", name: { kind: "Name", value: "audioUsUrl" } },
          { kind: "Field", name: { kind: "Name", value: "audioUkUrl" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
          { kind: "Field", name: { kind: "Name", value: "cefrLevel" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "dueAt" } },
          { kind: "Field", name: { kind: "Name", value: "lapseCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FlashcardStudyQueueQuery,
  FlashcardStudyQueueQueryVariables
>;
export const RateFlashcardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RateFlashcard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "flashcardId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "rating" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ReviewRating" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "timeSpentSeconds" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "rateFlashcard" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "flashcardId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "flashcardId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "rating" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "rating" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "timeSpentSeconds" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "timeSpentSeconds" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "flashcardId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "repetitions" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "intervalDays" },
                },
                { kind: "Field", name: { kind: "Name", value: "dueAt" } },
                { kind: "Field", name: { kind: "Name", value: "lapseCount" } },
                { kind: "Field", name: { kind: "Name", value: "xpAwarded" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RateFlashcardMutation,
  RateFlashcardMutationVariables
>;
export const FlashcardStatsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FlashcardStats" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "periodDays" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "flashcardStats" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "periodDays" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "periodDays" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "periodDays" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "cardsStudied" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "retentionPercent" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "studySeconds" },
                },
                { kind: "Field", name: { kind: "Name", value: "streakDays" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "activity" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "day" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "cardCount" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "difficultCards" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "flashcardId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "lemma" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "setName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lapseCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastReviewed" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "history" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "day" } },
                      { kind: "Field", name: { kind: "Name", value: "setId" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "setName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "cardCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "recallPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "studySeconds" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FlashcardStatsQuery, FlashcardStatsQueryVariables>;
export const MyFlashcardSetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MyFlashcardSet" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "myFlashcardSet" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardSetFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcardSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sharedWith" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "cards" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MyFlashcardSetQuery, MyFlashcardSetQueryVariables>;
export const CreateMyFlashcardSetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateMyFlashcardSet" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "SavePersonalFlashcardSetInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createMyFlashcardSet" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardSetFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcardSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sharedWith" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "cards" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateMyFlashcardSetMutation,
  CreateMyFlashcardSetMutationVariables
>;
export const UpdateMyFlashcardSetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateMyFlashcardSet" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "SavePersonalFlashcardSetInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateMyFlashcardSet" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardSetFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcardSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "sharedWith" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "cards" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateMyFlashcardSetMutation,
  UpdateMyFlashcardSetMutationVariables
>;
export const DeleteMyFlashcardSetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteMyFlashcardSet" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteMyFlashcardSet" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteMyFlashcardSetMutation,
  DeleteMyFlashcardSetMutationVariables
>;
export const AddMyFlashcardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AddMyFlashcard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "setId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "PersonalFlashcardInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "addMyFlashcard" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "setId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "setId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AddMyFlashcardMutation,
  AddMyFlashcardMutationVariables
>;
export const UpdateMyFlashcardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateMyFlashcard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "setId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "cardId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "PersonalFlashcardInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateMyFlashcard" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "setId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "setId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "cardId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "cardId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "PersonalFlashcardFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "PersonalFlashcardFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "PersonalFlashcard" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "orderNo" } },
          { kind: "Field", name: { kind: "Name", value: "lemma" } },
          { kind: "Field", name: { kind: "Name", value: "definitionVi" } },
          { kind: "Field", name: { kind: "Name", value: "partOfSpeech" } },
          { kind: "Field", name: { kind: "Name", value: "ipaUs" } },
          { kind: "Field", name: { kind: "Name", value: "definitionEn" } },
          { kind: "Field", name: { kind: "Name", value: "exampleSentence" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "exampleTranslationVi" },
          },
          { kind: "Field", name: { kind: "Name", value: "mnemonicTipVi" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateMyFlashcardMutation,
  UpdateMyFlashcardMutationVariables
>;
export const DeleteMyFlashcardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteMyFlashcard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "setId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "cardId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteMyFlashcard" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "setId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "setId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "cardId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "cardId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteMyFlashcardMutation,
  DeleteMyFlashcardMutationVariables
>;
export const FlashcardTopicsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FlashcardTopics" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "flashcardCatalogueInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "topics" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FlashcardTopicsQuery,
  FlashcardTopicsQueryVariables
>;
export const BlockedUsersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlockedUsers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blockedUsers" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "avatarUrl" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "blockedAt" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlockedUsersQuery, BlockedUsersQueryVariables>;
export const SendFriendRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SendFriendRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "addresseeId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sendFriendRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "addresseeId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "addresseeId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FriendRequestOutcomeFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FriendRequestOutcomeFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FriendRequestOutcome" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "requestedAt" } },
          { kind: "Field", name: { kind: "Name", value: "acceptedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SendFriendRequestMutation,
  SendFriendRequestMutationVariables
>;
export const AcceptFriendRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AcceptFriendRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "requestId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "acceptFriendRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "requestId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "requestId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FriendRequestOutcomeFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FriendRequestOutcomeFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FriendRequestOutcome" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "requestedAt" } },
          { kind: "Field", name: { kind: "Name", value: "acceptedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AcceptFriendRequestMutation,
  AcceptFriendRequestMutationVariables
>;
export const WithdrawFriendRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "WithdrawFriendRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "requestId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "withdrawFriendRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "requestId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "requestId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  WithdrawFriendRequestMutation,
  WithdrawFriendRequestMutationVariables
>;
export const UnfriendDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "Unfriend" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "unfriend" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UnfriendMutation, UnfriendMutationVariables>;
export const BlockUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "BlockUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blockUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlockUserMutation, BlockUserMutationVariables>;
export const UnblockUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UnblockUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "unblockUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UnblockUserMutation, UnblockUserMutationVariables>;
export const IncomingFriendRequestsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "IncomingFriendRequests" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "incomingFriendRequests" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "FriendRequestFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FriendRequestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FriendRequest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
          { kind: "Field", name: { kind: "Name", value: "requestedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  IncomingFriendRequestsQuery,
  IncomingFriendRequestsQueryVariables
>;
export const OutgoingFriendRequestsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "OutgoingFriendRequests" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "outgoingFriendRequests" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "FriendRequestFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FriendRequestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FriendRequest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
          { kind: "Field", name: { kind: "Name", value: "requestedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OutgoingFriendRequestsQuery,
  OutgoingFriendRequestsQueryVariables
>;
export const FriendsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Friends" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "friends" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "avatarUrl" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "friendsSince" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FriendsQuery, FriendsQueryVariables>;
export const IncomingFriendRequestCountDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "IncomingFriendRequestCount" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "incomingFriendRequestCount" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  IncomingFriendRequestCountQuery,
  IncomingFriendRequestCountQueryVariables
>;
export const RelationshipDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Relationship" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "relationship" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "RelationshipFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RelationshipFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Relationship" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RelationshipQuery, RelationshipQueryVariables>;
export const SearchLearnersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SearchLearners" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "q" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "searchLearners" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "q" },
                value: { kind: "Variable", name: { kind: "Name", value: "q" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "avatarUrl" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "relationship" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requestId" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SearchLearnersQuery, SearchLearnersQueryVariables>;
export const UserWallDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "UserWall" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "postsPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "postsSize" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "userWall" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                { kind: "Field", name: { kind: "Name", value: "available" } },
                { kind: "Field", name: { kind: "Name", value: "friendCount" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "relationship" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "RelationshipFields" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "profile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "avatarUrl" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "bannerUrl" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "staff" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "joinedAt" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "posts" },
                  arguments: [
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "page" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "postsPage" },
                      },
                    },
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "size" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "postsSize" },
                      },
                    },
                  ],
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "BlogPostPageFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogAuthorFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogAuthor" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogTagFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogTag" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "value" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostSummaryFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostSummary" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "excerpt" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "likeCount" } },
          { kind: "Field", name: { kind: "Name", value: "commentCount" } },
          { kind: "Field", name: { kind: "Name", value: "likedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "savedByMe" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "editedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogAuthorFields" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "tags" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogTagFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RelationshipFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Relationship" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "requestId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BlogPostPageFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BlogPostPage" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "page" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "totalItems" } },
          { kind: "Field", name: { kind: "Name", value: "totalPages" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "items" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "BlogPostSummaryFields" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UserWallQuery, UserWallQueryVariables>;
export const AdminFullTestsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminFullTests" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminFullTests" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminFullTestFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminFullTestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask1Id" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart1Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart3Id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminFullTestsQuery, AdminFullTestsQueryVariables>;
export const FullTestComponentsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FullTestComponents" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            alias: { kind: "Name", value: "papers" },
            name: { kind: "Name", value: "adminExams" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: { kind: "EnumValue", value: "PUBLISHED" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "examType" },
                value: { kind: "EnumValue", value: "MOCK" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: { kind: "IntValue", value: "0" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: { kind: "IntValue", value: "100" },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "certificateType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "certificateVariant" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "writingTasks" },
            name: { kind: "Name", value: "authoringAssessmentTasks" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "skill" },
                value: { kind: "EnumValue", value: "WRITING" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: { kind: "EnumValue", value: "PUBLISHED" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: { kind: "IntValue", value: "0" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: { kind: "IntValue", value: "100" },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "taskType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "certificateType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "imageUrl" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "speakingTasks" },
            name: { kind: "Name", value: "authoringAssessmentTasks" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "skill" },
                value: { kind: "EnumValue", value: "SPEAKING" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: { kind: "EnumValue", value: "PUBLISHED" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: { kind: "IntValue", value: "0" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: { kind: "IntValue", value: "100" },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "taskType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "certificateType" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FullTestComponentsQuery,
  FullTestComponentsQueryVariables
>;
export const SaveFullTestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SaveFullTest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "SaveFullTestInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "saveFullTest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminFullTestFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminFullTestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask1Id" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart1Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart3Id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SaveFullTestMutation,
  SaveFullTestMutationVariables
>;
export const SubmitFullTestForReviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitFullTestForReview" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitFullTestForReview" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminFullTestFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminFullTestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask1Id" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart1Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart3Id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitFullTestForReviewMutation,
  SubmitFullTestForReviewMutationVariables
>;
export const ApproveFullTestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApproveFullTest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "approveFullTest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminFullTestFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminFullTestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask1Id" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart1Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart3Id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApproveFullTestMutation,
  ApproveFullTestMutationVariables
>;
export const RejectFullTestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RejectFullTest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "note" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "rejectFullTest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "note" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "note" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminFullTestFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminFullTestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask1Id" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart1Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart3Id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RejectFullTestMutation,
  RejectFullTestMutationVariables
>;
export const ArchiveFullTestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ArchiveFullTest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveFullTest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AdminFullTestFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AdminFullTestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateVariant" },
          },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask1Id" } },
          { kind: "Field", name: { kind: "Name", value: "writingTask2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart1Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart2Id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPart3Id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "reviewNote" } },
          { kind: "Field", name: { kind: "Name", value: "publishedAt" } },
          { kind: "Field", name: { kind: "Name", value: "version" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ArchiveFullTestMutation,
  ArchiveFullTestMutationVariables
>;
export const FullTestLibraryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FullTestLibrary" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          defaultValue: { kind: "IntValue", value: "0" },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fullTests" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "certificateVariant" },
                },
                { kind: "Field", name: { kind: "Name", value: "examId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "writingTask1Id" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "writingTask2Id" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "speakingPart1Id" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "speakingPart2Id" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "speakingPart3Id" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "myFullTestSittings" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: { kind: "IntValue", value: "20" },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FullTestSittingFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FullTestSittingFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTestSitting" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "fullTestId" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "gradesDueAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slot" } },
                { kind: "Field", name: { kind: "Name", value: "taskId" } },
                { kind: "Field", name: { kind: "Name", value: "attemptId" } },
                { kind: "Field", name: { kind: "Name", value: "grading" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "listeningBand" } },
          { kind: "Field", name: { kind: "Name", value: "readingBand" } },
          { kind: "Field", name: { kind: "Name", value: "writingBand" } },
          { kind: "Field", name: { kind: "Name", value: "speakingBand" } },
          { kind: "Field", name: { kind: "Name", value: "provisionalBand" } },
          { kind: "Field", name: { kind: "Name", value: "overallBand" } },
          { kind: "Field", name: { kind: "Name", value: "bandRevision" } },
          { kind: "Field", name: { kind: "Name", value: "revisedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FullTestLibraryQuery,
  FullTestLibraryQueryVariables
>;
export const StartFullTestAssessmentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartFullTestAssessment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sittingId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "slot" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FullTestSlot" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "taskId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentType" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentLength" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startFullTestAssessment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sittingId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sittingId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "slot" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "slot" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "taskId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "taskId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentLength" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentLength" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "attemptId" } },
                { kind: "Field", name: { kind: "Name", value: "uploadUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartFullTestAssessmentMutation,
  StartFullTestAssessmentMutationVariables
>;
export const FullTestSittingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FullTestSitting" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fullTestSitting" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FullTestSittingFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FullTestSittingFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTestSitting" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "fullTestId" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "gradesDueAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slot" } },
                { kind: "Field", name: { kind: "Name", value: "taskId" } },
                { kind: "Field", name: { kind: "Name", value: "attemptId" } },
                { kind: "Field", name: { kind: "Name", value: "grading" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "listeningBand" } },
          { kind: "Field", name: { kind: "Name", value: "readingBand" } },
          { kind: "Field", name: { kind: "Name", value: "writingBand" } },
          { kind: "Field", name: { kind: "Name", value: "speakingBand" } },
          { kind: "Field", name: { kind: "Name", value: "provisionalBand" } },
          { kind: "Field", name: { kind: "Name", value: "overallBand" } },
          { kind: "Field", name: { kind: "Name", value: "bandRevision" } },
          { kind: "Field", name: { kind: "Name", value: "revisedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FullTestSittingQuery,
  FullTestSittingQueryVariables
>;
export const StartFullTestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartFullTest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fullTestId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startFullTest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "fullTestId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fullTestId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FullTestSittingFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FullTestSittingFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FullTestSitting" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "fullTestId" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "deadlineAt" } },
          { kind: "Field", name: { kind: "Name", value: "gradesDueAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "parts" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slot" } },
                { kind: "Field", name: { kind: "Name", value: "taskId" } },
                { kind: "Field", name: { kind: "Name", value: "attemptId" } },
                { kind: "Field", name: { kind: "Name", value: "grading" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "listeningBand" } },
          { kind: "Field", name: { kind: "Name", value: "readingBand" } },
          { kind: "Field", name: { kind: "Name", value: "writingBand" } },
          { kind: "Field", name: { kind: "Name", value: "speakingBand" } },
          { kind: "Field", name: { kind: "Name", value: "provisionalBand" } },
          { kind: "Field", name: { kind: "Name", value: "overallBand" } },
          { kind: "Field", name: { kind: "Name", value: "bandRevision" } },
          { kind: "Field", name: { kind: "Name", value: "revisedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartFullTestMutation,
  StartFullTestMutationVariables
>;
export const PlacementFullTestsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "PlacementFullTests" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fullTests" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "certificateVariant" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  PlacementFullTestsQuery,
  PlacementFullTestsQueryVariables
>;
export const AdminGenerationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminGeneration" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "generationRequests" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: { kind: "IntValue", value: "20" },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: {
                          kind: "Name",
                          value: "GenerationRequestFields",
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "generationAllowance" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "limit" } },
                { kind: "Field", name: { kind: "Name", value: "used" } },
                { kind: "Field", name: { kind: "Name", value: "remaining" } },
                { kind: "Field", name: { kind: "Name", value: "inProgress" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GenerationRequestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "GenerationRequest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "step" } },
          { kind: "Field", name: { kind: "Name", value: "stepIndex" } },
          { kind: "Field", name: { kind: "Name", value: "stepsTotal" } },
          { kind: "Field", name: { kind: "Name", value: "attempt" } },
          { kind: "Field", name: { kind: "Name", value: "brief" } },
          { kind: "Field", name: { kind: "Name", value: "requestedByName" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "failureCode" } },
          { kind: "Field", name: { kind: "Name", value: "failureMessage" } },
          { kind: "Field", name: { kind: "Name", value: "lastProblems" } },
          { kind: "Field", name: { kind: "Name", value: "resumeCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumable" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AdminGenerationQuery,
  AdminGenerationQueryVariables
>;
export const RequestGenerationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RequestGeneration" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "kind" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GenerationKind" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "brief" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "requestGeneration" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "kind" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "kind" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "brief" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "brief" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "GenerationRequestFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GenerationRequestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "GenerationRequest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "step" } },
          { kind: "Field", name: { kind: "Name", value: "stepIndex" } },
          { kind: "Field", name: { kind: "Name", value: "stepsTotal" } },
          { kind: "Field", name: { kind: "Name", value: "attempt" } },
          { kind: "Field", name: { kind: "Name", value: "brief" } },
          { kind: "Field", name: { kind: "Name", value: "requestedByName" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "failureCode" } },
          { kind: "Field", name: { kind: "Name", value: "failureMessage" } },
          { kind: "Field", name: { kind: "Name", value: "lastProblems" } },
          { kind: "Field", name: { kind: "Name", value: "resumeCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumable" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RequestGenerationMutation,
  RequestGenerationMutationVariables
>;
export const ResumeGenerationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ResumeGeneration" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "resumeGeneration" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "GenerationRequestFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GenerationRequestFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "GenerationRequest" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "step" } },
          { kind: "Field", name: { kind: "Name", value: "stepIndex" } },
          { kind: "Field", name: { kind: "Name", value: "stepsTotal" } },
          { kind: "Field", name: { kind: "Name", value: "attempt" } },
          { kind: "Field", name: { kind: "Name", value: "brief" } },
          { kind: "Field", name: { kind: "Name", value: "requestedByName" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "failureCode" } },
          { kind: "Field", name: { kind: "Name", value: "failureMessage" } },
          { kind: "Field", name: { kind: "Name", value: "lastProblems" } },
          { kind: "Field", name: { kind: "Name", value: "resumeCount" } },
          { kind: "Field", name: { kind: "Name", value: "resumable" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ResumeGenerationMutation,
  ResumeGenerationMutationVariables
>;
export const LearningPurposesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "LearningPurposes" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "learningPurposes" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "purposeCode" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  LearningPurposesQuery,
  LearningPurposesQueryVariables
>;
export const SelectLearningPurposesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SelectLearningPurposes" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "purposeIds" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "Int" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "selectLearningPurposes" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "purposeIds" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "purposeIds" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "OnboardingStateFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "OnboardingStateFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "OnboardingState" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "step" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "learningPurposeIds" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateLearner" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "targetCertificateType" },
          },
          { kind: "Field", name: { kind: "Name", value: "currentLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "dailyStudyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "targetSkills" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "placementAttemptId" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SelectLearningPurposesMutation,
  SelectLearningPurposesMutationVariables
>;
export const SetCertificateTargetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetCertificateTarget" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "certificateType" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "TargetCertificate" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "setCertificateTarget" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "certificateType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "certificateType" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "OnboardingStateFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "OnboardingStateFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "OnboardingState" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "step" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "learningPurposeIds" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateLearner" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "targetCertificateType" },
          },
          { kind: "Field", name: { kind: "Name", value: "currentLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "dailyStudyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "targetSkills" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "placementAttemptId" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SetCertificateTargetMutation,
  SetCertificateTargetMutationVariables
>;
export const SetCurrentLevelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetCurrentLevel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "level" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CefrLevel" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "setCurrentLevel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "level" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "level" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "OnboardingStateFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "OnboardingStateFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "OnboardingState" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "step" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "learningPurposeIds" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateLearner" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "targetCertificateType" },
          },
          { kind: "Field", name: { kind: "Name", value: "currentLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "dailyStudyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "targetSkills" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "placementAttemptId" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SetCurrentLevelMutation,
  SetCurrentLevelMutationVariables
>;
export const SetLearningGoalDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetLearningGoal" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "LearningGoalInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "setLearningGoal" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "OnboardingStateFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "OnboardingStateFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "OnboardingState" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "step" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "learningPurposeIds" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateLearner" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "targetCertificateType" },
          },
          { kind: "Field", name: { kind: "Name", value: "currentLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "dailyStudyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "targetSkills" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "placementAttemptId" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SetLearningGoalMutation,
  SetLearningGoalMutationVariables
>;
export const SelectTargetSkillsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SelectTargetSkills" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "skills" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "LearningSkill" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "selectTargetSkills" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "skills" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "skills" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "OnboardingStateFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "OnboardingStateFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "OnboardingState" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "step" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "learningPurposeIds" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateLearner" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "targetCertificateType" },
          },
          { kind: "Field", name: { kind: "Name", value: "currentLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "dailyStudyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "targetSkills" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "placementAttemptId" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SelectTargetSkillsMutation,
  SelectTargetSkillsMutationVariables
>;
export const CompleteOnboardingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CompleteOnboarding" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "completeOnboarding" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "OnboardingStateFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "OnboardingStateFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "OnboardingState" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "step" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "learningPurposeIds" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "certificateLearner" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "targetCertificateType" },
          },
          { kind: "Field", name: { kind: "Name", value: "currentLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "dailyStudyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "targetSkills" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "placementAttemptId" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CompleteOnboardingMutation,
  CompleteOnboardingMutationVariables
>;
export const SpeakingPromptsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SpeakingPrompts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "category" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "speakingPrompts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "category" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "category" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "SpeakingPromptFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpeakingPromptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpeakingPrompt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "category" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "referenceText" } },
          { kind: "Field", name: { kind: "Name", value: "ipaTranscript" } },
          { kind: "Field", name: { kind: "Name", value: "translationVi" } },
          { kind: "Field", name: { kind: "Name", value: "phonemeTarget" } },
          { kind: "Field", name: { kind: "Name", value: "tips" } },
          { kind: "Field", name: { kind: "Name", value: "bestScorePercent" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SpeakingPromptsQuery,
  SpeakingPromptsQueryVariables
>;
export const SpeakingPromptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SpeakingPrompt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "speakingPrompt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "SpeakingPromptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpeakingPromptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpeakingPrompt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "category" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "referenceText" } },
          { kind: "Field", name: { kind: "Name", value: "ipaTranscript" } },
          { kind: "Field", name: { kind: "Name", value: "translationVi" } },
          { kind: "Field", name: { kind: "Name", value: "phonemeTarget" } },
          { kind: "Field", name: { kind: "Name", value: "tips" } },
          { kind: "Field", name: { kind: "Name", value: "bestScorePercent" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpeakingPromptQuery, SpeakingPromptQueryVariables>;
export const SpeakingAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SpeakingAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "speakingAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "SpeakingAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpeakingAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpeakingAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPromptId" } },
          { kind: "Field", name: { kind: "Name", value: "promptTitle" } },
          { kind: "Field", name: { kind: "Name", value: "referenceText" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "accuracyPercent" } },
          { kind: "Field", name: { kind: "Name", value: "fluencyPercent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completenessPercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "prosodyPercent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "pronunciationPercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "words" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "orderNo" } },
                { kind: "Field", name: { kind: "Name", value: "word" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "accuracyPercent" },
                },
                { kind: "Field", name: { kind: "Name", value: "errorType" } },
                { kind: "Field", name: { kind: "Name", value: "offsetMs" } },
                { kind: "Field", name: { kind: "Name", value: "durationMs" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "phonemes" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "phoneme" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accuracy" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SpeakingAttemptQuery,
  SpeakingAttemptQueryVariables
>;
export const SpeakingAttemptsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SpeakingAttempts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "promptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "speakingAttempts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "promptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "promptId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "SpeakingAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpeakingAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpeakingAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPromptId" } },
          { kind: "Field", name: { kind: "Name", value: "promptTitle" } },
          { kind: "Field", name: { kind: "Name", value: "referenceText" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "accuracyPercent" } },
          { kind: "Field", name: { kind: "Name", value: "fluencyPercent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completenessPercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "prosodyPercent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "pronunciationPercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "words" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "orderNo" } },
                { kind: "Field", name: { kind: "Name", value: "word" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "accuracyPercent" },
                },
                { kind: "Field", name: { kind: "Name", value: "errorType" } },
                { kind: "Field", name: { kind: "Name", value: "offsetMs" } },
                { kind: "Field", name: { kind: "Name", value: "durationMs" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "phonemes" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "phoneme" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accuracy" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SpeakingAttemptsQuery,
  SpeakingAttemptsQueryVariables
>;
export const StartSpeakingAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartSpeakingAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "promptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentType" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentLength" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startSpeakingAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "promptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "promptId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentLength" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentLength" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "attemptId" } },
                { kind: "Field", name: { kind: "Name", value: "uploadUrl" } },
                { kind: "Field", name: { kind: "Name", value: "contentType" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "expiresInSeconds" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartSpeakingAttemptMutation,
  StartSpeakingAttemptMutationVariables
>;
export const SubmitSpeakingAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitSpeakingAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "attemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitSpeakingAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "attemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "attemptId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "SpeakingAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpeakingAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpeakingAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "speakingPromptId" } },
          { kind: "Field", name: { kind: "Name", value: "promptTitle" } },
          { kind: "Field", name: { kind: "Name", value: "referenceText" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "audioUrl" } },
          { kind: "Field", name: { kind: "Name", value: "recognizedText" } },
          { kind: "Field", name: { kind: "Name", value: "accuracyPercent" } },
          { kind: "Field", name: { kind: "Name", value: "fluencyPercent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completenessPercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "prosodyPercent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "pronunciationPercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "assessedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "words" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "orderNo" } },
                { kind: "Field", name: { kind: "Name", value: "word" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "accuracyPercent" },
                },
                { kind: "Field", name: { kind: "Name", value: "errorType" } },
                { kind: "Field", name: { kind: "Name", value: "offsetMs" } },
                { kind: "Field", name: { kind: "Name", value: "durationMs" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "phonemes" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "phoneme" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accuracy" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitSpeakingAttemptMutation,
  SubmitSpeakingAttemptMutationVariables
>;
export const DailyPathDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DailyPath" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "dailyPath" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "streakDays" } },
                { kind: "Field", name: { kind: "Name", value: "totalXp" } },
                { kind: "Field", name: { kind: "Name", value: "level" } },
                { kind: "Field", name: { kind: "Name", value: "xpIntoLevel" } },
                { kind: "Field", name: { kind: "Name", value: "levelCostXp" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "tasks" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "partId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      { kind: "Field", name: { kind: "Name", value: "order" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "unitsRemaining" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "unitsDoneToday" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "completionPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "xpReward" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "quests" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "progress" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "target" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "completed" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "roadmapStageTitle" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DailyPathQuery, DailyPathQueryVariables>;
export const QuizzesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Quizzes" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "category" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "quizzes" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "category" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "category" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "QuizFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "QuizFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Quiz" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "category" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "timeLimitSeconds" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "passingScorePercent" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "bestScorePercent" } },
          { kind: "Field", name: { kind: "Name", value: "attemptCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<QuizzesQuery, QuizzesQueryVariables>;
export const StartQuizAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartQuizAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "quizId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startQuizAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "quizId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "quizId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "QuizAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "QuizAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "QuizAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "quizId" } },
          { kind: "Field", name: { kind: "Name", value: "quizTitle" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "score" } },
          { kind: "Field", name: { kind: "Name", value: "maxScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "passed" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartQuizAttemptMutation,
  StartQuizAttemptMutationVariables
>;
export const QuizPaperDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "QuizPaper" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "attemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "quizPaper" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "attemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "attemptId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "attemptId" } },
                { kind: "Field", name: { kind: "Name", value: "quizId" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "timeLimitSeconds" },
                },
                { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "questions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "orderNo" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "questionType" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "prompt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "points" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "beforeText" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "afterText" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "originalSentence" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "rewriteKeyword" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "options" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "orderNo" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "label" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "content" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "wordBank" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "scrambledWords" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "leftTexts" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "rightTexts" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<QuizPaperQuery, QuizPaperQueryVariables>;
export const SubmitQuizAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitQuizAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "attemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "answers" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "QuizAnswerInput" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitQuizAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "attemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "attemptId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "answers" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "answers" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "QuizAttemptFields" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviews" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "QuizReviewFields" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "QuizAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "QuizAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "quizId" } },
          { kind: "Field", name: { kind: "Name", value: "quizTitle" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
          { kind: "Field", name: { kind: "Name", value: "submittedAt" } },
          { kind: "Field", name: { kind: "Name", value: "score" } },
          { kind: "Field", name: { kind: "Name", value: "maxScore" } },
          { kind: "Field", name: { kind: "Name", value: "scorePercentage" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "correctAnswerCount" },
          },
          { kind: "Field", name: { kind: "Name", value: "questionCount" } },
          { kind: "Field", name: { kind: "Name", value: "passed" } },
          { kind: "Field", name: { kind: "Name", value: "resumed" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "QuizReviewFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "QuizQuestionReview" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "questionId" } },
          { kind: "Field", name: { kind: "Name", value: "questionType" } },
          { kind: "Field", name: { kind: "Name", value: "prompt" } },
          { kind: "Field", name: { kind: "Name", value: "userAnswerText" } },
          { kind: "Field", name: { kind: "Name", value: "correctAnswerText" } },
          { kind: "Field", name: { kind: "Name", value: "correct" } },
          { kind: "Field", name: { kind: "Name", value: "pointsEarned" } },
          { kind: "Field", name: { kind: "Name", value: "pointsPossible" } },
          { kind: "Field", name: { kind: "Name", value: "explanation" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitQuizAttemptMutation,
  SubmitQuizAttemptMutationVariables
>;
export const LearnerRoadmapDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "LearnerRoadmap" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "roadmap" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "RoadmapFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoadmapFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Roadmap" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "goalType" } },
          { kind: "Field", name: { kind: "Name", value: "targetCertificate" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "startLevel" } },
          { kind: "Field", name: { kind: "Name", value: "startScore" } },
          { kind: "Field", name: { kind: "Name", value: "dailyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "adjusting" } },
          { kind: "Field", name: { kind: "Name", value: "pendingReason" } },
          { kind: "Field", name: { kind: "Name", value: "failureCode" } },
          { kind: "Field", name: { kind: "Name", value: "schedule" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "stages" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orderNo" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "summary" } },
                { kind: "Field", name: { kind: "Name", value: "fromLevel" } },
                { kind: "Field", name: { kind: "Name", value: "toLevel" } },
                { kind: "Field", name: { kind: "Name", value: "focusSkills" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "plannedStart" },
                },
                { kind: "Field", name: { kind: "Name", value: "plannedEnd" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "percentDone" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "contentId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "required" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "plannedWeek" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "estimatedMinutes" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "percentDone" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "done" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "milestone" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requiredScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requiredLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "resultScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "resultLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "attemptCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "achievedAt" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "ready" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adjustments" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LearnerRoadmapQuery, LearnerRoadmapQueryVariables>;
export const CreateRoadmapDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateRoadmap" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createRoadmap" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "RoadmapFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoadmapFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Roadmap" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "goalType" } },
          { kind: "Field", name: { kind: "Name", value: "targetCertificate" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "startLevel" } },
          { kind: "Field", name: { kind: "Name", value: "startScore" } },
          { kind: "Field", name: { kind: "Name", value: "dailyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "adjusting" } },
          { kind: "Field", name: { kind: "Name", value: "pendingReason" } },
          { kind: "Field", name: { kind: "Name", value: "failureCode" } },
          { kind: "Field", name: { kind: "Name", value: "schedule" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "stages" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orderNo" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "summary" } },
                { kind: "Field", name: { kind: "Name", value: "fromLevel" } },
                { kind: "Field", name: { kind: "Name", value: "toLevel" } },
                { kind: "Field", name: { kind: "Name", value: "focusSkills" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "plannedStart" },
                },
                { kind: "Field", name: { kind: "Name", value: "plannedEnd" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "percentDone" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "contentId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "required" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "plannedWeek" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "estimatedMinutes" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "percentDone" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "done" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "milestone" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requiredScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requiredLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "resultScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "resultLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "attemptCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "achievedAt" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "ready" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adjustments" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateRoadmapMutation,
  CreateRoadmapMutationVariables
>;
export const AbandonRoadmapDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AbandonRoadmap" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "abandonRoadmap" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AbandonRoadmapMutation,
  AbandonRoadmapMutationVariables
>;
export const RecordMilestoneSittingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RecordMilestoneSitting" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "milestoneId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "examAttemptId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "recordMilestoneSitting" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "milestoneId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "milestoneId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "examAttemptId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "examAttemptId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "RoadmapFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoadmapFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Roadmap" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "goalType" } },
          { kind: "Field", name: { kind: "Name", value: "targetCertificate" } },
          { kind: "Field", name: { kind: "Name", value: "targetScore" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "targetDate" } },
          { kind: "Field", name: { kind: "Name", value: "startLevel" } },
          { kind: "Field", name: { kind: "Name", value: "startScore" } },
          { kind: "Field", name: { kind: "Name", value: "dailyMinutes" } },
          { kind: "Field", name: { kind: "Name", value: "adjusting" } },
          { kind: "Field", name: { kind: "Name", value: "pendingReason" } },
          { kind: "Field", name: { kind: "Name", value: "failureCode" } },
          { kind: "Field", name: { kind: "Name", value: "schedule" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "completedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "stages" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orderNo" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "summary" } },
                { kind: "Field", name: { kind: "Name", value: "fromLevel" } },
                { kind: "Field", name: { kind: "Name", value: "toLevel" } },
                { kind: "Field", name: { kind: "Name", value: "focusSkills" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "plannedStart" },
                },
                { kind: "Field", name: { kind: "Name", value: "plannedEnd" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "percentDone" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "contentId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "required" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetPercent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "plannedWeek" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "estimatedMinutes" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "percentDone" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "done" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "milestone" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "examId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requiredScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "requiredLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "resultScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "resultLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "attemptCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "achievedAt" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "ready" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adjustments" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "reason" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RecordMilestoneSittingMutation,
  RecordMilestoneSittingMutationVariables
>;
export const LatestLevelCheckDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "LatestLevelCheck" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "latestLevelCheck" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "LevelCheckFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LevelCheckFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "LevelCheck" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "examAttemptId" } },
          { kind: "Field", name: { kind: "Name", value: "examId" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "speakingSkipped" } },
          { kind: "Field", name: { kind: "Name", value: "vocabLevel" } },
          { kind: "Field", name: { kind: "Name", value: "listeningLevel" } },
          { kind: "Field", name: { kind: "Name", value: "speakingLevel" } },
          { kind: "Field", name: { kind: "Name", value: "provisionalLevel" } },
          { kind: "Field", name: { kind: "Name", value: "resultLevel" } },
          { kind: "Field", name: { kind: "Name", value: "startedAt" } },
          { kind: "Field", name: { kind: "Name", value: "scoredAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  LatestLevelCheckQuery,
  LatestLevelCheckQueryVariables
>;
export const StartLevelCheckDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartLevelCheck" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startLevelCheck" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "examAttemptId" },
                },
                { kind: "Field", name: { kind: "Name", value: "examId" } },
                { kind: "Field", name: { kind: "Name", value: "resumed" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartLevelCheckMutation,
  StartLevelCheckMutationVariables
>;
export const MyTourStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MyTourStatus" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "myTourStatus" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "completed" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MyTourStatusQuery, MyTourStatusQueryVariables>;
export const CompleteMyTourDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CompleteMyTour" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "completeMyTour" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "completed" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CompleteMyTourMutation,
  CompleteMyTourMutationVariables
>;
export const TranslationSetsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TranslationSets" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "topic" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "size" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "translationSets" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "topic" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "topic" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "title" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "title" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "size" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "size" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TranslationSetFields" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "page" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "totalItems" } },
                { kind: "Field", name: { kind: "Name", value: "totalPages" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TranslationSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TranslationSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "gradedCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TranslationSetsQuery,
  TranslationSetsQueryVariables
>;
export const TranslationSetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TranslationSet" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "translationSet" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "set" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "TranslationSetFields" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "orderNo" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "sourceVi" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "latestAttempt" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "status" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "score" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TranslationSetFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TranslationSet" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "topic" } },
          { kind: "Field", name: { kind: "Name", value: "targetLevel" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "itemCount" } },
          { kind: "Field", name: { kind: "Name", value: "gradedCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TranslationSetQuery, TranslationSetQueryVariables>;
export const TranslationAttemptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TranslationAttempt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "translationAttempt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TranslationAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TranslationAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TranslationAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "setId" } },
          { kind: "Field", name: { kind: "Name", value: "itemId" } },
          { kind: "Field", name: { kind: "Name", value: "sourceVi" } },
          { kind: "Field", name: { kind: "Name", value: "response" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "score" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "referenceEn" } },
          { kind: "Field", name: { kind: "Name", value: "notes" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "gradedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "feedback" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "verdict" } },
                { kind: "Field", name: { kind: "Name", value: "summary" } },
                { kind: "Field", name: { kind: "Name", value: "improved" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "parts" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meaning" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "grammar" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "vocabulary" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "naturalness" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "errors" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "original" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "correction" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "explanation" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TranslationAttemptQuery,
  TranslationAttemptQueryVariables
>;
export const SubmitTranslationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitTranslation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "itemId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "response" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitTranslation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "itemId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "itemId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "response" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "response" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TranslationAttemptFields" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TranslationAttemptFields" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "TranslationAttempt" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "setId" } },
          { kind: "Field", name: { kind: "Name", value: "itemId" } },
          { kind: "Field", name: { kind: "Name", value: "sourceVi" } },
          { kind: "Field", name: { kind: "Name", value: "response" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "score" } },
          { kind: "Field", name: { kind: "Name", value: "errorCode" } },
          { kind: "Field", name: { kind: "Name", value: "referenceEn" } },
          { kind: "Field", name: { kind: "Name", value: "notes" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "gradedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "feedback" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "verdict" } },
                { kind: "Field", name: { kind: "Name", value: "summary" } },
                { kind: "Field", name: { kind: "Name", value: "improved" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "parts" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meaning" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "grammar" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "vocabulary" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "naturalness" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "errors" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "original" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "correction" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "explanation" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitTranslationMutation,
  SubmitTranslationMutationVariables
>;
export const CurrentUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "CurrentUser" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "me" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "fullName" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "gender" } },
                { kind: "Field", name: { kind: "Name", value: "birthDate" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                { kind: "Field", name: { kind: "Name", value: "bannerUrl" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "onboardingStep" },
                },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "onboardingState" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "certificateLearner" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetCertificateType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetScore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetDate" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetLevel" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dailyStudyMinutes" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "targetSkills" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "placementAttemptId" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CurrentUserQuery, CurrentUserQueryVariables>;
