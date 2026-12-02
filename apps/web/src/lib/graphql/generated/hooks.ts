/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
import type * as Types from "./schemaTypes";

import { gql } from "@apollo/client";
import * as ApolloReactCommon from "@apollo/client/react";
import * as ApolloReactHooks from "@apollo/client/react";
const defaultOptions = {} as const;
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

export type LevelCheckWeightChangeFieldsFragment = {
  id: string;
  purposeCode: string;
  vocabulary: number;
  listening: number;
  speaking: number;
  priority: number;
  effectiveFrom: string;
  changedBy: string | null;
};

export type LevelCheckWeightsFieldsFragment = {
  purposes: Array<{
    purposeCode: string;
    displayName: string | null;
    inForce: {
      id: string;
      purposeCode: string;
      vocabulary: number;
      listening: number;
      speaking: number;
      priority: number;
      effectiveFrom: string;
      changedBy: string | null;
    } | null;
  }>;
  history: Array<{
    id: string;
    purposeCode: string;
    vocabulary: number;
    listening: number;
    speaking: number;
    priority: number;
    effectiveFrom: string;
    changedBy: string | null;
  }>;
};

export type AdminLevelCheckWeightsQueryVariables = Exact<{
  [key: string]: never;
}>;

export type AdminLevelCheckWeightsQuery = {
  levelCheckWeights: {
    purposes: Array<{
      purposeCode: string;
      displayName: string | null;
      inForce: {
        id: string;
        purposeCode: string;
        vocabulary: number;
        listening: number;
        speaking: number;
        priority: number;
        effectiveFrom: string;
        changedBy: string | null;
      } | null;
    }>;
    history: Array<{
      id: string;
      purposeCode: string;
      vocabulary: number;
      listening: number;
      speaking: number;
      priority: number;
      effectiveFrom: string;
      changedBy: string | null;
    }>;
  };
};

export type SetLevelCheckWeightMutationVariables = Exact<{
  input: Types.LevelCheckWeightInput;
}>;

export type SetLevelCheckWeightMutation = {
  setLevelCheckWeight: {
    purposes: Array<{
      purposeCode: string;
      displayName: string | null;
      inForce: {
        id: string;
        purposeCode: string;
        vocabulary: number;
        listening: number;
        speaking: number;
        priority: number;
        effectiveFrom: string;
        changedBy: string | null;
      } | null;
    }>;
    history: Array<{
      id: string;
      purposeCode: string;
      vocabulary: number;
      listening: number;
      speaking: number;
      priority: number;
      effectiveFrom: string;
      changedBy: string | null;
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
  taskIds: Array<string>;
  fullTestId: string | null;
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
      taskIds: Array<string>;
      fullTestId: string | null;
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
    taskIds: Array<string>;
    fullTestId: string | null;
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
    taskIds: Array<string>;
    fullTestId: string | null;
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

export type QuizSummaryQueryVariables = Exact<{
  id: string | number;
}>;

export type QuizSummaryQuery = {
  quizSummary: {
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
};

export type QuizAttemptHistoryQueryVariables = Exact<{
  quizId: string | number;
  page: number;
  size: number;
}>;

export type QuizAttemptHistoryQuery = {
  quizAttemptHistory: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      quizId: string;
      startedAt: string;
      submittedAt: string;
      scorePercentage: number;
      correctAnswerCount: number;
      questionCount: number;
      passed: boolean;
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

export type QuizAttemptResultQueryVariables = Exact<{
  id: string | number;
}>;

export type QuizAttemptResultQuery = {
  quizAttempt: {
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
      fullTestId: string | null;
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
  id: string;
  purpose: Types.LevelCheckPurpose;
  status: Types.LevelCheckStatus;
  milestoneId: string | null;
  examId: string;
  speakingTaskId: string | null;
  examAttemptId: string | null;
  speakingAttemptId: string | null;
  speakingSkipped: boolean;
  speakingFailed: boolean;
  vocabLevel: Types.CefrLevel | null;
  listeningLevel: Types.CefrLevel | null;
  speakingLevel: Types.CefrLevel | null;
  resultLevel: Types.CefrLevel | null;
  provisionalLevel: Types.CefrLevel | null;
  createdAt: string;
  completedAt: string | null;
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
        fullTestId: string | null;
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
        fullTestId: string | null;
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
        fullTestId: string | null;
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
    id: string;
    purpose: Types.LevelCheckPurpose;
    status: Types.LevelCheckStatus;
    milestoneId: string | null;
    examId: string;
    speakingTaskId: string | null;
    examAttemptId: string | null;
    speakingAttemptId: string | null;
    speakingSkipped: boolean;
    speakingFailed: boolean;
    vocabLevel: Types.CefrLevel | null;
    listeningLevel: Types.CefrLevel | null;
    speakingLevel: Types.CefrLevel | null;
    resultLevel: Types.CefrLevel | null;
    provisionalLevel: Types.CefrLevel | null;
    createdAt: string;
    completedAt: string | null;
  } | null;
};

export type StartLevelCheckMutationVariables = Exact<{
  purpose: Types.LevelCheckPurpose;
  milestoneId?: string | number | null | undefined;
}>;

export type StartLevelCheckMutation = {
  startLevelCheck: {
    id: string;
    purpose: Types.LevelCheckPurpose;
    status: Types.LevelCheckStatus;
    milestoneId: string | null;
    examId: string;
    speakingTaskId: string | null;
    examAttemptId: string | null;
    speakingAttemptId: string | null;
    speakingSkipped: boolean;
    speakingFailed: boolean;
    vocabLevel: Types.CefrLevel | null;
    listeningLevel: Types.CefrLevel | null;
    speakingLevel: Types.CefrLevel | null;
    resultLevel: Types.CefrLevel | null;
    provisionalLevel: Types.CefrLevel | null;
    createdAt: string;
    completedAt: string | null;
  };
};

export type SkipLevelCheckSpeakingMutationVariables = Exact<{
  id: string | number;
}>;

export type SkipLevelCheckSpeakingMutation = {
  skipLevelCheckSpeaking: {
    id: string;
    purpose: Types.LevelCheckPurpose;
    status: Types.LevelCheckStatus;
    milestoneId: string | null;
    examId: string;
    speakingTaskId: string | null;
    examAttemptId: string | null;
    speakingAttemptId: string | null;
    speakingSkipped: boolean;
    speakingFailed: boolean;
    vocabLevel: Types.CefrLevel | null;
    listeningLevel: Types.CefrLevel | null;
    speakingLevel: Types.CefrLevel | null;
    resultLevel: Types.CefrLevel | null;
    provisionalLevel: Types.CefrLevel | null;
    createdAt: string;
    completedAt: string | null;
  };
};

export type SupportTicketFieldsFragment = {
  id: string;
  reporterId: string;
  title: string;
  description: string;
  imageUrl: string | null;
  status: Types.SupportTicketStatus;
  response: string | null;
  handledBy: string | null;
  createdAt: string;
  updatedAt: string;
  version: number;
};

export type MySupportTicketsQueryVariables = Exact<{
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type MySupportTicketsQuery = {
  mySupportTickets: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      reporterId: string;
      title: string;
      description: string;
      imageUrl: string | null;
      status: Types.SupportTicketStatus;
      response: string | null;
      handledBy: string | null;
      createdAt: string;
      updatedAt: string;
      version: number;
    }>;
  };
};

export type AdminSupportTicketsQueryVariables = Exact<{
  status?: Types.SupportTicketStatus | null | undefined;
  page?: number | null | undefined;
  size?: number | null | undefined;
}>;

export type AdminSupportTicketsQuery = {
  adminSupportTickets: {
    page: number;
    size: number;
    totalItems: number;
    totalPages: number;
    items: Array<{
      id: string;
      reporterId: string;
      title: string;
      description: string;
      imageUrl: string | null;
      status: Types.SupportTicketStatus;
      response: string | null;
      handledBy: string | null;
      createdAt: string;
      updatedAt: string;
      version: number;
    }>;
  };
};

export type CreateSupportTicketMutationVariables = Exact<{
  input: Types.CreateSupportTicketInput;
}>;

export type CreateSupportTicketMutation = {
  createSupportTicket: {
    id: string;
    reporterId: string;
    title: string;
    description: string;
    imageUrl: string | null;
    status: Types.SupportTicketStatus;
    response: string | null;
    handledBy: string | null;
    createdAt: string;
    updatedAt: string;
    version: number;
  };
};

export type StartSupportImageUploadMutationVariables = Exact<{
  contentType: string;
  contentLength: number;
}>;

export type StartSupportImageUploadMutation = {
  startSupportImageUpload: {
    imageId: string;
    uploadUrl: string;
    contentType: string;
  };
};

export type HandleSupportTicketMutationVariables = Exact<{
  id: string | number;
  input: Types.HandleSupportTicketInput;
}>;

export type HandleSupportTicketMutation = {
  handleSupportTicket: {
    id: string;
    reporterId: string;
    title: string;
    description: string;
    imageUrl: string | null;
    status: Types.SupportTicketStatus;
    response: string | null;
    handledBy: string | null;
    createdAt: string;
    updatedAt: string;
    version: number;
  };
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

export const LevelCheckWeightChangeFieldsFragmentDoc = gql`
  fragment LevelCheckWeightChangeFields on LevelCheckWeightChange {
    id
    purposeCode
    vocabulary
    listening
    speaking
    priority
    effectiveFrom
    changedBy
  }
`;
export const LevelCheckWeightsFieldsFragmentDoc = gql`
  fragment LevelCheckWeightsFields on LevelCheckWeights {
    purposes {
      purposeCode
      displayName
      inForce {
        ...LevelCheckWeightChangeFields
      }
    }
    history {
      ...LevelCheckWeightChangeFields
    }
  }
  ${LevelCheckWeightChangeFieldsFragmentDoc}
`;
export const TutorMessageFieldsFragmentDoc = gql`
  fragment TutorMessageFields on TutorMessage {
    id
    orderNo
    role
    status
    content
    errorCode
    model
    reported
    createdAt
    answeredAt
    revision
    restartCount
    summary
    correction
    reportStatus
    sources {
      label
      resourceId
      title
      versionNumber
      excerpt
    }
  }
`;
export const TutorConversationSummaryFieldsFragmentDoc = gql`
  fragment TutorConversationSummaryFields on TutorConversationSummary {
    id
    title
    topic
    messageCount
    lastMessageAt
    createdAt
    archivedAt
    useLearningContext
    quizAttemptId
    quizQuestionId
    assessmentAttemptId
    examAttemptId
    examQuestionId
  }
`;
export const TutorResourceFieldsFragmentDoc = gql`
  fragment TutorResourceFields on TutorResource {
    id
    documentId
    versionNumber
    title
    body
    status
    authorId
    reviewNote
    rowVersion
  }
`;
export const TutorReportFieldsFragmentDoc = gql`
  fragment TutorReportFields on TutorReport {
    id
    messageId
    revision
    question
    answer
    learnerNote
    status
    assignedTo
    reviewerNote
    correction
    createdAt
    resolvedAt
  }
`;
export const AssessmentTaskFieldsFragmentDoc = gql`
  fragment AssessmentTaskFields on AssessmentTask {
    id
    skill
    title
    taskType
    instructions
    rubricNotes
    sampleAnswer
    minimumWords
    timeLimitSeconds
    status
    reviewNote
    version
    targetLevel
    purpose
    certificateType
    imageUrl
  }
`;
export const AssessmentAttemptFieldsFragmentDoc = gql`
  fragment AssessmentAttemptFields on AssessmentAttempt {
    id
    taskId
    skill
    task {
      ...AssessmentTaskFields
    }
    status
    answerText
    audioUrl
    recognizedText
    report
    source
    errorCode
    wordCount
    version
    createdAt
    submittedAt
    assessedAt
    learnerId
    learnerName
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;
export const AssessmentAssignmentFieldsFragmentDoc = gql`
  fragment AssessmentAssignmentFields on AssessmentAssignment {
    attemptId
    reviewerId
    reviewerName
    version
    history {
      id
      assignedByUserId
      reviewerId
      note
      createdAt
    }
  }
`;
export const BlogAuthorFieldsFragmentDoc = gql`
  fragment BlogAuthorFields on BlogAuthor {
    userId
    displayName
    avatarUrl
  }
`;
export const BlogTagFieldsFragmentDoc = gql`
  fragment BlogTagFields on BlogTag {
    kind
    value
  }
`;
export const BlogModerationTargetFieldsFragmentDoc = gql`
  fragment BlogModerationTargetFields on BlogModerationTarget {
    targetType
    targetId
    targetStatus
    author {
      ...BlogAuthorFields
    }
    content {
      title
      body
      postId
      createdAt
      images {
        id
        url
      }
      tags {
        ...BlogTagFields
      }
    }
    reports {
      id
      reason
      detail
      status
      resolutionNote
      createdAt
      resolvedAt
      reporter {
        ...BlogAuthorFields
      }
    }
    actions {
      id
      action
      reason
      createdAt
      moderator {
        ...BlogAuthorFields
      }
    }
  }
  ${BlogAuthorFieldsFragmentDoc}
  ${BlogTagFieldsFragmentDoc}
`;
export const BlogPostSummaryFieldsFragmentDoc = gql`
  fragment BlogPostSummaryFields on BlogPostSummary {
    id
    title
    excerpt
    status
    likeCount
    commentCount
    likedByMe
    savedByMe
    createdAt
    editedAt
    author {
      ...BlogAuthorFields
    }
    tags {
      ...BlogTagFields
    }
  }
  ${BlogAuthorFieldsFragmentDoc}
  ${BlogTagFieldsFragmentDoc}
`;
export const BlogPostPageFieldsFragmentDoc = gql`
  fragment BlogPostPageFields on BlogPostPage {
    page
    size
    totalItems
    totalPages
    items {
      ...BlogPostSummaryFields
    }
  }
  ${BlogPostSummaryFieldsFragmentDoc}
`;
export const BlogPostFieldsFragmentDoc = gql`
  fragment BlogPostFields on BlogPost {
    id
    title
    body
    status
    version
    likeCount
    commentCount
    likedByMe
    canEdit
    canInteract
    createdAt
    editedAt
    moderationNote
    author {
      ...BlogAuthorFields
    }
    tags {
      ...BlogTagFields
    }
    images {
      id
      url
    }
  }
  ${BlogAuthorFieldsFragmentDoc}
  ${BlogTagFieldsFragmentDoc}
`;
export const BlogCommentFieldsFragmentDoc = gql`
  fragment BlogCommentFields on BlogComment {
    id
    postId
    body
    status
    canEdit
    createdAt
    editedAt
    author {
      ...BlogAuthorFields
    }
  }
  ${BlogAuthorFieldsFragmentDoc}
`;
export const ChatConversationFieldsFragmentDoc = gql`
  fragment ChatConversationFields on ChatConversation {
    id
    otherUser {
      userId
      displayName
      avatarUrl
    }
    lastSeq
    lastReadSeq
    unreadCount
    lastMessage {
      seq
      senderId
      preview
      hasImage
      recalled
      sentAt
    }
  }
`;
export const ChatMessageFieldsFragmentDoc = gql`
  fragment ChatMessageFields on ChatMessage {
    id
    conversationId
    seq
    senderId
    body
    imageUrl
    recalled
    sentAt
    clientId
  }
`;
export const ContentReviewFieldsFragmentDoc = gql`
  fragment ContentReviewFields on ContentReview {
    id
    slug
    title
    status
    itemCount
    createdAt
    publishedAt
    submittedForReviewAt
    reviewedAt
    reviewNote
  }
`;
export const DictationLessonFieldsFragmentDoc = gql`
  fragment DictationLessonFields on DictationLesson {
    id
    slug
    title
    topic
    targetLevel
    sentenceCount
    completedSentenceCount
    totalDurationSeconds
    lastPractisedAt
    publishedAt
  }
`;
export const DictationSentenceFieldsFragmentDoc = gql`
  fragment DictationSentenceFields on DictationSentence {
    id
    orderNo
    text
    translationVi
    audioUrl
    audioDurationSeconds
    audioStartMs
    audioEndMs
    bestAccuracyPercent
  }
`;
export const AdminExamFieldsFragmentDoc = gql`
  fragment AdminExamFields on ExamListItem {
    id
    title
    examType
    certificateType
    certificateVariant
    targetLevel
    status
    versionNumber
    createdByUserId
    publishedAt
    createdAt
    submittedForReviewAt
    reviewNote
  }
`;
export const AdminExamShellFieldsFragmentDoc = gql`
  fragment AdminExamShellFields on Exam {
    id
    title
    status
    versionNumber
    publishedAt
    submittedForReviewAt
    reviewedAt
    reviewNote
  }
`;
export const ExamAttemptFieldsFragmentDoc = gql`
  fragment ExamAttemptFields on ExamAttempt {
    deadlineAt
    id
    examId
    status
    startedAt
    expiresAt
    submittedAt
    scoredAt
    rawScore
    maxRawScore
    scorePercentage
    convertedScore
    correctAnswerCount
    questionCount
    resumed
    examTitle
    mode
    timeLimitSeconds
    parts {
      id
      sectionType
      title
    }
  }
`;
export const AttemptReviewFieldsFragmentDoc = gql`
  fragment AttemptReviewFields on AttemptQuestionReview {
    questionId
    selectedOptionIds
    correctOptionIds
    correct
    awardedRawScore
    explanation
    options {
      optionId
      correct
      explanation
    }
    textAnswer
    acceptedAnswers
    numberFrom
    numberTo
  }
`;
export const AttemptSectionScoreFieldsFragmentDoc = gql`
  fragment AttemptSectionScoreFields on AttemptSectionScore {
    sectionType
    rawScore
    maxRawScore
    band
    correctAnswerCount
    questionCount
  }
`;
export const FlashcardSetFieldsFragmentDoc = gql`
  fragment FlashcardSetFields on FlashcardSet {
    id
    slug
    name
    description
    topic
    targetLevel
    cardCount
    dueCount
    masteredCount
    lastStudiedAt
    kind
    visibility
    canEdit
    owner {
      id
      displayName
      avatarUrl
    }
  }
`;
export const FlashcardFieldsFragmentDoc = gql`
  fragment FlashcardFields on Flashcard {
    id
    orderNo
    lemma
    partOfSpeech
    senseLabel
    ipaUs
    ipaUk
    audioUsUrl
    audioUkUrl
    definitionEn
    definitionVi
    exampleSentence
    exampleTranslationVi
    mnemonicTipVi
    cefrLevel
    status
    dueAt
    lapseCount
  }
`;
export const PersonalFlashcardFieldsFragmentDoc = gql`
  fragment PersonalFlashcardFields on PersonalFlashcard {
    id
    orderNo
    lemma
    definitionVi
    partOfSpeech
    ipaUs
    definitionEn
    exampleSentence
    exampleTranslationVi
    mnemonicTipVi
  }
`;
export const PersonalFlashcardSetFieldsFragmentDoc = gql`
  fragment PersonalFlashcardSetFields on PersonalFlashcardSet {
    id
    name
    description
    topic
    targetLevel
    visibility
    version
    sharedWith {
      id
      displayName
      avatarUrl
    }
    cards {
      ...PersonalFlashcardFields
    }
  }
  ${PersonalFlashcardFieldsFragmentDoc}
`;
export const FriendRequestOutcomeFieldsFragmentDoc = gql`
  fragment FriendRequestOutcomeFields on FriendRequestOutcome {
    requestId
    userId
    status
    requestedAt
    acceptedAt
  }
`;
export const FriendRequestFieldsFragmentDoc = gql`
  fragment FriendRequestFields on FriendRequest {
    requestId
    userId
    displayName
    avatarUrl
    requestedAt
  }
`;
export const RelationshipFieldsFragmentDoc = gql`
  fragment RelationshipFields on Relationship {
    userId
    status
    requestId
  }
`;
export const AdminFullTestFieldsFragmentDoc = gql`
  fragment AdminFullTestFields on FullTest {
    id
    title
    description
    certificateVariant
    examId
    writingTask1Id
    writingTask2Id
    speakingPart1Id
    speakingPart2Id
    speakingPart3Id
    status
    reviewNote
    publishedAt
    version
  }
`;
export const FullTestSittingFieldsFragmentDoc = gql`
  fragment FullTestSittingFields on FullTestSitting {
    id
    fullTestId
    title
    status
    startedAt
    deadlineAt
    gradesDueAt
    completedAt
    examId
    examAttemptId
    parts {
      slot
      taskId
      attemptId
      grading
    }
    listeningBand
    readingBand
    writingBand
    speakingBand
    provisionalBand
    overallBand
    bandRevision
    revisedAt
  }
`;
export const GenerationRequestFieldsFragmentDoc = gql`
  fragment GenerationRequestFields on GenerationRequest {
    id
    kind
    status
    step
    stepIndex
    stepsTotal
    attempt
    brief
    requestedByName
    title
    examId
    taskIds
    fullTestId
    failureCode
    failureMessage
    lastProblems
    resumeCount
    resumable
    createdAt
    completedAt
  }
`;
export const OnboardingStateFieldsFragmentDoc = gql`
  fragment OnboardingStateFields on OnboardingState {
    step
    learningPurposeIds
    certificateLearner
    targetCertificateType
    currentLevel
    targetScore
    targetDate
    targetLevel
    dailyStudyMinutes
    targetSkills
    placementAttemptId
  }
`;
export const SpeakingPromptFieldsFragmentDoc = gql`
  fragment SpeakingPromptFields on SpeakingPrompt {
    id
    slug
    title
    category
    targetLevel
    referenceText
    ipaTranscript
    translationVi
    phonemeTarget
    tips
    bestScorePercent
  }
`;
export const SpeakingAttemptFieldsFragmentDoc = gql`
  fragment SpeakingAttemptFields on SpeakingAttempt {
    id
    speakingPromptId
    promptTitle
    referenceText
    status
    audioUrl
    recognizedText
    accuracyPercent
    fluencyPercent
    completenessPercent
    prosodyPercent
    pronunciationPercent
    errorCode
    createdAt
    assessedAt
    words {
      orderNo
      word
      accuracyPercent
      errorType
      offsetMs
      durationMs
      phonemes {
        phoneme
        accuracy
      }
    }
  }
`;
export const QuizFieldsFragmentDoc = gql`
  fragment QuizFields on Quiz {
    id
    slug
    title
    description
    category
    targetLevel
    timeLimitSeconds
    passingScorePercent
    questionCount
    bestScorePercent
    attemptCount
  }
`;
export const QuizAttemptFieldsFragmentDoc = gql`
  fragment QuizAttemptFields on QuizAttempt {
    id
    quizId
    quizTitle
    status
    startedAt
    expiresAt
    submittedAt
    score
    maxScore
    scorePercentage
    correctAnswerCount
    questionCount
    passed
    resumed
  }
`;
export const QuizReviewFieldsFragmentDoc = gql`
  fragment QuizReviewFields on QuizQuestionReview {
    questionId
    questionType
    prompt
    userAnswerText
    correctAnswerText
    correct
    pointsEarned
    pointsPossible
    explanation
  }
`;
export const RoadmapFieldsFragmentDoc = gql`
  fragment RoadmapFields on Roadmap {
    id
    status
    goalType
    targetCertificate
    targetScore
    targetLevel
    targetDate
    startLevel
    startScore
    dailyMinutes
    adjusting
    pendingReason
    failureCode
    schedule
    createdAt
    completedAt
    stages {
      id
      orderNo
      title
      summary
      fromLevel
      toLevel
      focusSkills
      plannedStart
      plannedEnd
      status
      percentDone
      items {
        id
        kind
        contentId
        title
        skill
        required
        targetPercent
        plannedWeek
        estimatedMinutes
        percentDone
        done
      }
      milestone {
        id
        kind
        examId
        fullTestId
        requiredScore
        requiredLevel
        status
        resultScore
        resultLevel
        attemptCount
        achievedAt
        ready
      }
    }
    adjustments {
      reason
      createdAt
    }
  }
`;
export const LevelCheckFieldsFragmentDoc = gql`
  fragment LevelCheckFields on LevelCheck {
    id
    purpose
    status
    milestoneId
    examId
    speakingTaskId
    examAttemptId
    speakingAttemptId
    speakingSkipped
    speakingFailed
    vocabLevel
    listeningLevel
    speakingLevel
    resultLevel
    provisionalLevel
    createdAt
    completedAt
  }
`;
export const SupportTicketFieldsFragmentDoc = gql`
  fragment SupportTicketFields on SupportTicket {
    id
    reporterId
    title
    description
    imageUrl
    status
    response
    handledBy
    createdAt
    updatedAt
    version
  }
`;
export const TranslationSetFieldsFragmentDoc = gql`
  fragment TranslationSetFields on TranslationSet {
    id
    slug
    title
    topic
    targetLevel
    description
    itemCount
    gradedCount
  }
`;
export const TranslationAttemptFieldsFragmentDoc = gql`
  fragment TranslationAttemptFields on TranslationAttempt {
    id
    setId
    itemId
    sourceVi
    response
    status
    score
    errorCode
    referenceEn
    notes
    createdAt
    gradedAt
    feedback {
      verdict
      summary
      improved
      parts {
        meaning
        grammar
        vocabulary
        naturalness
      }
      errors {
        type
        original
        correction
        explanation
      }
    }
  }
`;
export const AvatarPresetsDocument = gql`
  query AvatarPresets {
    avatarPresets {
      id
      url
    }
  }
`;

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
export function useAvatarPresetsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AvatarPresetsQuery,
    AvatarPresetsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AvatarPresetsQuery,
    AvatarPresetsQueryVariables
  >(AvatarPresetsDocument, options);
}
export function useAvatarPresetsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AvatarPresetsQuery,
    AvatarPresetsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AvatarPresetsQuery,
    AvatarPresetsQueryVariables
  >(AvatarPresetsDocument, options);
}
export function useAvatarPresetsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AvatarPresetsQuery,
    AvatarPresetsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AvatarPresetsQuery,
  AvatarPresetsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAvatarPresetsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AvatarPresetsQuery,
        AvatarPresetsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AvatarPresetsQuery | undefined,
  AvatarPresetsQueryVariables
>;
export function useAvatarPresetsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AvatarPresetsQuery,
        AvatarPresetsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AvatarPresetsQuery,
    AvatarPresetsQueryVariables
  >(AvatarPresetsDocument, options as any);
}
export type AvatarPresetsQueryHookResult = ReturnType<
  typeof useAvatarPresetsQuery
>;
export type AvatarPresetsLazyQueryHookResult = ReturnType<
  typeof useAvatarPresetsLazyQuery
>;
export type AvatarPresetsSuspenseQueryHookResult = ReturnType<
  typeof useAvatarPresetsSuspenseQuery
>;
export type AvatarPresetsQueryResult = ApolloReactCommon.QueryResult<
  AvatarPresetsQuery,
  AvatarPresetsQueryVariables
>;
export const ChooseAvatarDocument = gql`
  mutation ChooseAvatar($preset: ID!) {
    chooseAvatar(preset: $preset) {
      id
      avatarUrl
    }
  }
`;
export type ChooseAvatarMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ChooseAvatarMutation,
    ChooseAvatarMutationVariables
  >,
) => Promise<any>;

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
export function useChooseAvatarMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ChooseAvatarMutation,
    ChooseAvatarMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ChooseAvatarMutation,
    ChooseAvatarMutationVariables
  >(ChooseAvatarDocument, options);
}
export type ChooseAvatarMutationHookResult = ReturnType<
  typeof useChooseAvatarMutation
>;
export type ChooseAvatarMutationResult =
  ApolloReactCommon.MutationResult<ChooseAvatarMutation>;
export type ChooseAvatarMutationOptions = ApolloReactCommon.MutationHookOptions<
  ChooseAvatarMutation,
  ChooseAvatarMutationVariables
>;
export const UpdateProfileDocument = gql`
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      id
      email
      fullName
      displayName
      gender
      birthDate
      avatarUrl
      bannerUrl
      onboardingStep
      onboardingState {
        certificateLearner
        currentLevel
        targetCertificateType
        targetScore
        targetDate
        targetLevel
        dailyStudyMinutes
        targetSkills
      }
    }
  }
`;
export type UpdateProfileMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UpdateProfileMutation,
    UpdateProfileMutationVariables
  >,
) => Promise<any>;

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
export function useUpdateProfileMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UpdateProfileMutation,
    UpdateProfileMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UpdateProfileMutation,
    UpdateProfileMutationVariables
  >(UpdateProfileDocument, options);
}
export type UpdateProfileMutationHookResult = ReturnType<
  typeof useUpdateProfileMutation
>;
export type UpdateProfileMutationResult =
  ApolloReactCommon.MutationResult<UpdateProfileMutation>;
export type UpdateProfileMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UpdateProfileMutation,
    UpdateProfileMutationVariables
  >;
export const AdminOverviewDocument = gql`
  query AdminOverview {
    adminOverview {
      content {
        kind
        drafts
        pendingReview
        published
      }
      pendingReviewTotal
      learners
      newLearners
      activeLearners
      cardReviews
      dictationSentences
      quizzesSubmitted
      examsSubmitted
      periodDays
    }
  }
`;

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
export function useAdminOverviewQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AdminOverviewQuery,
    AdminOverviewQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminOverviewQuery,
    AdminOverviewQueryVariables
  >(AdminOverviewDocument, options);
}
export function useAdminOverviewLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminOverviewQuery,
    AdminOverviewQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminOverviewQuery,
    AdminOverviewQueryVariables
  >(AdminOverviewDocument, options);
}
export function useAdminOverviewSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminOverviewQuery,
    AdminOverviewQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminOverviewQuery,
  AdminOverviewQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminOverviewSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminOverviewQuery,
        AdminOverviewQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminOverviewQuery | undefined,
  AdminOverviewQueryVariables
>;
export function useAdminOverviewSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminOverviewQuery,
        AdminOverviewQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminOverviewQuery,
    AdminOverviewQueryVariables
  >(AdminOverviewDocument, options as any);
}
export type AdminOverviewQueryHookResult = ReturnType<
  typeof useAdminOverviewQuery
>;
export type AdminOverviewLazyQueryHookResult = ReturnType<
  typeof useAdminOverviewLazyQuery
>;
export type AdminOverviewSuspenseQueryHookResult = ReturnType<
  typeof useAdminOverviewSuspenseQuery
>;
export type AdminOverviewQueryResult = ApolloReactCommon.QueryResult<
  AdminOverviewQuery,
  AdminOverviewQueryVariables
>;
export const AdminLevelCheckWeightsDocument = gql`
  query AdminLevelCheckWeights {
    levelCheckWeights {
      ...LevelCheckWeightsFields
    }
  }
  ${LevelCheckWeightsFieldsFragmentDoc}
`;

/**
 * __useAdminLevelCheckWeightsQuery__
 *
 * To run a query within a React component, call `useAdminLevelCheckWeightsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminLevelCheckWeightsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminLevelCheckWeightsQuery({
 *   variables: {
 *   },
 * });
 */
export function useAdminLevelCheckWeightsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AdminLevelCheckWeightsQuery,
    AdminLevelCheckWeightsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminLevelCheckWeightsQuery,
    AdminLevelCheckWeightsQueryVariables
  >(AdminLevelCheckWeightsDocument, options);
}
export function useAdminLevelCheckWeightsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminLevelCheckWeightsQuery,
    AdminLevelCheckWeightsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminLevelCheckWeightsQuery,
    AdminLevelCheckWeightsQueryVariables
  >(AdminLevelCheckWeightsDocument, options);
}
export function useAdminLevelCheckWeightsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminLevelCheckWeightsQuery,
    AdminLevelCheckWeightsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminLevelCheckWeightsQuery,
  AdminLevelCheckWeightsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminLevelCheckWeightsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminLevelCheckWeightsQuery,
        AdminLevelCheckWeightsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminLevelCheckWeightsQuery | undefined,
  AdminLevelCheckWeightsQueryVariables
>;
export function useAdminLevelCheckWeightsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminLevelCheckWeightsQuery,
        AdminLevelCheckWeightsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminLevelCheckWeightsQuery,
    AdminLevelCheckWeightsQueryVariables
  >(AdminLevelCheckWeightsDocument, options as any);
}
export type AdminLevelCheckWeightsQueryHookResult = ReturnType<
  typeof useAdminLevelCheckWeightsQuery
>;
export type AdminLevelCheckWeightsLazyQueryHookResult = ReturnType<
  typeof useAdminLevelCheckWeightsLazyQuery
>;
export type AdminLevelCheckWeightsSuspenseQueryHookResult = ReturnType<
  typeof useAdminLevelCheckWeightsSuspenseQuery
>;
export type AdminLevelCheckWeightsQueryResult = ApolloReactCommon.QueryResult<
  AdminLevelCheckWeightsQuery,
  AdminLevelCheckWeightsQueryVariables
>;
export const SetLevelCheckWeightDocument = gql`
  mutation SetLevelCheckWeight($input: LevelCheckWeightInput!) {
    setLevelCheckWeight(input: $input) {
      ...LevelCheckWeightsFields
    }
  }
  ${LevelCheckWeightsFieldsFragmentDoc}
`;
export type SetLevelCheckWeightMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SetLevelCheckWeightMutation,
    SetLevelCheckWeightMutationVariables
  >,
) => Promise<any>;

/**
 * __useSetLevelCheckWeightMutation__
 *
 * To run a mutation, you first call `useSetLevelCheckWeightMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSetLevelCheckWeightMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [setLevelCheckWeightMutation, { data, loading, error }] = useSetLevelCheckWeightMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSetLevelCheckWeightMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SetLevelCheckWeightMutation,
    SetLevelCheckWeightMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SetLevelCheckWeightMutation,
    SetLevelCheckWeightMutationVariables
  >(SetLevelCheckWeightDocument, options);
}
export type SetLevelCheckWeightMutationHookResult = ReturnType<
  typeof useSetLevelCheckWeightMutation
>;
export type SetLevelCheckWeightMutationResult =
  ApolloReactCommon.MutationResult<SetLevelCheckWeightMutation>;
export type SetLevelCheckWeightMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SetLevelCheckWeightMutation,
    SetLevelCheckWeightMutationVariables
  >;
export const TutorConversationDocument = gql`
  query TutorConversation($id: ID!) {
    tutorConversation(id: $id) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;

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
export function useTutorConversationQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TutorConversationQuery,
    TutorConversationQueryVariables
  > &
    (
      | { variables: TutorConversationQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorConversationQuery,
    TutorConversationQueryVariables
  >(TutorConversationDocument, options);
}
export function useTutorConversationLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorConversationQuery,
    TutorConversationQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorConversationQuery,
    TutorConversationQueryVariables
  >(TutorConversationDocument, options);
}
export function useTutorConversationSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorConversationQuery,
    TutorConversationQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorConversationQuery,
  TutorConversationQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorConversationSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorConversationQuery,
        TutorConversationQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorConversationQuery | undefined,
  TutorConversationQueryVariables
>;
export function useTutorConversationSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorConversationQuery,
        TutorConversationQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorConversationQuery,
    TutorConversationQueryVariables
  >(TutorConversationDocument, options as any);
}
export type TutorConversationQueryHookResult = ReturnType<
  typeof useTutorConversationQuery
>;
export type TutorConversationLazyQueryHookResult = ReturnType<
  typeof useTutorConversationLazyQuery
>;
export type TutorConversationSuspenseQueryHookResult = ReturnType<
  typeof useTutorConversationSuspenseQuery
>;
export type TutorConversationQueryResult = ApolloReactCommon.QueryResult<
  TutorConversationQuery,
  TutorConversationQueryVariables
>;
export const SendTutorMessageDocument = gql`
  mutation SendTutorMessage(
    $conversationId: ID
    $message: String!
    $topic: String
    $clientMessageId: ID
    $mode: String
    $personalized: Boolean
    $quizAttemptId: ID
    $quizQuestionId: ID
    $assessmentAttemptId: ID
    $examAttemptId: ID
    $examQuestionId: ID
  ) {
    sendTutorMessage(
      conversationId: $conversationId
      message: $message
      topic: $topic
      clientMessageId: $clientMessageId
      mode: $mode
      personalized: $personalized
      quizAttemptId: $quizAttemptId
      quizQuestionId: $quizQuestionId
      assessmentAttemptId: $assessmentAttemptId
      examAttemptId: $examAttemptId
      examQuestionId: $examQuestionId
    ) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;
export type SendTutorMessageMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SendTutorMessageMutation,
    SendTutorMessageMutationVariables
  >,
) => Promise<any>;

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
 *      assessmentAttemptId: // value for 'assessmentAttemptId'
 *      examAttemptId: // value for 'examAttemptId'
 *      examQuestionId: // value for 'examQuestionId'
 *   },
 * });
 */
export function useSendTutorMessageMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SendTutorMessageMutation,
    SendTutorMessageMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SendTutorMessageMutation,
    SendTutorMessageMutationVariables
  >(SendTutorMessageDocument, options);
}
export type SendTutorMessageMutationHookResult = ReturnType<
  typeof useSendTutorMessageMutation
>;
export type SendTutorMessageMutationResult =
  ApolloReactCommon.MutationResult<SendTutorMessageMutation>;
export type SendTutorMessageMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SendTutorMessageMutation,
    SendTutorMessageMutationVariables
  >;
export const ArchiveTutorConversationDocument = gql`
  mutation ArchiveTutorConversation($id: ID!) {
    archiveTutorConversation(id: $id) {
      ...TutorConversationSummaryFields
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
`;
export type ArchiveTutorConversationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ArchiveTutorConversationMutation,
    ArchiveTutorConversationMutationVariables
  >,
) => Promise<any>;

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
export function useArchiveTutorConversationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ArchiveTutorConversationMutation,
    ArchiveTutorConversationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ArchiveTutorConversationMutation,
    ArchiveTutorConversationMutationVariables
  >(ArchiveTutorConversationDocument, options);
}
export type ArchiveTutorConversationMutationHookResult = ReturnType<
  typeof useArchiveTutorConversationMutation
>;
export type ArchiveTutorConversationMutationResult =
  ApolloReactCommon.MutationResult<ArchiveTutorConversationMutation>;
export type ArchiveTutorConversationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ArchiveTutorConversationMutation,
    ArchiveTutorConversationMutationVariables
  >;
export const ReportTutorMessageDocument = gql`
  mutation ReportTutorMessage(
    $conversationId: ID!
    $messageId: ID!
    $note: String
  ) {
    reportTutorMessage(
      conversationId: $conversationId
      messageId: $messageId
      note: $note
    ) {
      ...TutorMessageFields
    }
  }
  ${TutorMessageFieldsFragmentDoc}
`;
export type ReportTutorMessageMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ReportTutorMessageMutation,
    ReportTutorMessageMutationVariables
  >,
) => Promise<any>;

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
export function useReportTutorMessageMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ReportTutorMessageMutation,
    ReportTutorMessageMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ReportTutorMessageMutation,
    ReportTutorMessageMutationVariables
  >(ReportTutorMessageDocument, options);
}
export type ReportTutorMessageMutationHookResult = ReturnType<
  typeof useReportTutorMessageMutation
>;
export type ReportTutorMessageMutationResult =
  ApolloReactCommon.MutationResult<ReportTutorMessageMutation>;
export type ReportTutorMessageMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ReportTutorMessageMutation,
    ReportTutorMessageMutationVariables
  >;
export const TutorUsageDocument = gql`
  query TutorUsage {
    tutorUsage {
      enabled
      limit
      used
      remaining
      resetsAt
      maxMessageLength
      streaming
      voice
      allowedModes
      supportedContexts
      memorySupported
    }
  }
`;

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
export function useTutorUsageQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    TutorUsageQuery,
    TutorUsageQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<TutorUsageQuery, TutorUsageQueryVariables>(
    TutorUsageDocument,
    options,
  );
}
export function useTutorUsageLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorUsageQuery,
    TutorUsageQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorUsageQuery,
    TutorUsageQueryVariables
  >(TutorUsageDocument, options);
}
export function useTutorUsageSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorUsageQuery,
    TutorUsageQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorUsageQuery,
  TutorUsageQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorUsageSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorUsageQuery,
        TutorUsageQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorUsageQuery | undefined,
  TutorUsageQueryVariables
>;
export function useTutorUsageSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorUsageQuery,
        TutorUsageQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorUsageQuery,
    TutorUsageQueryVariables
  >(TutorUsageDocument, options as any);
}
export type TutorUsageQueryHookResult = ReturnType<typeof useTutorUsageQuery>;
export type TutorUsageLazyQueryHookResult = ReturnType<
  typeof useTutorUsageLazyQuery
>;
export type TutorUsageSuspenseQueryHookResult = ReturnType<
  typeof useTutorUsageSuspenseQuery
>;
export type TutorUsageQueryResult = ApolloReactCommon.QueryResult<
  TutorUsageQuery,
  TutorUsageQueryVariables
>;
export const TutorHistoryDocument = gql`
  query TutorHistory(
    $page: Int
    $size: Int
    $search: String
    $archived: Boolean
  ) {
    tutorHistory(
      page: $page
      size: $size
      search: $search
      archived: $archived
    ) {
      items {
        ...TutorConversationSummaryFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
`;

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
export function useTutorHistoryQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    TutorHistoryQuery,
    TutorHistoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorHistoryQuery,
    TutorHistoryQueryVariables
  >(TutorHistoryDocument, options);
}
export function useTutorHistoryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorHistoryQuery,
    TutorHistoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorHistoryQuery,
    TutorHistoryQueryVariables
  >(TutorHistoryDocument, options);
}
export function useTutorHistorySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorHistoryQuery,
    TutorHistoryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorHistoryQuery,
  TutorHistoryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorHistoryQuery,
        TutorHistoryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorHistoryQuery | undefined,
  TutorHistoryQueryVariables
>;
export function useTutorHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorHistoryQuery,
        TutorHistoryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorHistoryQuery,
    TutorHistoryQueryVariables
  >(TutorHistoryDocument, options as any);
}
export type TutorHistoryQueryHookResult = ReturnType<
  typeof useTutorHistoryQuery
>;
export type TutorHistoryLazyQueryHookResult = ReturnType<
  typeof useTutorHistoryLazyQuery
>;
export type TutorHistorySuspenseQueryHookResult = ReturnType<
  typeof useTutorHistorySuspenseQuery
>;
export type TutorHistoryQueryResult = ApolloReactCommon.QueryResult<
  TutorHistoryQuery,
  TutorHistoryQueryVariables
>;
export const TutorMessagesDocument = gql`
  query TutorMessages($id: ID!, $page: Int, $size: Int) {
    tutorMessages(id: $id, page: $page, size: $size) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
      page
      totalPages
      totalElements
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;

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
export function useTutorMessagesQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TutorMessagesQuery,
    TutorMessagesQueryVariables
  > &
    (
      | { variables: TutorMessagesQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorMessagesQuery,
    TutorMessagesQueryVariables
  >(TutorMessagesDocument, options);
}
export function useTutorMessagesLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorMessagesQuery,
    TutorMessagesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorMessagesQuery,
    TutorMessagesQueryVariables
  >(TutorMessagesDocument, options);
}
export function useTutorMessagesSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorMessagesQuery,
    TutorMessagesQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorMessagesQuery,
  TutorMessagesQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorMessagesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorMessagesQuery,
        TutorMessagesQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorMessagesQuery | undefined,
  TutorMessagesQueryVariables
>;
export function useTutorMessagesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorMessagesQuery,
        TutorMessagesQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorMessagesQuery,
    TutorMessagesQueryVariables
  >(TutorMessagesDocument, options as any);
}
export type TutorMessagesQueryHookResult = ReturnType<
  typeof useTutorMessagesQuery
>;
export type TutorMessagesLazyQueryHookResult = ReturnType<
  typeof useTutorMessagesLazyQuery
>;
export type TutorMessagesSuspenseQueryHookResult = ReturnType<
  typeof useTutorMessagesSuspenseQuery
>;
export type TutorMessagesQueryResult = ApolloReactCommon.QueryResult<
  TutorMessagesQuery,
  TutorMessagesQueryVariables
>;
export const TutorReplyDocument = gql`
  query TutorReply($conversationId: ID!, $messageId: ID!) {
    tutorReply(conversationId: $conversationId, messageId: $messageId) {
      ...TutorMessageFields
    }
  }
  ${TutorMessageFieldsFragmentDoc}
`;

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
export function useTutorReplyQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TutorReplyQuery,
    TutorReplyQueryVariables
  > &
    (
      | { variables: TutorReplyQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<TutorReplyQuery, TutorReplyQueryVariables>(
    TutorReplyDocument,
    options,
  );
}
export function useTutorReplyLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorReplyQuery,
    TutorReplyQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorReplyQuery,
    TutorReplyQueryVariables
  >(TutorReplyDocument, options);
}
export function useTutorReplySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorReplyQuery,
    TutorReplyQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReplyQuery,
  TutorReplyQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReplySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReplyQuery,
        TutorReplyQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReplyQuery | undefined,
  TutorReplyQueryVariables
>;
export function useTutorReplySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReplyQuery,
        TutorReplyQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorReplyQuery,
    TutorReplyQueryVariables
  >(TutorReplyDocument, options as any);
}
export type TutorReplyQueryHookResult = ReturnType<typeof useTutorReplyQuery>;
export type TutorReplyLazyQueryHookResult = ReturnType<
  typeof useTutorReplyLazyQuery
>;
export type TutorReplySuspenseQueryHookResult = ReturnType<
  typeof useTutorReplySuspenseQuery
>;
export type TutorReplyQueryResult = ApolloReactCommon.QueryResult<
  TutorReplyQuery,
  TutorReplyQueryVariables
>;
export const TutorReceiptDocument = gql`
  query TutorReceipt($clientMessageId: ID!) {
    tutorReceipt(clientMessageId: $clientMessageId) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;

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
export function useTutorReceiptQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TutorReceiptQuery,
    TutorReceiptQueryVariables
  > &
    (
      | { variables: TutorReceiptQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorReceiptQuery,
    TutorReceiptQueryVariables
  >(TutorReceiptDocument, options);
}
export function useTutorReceiptLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorReceiptQuery,
    TutorReceiptQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorReceiptQuery,
    TutorReceiptQueryVariables
  >(TutorReceiptDocument, options);
}
export function useTutorReceiptSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorReceiptQuery,
    TutorReceiptQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReceiptQuery,
  TutorReceiptQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReceiptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReceiptQuery,
        TutorReceiptQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReceiptQuery | undefined,
  TutorReceiptQueryVariables
>;
export function useTutorReceiptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReceiptQuery,
        TutorReceiptQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorReceiptQuery,
    TutorReceiptQueryVariables
  >(TutorReceiptDocument, options as any);
}
export type TutorReceiptQueryHookResult = ReturnType<
  typeof useTutorReceiptQuery
>;
export type TutorReceiptLazyQueryHookResult = ReturnType<
  typeof useTutorReceiptLazyQuery
>;
export type TutorReceiptSuspenseQueryHookResult = ReturnType<
  typeof useTutorReceiptSuspenseQuery
>;
export type TutorReceiptQueryResult = ApolloReactCommon.QueryResult<
  TutorReceiptQuery,
  TutorReceiptQueryVariables
>;
export const RetryTutorReplyDocument = gql`
  mutation RetryTutorReply(
    $conversationId: ID!
    $messageId: ID!
    $clientMessageId: ID!
  ) {
    retryTutorReply(
      conversationId: $conversationId
      messageId: $messageId
      clientMessageId: $clientMessageId
    ) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;
export type RetryTutorReplyMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RetryTutorReplyMutation,
    RetryTutorReplyMutationVariables
  >,
) => Promise<any>;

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
export function useRetryTutorReplyMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RetryTutorReplyMutation,
    RetryTutorReplyMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RetryTutorReplyMutation,
    RetryTutorReplyMutationVariables
  >(RetryTutorReplyDocument, options);
}
export type RetryTutorReplyMutationHookResult = ReturnType<
  typeof useRetryTutorReplyMutation
>;
export type RetryTutorReplyMutationResult =
  ApolloReactCommon.MutationResult<RetryTutorReplyMutation>;
export type RetryTutorReplyMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RetryTutorReplyMutation,
    RetryTutorReplyMutationVariables
  >;
export const RegenerateTutorReplyDocument = gql`
  mutation RegenerateTutorReply(
    $conversationId: ID!
    $messageId: ID!
    $clientMessageId: ID!
  ) {
    regenerateTutorReply(
      conversationId: $conversationId
      messageId: $messageId
      clientMessageId: $clientMessageId
    ) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;
export type RegenerateTutorReplyMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RegenerateTutorReplyMutation,
    RegenerateTutorReplyMutationVariables
  >,
) => Promise<any>;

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
export function useRegenerateTutorReplyMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RegenerateTutorReplyMutation,
    RegenerateTutorReplyMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RegenerateTutorReplyMutation,
    RegenerateTutorReplyMutationVariables
  >(RegenerateTutorReplyDocument, options);
}
export type RegenerateTutorReplyMutationHookResult = ReturnType<
  typeof useRegenerateTutorReplyMutation
>;
export type RegenerateTutorReplyMutationResult =
  ApolloReactCommon.MutationResult<RegenerateTutorReplyMutation>;
export type RegenerateTutorReplyMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RegenerateTutorReplyMutation,
    RegenerateTutorReplyMutationVariables
  >;
export const CancelTutorReplyDocument = gql`
  mutation CancelTutorReply($conversationId: ID!, $messageId: ID!) {
    cancelTutorReply(conversationId: $conversationId, messageId: $messageId) {
      ...TutorMessageFields
    }
  }
  ${TutorMessageFieldsFragmentDoc}
`;
export type CancelTutorReplyMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CancelTutorReplyMutation,
    CancelTutorReplyMutationVariables
  >,
) => Promise<any>;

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
export function useCancelTutorReplyMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CancelTutorReplyMutation,
    CancelTutorReplyMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CancelTutorReplyMutation,
    CancelTutorReplyMutationVariables
  >(CancelTutorReplyDocument, options);
}
export type CancelTutorReplyMutationHookResult = ReturnType<
  typeof useCancelTutorReplyMutation
>;
export type CancelTutorReplyMutationResult =
  ApolloReactCommon.MutationResult<CancelTutorReplyMutation>;
export type CancelTutorReplyMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CancelTutorReplyMutation,
    CancelTutorReplyMutationVariables
  >;
export const RestoreTutorConversationDocument = gql`
  mutation RestoreTutorConversation($id: ID!) {
    restoreTutorConversation(id: $id) {
      ...TutorConversationSummaryFields
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
`;
export type RestoreTutorConversationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RestoreTutorConversationMutation,
    RestoreTutorConversationMutationVariables
  >,
) => Promise<any>;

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
export function useRestoreTutorConversationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RestoreTutorConversationMutation,
    RestoreTutorConversationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RestoreTutorConversationMutation,
    RestoreTutorConversationMutationVariables
  >(RestoreTutorConversationDocument, options);
}
export type RestoreTutorConversationMutationHookResult = ReturnType<
  typeof useRestoreTutorConversationMutation
>;
export type RestoreTutorConversationMutationResult =
  ApolloReactCommon.MutationResult<RestoreTutorConversationMutation>;
export type RestoreTutorConversationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RestoreTutorConversationMutation,
    RestoreTutorConversationMutationVariables
  >;
export const RenameTutorConversationDocument = gql`
  mutation RenameTutorConversation($id: ID!, $title: String!) {
    renameTutorConversation(id: $id, title: $title) {
      ...TutorConversationSummaryFields
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
`;
export type RenameTutorConversationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RenameTutorConversationMutation,
    RenameTutorConversationMutationVariables
  >,
) => Promise<any>;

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
export function useRenameTutorConversationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RenameTutorConversationMutation,
    RenameTutorConversationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RenameTutorConversationMutation,
    RenameTutorConversationMutationVariables
  >(RenameTutorConversationDocument, options);
}
export type RenameTutorConversationMutationHookResult = ReturnType<
  typeof useRenameTutorConversationMutation
>;
export type RenameTutorConversationMutationResult =
  ApolloReactCommon.MutationResult<RenameTutorConversationMutation>;
export type RenameTutorConversationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RenameTutorConversationMutation,
    RenameTutorConversationMutationVariables
  >;
export const TutorResourcesDocument = gql`
  query TutorResources($status: String, $page: Int) {
    tutorResources(status: $status, page: $page) {
      items {
        ...TutorResourceFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${TutorResourceFieldsFragmentDoc}
`;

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
export function useTutorResourcesQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    TutorResourcesQuery,
    TutorResourcesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorResourcesQuery,
    TutorResourcesQueryVariables
  >(TutorResourcesDocument, options);
}
export function useTutorResourcesLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorResourcesQuery,
    TutorResourcesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorResourcesQuery,
    TutorResourcesQueryVariables
  >(TutorResourcesDocument, options);
}
export function useTutorResourcesSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorResourcesQuery,
    TutorResourcesQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorResourcesQuery,
  TutorResourcesQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorResourcesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorResourcesQuery,
        TutorResourcesQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorResourcesQuery | undefined,
  TutorResourcesQueryVariables
>;
export function useTutorResourcesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorResourcesQuery,
        TutorResourcesQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorResourcesQuery,
    TutorResourcesQueryVariables
  >(TutorResourcesDocument, options as any);
}
export type TutorResourcesQueryHookResult = ReturnType<
  typeof useTutorResourcesQuery
>;
export type TutorResourcesLazyQueryHookResult = ReturnType<
  typeof useTutorResourcesLazyQuery
>;
export type TutorResourcesSuspenseQueryHookResult = ReturnType<
  typeof useTutorResourcesSuspenseQuery
>;
export type TutorResourcesQueryResult = ApolloReactCommon.QueryResult<
  TutorResourcesQuery,
  TutorResourcesQueryVariables
>;
export const TutorResourceDocument = gql`
  query TutorResource($id: ID!) {
    tutorResource(id: $id) {
      ...TutorResourceFields
    }
  }
  ${TutorResourceFieldsFragmentDoc}
`;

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
export function useTutorResourceQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TutorResourceQuery,
    TutorResourceQueryVariables
  > &
    (
      | { variables: TutorResourceQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorResourceQuery,
    TutorResourceQueryVariables
  >(TutorResourceDocument, options);
}
export function useTutorResourceLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorResourceQuery,
    TutorResourceQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorResourceQuery,
    TutorResourceQueryVariables
  >(TutorResourceDocument, options);
}
export function useTutorResourceSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorResourceQuery,
    TutorResourceQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorResourceQuery,
  TutorResourceQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorResourceSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorResourceQuery,
        TutorResourceQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorResourceQuery | undefined,
  TutorResourceQueryVariables
>;
export function useTutorResourceSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorResourceQuery,
        TutorResourceQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorResourceQuery,
    TutorResourceQueryVariables
  >(TutorResourceDocument, options as any);
}
export type TutorResourceQueryHookResult = ReturnType<
  typeof useTutorResourceQuery
>;
export type TutorResourceLazyQueryHookResult = ReturnType<
  typeof useTutorResourceLazyQuery
>;
export type TutorResourceSuspenseQueryHookResult = ReturnType<
  typeof useTutorResourceSuspenseQuery
>;
export type TutorResourceQueryResult = ApolloReactCommon.QueryResult<
  TutorResourceQuery,
  TutorResourceQueryVariables
>;
export const TutorReportsDocument = gql`
  query TutorReports($status: String, $page: Int) {
    tutorReports(status: $status, page: $page) {
      items {
        ...TutorReportFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${TutorReportFieldsFragmentDoc}
`;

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
export function useTutorReportsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    TutorReportsQuery,
    TutorReportsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorReportsQuery,
    TutorReportsQueryVariables
  >(TutorReportsDocument, options);
}
export function useTutorReportsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorReportsQuery,
    TutorReportsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorReportsQuery,
    TutorReportsQueryVariables
  >(TutorReportsDocument, options);
}
export function useTutorReportsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorReportsQuery,
    TutorReportsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReportsQuery,
  TutorReportsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReportsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReportsQuery,
        TutorReportsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReportsQuery | undefined,
  TutorReportsQueryVariables
>;
export function useTutorReportsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReportsQuery,
        TutorReportsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorReportsQuery,
    TutorReportsQueryVariables
  >(TutorReportsDocument, options as any);
}
export type TutorReportsQueryHookResult = ReturnType<
  typeof useTutorReportsQuery
>;
export type TutorReportsLazyQueryHookResult = ReturnType<
  typeof useTutorReportsLazyQuery
>;
export type TutorReportsSuspenseQueryHookResult = ReturnType<
  typeof useTutorReportsSuspenseQuery
>;
export type TutorReportsQueryResult = ApolloReactCommon.QueryResult<
  TutorReportsQuery,
  TutorReportsQueryVariables
>;
export const TutorReportDocument = gql`
  query TutorReport($id: ID!) {
    tutorReport(id: $id) {
      ...TutorReportFields
    }
  }
  ${TutorReportFieldsFragmentDoc}
`;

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
export function useTutorReportQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TutorReportQuery,
    TutorReportQueryVariables
  > &
    (
      | { variables: TutorReportQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<TutorReportQuery, TutorReportQueryVariables>(
    TutorReportDocument,
    options,
  );
}
export function useTutorReportLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorReportQuery,
    TutorReportQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorReportQuery,
    TutorReportQueryVariables
  >(TutorReportDocument, options);
}
export function useTutorReportSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorReportQuery,
    TutorReportQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReportQuery,
  TutorReportQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReportSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReportQuery,
        TutorReportQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReportQuery | undefined,
  TutorReportQueryVariables
>;
export function useTutorReportSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReportQuery,
        TutorReportQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorReportQuery,
    TutorReportQueryVariables
  >(TutorReportDocument, options as any);
}
export type TutorReportQueryHookResult = ReturnType<typeof useTutorReportQuery>;
export type TutorReportLazyQueryHookResult = ReturnType<
  typeof useTutorReportLazyQuery
>;
export type TutorReportSuspenseQueryHookResult = ReturnType<
  typeof useTutorReportSuspenseQuery
>;
export type TutorReportQueryResult = ApolloReactCommon.QueryResult<
  TutorReportQuery,
  TutorReportQueryVariables
>;
export const TutorStaffMembersDocument = gql`
  query TutorStaffMembers {
    tutorStaffMembers {
      id
      displayName
    }
  }
`;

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
export function useTutorStaffMembersQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    TutorStaffMembersQuery,
    TutorStaffMembersQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorStaffMembersQuery,
    TutorStaffMembersQueryVariables
  >(TutorStaffMembersDocument, options);
}
export function useTutorStaffMembersLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorStaffMembersQuery,
    TutorStaffMembersQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorStaffMembersQuery,
    TutorStaffMembersQueryVariables
  >(TutorStaffMembersDocument, options);
}
export function useTutorStaffMembersSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorStaffMembersQuery,
    TutorStaffMembersQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorStaffMembersQuery,
  TutorStaffMembersQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorStaffMembersSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorStaffMembersQuery,
        TutorStaffMembersQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorStaffMembersQuery | undefined,
  TutorStaffMembersQueryVariables
>;
export function useTutorStaffMembersSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorStaffMembersQuery,
        TutorStaffMembersQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorStaffMembersQuery,
    TutorStaffMembersQueryVariables
  >(TutorStaffMembersDocument, options as any);
}
export type TutorStaffMembersQueryHookResult = ReturnType<
  typeof useTutorStaffMembersQuery
>;
export type TutorStaffMembersLazyQueryHookResult = ReturnType<
  typeof useTutorStaffMembersLazyQuery
>;
export type TutorStaffMembersSuspenseQueryHookResult = ReturnType<
  typeof useTutorStaffMembersSuspenseQuery
>;
export type TutorStaffMembersQueryResult = ApolloReactCommon.QueryResult<
  TutorStaffMembersQuery,
  TutorStaffMembersQueryVariables
>;
export const CreateTutorResourceDocument = gql`
  mutation CreateTutorResource($input: TutorResourceInput!) {
    createTutorResource(input: $input) {
      ...TutorResourceFields
    }
  }
  ${TutorResourceFieldsFragmentDoc}
`;
export type CreateTutorResourceMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CreateTutorResourceMutation,
    CreateTutorResourceMutationVariables
  >,
) => Promise<any>;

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
export function useCreateTutorResourceMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CreateTutorResourceMutation,
    CreateTutorResourceMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CreateTutorResourceMutation,
    CreateTutorResourceMutationVariables
  >(CreateTutorResourceDocument, options);
}
export type CreateTutorResourceMutationHookResult = ReturnType<
  typeof useCreateTutorResourceMutation
>;
export type CreateTutorResourceMutationResult =
  ApolloReactCommon.MutationResult<CreateTutorResourceMutation>;
export type CreateTutorResourceMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CreateTutorResourceMutation,
    CreateTutorResourceMutationVariables
  >;
export const UpdateTutorResourceDocument = gql`
  mutation UpdateTutorResource($id: ID!, $input: TutorResourceInput!) {
    updateTutorResource(id: $id, input: $input) {
      ...TutorResourceFields
    }
  }
  ${TutorResourceFieldsFragmentDoc}
`;
export type UpdateTutorResourceMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UpdateTutorResourceMutation,
    UpdateTutorResourceMutationVariables
  >,
) => Promise<any>;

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
export function useUpdateTutorResourceMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UpdateTutorResourceMutation,
    UpdateTutorResourceMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UpdateTutorResourceMutation,
    UpdateTutorResourceMutationVariables
  >(UpdateTutorResourceDocument, options);
}
export type UpdateTutorResourceMutationHookResult = ReturnType<
  typeof useUpdateTutorResourceMutation
>;
export type UpdateTutorResourceMutationResult =
  ApolloReactCommon.MutationResult<UpdateTutorResourceMutation>;
export type UpdateTutorResourceMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UpdateTutorResourceMutation,
    UpdateTutorResourceMutationVariables
  >;
export const ReviewTutorResourceDocument = gql`
  mutation ReviewTutorResource($id: ID!, $input: TutorReviewInput!) {
    reviewTutorResource(id: $id, input: $input) {
      ...TutorResourceFields
    }
  }
  ${TutorResourceFieldsFragmentDoc}
`;
export type ReviewTutorResourceMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ReviewTutorResourceMutation,
    ReviewTutorResourceMutationVariables
  >,
) => Promise<any>;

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
export function useReviewTutorResourceMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ReviewTutorResourceMutation,
    ReviewTutorResourceMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ReviewTutorResourceMutation,
    ReviewTutorResourceMutationVariables
  >(ReviewTutorResourceDocument, options);
}
export type ReviewTutorResourceMutationHookResult = ReturnType<
  typeof useReviewTutorResourceMutation
>;
export type ReviewTutorResourceMutationResult =
  ApolloReactCommon.MutationResult<ReviewTutorResourceMutation>;
export type ReviewTutorResourceMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ReviewTutorResourceMutation,
    ReviewTutorResourceMutationVariables
  >;
export const ReviewTutorReportDocument = gql`
  mutation ReviewTutorReport($id: ID!, $input: TutorReviewInput!) {
    reviewTutorReport(id: $id, input: $input) {
      ...TutorReportFields
    }
  }
  ${TutorReportFieldsFragmentDoc}
`;
export type ReviewTutorReportMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ReviewTutorReportMutation,
    ReviewTutorReportMutationVariables
  >,
) => Promise<any>;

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
export function useReviewTutorReportMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ReviewTutorReportMutation,
    ReviewTutorReportMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ReviewTutorReportMutation,
    ReviewTutorReportMutationVariables
  >(ReviewTutorReportDocument, options);
}
export type ReviewTutorReportMutationHookResult = ReturnType<
  typeof useReviewTutorReportMutation
>;
export type ReviewTutorReportMutationResult =
  ApolloReactCommon.MutationResult<ReviewTutorReportMutation>;
export type ReviewTutorReportMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ReviewTutorReportMutation,
    ReviewTutorReportMutationVariables
  >;
export const TutorOperationsDocument = gql`
  query TutorOperations {
    tutorOperations {
      pending
      running
      completedToday
      failedToday
      oldestPendingAt
      scope
      metrics {
        samples
        queueP95Ms
        completionP95Ms
        knownInputTokens
        knownOutputTokens
        unknownUsageJobs
        failures {
          code
          count
        }
      }
    }
  }
`;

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
export function useTutorOperationsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    TutorOperationsQuery,
    TutorOperationsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorOperationsQuery,
    TutorOperationsQueryVariables
  >(TutorOperationsDocument, options);
}
export function useTutorOperationsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorOperationsQuery,
    TutorOperationsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorOperationsQuery,
    TutorOperationsQueryVariables
  >(TutorOperationsDocument, options);
}
export function useTutorOperationsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorOperationsQuery,
    TutorOperationsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorOperationsQuery,
  TutorOperationsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorOperationsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorOperationsQuery,
        TutorOperationsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorOperationsQuery | undefined,
  TutorOperationsQueryVariables
>;
export function useTutorOperationsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorOperationsQuery,
        TutorOperationsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorOperationsQuery,
    TutorOperationsQueryVariables
  >(TutorOperationsDocument, options as any);
}
export type TutorOperationsQueryHookResult = ReturnType<
  typeof useTutorOperationsQuery
>;
export type TutorOperationsLazyQueryHookResult = ReturnType<
  typeof useTutorOperationsLazyQuery
>;
export type TutorOperationsSuspenseQueryHookResult = ReturnType<
  typeof useTutorOperationsSuspenseQuery
>;
export type TutorOperationsQueryResult = ApolloReactCommon.QueryResult<
  TutorOperationsQuery,
  TutorOperationsQueryVariables
>;
export const TutorReplyHistoryDocument = gql`
  query TutorReplyHistory($conversationId: ID!, $messageId: ID!) {
    tutorReplyHistory(conversationId: $conversationId, messageId: $messageId) {
      currentRevision
      canSelect
      items {
        revision
        status
        content
        model
        correction
      }
    }
  }
`;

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
export function useTutorReplyHistoryQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TutorReplyHistoryQuery,
    TutorReplyHistoryQueryVariables
  > &
    (
      | { variables: TutorReplyHistoryQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TutorReplyHistoryQuery,
    TutorReplyHistoryQueryVariables
  >(TutorReplyHistoryDocument, options);
}
export function useTutorReplyHistoryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorReplyHistoryQuery,
    TutorReplyHistoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorReplyHistoryQuery,
    TutorReplyHistoryQueryVariables
  >(TutorReplyHistoryDocument, options);
}
export function useTutorReplyHistorySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorReplyHistoryQuery,
    TutorReplyHistoryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReplyHistoryQuery,
  TutorReplyHistoryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorReplyHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReplyHistoryQuery,
        TutorReplyHistoryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorReplyHistoryQuery | undefined,
  TutorReplyHistoryQueryVariables
>;
export function useTutorReplyHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorReplyHistoryQuery,
        TutorReplyHistoryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorReplyHistoryQuery,
    TutorReplyHistoryQueryVariables
  >(TutorReplyHistoryDocument, options as any);
}
export type TutorReplyHistoryQueryHookResult = ReturnType<
  typeof useTutorReplyHistoryQuery
>;
export type TutorReplyHistoryLazyQueryHookResult = ReturnType<
  typeof useTutorReplyHistoryLazyQuery
>;
export type TutorReplyHistorySuspenseQueryHookResult = ReturnType<
  typeof useTutorReplyHistorySuspenseQuery
>;
export type TutorReplyHistoryQueryResult = ApolloReactCommon.QueryResult<
  TutorReplyHistoryQuery,
  TutorReplyHistoryQueryVariables
>;
export const SelectTutorReplyDocument = gql`
  mutation SelectTutorReply(
    $conversationId: ID!
    $messageId: ID!
    $revision: Int!
    $clientMessageId: ID!
  ) {
    selectTutorReply(
      conversationId: $conversationId
      messageId: $messageId
      revision: $revision
      clientMessageId: $clientMessageId
    ) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;
export type SelectTutorReplyMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SelectTutorReplyMutation,
    SelectTutorReplyMutationVariables
  >,
) => Promise<any>;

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
export function useSelectTutorReplyMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SelectTutorReplyMutation,
    SelectTutorReplyMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SelectTutorReplyMutation,
    SelectTutorReplyMutationVariables
  >(SelectTutorReplyDocument, options);
}
export type SelectTutorReplyMutationHookResult = ReturnType<
  typeof useSelectTutorReplyMutation
>;
export type SelectTutorReplyMutationResult =
  ApolloReactCommon.MutationResult<SelectTutorReplyMutation>;
export type SelectTutorReplyMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SelectTutorReplyMutation,
    SelectTutorReplyMutationVariables
  >;
export const BranchTutorConversationDocument = gql`
  mutation BranchTutorConversation(
    $conversationId: ID!
    $messageId: ID!
    $message: String!
    $clientMessageId: ID!
    $personalized: Boolean
  ) {
    branchTutorConversation(
      conversationId: $conversationId
      messageId: $messageId
      message: $message
      clientMessageId: $clientMessageId
      personalized: $personalized
    ) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;
export type BranchTutorConversationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    BranchTutorConversationMutation,
    BranchTutorConversationMutationVariables
  >,
) => Promise<any>;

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
export function useBranchTutorConversationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    BranchTutorConversationMutation,
    BranchTutorConversationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    BranchTutorConversationMutation,
    BranchTutorConversationMutationVariables
  >(BranchTutorConversationDocument, options);
}
export type BranchTutorConversationMutationHookResult = ReturnType<
  typeof useBranchTutorConversationMutation
>;
export type BranchTutorConversationMutationResult =
  ApolloReactCommon.MutationResult<BranchTutorConversationMutation>;
export type BranchTutorConversationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    BranchTutorConversationMutation,
    BranchTutorConversationMutationVariables
  >;
export const TutorPolicyDocument = gql`
  query TutorPolicy {
    tutorPolicy {
      accepting
      allowedModes
      version
      environmentEnabled
      model
      dailyLimit
      streamingEnabled
      voiceEnabled
    }
  }
`;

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
export function useTutorPolicyQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    TutorPolicyQuery,
    TutorPolicyQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<TutorPolicyQuery, TutorPolicyQueryVariables>(
    TutorPolicyDocument,
    options,
  );
}
export function useTutorPolicyLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorPolicyQuery,
    TutorPolicyQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorPolicyQuery,
    TutorPolicyQueryVariables
  >(TutorPolicyDocument, options);
}
export function useTutorPolicySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorPolicyQuery,
    TutorPolicyQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorPolicyQuery,
  TutorPolicyQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorPolicySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorPolicyQuery,
        TutorPolicyQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorPolicyQuery | undefined,
  TutorPolicyQueryVariables
>;
export function useTutorPolicySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorPolicyQuery,
        TutorPolicyQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorPolicyQuery,
    TutorPolicyQueryVariables
  >(TutorPolicyDocument, options as any);
}
export type TutorPolicyQueryHookResult = ReturnType<typeof useTutorPolicyQuery>;
export type TutorPolicyLazyQueryHookResult = ReturnType<
  typeof useTutorPolicyLazyQuery
>;
export type TutorPolicySuspenseQueryHookResult = ReturnType<
  typeof useTutorPolicySuspenseQuery
>;
export type TutorPolicyQueryResult = ApolloReactCommon.QueryResult<
  TutorPolicyQuery,
  TutorPolicyQueryVariables
>;
export const UpdateTutorPolicyDocument = gql`
  mutation UpdateTutorPolicy($input: TutorPolicyInput!) {
    updateTutorPolicy(input: $input) {
      accepting
      allowedModes
      version
      environmentEnabled
      model
      dailyLimit
      streamingEnabled
      voiceEnabled
    }
  }
`;
export type UpdateTutorPolicyMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UpdateTutorPolicyMutation,
    UpdateTutorPolicyMutationVariables
  >,
) => Promise<any>;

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
export function useUpdateTutorPolicyMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UpdateTutorPolicyMutation,
    UpdateTutorPolicyMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UpdateTutorPolicyMutation,
    UpdateTutorPolicyMutationVariables
  >(UpdateTutorPolicyDocument, options);
}
export type UpdateTutorPolicyMutationHookResult = ReturnType<
  typeof useUpdateTutorPolicyMutation
>;
export type UpdateTutorPolicyMutationResult =
  ApolloReactCommon.MutationResult<UpdateTutorPolicyMutation>;
export type UpdateTutorPolicyMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UpdateTutorPolicyMutation,
    UpdateTutorPolicyMutationVariables
  >;
export const TutorMemoryDocument = gql`
  query TutorMemory($conversationId: ID!) {
    tutorMemory(conversationId: $conversationId) {
      enabled
      content
      throughOrder
      remainingMessages
      pendingMessageId
      batchSize
    }
  }
`;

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
export function useTutorMemoryQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TutorMemoryQuery,
    TutorMemoryQueryVariables
  > &
    (
      | { variables: TutorMemoryQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<TutorMemoryQuery, TutorMemoryQueryVariables>(
    TutorMemoryDocument,
    options,
  );
}
export function useTutorMemoryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TutorMemoryQuery,
    TutorMemoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TutorMemoryQuery,
    TutorMemoryQueryVariables
  >(TutorMemoryDocument, options);
}
export function useTutorMemorySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TutorMemoryQuery,
    TutorMemoryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorMemoryQuery,
  TutorMemoryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTutorMemorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorMemoryQuery,
        TutorMemoryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TutorMemoryQuery | undefined,
  TutorMemoryQueryVariables
>;
export function useTutorMemorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TutorMemoryQuery,
        TutorMemoryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TutorMemoryQuery,
    TutorMemoryQueryVariables
  >(TutorMemoryDocument, options as any);
}
export type TutorMemoryQueryHookResult = ReturnType<typeof useTutorMemoryQuery>;
export type TutorMemoryLazyQueryHookResult = ReturnType<
  typeof useTutorMemoryLazyQuery
>;
export type TutorMemorySuspenseQueryHookResult = ReturnType<
  typeof useTutorMemorySuspenseQuery
>;
export type TutorMemoryQueryResult = ApolloReactCommon.QueryResult<
  TutorMemoryQuery,
  TutorMemoryQueryVariables
>;
export const SummarizeTutorConversationDocument = gql`
  mutation SummarizeTutorConversation(
    $conversationId: ID!
    $clientMessageId: ID!
  ) {
    summarizeTutorConversation(
      conversationId: $conversationId
      clientMessageId: $clientMessageId
    ) {
      conversation {
        ...TutorConversationSummaryFields
      }
      messages {
        ...TutorMessageFields
      }
    }
  }
  ${TutorConversationSummaryFieldsFragmentDoc}
  ${TutorMessageFieldsFragmentDoc}
`;
export type SummarizeTutorConversationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SummarizeTutorConversationMutation,
    SummarizeTutorConversationMutationVariables
  >,
) => Promise<any>;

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
export function useSummarizeTutorConversationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SummarizeTutorConversationMutation,
    SummarizeTutorConversationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SummarizeTutorConversationMutation,
    SummarizeTutorConversationMutationVariables
  >(SummarizeTutorConversationDocument, options);
}
export type SummarizeTutorConversationMutationHookResult = ReturnType<
  typeof useSummarizeTutorConversationMutation
>;
export type SummarizeTutorConversationMutationResult =
  ApolloReactCommon.MutationResult<SummarizeTutorConversationMutation>;
export type SummarizeTutorConversationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SummarizeTutorConversationMutation,
    SummarizeTutorConversationMutationVariables
  >;
export const ClearTutorMemoryDocument = gql`
  mutation ClearTutorMemory($conversationId: ID!) {
    clearTutorMemory(conversationId: $conversationId)
  }
`;
export type ClearTutorMemoryMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ClearTutorMemoryMutation,
    ClearTutorMemoryMutationVariables
  >,
) => Promise<any>;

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
export function useClearTutorMemoryMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ClearTutorMemoryMutation,
    ClearTutorMemoryMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ClearTutorMemoryMutation,
    ClearTutorMemoryMutationVariables
  >(ClearTutorMemoryDocument, options);
}
export type ClearTutorMemoryMutationHookResult = ReturnType<
  typeof useClearTutorMemoryMutation
>;
export type ClearTutorMemoryMutationResult =
  ApolloReactCommon.MutationResult<ClearTutorMemoryMutation>;
export type ClearTutorMemoryMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ClearTutorMemoryMutation,
    ClearTutorMemoryMutationVariables
  >;
export const AssessmentWorkloadDocument = gql`
  query AssessmentWorkload {
    assessmentWorkload {
      drafts
      rejected
      pendingReview
      published
      needsReview
      failed
      completed
    }
  }
`;

/**
 * __useAssessmentWorkloadQuery__
 *
 * To run a query within a React component, call `useAssessmentWorkloadQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentWorkloadQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentWorkloadQuery({
 *   variables: {
 *   },
 * });
 */
export function useAssessmentWorkloadQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AssessmentWorkloadQuery,
    AssessmentWorkloadQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentWorkloadQuery,
    AssessmentWorkloadQueryVariables
  >(AssessmentWorkloadDocument, options);
}
export function useAssessmentWorkloadLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentWorkloadQuery,
    AssessmentWorkloadQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentWorkloadQuery,
    AssessmentWorkloadQueryVariables
  >(AssessmentWorkloadDocument, options);
}
export function useAssessmentWorkloadSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentWorkloadQuery,
    AssessmentWorkloadQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentWorkloadQuery,
  AssessmentWorkloadQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentWorkloadSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentWorkloadQuery,
        AssessmentWorkloadQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentWorkloadQuery | undefined,
  AssessmentWorkloadQueryVariables
>;
export function useAssessmentWorkloadSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentWorkloadQuery,
        AssessmentWorkloadQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentWorkloadQuery,
    AssessmentWorkloadQueryVariables
  >(AssessmentWorkloadDocument, options as any);
}
export type AssessmentWorkloadQueryHookResult = ReturnType<
  typeof useAssessmentWorkloadQuery
>;
export type AssessmentWorkloadLazyQueryHookResult = ReturnType<
  typeof useAssessmentWorkloadLazyQuery
>;
export type AssessmentWorkloadSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentWorkloadSuspenseQuery
>;
export type AssessmentWorkloadQueryResult = ApolloReactCommon.QueryResult<
  AssessmentWorkloadQuery,
  AssessmentWorkloadQueryVariables
>;
export const AssessmentAuthoringTaskDetailDocument = gql`
  query AssessmentAuthoringTaskDetail($id: ID!) {
    authoringAssessmentTask(id: $id) {
      ...AssessmentTaskFields
    }
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;

/**
 * __useAssessmentAuthoringTaskDetailQuery__
 *
 * To run a query within a React component, call `useAssessmentAuthoringTaskDetailQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentAuthoringTaskDetailQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentAuthoringTaskDetailQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentAuthoringTaskDetailQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AssessmentAuthoringTaskDetailQuery,
    AssessmentAuthoringTaskDetailQueryVariables
  > &
    (
      | {
          variables: AssessmentAuthoringTaskDetailQueryVariables;
          skip?: boolean;
        }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentAuthoringTaskDetailQuery,
    AssessmentAuthoringTaskDetailQueryVariables
  >(AssessmentAuthoringTaskDetailDocument, options);
}
export function useAssessmentAuthoringTaskDetailLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentAuthoringTaskDetailQuery,
    AssessmentAuthoringTaskDetailQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentAuthoringTaskDetailQuery,
    AssessmentAuthoringTaskDetailQueryVariables
  >(AssessmentAuthoringTaskDetailDocument, options);
}
export function useAssessmentAuthoringTaskDetailSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentAuthoringTaskDetailQuery,
    AssessmentAuthoringTaskDetailQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentAuthoringTaskDetailQuery,
  AssessmentAuthoringTaskDetailQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentAuthoringTaskDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentAuthoringTaskDetailQuery,
        AssessmentAuthoringTaskDetailQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentAuthoringTaskDetailQuery | undefined,
  AssessmentAuthoringTaskDetailQueryVariables
>;
export function useAssessmentAuthoringTaskDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentAuthoringTaskDetailQuery,
        AssessmentAuthoringTaskDetailQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentAuthoringTaskDetailQuery,
    AssessmentAuthoringTaskDetailQueryVariables
  >(AssessmentAuthoringTaskDetailDocument, options as any);
}
export type AssessmentAuthoringTaskDetailQueryHookResult = ReturnType<
  typeof useAssessmentAuthoringTaskDetailQuery
>;
export type AssessmentAuthoringTaskDetailLazyQueryHookResult = ReturnType<
  typeof useAssessmentAuthoringTaskDetailLazyQuery
>;
export type AssessmentAuthoringTaskDetailSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentAuthoringTaskDetailSuspenseQuery
>;
export type AssessmentAuthoringTaskDetailQueryResult =
  ApolloReactCommon.QueryResult<
    AssessmentAuthoringTaskDetailQuery,
    AssessmentAuthoringTaskDetailQueryVariables
  >;
export const AssessmentReviewsDocument = gql`
  query AssessmentReviews($id: ID!) {
    assessmentReviews(id: $id) {
      id
      reviewerId
      reviewerName
      previousReport
      report
      note
      createdAt
    }
  }
`;

/**
 * __useAssessmentReviewsQuery__
 *
 * To run a query within a React component, call `useAssessmentReviewsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentReviewsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentReviewsQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentReviewsQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AssessmentReviewsQuery,
    AssessmentReviewsQueryVariables
  > &
    (
      | { variables: AssessmentReviewsQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentReviewsQuery,
    AssessmentReviewsQueryVariables
  >(AssessmentReviewsDocument, options);
}
export function useAssessmentReviewsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentReviewsQuery,
    AssessmentReviewsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentReviewsQuery,
    AssessmentReviewsQueryVariables
  >(AssessmentReviewsDocument, options);
}
export function useAssessmentReviewsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentReviewsQuery,
    AssessmentReviewsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentReviewsQuery,
  AssessmentReviewsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentReviewsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentReviewsQuery,
        AssessmentReviewsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentReviewsQuery | undefined,
  AssessmentReviewsQueryVariables
>;
export function useAssessmentReviewsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentReviewsQuery,
        AssessmentReviewsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentReviewsQuery,
    AssessmentReviewsQueryVariables
  >(AssessmentReviewsDocument, options as any);
}
export type AssessmentReviewsQueryHookResult = ReturnType<
  typeof useAssessmentReviewsQuery
>;
export type AssessmentReviewsLazyQueryHookResult = ReturnType<
  typeof useAssessmentReviewsLazyQuery
>;
export type AssessmentReviewsSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentReviewsSuspenseQuery
>;
export type AssessmentReviewsQueryResult = ApolloReactCommon.QueryResult<
  AssessmentReviewsQuery,
  AssessmentReviewsQueryVariables
>;
export const AssessmentCatalogDocument = gql`
  query AssessmentCatalog($skill: AssessmentSkill, $page: Int) {
    assessmentCapabilities {
      automaticWriting
      automaticSpeaking
      humanReview
    }
    assessmentTasks(skill: $skill, page: $page) {
      items {
        ...AssessmentTaskFields
      }
      page
      totalPages
      totalItems
    }
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;

/**
 * __useAssessmentCatalogQuery__
 *
 * To run a query within a React component, call `useAssessmentCatalogQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentCatalogQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentCatalogQuery({
 *   variables: {
 *      skill: // value for 'skill'
 *      page: // value for 'page'
 *   },
 * });
 */
export function useAssessmentCatalogQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AssessmentCatalogQuery,
    AssessmentCatalogQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentCatalogQuery,
    AssessmentCatalogQueryVariables
  >(AssessmentCatalogDocument, options);
}
export function useAssessmentCatalogLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentCatalogQuery,
    AssessmentCatalogQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentCatalogQuery,
    AssessmentCatalogQueryVariables
  >(AssessmentCatalogDocument, options);
}
export function useAssessmentCatalogSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentCatalogQuery,
    AssessmentCatalogQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentCatalogQuery,
  AssessmentCatalogQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentCatalogSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentCatalogQuery,
        AssessmentCatalogQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentCatalogQuery | undefined,
  AssessmentCatalogQueryVariables
>;
export function useAssessmentCatalogSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentCatalogQuery,
        AssessmentCatalogQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentCatalogQuery,
    AssessmentCatalogQueryVariables
  >(AssessmentCatalogDocument, options as any);
}
export type AssessmentCatalogQueryHookResult = ReturnType<
  typeof useAssessmentCatalogQuery
>;
export type AssessmentCatalogLazyQueryHookResult = ReturnType<
  typeof useAssessmentCatalogLazyQuery
>;
export type AssessmentCatalogSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentCatalogSuspenseQuery
>;
export type AssessmentCatalogQueryResult = ApolloReactCommon.QueryResult<
  AssessmentCatalogQuery,
  AssessmentCatalogQueryVariables
>;
export const AssessmentTaskDetailDocument = gql`
  query AssessmentTaskDetail($id: ID!) {
    assessmentTask(id: $id) {
      ...AssessmentTaskFields
    }
    assessmentCapabilities {
      automaticWriting
      automaticSpeaking
      humanReview
    }
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;

/**
 * __useAssessmentTaskDetailQuery__
 *
 * To run a query within a React component, call `useAssessmentTaskDetailQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentTaskDetailQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentTaskDetailQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentTaskDetailQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AssessmentTaskDetailQuery,
    AssessmentTaskDetailQueryVariables
  > &
    (
      | { variables: AssessmentTaskDetailQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentTaskDetailQuery,
    AssessmentTaskDetailQueryVariables
  >(AssessmentTaskDetailDocument, options);
}
export function useAssessmentTaskDetailLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentTaskDetailQuery,
    AssessmentTaskDetailQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentTaskDetailQuery,
    AssessmentTaskDetailQueryVariables
  >(AssessmentTaskDetailDocument, options);
}
export function useAssessmentTaskDetailSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentTaskDetailQuery,
    AssessmentTaskDetailQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentTaskDetailQuery,
  AssessmentTaskDetailQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentTaskDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentTaskDetailQuery,
        AssessmentTaskDetailQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentTaskDetailQuery | undefined,
  AssessmentTaskDetailQueryVariables
>;
export function useAssessmentTaskDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentTaskDetailQuery,
        AssessmentTaskDetailQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentTaskDetailQuery,
    AssessmentTaskDetailQueryVariables
  >(AssessmentTaskDetailDocument, options as any);
}
export type AssessmentTaskDetailQueryHookResult = ReturnType<
  typeof useAssessmentTaskDetailQuery
>;
export type AssessmentTaskDetailLazyQueryHookResult = ReturnType<
  typeof useAssessmentTaskDetailLazyQuery
>;
export type AssessmentTaskDetailSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentTaskDetailSuspenseQuery
>;
export type AssessmentTaskDetailQueryResult = ApolloReactCommon.QueryResult<
  AssessmentTaskDetailQuery,
  AssessmentTaskDetailQueryVariables
>;
export const AssessmentAttemptDetailDocument = gql`
  query AssessmentAttemptDetail($id: ID!) {
    assessmentAttempt(id: $id) {
      ...AssessmentAttemptFields
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;

/**
 * __useAssessmentAttemptDetailQuery__
 *
 * To run a query within a React component, call `useAssessmentAttemptDetailQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentAttemptDetailQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentAttemptDetailQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentAttemptDetailQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AssessmentAttemptDetailQuery,
    AssessmentAttemptDetailQueryVariables
  > &
    (
      | { variables: AssessmentAttemptDetailQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentAttemptDetailQuery,
    AssessmentAttemptDetailQueryVariables
  >(AssessmentAttemptDetailDocument, options);
}
export function useAssessmentAttemptDetailLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentAttemptDetailQuery,
    AssessmentAttemptDetailQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentAttemptDetailQuery,
    AssessmentAttemptDetailQueryVariables
  >(AssessmentAttemptDetailDocument, options);
}
export function useAssessmentAttemptDetailSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentAttemptDetailQuery,
    AssessmentAttemptDetailQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentAttemptDetailQuery,
  AssessmentAttemptDetailQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentAttemptDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentAttemptDetailQuery,
        AssessmentAttemptDetailQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentAttemptDetailQuery | undefined,
  AssessmentAttemptDetailQueryVariables
>;
export function useAssessmentAttemptDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentAttemptDetailQuery,
        AssessmentAttemptDetailQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentAttemptDetailQuery,
    AssessmentAttemptDetailQueryVariables
  >(AssessmentAttemptDetailDocument, options as any);
}
export type AssessmentAttemptDetailQueryHookResult = ReturnType<
  typeof useAssessmentAttemptDetailQuery
>;
export type AssessmentAttemptDetailLazyQueryHookResult = ReturnType<
  typeof useAssessmentAttemptDetailLazyQuery
>;
export type AssessmentAttemptDetailSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentAttemptDetailSuspenseQuery
>;
export type AssessmentAttemptDetailQueryResult = ApolloReactCommon.QueryResult<
  AssessmentAttemptDetailQuery,
  AssessmentAttemptDetailQueryVariables
>;
export const AssessmentHistoryDocument = gql`
  query AssessmentHistory(
    $taskId: ID
    $skill: AssessmentSkill
    $status: AssessmentAttemptStatus
    $title: String
    $page: Int
  ) {
    assessmentHistory(
      taskId: $taskId
      skill: $skill
      status: $status
      title: $title
      page: $page
    ) {
      items {
        ...AssessmentAttemptFields
      }
      page
      totalPages
      totalItems
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;

/**
 * __useAssessmentHistoryQuery__
 *
 * To run a query within a React component, call `useAssessmentHistoryQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentHistoryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentHistoryQuery({
 *   variables: {
 *      taskId: // value for 'taskId'
 *      skill: // value for 'skill'
 *      status: // value for 'status'
 *      title: // value for 'title'
 *      page: // value for 'page'
 *   },
 * });
 */
export function useAssessmentHistoryQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AssessmentHistoryQuery,
    AssessmentHistoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentHistoryQuery,
    AssessmentHistoryQueryVariables
  >(AssessmentHistoryDocument, options);
}
export function useAssessmentHistoryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentHistoryQuery,
    AssessmentHistoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentHistoryQuery,
    AssessmentHistoryQueryVariables
  >(AssessmentHistoryDocument, options);
}
export function useAssessmentHistorySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentHistoryQuery,
    AssessmentHistoryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentHistoryQuery,
  AssessmentHistoryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentHistoryQuery,
        AssessmentHistoryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentHistoryQuery | undefined,
  AssessmentHistoryQueryVariables
>;
export function useAssessmentHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentHistoryQuery,
        AssessmentHistoryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentHistoryQuery,
    AssessmentHistoryQueryVariables
  >(AssessmentHistoryDocument, options as any);
}
export type AssessmentHistoryQueryHookResult = ReturnType<
  typeof useAssessmentHistoryQuery
>;
export type AssessmentHistoryLazyQueryHookResult = ReturnType<
  typeof useAssessmentHistoryLazyQuery
>;
export type AssessmentHistorySuspenseQueryHookResult = ReturnType<
  typeof useAssessmentHistorySuspenseQuery
>;
export type AssessmentHistoryQueryResult = ApolloReactCommon.QueryResult<
  AssessmentHistoryQuery,
  AssessmentHistoryQueryVariables
>;
export const AssessmentAuthoringDocument = gql`
  query AssessmentAuthoring(
    $skill: AssessmentSkill
    $status: AssessmentTaskStatus
    $page: Int
  ) {
    authoringAssessmentTasks(skill: $skill, status: $status, page: $page) {
      items {
        ...AssessmentTaskFields
      }
      page
      totalPages
      totalItems
    }
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;

/**
 * __useAssessmentAuthoringQuery__
 *
 * To run a query within a React component, call `useAssessmentAuthoringQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentAuthoringQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentAuthoringQuery({
 *   variables: {
 *      skill: // value for 'skill'
 *      status: // value for 'status'
 *      page: // value for 'page'
 *   },
 * });
 */
export function useAssessmentAuthoringQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AssessmentAuthoringQuery,
    AssessmentAuthoringQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentAuthoringQuery,
    AssessmentAuthoringQueryVariables
  >(AssessmentAuthoringDocument, options);
}
export function useAssessmentAuthoringLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentAuthoringQuery,
    AssessmentAuthoringQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentAuthoringQuery,
    AssessmentAuthoringQueryVariables
  >(AssessmentAuthoringDocument, options);
}
export function useAssessmentAuthoringSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentAuthoringQuery,
    AssessmentAuthoringQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentAuthoringQuery,
  AssessmentAuthoringQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentAuthoringSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentAuthoringQuery,
        AssessmentAuthoringQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentAuthoringQuery | undefined,
  AssessmentAuthoringQueryVariables
>;
export function useAssessmentAuthoringSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentAuthoringQuery,
        AssessmentAuthoringQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentAuthoringQuery,
    AssessmentAuthoringQueryVariables
  >(AssessmentAuthoringDocument, options as any);
}
export type AssessmentAuthoringQueryHookResult = ReturnType<
  typeof useAssessmentAuthoringQuery
>;
export type AssessmentAuthoringLazyQueryHookResult = ReturnType<
  typeof useAssessmentAuthoringLazyQuery
>;
export type AssessmentAuthoringSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentAuthoringSuspenseQuery
>;
export type AssessmentAuthoringQueryResult = ApolloReactCommon.QueryResult<
  AssessmentAuthoringQuery,
  AssessmentAuthoringQueryVariables
>;
export const AssessmentReviewQueueDocument = gql`
  query AssessmentReviewQueue(
    $status: AssessmentAttemptStatus
    $skill: AssessmentSkill
    $term: String
    $oldest: Boolean
    $page: Int
  ) {
    assessmentSubmissions(
      status: $status
      skill: $skill
      term: $term
      oldest: $oldest
      page: $page
    ) {
      items {
        id
        skill
        status
        submittedAt
        version
        learnerId
        learnerName
        task {
          id
          title
        }
      }
      page
      totalPages
      totalItems
    }
  }
`;

/**
 * __useAssessmentReviewQueueQuery__
 *
 * To run a query within a React component, call `useAssessmentReviewQueueQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentReviewQueueQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentReviewQueueQuery({
 *   variables: {
 *      status: // value for 'status'
 *      skill: // value for 'skill'
 *      term: // value for 'term'
 *      oldest: // value for 'oldest'
 *      page: // value for 'page'
 *   },
 * });
 */
export function useAssessmentReviewQueueQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AssessmentReviewQueueQuery,
    AssessmentReviewQueueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentReviewQueueQuery,
    AssessmentReviewQueueQueryVariables
  >(AssessmentReviewQueueDocument, options);
}
export function useAssessmentReviewQueueLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentReviewQueueQuery,
    AssessmentReviewQueueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentReviewQueueQuery,
    AssessmentReviewQueueQueryVariables
  >(AssessmentReviewQueueDocument, options);
}
export function useAssessmentReviewQueueSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentReviewQueueQuery,
    AssessmentReviewQueueQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentReviewQueueQuery,
  AssessmentReviewQueueQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentReviewQueueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentReviewQueueQuery,
        AssessmentReviewQueueQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentReviewQueueQuery | undefined,
  AssessmentReviewQueueQueryVariables
>;
export function useAssessmentReviewQueueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentReviewQueueQuery,
        AssessmentReviewQueueQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentReviewQueueQuery,
    AssessmentReviewQueueQueryVariables
  >(AssessmentReviewQueueDocument, options as any);
}
export type AssessmentReviewQueueQueryHookResult = ReturnType<
  typeof useAssessmentReviewQueueQuery
>;
export type AssessmentReviewQueueLazyQueryHookResult = ReturnType<
  typeof useAssessmentReviewQueueLazyQuery
>;
export type AssessmentReviewQueueSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentReviewQueueSuspenseQuery
>;
export type AssessmentReviewQueueQueryResult = ApolloReactCommon.QueryResult<
  AssessmentReviewQueueQuery,
  AssessmentReviewQueueQueryVariables
>;
export const AssessmentSubmissionDetailDocument = gql`
  query AssessmentSubmissionDetail($id: ID!) {
    assessmentSubmission(id: $id) {
      ...AssessmentAttemptFields
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;

/**
 * __useAssessmentSubmissionDetailQuery__
 *
 * To run a query within a React component, call `useAssessmentSubmissionDetailQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentSubmissionDetailQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentSubmissionDetailQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentSubmissionDetailQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AssessmentSubmissionDetailQuery,
    AssessmentSubmissionDetailQueryVariables
  > &
    (
      | { variables: AssessmentSubmissionDetailQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentSubmissionDetailQuery,
    AssessmentSubmissionDetailQueryVariables
  >(AssessmentSubmissionDetailDocument, options);
}
export function useAssessmentSubmissionDetailLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentSubmissionDetailQuery,
    AssessmentSubmissionDetailQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentSubmissionDetailQuery,
    AssessmentSubmissionDetailQueryVariables
  >(AssessmentSubmissionDetailDocument, options);
}
export function useAssessmentSubmissionDetailSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentSubmissionDetailQuery,
    AssessmentSubmissionDetailQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentSubmissionDetailQuery,
  AssessmentSubmissionDetailQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentSubmissionDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentSubmissionDetailQuery,
        AssessmentSubmissionDetailQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentSubmissionDetailQuery | undefined,
  AssessmentSubmissionDetailQueryVariables
>;
export function useAssessmentSubmissionDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentSubmissionDetailQuery,
        AssessmentSubmissionDetailQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentSubmissionDetailQuery,
    AssessmentSubmissionDetailQueryVariables
  >(AssessmentSubmissionDetailDocument, options as any);
}
export type AssessmentSubmissionDetailQueryHookResult = ReturnType<
  typeof useAssessmentSubmissionDetailQuery
>;
export type AssessmentSubmissionDetailLazyQueryHookResult = ReturnType<
  typeof useAssessmentSubmissionDetailLazyQuery
>;
export type AssessmentSubmissionDetailSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentSubmissionDetailSuspenseQuery
>;
export type AssessmentSubmissionDetailQueryResult =
  ApolloReactCommon.QueryResult<
    AssessmentSubmissionDetailQuery,
    AssessmentSubmissionDetailQueryVariables
  >;
export const AssessmentStartDocument = gql`
  mutation AssessmentStart(
    $taskId: ID!
    $clientKey: ID!
    $contentType: String
    $contentLength: Int
  ) {
    startAssessment(
      taskId: $taskId
      clientKey: $clientKey
      contentType: $contentType
      contentLength: $contentLength
    ) {
      attempt {
        ...AssessmentAttemptFields
      }
      uploadUrl
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;
export type AssessmentStartMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentStartMutation,
    AssessmentStartMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentStartMutation__
 *
 * To run a mutation, you first call `useAssessmentStartMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentStartMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentStartMutation, { data, loading, error }] = useAssessmentStartMutation({
 *   variables: {
 *      taskId: // value for 'taskId'
 *      clientKey: // value for 'clientKey'
 *      contentType: // value for 'contentType'
 *      contentLength: // value for 'contentLength'
 *   },
 * });
 */
export function useAssessmentStartMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentStartMutation,
    AssessmentStartMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentStartMutation,
    AssessmentStartMutationVariables
  >(AssessmentStartDocument, options);
}
export type AssessmentStartMutationHookResult = ReturnType<
  typeof useAssessmentStartMutation
>;
export type AssessmentStartMutationResult =
  ApolloReactCommon.MutationResult<AssessmentStartMutation>;
export type AssessmentStartMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentStartMutation,
    AssessmentStartMutationVariables
  >;
export const AssessmentSaveDraftDocument = gql`
  mutation AssessmentSaveDraft($id: ID!, $answerText: String!, $version: Int!) {
    saveAssessmentDraft(id: $id, answerText: $answerText, version: $version) {
      ...AssessmentAttemptFields
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;
export type AssessmentSaveDraftMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentSaveDraftMutation,
    AssessmentSaveDraftMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentSaveDraftMutation__
 *
 * To run a mutation, you first call `useAssessmentSaveDraftMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentSaveDraftMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentSaveDraftMutation, { data, loading, error }] = useAssessmentSaveDraftMutation({
 *   variables: {
 *      id: // value for 'id'
 *      answerText: // value for 'answerText'
 *      version: // value for 'version'
 *   },
 * });
 */
export function useAssessmentSaveDraftMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentSaveDraftMutation,
    AssessmentSaveDraftMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentSaveDraftMutation,
    AssessmentSaveDraftMutationVariables
  >(AssessmentSaveDraftDocument, options);
}
export type AssessmentSaveDraftMutationHookResult = ReturnType<
  typeof useAssessmentSaveDraftMutation
>;
export type AssessmentSaveDraftMutationResult =
  ApolloReactCommon.MutationResult<AssessmentSaveDraftMutation>;
export type AssessmentSaveDraftMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentSaveDraftMutation,
    AssessmentSaveDraftMutationVariables
  >;
export const AssessmentSubmitDocument = gql`
  mutation AssessmentSubmit($id: ID!) {
    submitAssessment(id: $id) {
      ...AssessmentAttemptFields
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;
export type AssessmentSubmitMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentSubmitMutation,
    AssessmentSubmitMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentSubmitMutation__
 *
 * To run a mutation, you first call `useAssessmentSubmitMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentSubmitMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentSubmitMutation, { data, loading, error }] = useAssessmentSubmitMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentSubmitMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentSubmitMutation,
    AssessmentSubmitMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentSubmitMutation,
    AssessmentSubmitMutationVariables
  >(AssessmentSubmitDocument, options);
}
export type AssessmentSubmitMutationHookResult = ReturnType<
  typeof useAssessmentSubmitMutation
>;
export type AssessmentSubmitMutationResult =
  ApolloReactCommon.MutationResult<AssessmentSubmitMutation>;
export type AssessmentSubmitMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentSubmitMutation,
    AssessmentSubmitMutationVariables
  >;
export const AssessmentRetryDocument = gql`
  mutation AssessmentRetry($id: ID!) {
    retryAssessment(id: $id) {
      ...AssessmentAttemptFields
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;
export type AssessmentRetryMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentRetryMutation,
    AssessmentRetryMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentRetryMutation__
 *
 * To run a mutation, you first call `useAssessmentRetryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentRetryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentRetryMutation, { data, loading, error }] = useAssessmentRetryMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentRetryMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentRetryMutation,
    AssessmentRetryMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentRetryMutation,
    AssessmentRetryMutationVariables
  >(AssessmentRetryDocument, options);
}
export type AssessmentRetryMutationHookResult = ReturnType<
  typeof useAssessmentRetryMutation
>;
export type AssessmentRetryMutationResult =
  ApolloReactCommon.MutationResult<AssessmentRetryMutation>;
export type AssessmentRetryMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentRetryMutation,
    AssessmentRetryMutationVariables
  >;
export const AssessmentRequestReviewDocument = gql`
  mutation AssessmentRequestReview($id: ID!) {
    requestAssessmentReview(id: $id) {
      ...AssessmentAttemptFields
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;
export type AssessmentRequestReviewMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentRequestReviewMutation,
    AssessmentRequestReviewMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentRequestReviewMutation__
 *
 * To run a mutation, you first call `useAssessmentRequestReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentRequestReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentRequestReviewMutation, { data, loading, error }] = useAssessmentRequestReviewMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentRequestReviewMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentRequestReviewMutation,
    AssessmentRequestReviewMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentRequestReviewMutation,
    AssessmentRequestReviewMutationVariables
  >(AssessmentRequestReviewDocument, options);
}
export type AssessmentRequestReviewMutationHookResult = ReturnType<
  typeof useAssessmentRequestReviewMutation
>;
export type AssessmentRequestReviewMutationResult =
  ApolloReactCommon.MutationResult<AssessmentRequestReviewMutation>;
export type AssessmentRequestReviewMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentRequestReviewMutation,
    AssessmentRequestReviewMutationVariables
  >;
export const AssessmentCreateTaskDocument = gql`
  mutation AssessmentCreateTask($input: AssessmentTaskInput!) {
    createAssessmentTask(input: $input) {
      ...AssessmentTaskFields
    }
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;
export type AssessmentCreateTaskMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentCreateTaskMutation,
    AssessmentCreateTaskMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentCreateTaskMutation__
 *
 * To run a mutation, you first call `useAssessmentCreateTaskMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentCreateTaskMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentCreateTaskMutation, { data, loading, error }] = useAssessmentCreateTaskMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useAssessmentCreateTaskMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentCreateTaskMutation,
    AssessmentCreateTaskMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentCreateTaskMutation,
    AssessmentCreateTaskMutationVariables
  >(AssessmentCreateTaskDocument, options);
}
export type AssessmentCreateTaskMutationHookResult = ReturnType<
  typeof useAssessmentCreateTaskMutation
>;
export type AssessmentCreateTaskMutationResult =
  ApolloReactCommon.MutationResult<AssessmentCreateTaskMutation>;
export type AssessmentCreateTaskMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentCreateTaskMutation,
    AssessmentCreateTaskMutationVariables
  >;
export const AssessmentEditTaskDocument = gql`
  mutation AssessmentEditTask(
    $id: ID!
    $version: Int!
    $input: AssessmentTaskInput!
  ) {
    editAssessmentTask(id: $id, version: $version, input: $input) {
      ...AssessmentTaskFields
    }
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;
export type AssessmentEditTaskMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentEditTaskMutation,
    AssessmentEditTaskMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentEditTaskMutation__
 *
 * To run a mutation, you first call `useAssessmentEditTaskMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentEditTaskMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentEditTaskMutation, { data, loading, error }] = useAssessmentEditTaskMutation({
 *   variables: {
 *      id: // value for 'id'
 *      version: // value for 'version'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useAssessmentEditTaskMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentEditTaskMutation,
    AssessmentEditTaskMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentEditTaskMutation,
    AssessmentEditTaskMutationVariables
  >(AssessmentEditTaskDocument, options);
}
export type AssessmentEditTaskMutationHookResult = ReturnType<
  typeof useAssessmentEditTaskMutation
>;
export type AssessmentEditTaskMutationResult =
  ApolloReactCommon.MutationResult<AssessmentEditTaskMutation>;
export type AssessmentEditTaskMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentEditTaskMutation,
    AssessmentEditTaskMutationVariables
  >;
export const AssessmentTransitionTaskDocument = gql`
  mutation AssessmentTransitionTask($id: ID!, $action: String!, $note: String) {
    transitionAssessmentTask(id: $id, action: $action, note: $note) {
      ...AssessmentTaskFields
    }
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;
export type AssessmentTransitionTaskMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentTransitionTaskMutation,
    AssessmentTransitionTaskMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentTransitionTaskMutation__
 *
 * To run a mutation, you first call `useAssessmentTransitionTaskMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentTransitionTaskMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentTransitionTaskMutation, { data, loading, error }] = useAssessmentTransitionTaskMutation({
 *   variables: {
 *      id: // value for 'id'
 *      action: // value for 'action'
 *      note: // value for 'note'
 *   },
 * });
 */
export function useAssessmentTransitionTaskMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentTransitionTaskMutation,
    AssessmentTransitionTaskMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentTransitionTaskMutation,
    AssessmentTransitionTaskMutationVariables
  >(AssessmentTransitionTaskDocument, options);
}
export type AssessmentTransitionTaskMutationHookResult = ReturnType<
  typeof useAssessmentTransitionTaskMutation
>;
export type AssessmentTransitionTaskMutationResult =
  ApolloReactCommon.MutationResult<AssessmentTransitionTaskMutation>;
export type AssessmentTransitionTaskMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentTransitionTaskMutation,
    AssessmentTransitionTaskMutationVariables
  >;
export const AssessmentGradeDocument = gql`
  mutation AssessmentGrade(
    $id: ID!
    $report: String!
    $note: String!
    $transcript: String
    $version: Int!
  ) {
    gradeAssessment(
      id: $id
      report: $report
      note: $note
      transcript: $transcript
      version: $version
    ) {
      ...AssessmentAttemptFields
    }
  }
  ${AssessmentAttemptFieldsFragmentDoc}
`;
export type AssessmentGradeMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentGradeMutation,
    AssessmentGradeMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentGradeMutation__
 *
 * To run a mutation, you first call `useAssessmentGradeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentGradeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentGradeMutation, { data, loading, error }] = useAssessmentGradeMutation({
 *   variables: {
 *      id: // value for 'id'
 *      report: // value for 'report'
 *      note: // value for 'note'
 *      transcript: // value for 'transcript'
 *      version: // value for 'version'
 *   },
 * });
 */
export function useAssessmentGradeMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentGradeMutation,
    AssessmentGradeMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentGradeMutation,
    AssessmentGradeMutationVariables
  >(AssessmentGradeDocument, options);
}
export type AssessmentGradeMutationHookResult = ReturnType<
  typeof useAssessmentGradeMutation
>;
export type AssessmentGradeMutationResult =
  ApolloReactCommon.MutationResult<AssessmentGradeMutation>;
export type AssessmentGradeMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentGradeMutation,
    AssessmentGradeMutationVariables
  >;
export const AssessmentNotificationsDocument = gql`
  query AssessmentNotifications($page: Int) {
    assessmentNotifications(page: $page) {
      items {
        attemptId
        title
        skill
        version
        assessedAt
      }
      page
      totalPages
      totalItems
    }
  }
`;

/**
 * __useAssessmentNotificationsQuery__
 *
 * To run a query within a React component, call `useAssessmentNotificationsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentNotificationsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentNotificationsQuery({
 *   variables: {
 *      page: // value for 'page'
 *   },
 * });
 */
export function useAssessmentNotificationsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AssessmentNotificationsQuery,
    AssessmentNotificationsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentNotificationsQuery,
    AssessmentNotificationsQueryVariables
  >(AssessmentNotificationsDocument, options);
}
export function useAssessmentNotificationsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentNotificationsQuery,
    AssessmentNotificationsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentNotificationsQuery,
    AssessmentNotificationsQueryVariables
  >(AssessmentNotificationsDocument, options);
}
export function useAssessmentNotificationsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentNotificationsQuery,
    AssessmentNotificationsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentNotificationsQuery,
  AssessmentNotificationsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentNotificationsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentNotificationsQuery,
        AssessmentNotificationsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentNotificationsQuery | undefined,
  AssessmentNotificationsQueryVariables
>;
export function useAssessmentNotificationsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentNotificationsQuery,
        AssessmentNotificationsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentNotificationsQuery,
    AssessmentNotificationsQueryVariables
  >(AssessmentNotificationsDocument, options as any);
}
export type AssessmentNotificationsQueryHookResult = ReturnType<
  typeof useAssessmentNotificationsQuery
>;
export type AssessmentNotificationsLazyQueryHookResult = ReturnType<
  typeof useAssessmentNotificationsLazyQuery
>;
export type AssessmentNotificationsSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentNotificationsSuspenseQuery
>;
export type AssessmentNotificationsQueryResult = ApolloReactCommon.QueryResult<
  AssessmentNotificationsQuery,
  AssessmentNotificationsQueryVariables
>;
export const AssessmentReadResultDocument = gql`
  mutation AssessmentReadResult($id: ID!, $version: Int!) {
    readAssessmentResult(id: $id, version: $version)
  }
`;
export type AssessmentReadResultMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentReadResultMutation,
    AssessmentReadResultMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentReadResultMutation__
 *
 * To run a mutation, you first call `useAssessmentReadResultMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentReadResultMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentReadResultMutation, { data, loading, error }] = useAssessmentReadResultMutation({
 *   variables: {
 *      id: // value for 'id'
 *      version: // value for 'version'
 *   },
 * });
 */
export function useAssessmentReadResultMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentReadResultMutation,
    AssessmentReadResultMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentReadResultMutation,
    AssessmentReadResultMutationVariables
  >(AssessmentReadResultDocument, options);
}
export type AssessmentReadResultMutationHookResult = ReturnType<
  typeof useAssessmentReadResultMutation
>;
export type AssessmentReadResultMutationResult =
  ApolloReactCommon.MutationResult<AssessmentReadResultMutation>;
export type AssessmentReadResultMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentReadResultMutation,
    AssessmentReadResultMutationVariables
  >;
export const AssessmentRemoveTaskImageDocument = gql`
  mutation AssessmentRemoveTaskImage($id: ID!) {
    removeAssessmentTaskImage(id: $id) {
      ...AssessmentTaskFields
    }
  }
  ${AssessmentTaskFieldsFragmentDoc}
`;
export type AssessmentRemoveTaskImageMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssessmentRemoveTaskImageMutation,
    AssessmentRemoveTaskImageMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssessmentRemoveTaskImageMutation__
 *
 * To run a mutation, you first call `useAssessmentRemoveTaskImageMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssessmentRemoveTaskImageMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assessmentRemoveTaskImageMutation, { data, loading, error }] = useAssessmentRemoveTaskImageMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentRemoveTaskImageMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssessmentRemoveTaskImageMutation,
    AssessmentRemoveTaskImageMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssessmentRemoveTaskImageMutation,
    AssessmentRemoveTaskImageMutationVariables
  >(AssessmentRemoveTaskImageDocument, options);
}
export type AssessmentRemoveTaskImageMutationHookResult = ReturnType<
  typeof useAssessmentRemoveTaskImageMutation
>;
export type AssessmentRemoveTaskImageMutationResult =
  ApolloReactCommon.MutationResult<AssessmentRemoveTaskImageMutation>;
export type AssessmentRemoveTaskImageMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssessmentRemoveTaskImageMutation,
    AssessmentRemoveTaskImageMutationVariables
  >;
export const AssessmentAssignmentDocument = gql`
  query AssessmentAssignment($id: ID!) {
    assessmentAssignment(id: $id) {
      ...AssessmentAssignmentFields
    }
    assessmentReviewers {
      id
      displayName
    }
  }
  ${AssessmentAssignmentFieldsFragmentDoc}
`;

/**
 * __useAssessmentAssignmentQuery__
 *
 * To run a query within a React component, call `useAssessmentAssignmentQuery` and pass it any options that fit your needs.
 * When your component renders, `useAssessmentAssignmentQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAssessmentAssignmentQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useAssessmentAssignmentQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AssessmentAssignmentQuery,
    AssessmentAssignmentQueryVariables
  > &
    (
      | { variables: AssessmentAssignmentQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AssessmentAssignmentQuery,
    AssessmentAssignmentQueryVariables
  >(AssessmentAssignmentDocument, options);
}
export function useAssessmentAssignmentLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AssessmentAssignmentQuery,
    AssessmentAssignmentQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AssessmentAssignmentQuery,
    AssessmentAssignmentQueryVariables
  >(AssessmentAssignmentDocument, options);
}
export function useAssessmentAssignmentSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AssessmentAssignmentQuery,
    AssessmentAssignmentQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentAssignmentQuery,
  AssessmentAssignmentQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAssessmentAssignmentSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentAssignmentQuery,
        AssessmentAssignmentQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AssessmentAssignmentQuery | undefined,
  AssessmentAssignmentQueryVariables
>;
export function useAssessmentAssignmentSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AssessmentAssignmentQuery,
        AssessmentAssignmentQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AssessmentAssignmentQuery,
    AssessmentAssignmentQueryVariables
  >(AssessmentAssignmentDocument, options as any);
}
export type AssessmentAssignmentQueryHookResult = ReturnType<
  typeof useAssessmentAssignmentQuery
>;
export type AssessmentAssignmentLazyQueryHookResult = ReturnType<
  typeof useAssessmentAssignmentLazyQuery
>;
export type AssessmentAssignmentSuspenseQueryHookResult = ReturnType<
  typeof useAssessmentAssignmentSuspenseQuery
>;
export type AssessmentAssignmentQueryResult = ApolloReactCommon.QueryResult<
  AssessmentAssignmentQuery,
  AssessmentAssignmentQueryVariables
>;
export const AssignAssessmentDocument = gql`
  mutation AssignAssessment(
    $id: ID!
    $reviewerId: ID
    $version: Int!
    $note: String!
  ) {
    assignAssessment(
      id: $id
      reviewerId: $reviewerId
      version: $version
      note: $note
    ) {
      ...AssessmentAssignmentFields
    }
  }
  ${AssessmentAssignmentFieldsFragmentDoc}
`;
export type AssignAssessmentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AssignAssessmentMutation,
    AssignAssessmentMutationVariables
  >,
) => Promise<any>;

/**
 * __useAssignAssessmentMutation__
 *
 * To run a mutation, you first call `useAssignAssessmentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAssignAssessmentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [assignAssessmentMutation, { data, loading, error }] = useAssignAssessmentMutation({
 *   variables: {
 *      id: // value for 'id'
 *      reviewerId: // value for 'reviewerId'
 *      version: // value for 'version'
 *      note: // value for 'note'
 *   },
 * });
 */
export function useAssignAssessmentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AssignAssessmentMutation,
    AssignAssessmentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AssignAssessmentMutation,
    AssignAssessmentMutationVariables
  >(AssignAssessmentDocument, options);
}
export type AssignAssessmentMutationHookResult = ReturnType<
  typeof useAssignAssessmentMutation
>;
export type AssignAssessmentMutationResult =
  ApolloReactCommon.MutationResult<AssignAssessmentMutation>;
export type AssignAssessmentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AssignAssessmentMutation,
    AssignAssessmentMutationVariables
  >;
export const AdminBlogActionsDocument = gql`
  query AdminBlogActions($page: Int, $size: Int) {
    adminBlogActions(page: $page, size: $size) {
      page
      size
      totalItems
      totalPages
      items {
        id
        targetType
        targetId
        action
        reason
        createdAt
        moderator {
          ...BlogAuthorFields
        }
      }
    }
  }
  ${BlogAuthorFieldsFragmentDoc}
`;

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
export function useAdminBlogActionsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AdminBlogActionsQuery,
    AdminBlogActionsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminBlogActionsQuery,
    AdminBlogActionsQueryVariables
  >(AdminBlogActionsDocument, options);
}
export function useAdminBlogActionsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminBlogActionsQuery,
    AdminBlogActionsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminBlogActionsQuery,
    AdminBlogActionsQueryVariables
  >(AdminBlogActionsDocument, options);
}
export function useAdminBlogActionsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminBlogActionsQuery,
    AdminBlogActionsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminBlogActionsQuery,
  AdminBlogActionsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminBlogActionsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminBlogActionsQuery,
        AdminBlogActionsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminBlogActionsQuery | undefined,
  AdminBlogActionsQueryVariables
>;
export function useAdminBlogActionsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminBlogActionsQuery,
        AdminBlogActionsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminBlogActionsQuery,
    AdminBlogActionsQueryVariables
  >(AdminBlogActionsDocument, options as any);
}
export type AdminBlogActionsQueryHookResult = ReturnType<
  typeof useAdminBlogActionsQuery
>;
export type AdminBlogActionsLazyQueryHookResult = ReturnType<
  typeof useAdminBlogActionsLazyQuery
>;
export type AdminBlogActionsSuspenseQueryHookResult = ReturnType<
  typeof useAdminBlogActionsSuspenseQuery
>;
export type AdminBlogActionsQueryResult = ApolloReactCommon.QueryResult<
  AdminBlogActionsQuery,
  AdminBlogActionsQueryVariables
>;
export const AdminModerateBlogDocument = gql`
  mutation AdminModerateBlog(
    $type: BlogTargetType!
    $id: ID!
    $action: BlogModerationAction!
    $reason: String!
  ) {
    adminModerateBlog(type: $type, id: $id, action: $action, reason: $reason) {
      ...BlogModerationTargetFields
    }
  }
  ${BlogModerationTargetFieldsFragmentDoc}
`;
export type AdminModerateBlogMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AdminModerateBlogMutation,
    AdminModerateBlogMutationVariables
  >,
) => Promise<any>;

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
export function useAdminModerateBlogMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AdminModerateBlogMutation,
    AdminModerateBlogMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AdminModerateBlogMutation,
    AdminModerateBlogMutationVariables
  >(AdminModerateBlogDocument, options);
}
export type AdminModerateBlogMutationHookResult = ReturnType<
  typeof useAdminModerateBlogMutation
>;
export type AdminModerateBlogMutationResult =
  ApolloReactCommon.MutationResult<AdminModerateBlogMutation>;
export type AdminModerateBlogMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AdminModerateBlogMutation,
    AdminModerateBlogMutationVariables
  >;
export const AdminBlogQueueDocument = gql`
  query AdminBlogQueue(
    $type: BlogTargetType
    $sort: BlogQueueSort
    $page: Int
    $size: Int
  ) {
    adminBlogQueue(type: $type, sort: $sort, page: $page, size: $size) {
      page
      size
      totalItems
      totalPages
      items {
        targetType
        targetId
        title
        excerpt
        targetStatus
        openReports
        reasons
        firstReportedAt
        lastReportedAt
        author {
          ...BlogAuthorFields
        }
      }
    }
  }
  ${BlogAuthorFieldsFragmentDoc}
`;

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
export function useAdminBlogQueueQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AdminBlogQueueQuery,
    AdminBlogQueueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminBlogQueueQuery,
    AdminBlogQueueQueryVariables
  >(AdminBlogQueueDocument, options);
}
export function useAdminBlogQueueLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminBlogQueueQuery,
    AdminBlogQueueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminBlogQueueQuery,
    AdminBlogQueueQueryVariables
  >(AdminBlogQueueDocument, options);
}
export function useAdminBlogQueueSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminBlogQueueQuery,
    AdminBlogQueueQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminBlogQueueQuery,
  AdminBlogQueueQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminBlogQueueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminBlogQueueQuery,
        AdminBlogQueueQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminBlogQueueQuery | undefined,
  AdminBlogQueueQueryVariables
>;
export function useAdminBlogQueueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminBlogQueueQuery,
        AdminBlogQueueQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminBlogQueueQuery,
    AdminBlogQueueQueryVariables
  >(AdminBlogQueueDocument, options as any);
}
export type AdminBlogQueueQueryHookResult = ReturnType<
  typeof useAdminBlogQueueQuery
>;
export type AdminBlogQueueLazyQueryHookResult = ReturnType<
  typeof useAdminBlogQueueLazyQuery
>;
export type AdminBlogQueueSuspenseQueryHookResult = ReturnType<
  typeof useAdminBlogQueueSuspenseQuery
>;
export type AdminBlogQueueQueryResult = ApolloReactCommon.QueryResult<
  AdminBlogQueueQuery,
  AdminBlogQueueQueryVariables
>;
export const AdminBlogTargetDocument = gql`
  query AdminBlogTarget($type: BlogTargetType!, $id: ID!) {
    adminBlogTarget(type: $type, id: $id) {
      ...BlogModerationTargetFields
    }
  }
  ${BlogModerationTargetFieldsFragmentDoc}
`;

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
export function useAdminBlogTargetQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AdminBlogTargetQuery,
    AdminBlogTargetQueryVariables
  > &
    (
      | { variables: AdminBlogTargetQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminBlogTargetQuery,
    AdminBlogTargetQueryVariables
  >(AdminBlogTargetDocument, options);
}
export function useAdminBlogTargetLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminBlogTargetQuery,
    AdminBlogTargetQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminBlogTargetQuery,
    AdminBlogTargetQueryVariables
  >(AdminBlogTargetDocument, options);
}
export function useAdminBlogTargetSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminBlogTargetQuery,
    AdminBlogTargetQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminBlogTargetQuery,
  AdminBlogTargetQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminBlogTargetSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminBlogTargetQuery,
        AdminBlogTargetQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminBlogTargetQuery | undefined,
  AdminBlogTargetQueryVariables
>;
export function useAdminBlogTargetSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminBlogTargetQuery,
        AdminBlogTargetQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminBlogTargetQuery,
    AdminBlogTargetQueryVariables
  >(AdminBlogTargetDocument, options as any);
}
export type AdminBlogTargetQueryHookResult = ReturnType<
  typeof useAdminBlogTargetQuery
>;
export type AdminBlogTargetLazyQueryHookResult = ReturnType<
  typeof useAdminBlogTargetLazyQuery
>;
export type AdminBlogTargetSuspenseQueryHookResult = ReturnType<
  typeof useAdminBlogTargetSuspenseQuery
>;
export type AdminBlogTargetQueryResult = ApolloReactCommon.QueryResult<
  AdminBlogTargetQuery,
  AdminBlogTargetQueryVariables
>;
export const CreateBlogCommentDocument = gql`
  mutation CreateBlogComment($postId: ID!, $body: String!) {
    createBlogComment(postId: $postId, body: $body) {
      ...BlogCommentFields
    }
  }
  ${BlogCommentFieldsFragmentDoc}
`;
export type CreateBlogCommentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CreateBlogCommentMutation,
    CreateBlogCommentMutationVariables
  >,
) => Promise<any>;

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
export function useCreateBlogCommentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CreateBlogCommentMutation,
    CreateBlogCommentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CreateBlogCommentMutation,
    CreateBlogCommentMutationVariables
  >(CreateBlogCommentDocument, options);
}
export type CreateBlogCommentMutationHookResult = ReturnType<
  typeof useCreateBlogCommentMutation
>;
export type CreateBlogCommentMutationResult =
  ApolloReactCommon.MutationResult<CreateBlogCommentMutation>;
export type CreateBlogCommentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CreateBlogCommentMutation,
    CreateBlogCommentMutationVariables
  >;
export const UpdateBlogCommentDocument = gql`
  mutation UpdateBlogComment($id: ID!, $body: String!) {
    updateBlogComment(id: $id, body: $body) {
      ...BlogCommentFields
    }
  }
  ${BlogCommentFieldsFragmentDoc}
`;
export type UpdateBlogCommentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UpdateBlogCommentMutation,
    UpdateBlogCommentMutationVariables
  >,
) => Promise<any>;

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
export function useUpdateBlogCommentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UpdateBlogCommentMutation,
    UpdateBlogCommentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UpdateBlogCommentMutation,
    UpdateBlogCommentMutationVariables
  >(UpdateBlogCommentDocument, options);
}
export type UpdateBlogCommentMutationHookResult = ReturnType<
  typeof useUpdateBlogCommentMutation
>;
export type UpdateBlogCommentMutationResult =
  ApolloReactCommon.MutationResult<UpdateBlogCommentMutation>;
export type UpdateBlogCommentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UpdateBlogCommentMutation,
    UpdateBlogCommentMutationVariables
  >;
export const DeleteBlogCommentDocument = gql`
  mutation DeleteBlogComment($id: ID!) {
    deleteBlogComment(id: $id)
  }
`;
export type DeleteBlogCommentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    DeleteBlogCommentMutation,
    DeleteBlogCommentMutationVariables
  >,
) => Promise<any>;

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
export function useDeleteBlogCommentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    DeleteBlogCommentMutation,
    DeleteBlogCommentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    DeleteBlogCommentMutation,
    DeleteBlogCommentMutationVariables
  >(DeleteBlogCommentDocument, options);
}
export type DeleteBlogCommentMutationHookResult = ReturnType<
  typeof useDeleteBlogCommentMutation
>;
export type DeleteBlogCommentMutationResult =
  ApolloReactCommon.MutationResult<DeleteBlogCommentMutation>;
export type DeleteBlogCommentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    DeleteBlogCommentMutation,
    DeleteBlogCommentMutationVariables
  >;
export const BlogCommentsDocument = gql`
  query BlogComments($postId: ID!, $page: Int, $size: Int) {
    blogComments(postId: $postId, page: $page, size: $size) {
      page
      size
      totalItems
      totalPages
      items {
        ...BlogCommentFields
      }
    }
  }
  ${BlogCommentFieldsFragmentDoc}
`;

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
export function useBlogCommentsQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    BlogCommentsQuery,
    BlogCommentsQueryVariables
  > &
    (
      | { variables: BlogCommentsQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    BlogCommentsQuery,
    BlogCommentsQueryVariables
  >(BlogCommentsDocument, options);
}
export function useBlogCommentsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    BlogCommentsQuery,
    BlogCommentsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    BlogCommentsQuery,
    BlogCommentsQueryVariables
  >(BlogCommentsDocument, options);
}
export function useBlogCommentsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    BlogCommentsQuery,
    BlogCommentsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogCommentsQuery,
  BlogCommentsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogCommentsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogCommentsQuery,
        BlogCommentsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogCommentsQuery | undefined,
  BlogCommentsQueryVariables
>;
export function useBlogCommentsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogCommentsQuery,
        BlogCommentsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    BlogCommentsQuery,
    BlogCommentsQueryVariables
  >(BlogCommentsDocument, options as any);
}
export type BlogCommentsQueryHookResult = ReturnType<
  typeof useBlogCommentsQuery
>;
export type BlogCommentsLazyQueryHookResult = ReturnType<
  typeof useBlogCommentsLazyQuery
>;
export type BlogCommentsSuspenseQueryHookResult = ReturnType<
  typeof useBlogCommentsSuspenseQuery
>;
export type BlogCommentsQueryResult = ApolloReactCommon.QueryResult<
  BlogCommentsQuery,
  BlogCommentsQueryVariables
>;
export const StartBlogImageUploadDocument = gql`
  mutation StartBlogImageUpload($contentType: String!, $contentLength: Int!) {
    startBlogImageUpload(
      contentType: $contentType
      contentLength: $contentLength
    ) {
      imageId
      uploadUrl
      contentType
      expiresInSeconds
      reference
    }
  }
`;
export type StartBlogImageUploadMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartBlogImageUploadMutation,
    StartBlogImageUploadMutationVariables
  >,
) => Promise<any>;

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
export function useStartBlogImageUploadMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartBlogImageUploadMutation,
    StartBlogImageUploadMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartBlogImageUploadMutation,
    StartBlogImageUploadMutationVariables
  >(StartBlogImageUploadDocument, options);
}
export type StartBlogImageUploadMutationHookResult = ReturnType<
  typeof useStartBlogImageUploadMutation
>;
export type StartBlogImageUploadMutationResult =
  ApolloReactCommon.MutationResult<StartBlogImageUploadMutation>;
export type StartBlogImageUploadMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartBlogImageUploadMutation,
    StartBlogImageUploadMutationVariables
  >;
export const LikeBlogPostDocument = gql`
  mutation LikeBlogPost($id: ID!) {
    likeBlogPost(id: $id) {
      liked
      likeCount
    }
  }
`;
export type LikeBlogPostMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    LikeBlogPostMutation,
    LikeBlogPostMutationVariables
  >,
) => Promise<any>;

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
export function useLikeBlogPostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    LikeBlogPostMutation,
    LikeBlogPostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    LikeBlogPostMutation,
    LikeBlogPostMutationVariables
  >(LikeBlogPostDocument, options);
}
export type LikeBlogPostMutationHookResult = ReturnType<
  typeof useLikeBlogPostMutation
>;
export type LikeBlogPostMutationResult =
  ApolloReactCommon.MutationResult<LikeBlogPostMutation>;
export type LikeBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<
  LikeBlogPostMutation,
  LikeBlogPostMutationVariables
>;
export const UnlikeBlogPostDocument = gql`
  mutation UnlikeBlogPost($id: ID!) {
    unlikeBlogPost(id: $id) {
      liked
      likeCount
    }
  }
`;
export type UnlikeBlogPostMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UnlikeBlogPostMutation,
    UnlikeBlogPostMutationVariables
  >,
) => Promise<any>;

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
export function useUnlikeBlogPostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UnlikeBlogPostMutation,
    UnlikeBlogPostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UnlikeBlogPostMutation,
    UnlikeBlogPostMutationVariables
  >(UnlikeBlogPostDocument, options);
}
export type UnlikeBlogPostMutationHookResult = ReturnType<
  typeof useUnlikeBlogPostMutation
>;
export type UnlikeBlogPostMutationResult =
  ApolloReactCommon.MutationResult<UnlikeBlogPostMutation>;
export type UnlikeBlogPostMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UnlikeBlogPostMutation,
    UnlikeBlogPostMutationVariables
  >;
export const CreateBlogPostDocument = gql`
  mutation CreateBlogPost($input: SaveBlogPostInput!) {
    createBlogPost(input: $input) {
      ...BlogPostFields
    }
  }
  ${BlogPostFieldsFragmentDoc}
`;
export type CreateBlogPostMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CreateBlogPostMutation,
    CreateBlogPostMutationVariables
  >,
) => Promise<any>;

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
export function useCreateBlogPostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CreateBlogPostMutation,
    CreateBlogPostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CreateBlogPostMutation,
    CreateBlogPostMutationVariables
  >(CreateBlogPostDocument, options);
}
export type CreateBlogPostMutationHookResult = ReturnType<
  typeof useCreateBlogPostMutation
>;
export type CreateBlogPostMutationResult =
  ApolloReactCommon.MutationResult<CreateBlogPostMutation>;
export type CreateBlogPostMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CreateBlogPostMutation,
    CreateBlogPostMutationVariables
  >;
export const UpdateBlogPostDocument = gql`
  mutation UpdateBlogPost(
    $id: ID!
    $input: SaveBlogPostInput!
    $version: Float!
  ) {
    updateBlogPost(id: $id, input: $input, version: $version) {
      ...BlogPostFields
    }
  }
  ${BlogPostFieldsFragmentDoc}
`;
export type UpdateBlogPostMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UpdateBlogPostMutation,
    UpdateBlogPostMutationVariables
  >,
) => Promise<any>;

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
export function useUpdateBlogPostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UpdateBlogPostMutation,
    UpdateBlogPostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UpdateBlogPostMutation,
    UpdateBlogPostMutationVariables
  >(UpdateBlogPostDocument, options);
}
export type UpdateBlogPostMutationHookResult = ReturnType<
  typeof useUpdateBlogPostMutation
>;
export type UpdateBlogPostMutationResult =
  ApolloReactCommon.MutationResult<UpdateBlogPostMutation>;
export type UpdateBlogPostMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UpdateBlogPostMutation,
    UpdateBlogPostMutationVariables
  >;
export const DeleteBlogPostDocument = gql`
  mutation DeleteBlogPost($id: ID!) {
    deleteBlogPost(id: $id)
  }
`;
export type DeleteBlogPostMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    DeleteBlogPostMutation,
    DeleteBlogPostMutationVariables
  >,
) => Promise<any>;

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
export function useDeleteBlogPostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    DeleteBlogPostMutation,
    DeleteBlogPostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    DeleteBlogPostMutation,
    DeleteBlogPostMutationVariables
  >(DeleteBlogPostDocument, options);
}
export type DeleteBlogPostMutationHookResult = ReturnType<
  typeof useDeleteBlogPostMutation
>;
export type DeleteBlogPostMutationResult =
  ApolloReactCommon.MutationResult<DeleteBlogPostMutation>;
export type DeleteBlogPostMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    DeleteBlogPostMutation,
    DeleteBlogPostMutationVariables
  >;
export const BlogPostDocument = gql`
  query BlogPost($id: ID!) {
    blogPost(id: $id) {
      ...BlogPostFields
    }
  }
  ${BlogPostFieldsFragmentDoc}
`;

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
export function useBlogPostQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    BlogPostQuery,
    BlogPostQueryVariables
  > &
    ({ variables: BlogPostQueryVariables; skip?: boolean } | { skip: boolean }),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<BlogPostQuery, BlogPostQueryVariables>(
    BlogPostDocument,
    options,
  );
}
export function useBlogPostLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    BlogPostQuery,
    BlogPostQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<BlogPostQuery, BlogPostQueryVariables>(
    BlogPostDocument,
    options,
  );
}
export function useBlogPostSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    BlogPostQuery,
    BlogPostQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogPostQuery,
  BlogPostQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogPostSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogPostQuery,
        BlogPostQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogPostQuery | undefined,
  BlogPostQueryVariables
>;
export function useBlogPostSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogPostQuery,
        BlogPostQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    BlogPostQuery,
    BlogPostQueryVariables
  >(BlogPostDocument, options as any);
}
export type BlogPostQueryHookResult = ReturnType<typeof useBlogPostQuery>;
export type BlogPostLazyQueryHookResult = ReturnType<
  typeof useBlogPostLazyQuery
>;
export type BlogPostSuspenseQueryHookResult = ReturnType<
  typeof useBlogPostSuspenseQuery
>;
export type BlogPostQueryResult = ApolloReactCommon.QueryResult<
  BlogPostQuery,
  BlogPostQueryVariables
>;
export const BlogPostsDocument = gql`
  query BlogPosts(
    $q: String
    $skill: String
    $level: String
    $certificate: String
    $authorId: ID
    $sort: BlogPostSort
    $page: Int
    $size: Int
  ) {
    blogPosts(
      q: $q
      skill: $skill
      level: $level
      certificate: $certificate
      authorId: $authorId
      sort: $sort
      page: $page
      size: $size
    ) {
      ...BlogPostPageFields
    }
  }
  ${BlogPostPageFieldsFragmentDoc}
`;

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
export function useBlogPostsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    BlogPostsQuery,
    BlogPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<BlogPostsQuery, BlogPostsQueryVariables>(
    BlogPostsDocument,
    options,
  );
}
export function useBlogPostsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    BlogPostsQuery,
    BlogPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<BlogPostsQuery, BlogPostsQueryVariables>(
    BlogPostsDocument,
    options,
  );
}
export function useBlogPostsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    BlogPostsQuery,
    BlogPostsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogPostsQuery,
  BlogPostsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogPostsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogPostsQuery,
        BlogPostsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogPostsQuery | undefined,
  BlogPostsQueryVariables
>;
export function useBlogPostsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogPostsQuery,
        BlogPostsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    BlogPostsQuery,
    BlogPostsQueryVariables
  >(BlogPostsDocument, options as any);
}
export type BlogPostsQueryHookResult = ReturnType<typeof useBlogPostsQuery>;
export type BlogPostsLazyQueryHookResult = ReturnType<
  typeof useBlogPostsLazyQuery
>;
export type BlogPostsSuspenseQueryHookResult = ReturnType<
  typeof useBlogPostsSuspenseQuery
>;
export type BlogPostsQueryResult = ApolloReactCommon.QueryResult<
  BlogPostsQuery,
  BlogPostsQueryVariables
>;
export const BlogRecommendationsDocument = gql`
  query BlogRecommendations($limit: Int) {
    blogRecommendations(limit: $limit) {
      kind
      matchedTags {
        ...BlogTagFields
      }
      post {
        ...BlogPostSummaryFields
      }
    }
  }
  ${BlogTagFieldsFragmentDoc}
  ${BlogPostSummaryFieldsFragmentDoc}
`;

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
export function useBlogRecommendationsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    BlogRecommendationsQuery,
    BlogRecommendationsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    BlogRecommendationsQuery,
    BlogRecommendationsQueryVariables
  >(BlogRecommendationsDocument, options);
}
export function useBlogRecommendationsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    BlogRecommendationsQuery,
    BlogRecommendationsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    BlogRecommendationsQuery,
    BlogRecommendationsQueryVariables
  >(BlogRecommendationsDocument, options);
}
export function useBlogRecommendationsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    BlogRecommendationsQuery,
    BlogRecommendationsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogRecommendationsQuery,
  BlogRecommendationsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogRecommendationsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogRecommendationsQuery,
        BlogRecommendationsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogRecommendationsQuery | undefined,
  BlogRecommendationsQueryVariables
>;
export function useBlogRecommendationsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogRecommendationsQuery,
        BlogRecommendationsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    BlogRecommendationsQuery,
    BlogRecommendationsQueryVariables
  >(BlogRecommendationsDocument, options as any);
}
export type BlogRecommendationsQueryHookResult = ReturnType<
  typeof useBlogRecommendationsQuery
>;
export type BlogRecommendationsLazyQueryHookResult = ReturnType<
  typeof useBlogRecommendationsLazyQuery
>;
export type BlogRecommendationsSuspenseQueryHookResult = ReturnType<
  typeof useBlogRecommendationsSuspenseQuery
>;
export type BlogRecommendationsQueryResult = ApolloReactCommon.QueryResult<
  BlogRecommendationsQuery,
  BlogRecommendationsQueryVariables
>;
export const ReportBlogPostDocument = gql`
  mutation ReportBlogPost(
    $id: ID!
    $reason: BlogReportReason!
    $detail: String
  ) {
    reportBlogPost(id: $id, reason: $reason, detail: $detail) {
      id
      status
    }
  }
`;
export type ReportBlogPostMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ReportBlogPostMutation,
    ReportBlogPostMutationVariables
  >,
) => Promise<any>;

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
export function useReportBlogPostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ReportBlogPostMutation,
    ReportBlogPostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ReportBlogPostMutation,
    ReportBlogPostMutationVariables
  >(ReportBlogPostDocument, options);
}
export type ReportBlogPostMutationHookResult = ReturnType<
  typeof useReportBlogPostMutation
>;
export type ReportBlogPostMutationResult =
  ApolloReactCommon.MutationResult<ReportBlogPostMutation>;
export type ReportBlogPostMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ReportBlogPostMutation,
    ReportBlogPostMutationVariables
  >;
export const ReportBlogCommentDocument = gql`
  mutation ReportBlogComment(
    $id: ID!
    $reason: BlogReportReason!
    $detail: String
  ) {
    reportBlogComment(id: $id, reason: $reason, detail: $detail) {
      id
      status
    }
  }
`;
export type ReportBlogCommentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ReportBlogCommentMutation,
    ReportBlogCommentMutationVariables
  >,
) => Promise<any>;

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
export function useReportBlogCommentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ReportBlogCommentMutation,
    ReportBlogCommentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ReportBlogCommentMutation,
    ReportBlogCommentMutationVariables
  >(ReportBlogCommentDocument, options);
}
export type ReportBlogCommentMutationHookResult = ReturnType<
  typeof useReportBlogCommentMutation
>;
export type ReportBlogCommentMutationResult =
  ApolloReactCommon.MutationResult<ReportBlogCommentMutation>;
export type ReportBlogCommentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ReportBlogCommentMutation,
    ReportBlogCommentMutationVariables
  >;
export const SaveBlogPostDocument = gql`
  mutation SaveBlogPost($id: ID!) {
    saveBlogPost(id: $id) {
      postId
      saved
    }
  }
`;
export type SaveBlogPostMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SaveBlogPostMutation,
    SaveBlogPostMutationVariables
  >,
) => Promise<any>;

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
export function useSaveBlogPostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SaveBlogPostMutation,
    SaveBlogPostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SaveBlogPostMutation,
    SaveBlogPostMutationVariables
  >(SaveBlogPostDocument, options);
}
export type SaveBlogPostMutationHookResult = ReturnType<
  typeof useSaveBlogPostMutation
>;
export type SaveBlogPostMutationResult =
  ApolloReactCommon.MutationResult<SaveBlogPostMutation>;
export type SaveBlogPostMutationOptions = ApolloReactCommon.MutationHookOptions<
  SaveBlogPostMutation,
  SaveBlogPostMutationVariables
>;
export const UnsaveBlogPostDocument = gql`
  mutation UnsaveBlogPost($id: ID!) {
    unsaveBlogPost(id: $id) {
      postId
      saved
    }
  }
`;
export type UnsaveBlogPostMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UnsaveBlogPostMutation,
    UnsaveBlogPostMutationVariables
  >,
) => Promise<any>;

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
export function useUnsaveBlogPostMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UnsaveBlogPostMutation,
    UnsaveBlogPostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UnsaveBlogPostMutation,
    UnsaveBlogPostMutationVariables
  >(UnsaveBlogPostDocument, options);
}
export type UnsaveBlogPostMutationHookResult = ReturnType<
  typeof useUnsaveBlogPostMutation
>;
export type UnsaveBlogPostMutationResult =
  ApolloReactCommon.MutationResult<UnsaveBlogPostMutation>;
export type UnsaveBlogPostMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UnsaveBlogPostMutation,
    UnsaveBlogPostMutationVariables
  >;
export const SavedBlogPostsDocument = gql`
  query SavedBlogPosts($page: Int, $size: Int) {
    savedBlogPosts(page: $page, size: $size) {
      ...BlogPostPageFields
    }
  }
  ${BlogPostPageFieldsFragmentDoc}
`;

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
export function useSavedBlogPostsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    SavedBlogPostsQuery,
    SavedBlogPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    SavedBlogPostsQuery,
    SavedBlogPostsQueryVariables
  >(SavedBlogPostsDocument, options);
}
export function useSavedBlogPostsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    SavedBlogPostsQuery,
    SavedBlogPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    SavedBlogPostsQuery,
    SavedBlogPostsQueryVariables
  >(SavedBlogPostsDocument, options);
}
export function useSavedBlogPostsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    SavedBlogPostsQuery,
    SavedBlogPostsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SavedBlogPostsQuery,
  SavedBlogPostsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSavedBlogPostsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SavedBlogPostsQuery,
        SavedBlogPostsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SavedBlogPostsQuery | undefined,
  SavedBlogPostsQueryVariables
>;
export function useSavedBlogPostsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SavedBlogPostsQuery,
        SavedBlogPostsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    SavedBlogPostsQuery,
    SavedBlogPostsQueryVariables
  >(SavedBlogPostsDocument, options as any);
}
export type SavedBlogPostsQueryHookResult = ReturnType<
  typeof useSavedBlogPostsQuery
>;
export type SavedBlogPostsLazyQueryHookResult = ReturnType<
  typeof useSavedBlogPostsLazyQuery
>;
export type SavedBlogPostsSuspenseQueryHookResult = ReturnType<
  typeof useSavedBlogPostsSuspenseQuery
>;
export type SavedBlogPostsQueryResult = ApolloReactCommon.QueryResult<
  SavedBlogPostsQuery,
  SavedBlogPostsQueryVariables
>;
export const BlogSavedCountDocument = gql`
  query BlogSavedCount {
    savedBlogPosts(size: 1) {
      totalItems
    }
  }
`;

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
export function useBlogSavedCountQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    BlogSavedCountQuery,
    BlogSavedCountQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    BlogSavedCountQuery,
    BlogSavedCountQueryVariables
  >(BlogSavedCountDocument, options);
}
export function useBlogSavedCountLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    BlogSavedCountQuery,
    BlogSavedCountQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    BlogSavedCountQuery,
    BlogSavedCountQueryVariables
  >(BlogSavedCountDocument, options);
}
export function useBlogSavedCountSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    BlogSavedCountQuery,
    BlogSavedCountQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogSavedCountQuery,
  BlogSavedCountQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogSavedCountSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogSavedCountQuery,
        BlogSavedCountQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogSavedCountQuery | undefined,
  BlogSavedCountQueryVariables
>;
export function useBlogSavedCountSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogSavedCountQuery,
        BlogSavedCountQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    BlogSavedCountQuery,
    BlogSavedCountQueryVariables
  >(BlogSavedCountDocument, options as any);
}
export type BlogSavedCountQueryHookResult = ReturnType<
  typeof useBlogSavedCountQuery
>;
export type BlogSavedCountLazyQueryHookResult = ReturnType<
  typeof useBlogSavedCountLazyQuery
>;
export type BlogSavedCountSuspenseQueryHookResult = ReturnType<
  typeof useBlogSavedCountSuspenseQuery
>;
export type BlogSavedCountQueryResult = ApolloReactCommon.QueryResult<
  BlogSavedCountQuery,
  BlogSavedCountQueryVariables
>;
export const BlogSearchSuggestDocument = gql`
  query BlogSearchSuggest($q: String!, $size: Int) {
    blogPosts(q: $q, sort: NEWEST, page: 0, size: $size) {
      totalItems
      items {
        id
        title
        createdAt
        tags {
          ...BlogTagFields
        }
      }
    }
  }
  ${BlogTagFieldsFragmentDoc}
`;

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
export function useBlogSearchSuggestQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    BlogSearchSuggestQuery,
    BlogSearchSuggestQueryVariables
  > &
    (
      | { variables: BlogSearchSuggestQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    BlogSearchSuggestQuery,
    BlogSearchSuggestQueryVariables
  >(BlogSearchSuggestDocument, options);
}
export function useBlogSearchSuggestLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    BlogSearchSuggestQuery,
    BlogSearchSuggestQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    BlogSearchSuggestQuery,
    BlogSearchSuggestQueryVariables
  >(BlogSearchSuggestDocument, options);
}
export function useBlogSearchSuggestSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    BlogSearchSuggestQuery,
    BlogSearchSuggestQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogSearchSuggestQuery,
  BlogSearchSuggestQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogSearchSuggestSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogSearchSuggestQuery,
        BlogSearchSuggestQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogSearchSuggestQuery | undefined,
  BlogSearchSuggestQueryVariables
>;
export function useBlogSearchSuggestSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogSearchSuggestQuery,
        BlogSearchSuggestQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    BlogSearchSuggestQuery,
    BlogSearchSuggestQueryVariables
  >(BlogSearchSuggestDocument, options as any);
}
export type BlogSearchSuggestQueryHookResult = ReturnType<
  typeof useBlogSearchSuggestQuery
>;
export type BlogSearchSuggestLazyQueryHookResult = ReturnType<
  typeof useBlogSearchSuggestLazyQuery
>;
export type BlogSearchSuggestSuspenseQueryHookResult = ReturnType<
  typeof useBlogSearchSuggestSuspenseQuery
>;
export type BlogSearchSuggestQueryResult = ApolloReactCommon.QueryResult<
  BlogSearchSuggestQuery,
  BlogSearchSuggestQueryVariables
>;
export const BlogTagCatalogueDocument = gql`
  query BlogTagCatalogue {
    blogTagCatalogue {
      skills
      levels
      certificates
    }
  }
`;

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
export function useBlogTagCatalogueQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    BlogTagCatalogueQuery,
    BlogTagCatalogueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    BlogTagCatalogueQuery,
    BlogTagCatalogueQueryVariables
  >(BlogTagCatalogueDocument, options);
}
export function useBlogTagCatalogueLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    BlogTagCatalogueQuery,
    BlogTagCatalogueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    BlogTagCatalogueQuery,
    BlogTagCatalogueQueryVariables
  >(BlogTagCatalogueDocument, options);
}
export function useBlogTagCatalogueSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    BlogTagCatalogueQuery,
    BlogTagCatalogueQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogTagCatalogueQuery,
  BlogTagCatalogueQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlogTagCatalogueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogTagCatalogueQuery,
        BlogTagCatalogueQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlogTagCatalogueQuery | undefined,
  BlogTagCatalogueQueryVariables
>;
export function useBlogTagCatalogueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlogTagCatalogueQuery,
        BlogTagCatalogueQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    BlogTagCatalogueQuery,
    BlogTagCatalogueQueryVariables
  >(BlogTagCatalogueDocument, options as any);
}
export type BlogTagCatalogueQueryHookResult = ReturnType<
  typeof useBlogTagCatalogueQuery
>;
export type BlogTagCatalogueLazyQueryHookResult = ReturnType<
  typeof useBlogTagCatalogueLazyQuery
>;
export type BlogTagCatalogueSuspenseQueryHookResult = ReturnType<
  typeof useBlogTagCatalogueSuspenseQuery
>;
export type BlogTagCatalogueQueryResult = ApolloReactCommon.QueryResult<
  BlogTagCatalogueQuery,
  BlogTagCatalogueQueryVariables
>;
export const ChatConversationDocument = gql`
  query ChatConversation($id: ID!) {
    chatConversation(id: $id) {
      ...ChatConversationFields
      canSend
    }
  }
  ${ChatConversationFieldsFragmentDoc}
`;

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
export function useChatConversationQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    ChatConversationQuery,
    ChatConversationQueryVariables
  > &
    (
      | { variables: ChatConversationQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    ChatConversationQuery,
    ChatConversationQueryVariables
  >(ChatConversationDocument, options);
}
export function useChatConversationLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ChatConversationQuery,
    ChatConversationQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ChatConversationQuery,
    ChatConversationQueryVariables
  >(ChatConversationDocument, options);
}
export function useChatConversationSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ChatConversationQuery,
    ChatConversationQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ChatConversationQuery,
  ChatConversationQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useChatConversationSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ChatConversationQuery,
        ChatConversationQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ChatConversationQuery | undefined,
  ChatConversationQueryVariables
>;
export function useChatConversationSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ChatConversationQuery,
        ChatConversationQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ChatConversationQuery,
    ChatConversationQueryVariables
  >(ChatConversationDocument, options as any);
}
export type ChatConversationQueryHookResult = ReturnType<
  typeof useChatConversationQuery
>;
export type ChatConversationLazyQueryHookResult = ReturnType<
  typeof useChatConversationLazyQuery
>;
export type ChatConversationSuspenseQueryHookResult = ReturnType<
  typeof useChatConversationSuspenseQuery
>;
export type ChatConversationQueryResult = ApolloReactCommon.QueryResult<
  ChatConversationQuery,
  ChatConversationQueryVariables
>;
export const ChatConversationsDocument = gql`
  query ChatConversations($page: Int, $size: Int) {
    chatConversations(page: $page, size: $size) {
      items {
        ...ChatConversationFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${ChatConversationFieldsFragmentDoc}
`;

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
export function useChatConversationsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    ChatConversationsQuery,
    ChatConversationsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    ChatConversationsQuery,
    ChatConversationsQueryVariables
  >(ChatConversationsDocument, options);
}
export function useChatConversationsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ChatConversationsQuery,
    ChatConversationsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ChatConversationsQuery,
    ChatConversationsQueryVariables
  >(ChatConversationsDocument, options);
}
export function useChatConversationsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ChatConversationsQuery,
    ChatConversationsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ChatConversationsQuery,
  ChatConversationsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useChatConversationsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ChatConversationsQuery,
        ChatConversationsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ChatConversationsQuery | undefined,
  ChatConversationsQueryVariables
>;
export function useChatConversationsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ChatConversationsQuery,
        ChatConversationsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ChatConversationsQuery,
    ChatConversationsQueryVariables
  >(ChatConversationsDocument, options as any);
}
export type ChatConversationsQueryHookResult = ReturnType<
  typeof useChatConversationsQuery
>;
export type ChatConversationsLazyQueryHookResult = ReturnType<
  typeof useChatConversationsLazyQuery
>;
export type ChatConversationsSuspenseQueryHookResult = ReturnType<
  typeof useChatConversationsSuspenseQuery
>;
export type ChatConversationsQueryResult = ApolloReactCommon.QueryResult<
  ChatConversationsQuery,
  ChatConversationsQueryVariables
>;
export const StartChatImageUploadDocument = gql`
  mutation StartChatImageUpload(
    $conversationId: ID!
    $contentType: String!
    $contentLength: Int!
  ) {
    startChatImageUpload(
      conversationId: $conversationId
      contentType: $contentType
      contentLength: $contentLength
    ) {
      uploadId
      uploadUrl
      contentType
      expiresInSeconds
    }
  }
`;
export type StartChatImageUploadMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartChatImageUploadMutation,
    StartChatImageUploadMutationVariables
  >,
) => Promise<any>;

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
export function useStartChatImageUploadMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartChatImageUploadMutation,
    StartChatImageUploadMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartChatImageUploadMutation,
    StartChatImageUploadMutationVariables
  >(StartChatImageUploadDocument, options);
}
export type StartChatImageUploadMutationHookResult = ReturnType<
  typeof useStartChatImageUploadMutation
>;
export type StartChatImageUploadMutationResult =
  ApolloReactCommon.MutationResult<StartChatImageUploadMutation>;
export type StartChatImageUploadMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartChatImageUploadMutation,
    StartChatImageUploadMutationVariables
  >;
export const MarkChatReadDocument = gql`
  mutation MarkChatRead($conversationId: ID!, $upToSeq: Float!) {
    markChatRead(conversationId: $conversationId, upToSeq: $upToSeq)
  }
`;
export type MarkChatReadMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    MarkChatReadMutation,
    MarkChatReadMutationVariables
  >,
) => Promise<any>;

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
export function useMarkChatReadMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    MarkChatReadMutation,
    MarkChatReadMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    MarkChatReadMutation,
    MarkChatReadMutationVariables
  >(MarkChatReadDocument, options);
}
export type MarkChatReadMutationHookResult = ReturnType<
  typeof useMarkChatReadMutation
>;
export type MarkChatReadMutationResult =
  ApolloReactCommon.MutationResult<MarkChatReadMutation>;
export type MarkChatReadMutationOptions = ApolloReactCommon.MutationHookOptions<
  MarkChatReadMutation,
  MarkChatReadMutationVariables
>;
export const ChatMessagesDocument = gql`
  query ChatMessages(
    $conversationId: ID!
    $afterSeq: Float
    $beforeSeq: Float
    $limit: Int
  ) {
    chatMessages(
      conversationId: $conversationId
      afterSeq: $afterSeq
      beforeSeq: $beforeSeq
      limit: $limit
    ) {
      ...ChatMessageFields
    }
  }
  ${ChatMessageFieldsFragmentDoc}
`;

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
export function useChatMessagesQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    ChatMessagesQuery,
    ChatMessagesQueryVariables
  > &
    (
      | { variables: ChatMessagesQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    ChatMessagesQuery,
    ChatMessagesQueryVariables
  >(ChatMessagesDocument, options);
}
export function useChatMessagesLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ChatMessagesQuery,
    ChatMessagesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ChatMessagesQuery,
    ChatMessagesQueryVariables
  >(ChatMessagesDocument, options);
}
export function useChatMessagesSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ChatMessagesQuery,
    ChatMessagesQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ChatMessagesQuery,
  ChatMessagesQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useChatMessagesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ChatMessagesQuery,
        ChatMessagesQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ChatMessagesQuery | undefined,
  ChatMessagesQueryVariables
>;
export function useChatMessagesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ChatMessagesQuery,
        ChatMessagesQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ChatMessagesQuery,
    ChatMessagesQueryVariables
  >(ChatMessagesDocument, options as any);
}
export type ChatMessagesQueryHookResult = ReturnType<
  typeof useChatMessagesQuery
>;
export type ChatMessagesLazyQueryHookResult = ReturnType<
  typeof useChatMessagesLazyQuery
>;
export type ChatMessagesSuspenseQueryHookResult = ReturnType<
  typeof useChatMessagesSuspenseQuery
>;
export type ChatMessagesQueryResult = ApolloReactCommon.QueryResult<
  ChatMessagesQuery,
  ChatMessagesQueryVariables
>;
export const OpenChatDocument = gql`
  mutation OpenChat($friendId: ID!) {
    openChat(friendId: $friendId) {
      ...ChatConversationFields
      canSend
    }
  }
  ${ChatConversationFieldsFragmentDoc}
`;
export type OpenChatMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    OpenChatMutation,
    OpenChatMutationVariables
  >,
) => Promise<any>;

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
export function useOpenChatMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    OpenChatMutation,
    OpenChatMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    OpenChatMutation,
    OpenChatMutationVariables
  >(OpenChatDocument, options);
}
export type OpenChatMutationHookResult = ReturnType<typeof useOpenChatMutation>;
export type OpenChatMutationResult =
  ApolloReactCommon.MutationResult<OpenChatMutation>;
export type OpenChatMutationOptions = ApolloReactCommon.MutationHookOptions<
  OpenChatMutation,
  OpenChatMutationVariables
>;
export const RecallChatMessageDocument = gql`
  mutation RecallChatMessage($messageId: ID!) {
    recallChatMessage(messageId: $messageId) {
      ...ChatMessageFields
    }
  }
  ${ChatMessageFieldsFragmentDoc}
`;
export type RecallChatMessageMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RecallChatMessageMutation,
    RecallChatMessageMutationVariables
  >,
) => Promise<any>;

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
export function useRecallChatMessageMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RecallChatMessageMutation,
    RecallChatMessageMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RecallChatMessageMutation,
    RecallChatMessageMutationVariables
  >(RecallChatMessageDocument, options);
}
export type RecallChatMessageMutationHookResult = ReturnType<
  typeof useRecallChatMessageMutation
>;
export type RecallChatMessageMutationResult =
  ApolloReactCommon.MutationResult<RecallChatMessageMutation>;
export type RecallChatMessageMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RecallChatMessageMutation,
    RecallChatMessageMutationVariables
  >;
export const SendChatMessageDocument = gql`
  mutation SendChatMessage(
    $conversationId: ID!
    $clientId: String!
    $body: String
    $imageUploadId: ID
  ) {
    sendChatMessage(
      conversationId: $conversationId
      clientId: $clientId
      body: $body
      imageUploadId: $imageUploadId
    ) {
      ...ChatMessageFields
    }
  }
  ${ChatMessageFieldsFragmentDoc}
`;
export type SendChatMessageMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SendChatMessageMutation,
    SendChatMessageMutationVariables
  >,
) => Promise<any>;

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
export function useSendChatMessageMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SendChatMessageMutation,
    SendChatMessageMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SendChatMessageMutation,
    SendChatMessageMutationVariables
  >(SendChatMessageDocument, options);
}
export type SendChatMessageMutationHookResult = ReturnType<
  typeof useSendChatMessageMutation
>;
export type SendChatMessageMutationResult =
  ApolloReactCommon.MutationResult<SendChatMessageMutation>;
export type SendChatMessageMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SendChatMessageMutation,
    SendChatMessageMutationVariables
  >;
export const ChatSocketTicketDocument = gql`
  mutation ChatSocketTicket {
    chatSocketTicket {
      ticket
      expiresInSeconds
    }
  }
`;
export type ChatSocketTicketMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ChatSocketTicketMutation,
    ChatSocketTicketMutationVariables
  >,
) => Promise<any>;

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
export function useChatSocketTicketMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ChatSocketTicketMutation,
    ChatSocketTicketMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ChatSocketTicketMutation,
    ChatSocketTicketMutationVariables
  >(ChatSocketTicketDocument, options);
}
export type ChatSocketTicketMutationHookResult = ReturnType<
  typeof useChatSocketTicketMutation
>;
export type ChatSocketTicketMutationResult =
  ApolloReactCommon.MutationResult<ChatSocketTicketMutation>;
export type ChatSocketTicketMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ChatSocketTicketMutation,
    ChatSocketTicketMutationVariables
  >;
export const ChatUnreadCountDocument = gql`
  query ChatUnreadCount {
    chatUnreadCount
  }
`;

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
export function useChatUnreadCountQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    ChatUnreadCountQuery,
    ChatUnreadCountQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    ChatUnreadCountQuery,
    ChatUnreadCountQueryVariables
  >(ChatUnreadCountDocument, options);
}
export function useChatUnreadCountLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ChatUnreadCountQuery,
    ChatUnreadCountQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ChatUnreadCountQuery,
    ChatUnreadCountQueryVariables
  >(ChatUnreadCountDocument, options);
}
export function useChatUnreadCountSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ChatUnreadCountQuery,
    ChatUnreadCountQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ChatUnreadCountQuery,
  ChatUnreadCountQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useChatUnreadCountSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ChatUnreadCountQuery,
        ChatUnreadCountQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ChatUnreadCountQuery | undefined,
  ChatUnreadCountQueryVariables
>;
export function useChatUnreadCountSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ChatUnreadCountQuery,
        ChatUnreadCountQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ChatUnreadCountQuery,
    ChatUnreadCountQueryVariables
  >(ChatUnreadCountDocument, options as any);
}
export type ChatUnreadCountQueryHookResult = ReturnType<
  typeof useChatUnreadCountQuery
>;
export type ChatUnreadCountLazyQueryHookResult = ReturnType<
  typeof useChatUnreadCountLazyQuery
>;
export type ChatUnreadCountSuspenseQueryHookResult = ReturnType<
  typeof useChatUnreadCountSuspenseQuery
>;
export type ChatUnreadCountQueryResult = ApolloReactCommon.QueryResult<
  ChatUnreadCountQuery,
  ChatUnreadCountQueryVariables
>;
export const AdminContentDocument = gql`
  query AdminContent(
    $kind: ContentKind!
    $status: ContentStatus
    $title: String
    $page: Int
    $size: Int
  ) {
    adminContent(
      kind: $kind
      status: $status
      title: $title
      page: $page
      size: $size
    ) {
      items {
        ...ContentReviewFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${ContentReviewFieldsFragmentDoc}
`;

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
export function useAdminContentQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AdminContentQuery,
    AdminContentQueryVariables
  > &
    (
      | { variables: AdminContentQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminContentQuery,
    AdminContentQueryVariables
  >(AdminContentDocument, options);
}
export function useAdminContentLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminContentQuery,
    AdminContentQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminContentQuery,
    AdminContentQueryVariables
  >(AdminContentDocument, options);
}
export function useAdminContentSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminContentQuery,
    AdminContentQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminContentQuery,
  AdminContentQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminContentSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminContentQuery,
        AdminContentQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminContentQuery | undefined,
  AdminContentQueryVariables
>;
export function useAdminContentSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminContentQuery,
        AdminContentQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminContentQuery,
    AdminContentQueryVariables
  >(AdminContentDocument, options as any);
}
export type AdminContentQueryHookResult = ReturnType<
  typeof useAdminContentQuery
>;
export type AdminContentLazyQueryHookResult = ReturnType<
  typeof useAdminContentLazyQuery
>;
export type AdminContentSuspenseQueryHookResult = ReturnType<
  typeof useAdminContentSuspenseQuery
>;
export type AdminContentQueryResult = ApolloReactCommon.QueryResult<
  AdminContentQuery,
  AdminContentQueryVariables
>;
export const SubmitContentForReviewDocument = gql`
  mutation SubmitContentForReview($kind: ContentKind!, $id: ID!) {
    submitContentForReview(kind: $kind, id: $id) {
      ...ContentReviewFields
    }
  }
  ${ContentReviewFieldsFragmentDoc}
`;
export type SubmitContentForReviewMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SubmitContentForReviewMutation,
    SubmitContentForReviewMutationVariables
  >,
) => Promise<any>;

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
export function useSubmitContentForReviewMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitContentForReviewMutation,
    SubmitContentForReviewMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SubmitContentForReviewMutation,
    SubmitContentForReviewMutationVariables
  >(SubmitContentForReviewDocument, options);
}
export type SubmitContentForReviewMutationHookResult = ReturnType<
  typeof useSubmitContentForReviewMutation
>;
export type SubmitContentForReviewMutationResult =
  ApolloReactCommon.MutationResult<SubmitContentForReviewMutation>;
export type SubmitContentForReviewMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SubmitContentForReviewMutation,
    SubmitContentForReviewMutationVariables
  >;
export const ApproveContentDocument = gql`
  mutation ApproveContent($kind: ContentKind!, $id: ID!) {
    approveContent(kind: $kind, id: $id) {
      ...ContentReviewFields
    }
  }
  ${ContentReviewFieldsFragmentDoc}
`;
export type ApproveContentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ApproveContentMutation,
    ApproveContentMutationVariables
  >,
) => Promise<any>;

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
export function useApproveContentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ApproveContentMutation,
    ApproveContentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ApproveContentMutation,
    ApproveContentMutationVariables
  >(ApproveContentDocument, options);
}
export type ApproveContentMutationHookResult = ReturnType<
  typeof useApproveContentMutation
>;
export type ApproveContentMutationResult =
  ApolloReactCommon.MutationResult<ApproveContentMutation>;
export type ApproveContentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ApproveContentMutation,
    ApproveContentMutationVariables
  >;
export const RejectContentDocument = gql`
  mutation RejectContent($kind: ContentKind!, $id: ID!, $note: String!) {
    rejectContent(kind: $kind, id: $id, note: $note) {
      ...ContentReviewFields
    }
  }
  ${ContentReviewFieldsFragmentDoc}
`;
export type RejectContentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RejectContentMutation,
    RejectContentMutationVariables
  >,
) => Promise<any>;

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
export function useRejectContentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RejectContentMutation,
    RejectContentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RejectContentMutation,
    RejectContentMutationVariables
  >(RejectContentDocument, options);
}
export type RejectContentMutationHookResult = ReturnType<
  typeof useRejectContentMutation
>;
export type RejectContentMutationResult =
  ApolloReactCommon.MutationResult<RejectContentMutation>;
export type RejectContentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RejectContentMutation,
    RejectContentMutationVariables
  >;
export const PublishContentDocument = gql`
  mutation PublishContent($kind: ContentKind!, $id: ID!) {
    publishContent(kind: $kind, id: $id) {
      ...ContentReviewFields
    }
  }
  ${ContentReviewFieldsFragmentDoc}
`;
export type PublishContentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    PublishContentMutation,
    PublishContentMutationVariables
  >,
) => Promise<any>;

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
export function usePublishContentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    PublishContentMutation,
    PublishContentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    PublishContentMutation,
    PublishContentMutationVariables
  >(PublishContentDocument, options);
}
export type PublishContentMutationHookResult = ReturnType<
  typeof usePublishContentMutation
>;
export type PublishContentMutationResult =
  ApolloReactCommon.MutationResult<PublishContentMutation>;
export type PublishContentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    PublishContentMutation,
    PublishContentMutationVariables
  >;
export const RestoreContentDocument = gql`
  mutation RestoreContent($kind: ContentKind!, $id: ID!) {
    restoreContent(kind: $kind, id: $id) {
      ...ContentReviewFields
    }
  }
  ${ContentReviewFieldsFragmentDoc}
`;
export type RestoreContentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RestoreContentMutation,
    RestoreContentMutationVariables
  >,
) => Promise<any>;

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
export function useRestoreContentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RestoreContentMutation,
    RestoreContentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RestoreContentMutation,
    RestoreContentMutationVariables
  >(RestoreContentDocument, options);
}
export type RestoreContentMutationHookResult = ReturnType<
  typeof useRestoreContentMutation
>;
export type RestoreContentMutationResult =
  ApolloReactCommon.MutationResult<RestoreContentMutation>;
export type RestoreContentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RestoreContentMutation,
    RestoreContentMutationVariables
  >;
export const ArchiveContentDocument = gql`
  mutation ArchiveContent($kind: ContentKind!, $id: ID!) {
    archiveContent(kind: $kind, id: $id) {
      ...ContentReviewFields
    }
  }
  ${ContentReviewFieldsFragmentDoc}
`;
export type ArchiveContentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ArchiveContentMutation,
    ArchiveContentMutationVariables
  >,
) => Promise<any>;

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
export function useArchiveContentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ArchiveContentMutation,
    ArchiveContentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ArchiveContentMutation,
    ArchiveContentMutationVariables
  >(ArchiveContentDocument, options);
}
export type ArchiveContentMutationHookResult = ReturnType<
  typeof useArchiveContentMutation
>;
export type ArchiveContentMutationResult =
  ApolloReactCommon.MutationResult<ArchiveContentMutation>;
export type ArchiveContentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ArchiveContentMutation,
    ArchiveContentMutationVariables
  >;
export const DictationCatalogueDocument = gql`
  query DictationCatalogue(
    $topic: String
    $title: String
    $level: String
    $progress: String
    $order: String
    $page: Int
    $size: Int
  ) {
    dictationCatalogue(
      topic: $topic
      title: $title
      level: $level
      progress: $progress
      order: $order
      page: $page
      size: $size
    ) {
      items {
        ...DictationLessonFields
      }
      page
      size
      totalItems
      totalPages
      continueLesson {
        ...DictationLessonFields
      }
    }
  }
  ${DictationLessonFieldsFragmentDoc}
`;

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
export function useDictationCatalogueQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    DictationCatalogueQuery,
    DictationCatalogueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    DictationCatalogueQuery,
    DictationCatalogueQueryVariables
  >(DictationCatalogueDocument, options);
}
export function useDictationCatalogueLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    DictationCatalogueQuery,
    DictationCatalogueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    DictationCatalogueQuery,
    DictationCatalogueQueryVariables
  >(DictationCatalogueDocument, options);
}
export function useDictationCatalogueSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    DictationCatalogueQuery,
    DictationCatalogueQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationCatalogueQuery,
  DictationCatalogueQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationCatalogueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationCatalogueQuery,
        DictationCatalogueQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationCatalogueQuery | undefined,
  DictationCatalogueQueryVariables
>;
export function useDictationCatalogueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationCatalogueQuery,
        DictationCatalogueQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    DictationCatalogueQuery,
    DictationCatalogueQueryVariables
  >(DictationCatalogueDocument, options as any);
}
export type DictationCatalogueQueryHookResult = ReturnType<
  typeof useDictationCatalogueQuery
>;
export type DictationCatalogueLazyQueryHookResult = ReturnType<
  typeof useDictationCatalogueLazyQuery
>;
export type DictationCatalogueSuspenseQueryHookResult = ReturnType<
  typeof useDictationCatalogueSuspenseQuery
>;
export type DictationCatalogueQueryResult = ApolloReactCommon.QueryResult<
  DictationCatalogueQuery,
  DictationCatalogueQueryVariables
>;
export const DictationLessonsDocument = gql`
  query DictationLessons(
    $topic: String
    $title: String
    $page: Int
    $size: Int
  ) {
    dictationLessons(topic: $topic, title: $title, page: $page, size: $size) {
      items {
        ...DictationLessonFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${DictationLessonFieldsFragmentDoc}
`;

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
export function useDictationLessonsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    DictationLessonsQuery,
    DictationLessonsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    DictationLessonsQuery,
    DictationLessonsQueryVariables
  >(DictationLessonsDocument, options);
}
export function useDictationLessonsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    DictationLessonsQuery,
    DictationLessonsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    DictationLessonsQuery,
    DictationLessonsQueryVariables
  >(DictationLessonsDocument, options);
}
export function useDictationLessonsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    DictationLessonsQuery,
    DictationLessonsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationLessonsQuery,
  DictationLessonsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationLessonsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationLessonsQuery,
        DictationLessonsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationLessonsQuery | undefined,
  DictationLessonsQueryVariables
>;
export function useDictationLessonsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationLessonsQuery,
        DictationLessonsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    DictationLessonsQuery,
    DictationLessonsQueryVariables
  >(DictationLessonsDocument, options as any);
}
export type DictationLessonsQueryHookResult = ReturnType<
  typeof useDictationLessonsQuery
>;
export type DictationLessonsLazyQueryHookResult = ReturnType<
  typeof useDictationLessonsLazyQuery
>;
export type DictationLessonsSuspenseQueryHookResult = ReturnType<
  typeof useDictationLessonsSuspenseQuery
>;
export type DictationLessonsQueryResult = ApolloReactCommon.QueryResult<
  DictationLessonsQuery,
  DictationLessonsQueryVariables
>;
export const DictationLessonDetailDocument = gql`
  query DictationLessonDetail($id: ID!) {
    dictationLesson(id: $id) {
      lesson {
        ...DictationLessonFields
      }
      sentences {
        ...DictationSentenceFields
      }
    }
  }
  ${DictationLessonFieldsFragmentDoc}
  ${DictationSentenceFieldsFragmentDoc}
`;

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
export function useDictationLessonDetailQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    DictationLessonDetailQuery,
    DictationLessonDetailQueryVariables
  > &
    (
      | { variables: DictationLessonDetailQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    DictationLessonDetailQuery,
    DictationLessonDetailQueryVariables
  >(DictationLessonDetailDocument, options);
}
export function useDictationLessonDetailLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    DictationLessonDetailQuery,
    DictationLessonDetailQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    DictationLessonDetailQuery,
    DictationLessonDetailQueryVariables
  >(DictationLessonDetailDocument, options);
}
export function useDictationLessonDetailSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    DictationLessonDetailQuery,
    DictationLessonDetailQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationLessonDetailQuery,
  DictationLessonDetailQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationLessonDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationLessonDetailQuery,
        DictationLessonDetailQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationLessonDetailQuery | undefined,
  DictationLessonDetailQueryVariables
>;
export function useDictationLessonDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationLessonDetailQuery,
        DictationLessonDetailQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    DictationLessonDetailQuery,
    DictationLessonDetailQueryVariables
  >(DictationLessonDetailDocument, options as any);
}
export type DictationLessonDetailQueryHookResult = ReturnType<
  typeof useDictationLessonDetailQuery
>;
export type DictationLessonDetailLazyQueryHookResult = ReturnType<
  typeof useDictationLessonDetailLazyQuery
>;
export type DictationLessonDetailSuspenseQueryHookResult = ReturnType<
  typeof useDictationLessonDetailSuspenseQuery
>;
export type DictationLessonDetailQueryResult = ApolloReactCommon.QueryResult<
  DictationLessonDetailQuery,
  DictationLessonDetailQueryVariables
>;
export const SubmitDictationDocument = gql`
  mutation SubmitDictation(
    $sentenceId: ID!
    $response: String!
    $submissionId: ID
  ) {
    submitDictation(
      sentenceId: $sentenceId
      response: $response
      submissionId: $submissionId
    ) {
      sentenceId
      correctText
      translationVi
      response
      accuracyPercent
      correctWordCount
      totalWordCount
      cleared
    }
  }
`;
export type SubmitDictationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SubmitDictationMutation,
    SubmitDictationMutationVariables
  >,
) => Promise<any>;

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
export function useSubmitDictationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitDictationMutation,
    SubmitDictationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SubmitDictationMutation,
    SubmitDictationMutationVariables
  >(SubmitDictationDocument, options);
}
export type SubmitDictationMutationHookResult = ReturnType<
  typeof useSubmitDictationMutation
>;
export type SubmitDictationMutationResult =
  ApolloReactCommon.MutationResult<SubmitDictationMutation>;
export type SubmitDictationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SubmitDictationMutation,
    SubmitDictationMutationVariables
  >;
export const DictationStatsDocument = gql`
  query DictationStats($periodDays: Int) {
    dictationStats(periodDays: $periodDays) {
      periodDays
      lessonsCompleted
      averageAccuracyPercent
      listeningSeconds
      sentencesPractised
      streakDays
      activity {
        day
        accuracyPercent
        attemptCount
      }
      missedWords {
        word
        missedCount
        correctCount
        accuracyPercent
      }
      difficultSentences {
        sentenceId
        lessonId
        text
        topic
        accuracyPercent
        attemptCount
      }
      history {
        day
        lessonId
        lessonTitle
        sentenceCount
        accuracyPercent
        listeningSeconds
      }
    }
  }
`;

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
export function useDictationStatsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    DictationStatsQuery,
    DictationStatsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    DictationStatsQuery,
    DictationStatsQueryVariables
  >(DictationStatsDocument, options);
}
export function useDictationStatsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    DictationStatsQuery,
    DictationStatsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    DictationStatsQuery,
    DictationStatsQueryVariables
  >(DictationStatsDocument, options);
}
export function useDictationStatsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    DictationStatsQuery,
    DictationStatsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationStatsQuery,
  DictationStatsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationStatsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationStatsQuery,
        DictationStatsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationStatsQuery | undefined,
  DictationStatsQueryVariables
>;
export function useDictationStatsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationStatsQuery,
        DictationStatsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    DictationStatsQuery,
    DictationStatsQueryVariables
  >(DictationStatsDocument, options as any);
}
export type DictationStatsQueryHookResult = ReturnType<
  typeof useDictationStatsQuery
>;
export type DictationStatsLazyQueryHookResult = ReturnType<
  typeof useDictationStatsLazyQuery
>;
export type DictationStatsSuspenseQueryHookResult = ReturnType<
  typeof useDictationStatsSuspenseQuery
>;
export type DictationStatsQueryResult = ApolloReactCommon.QueryResult<
  DictationStatsQuery,
  DictationStatsQueryVariables
>;
export const DictationMistakesDocument = gql`
  query DictationMistakes {
    dictationMistakes {
      sentenceId
      audioUrl
      audioDurationSeconds
      audioStartMs
      audioEndMs
      lessonId
      lessonTitle
      bestAccuracyPercent
      attemptCount
      lastResponse
    }
  }
`;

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
export function useDictationMistakesQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    DictationMistakesQuery,
    DictationMistakesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    DictationMistakesQuery,
    DictationMistakesQueryVariables
  >(DictationMistakesDocument, options);
}
export function useDictationMistakesLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    DictationMistakesQuery,
    DictationMistakesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    DictationMistakesQuery,
    DictationMistakesQueryVariables
  >(DictationMistakesDocument, options);
}
export function useDictationMistakesSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    DictationMistakesQuery,
    DictationMistakesQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationMistakesQuery,
  DictationMistakesQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDictationMistakesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationMistakesQuery,
        DictationMistakesQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DictationMistakesQuery | undefined,
  DictationMistakesQueryVariables
>;
export function useDictationMistakesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DictationMistakesQuery,
        DictationMistakesQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    DictationMistakesQuery,
    DictationMistakesQueryVariables
  >(DictationMistakesDocument, options as any);
}
export type DictationMistakesQueryHookResult = ReturnType<
  typeof useDictationMistakesQuery
>;
export type DictationMistakesLazyQueryHookResult = ReturnType<
  typeof useDictationMistakesLazyQuery
>;
export type DictationMistakesSuspenseQueryHookResult = ReturnType<
  typeof useDictationMistakesSuspenseQuery
>;
export type DictationMistakesQueryResult = ApolloReactCommon.QueryResult<
  DictationMistakesQuery,
  DictationMistakesQueryVariables
>;
export const AdminExamsDocument = gql`
  query AdminExams(
    $status: ExamStatus
    $examType: ExamType
    $title: String
    $page: Int
    $size: Int
  ) {
    adminExams(
      status: $status
      examType: $examType
      title: $title
      page: $page
      size: $size
    ) {
      items {
        ...AdminExamFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${AdminExamFieldsFragmentDoc}
`;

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
export function useAdminExamsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AdminExamsQuery,
    AdminExamsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<AdminExamsQuery, AdminExamsQueryVariables>(
    AdminExamsDocument,
    options,
  );
}
export function useAdminExamsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminExamsQuery,
    AdminExamsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminExamsQuery,
    AdminExamsQueryVariables
  >(AdminExamsDocument, options);
}
export function useAdminExamsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminExamsQuery,
    AdminExamsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminExamsQuery,
  AdminExamsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminExamsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminExamsQuery,
        AdminExamsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminExamsQuery | undefined,
  AdminExamsQueryVariables
>;
export function useAdminExamsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminExamsQuery,
        AdminExamsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminExamsQuery,
    AdminExamsQueryVariables
  >(AdminExamsDocument, options as any);
}
export type AdminExamsQueryHookResult = ReturnType<typeof useAdminExamsQuery>;
export type AdminExamsLazyQueryHookResult = ReturnType<
  typeof useAdminExamsLazyQuery
>;
export type AdminExamsSuspenseQueryHookResult = ReturnType<
  typeof useAdminExamsSuspenseQuery
>;
export type AdminExamsQueryResult = ApolloReactCommon.QueryResult<
  AdminExamsQuery,
  AdminExamsQueryVariables
>;
export const PublishExamDocument = gql`
  mutation PublishExam($id: ID!) {
    publishExam(id: $id) {
      ...AdminExamShellFields
    }
  }
  ${AdminExamShellFieldsFragmentDoc}
`;
export type PublishExamMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    PublishExamMutation,
    PublishExamMutationVariables
  >,
) => Promise<any>;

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
export function usePublishExamMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    PublishExamMutation,
    PublishExamMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    PublishExamMutation,
    PublishExamMutationVariables
  >(PublishExamDocument, options);
}
export type PublishExamMutationHookResult = ReturnType<
  typeof usePublishExamMutation
>;
export type PublishExamMutationResult =
  ApolloReactCommon.MutationResult<PublishExamMutation>;
export type PublishExamMutationOptions = ApolloReactCommon.MutationHookOptions<
  PublishExamMutation,
  PublishExamMutationVariables
>;
export const RestoreExamDocument = gql`
  mutation RestoreExam($id: ID!) {
    restoreExam(id: $id) {
      ...AdminExamShellFields
    }
  }
  ${AdminExamShellFieldsFragmentDoc}
`;
export type RestoreExamMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RestoreExamMutation,
    RestoreExamMutationVariables
  >,
) => Promise<any>;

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
export function useRestoreExamMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RestoreExamMutation,
    RestoreExamMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RestoreExamMutation,
    RestoreExamMutationVariables
  >(RestoreExamDocument, options);
}
export type RestoreExamMutationHookResult = ReturnType<
  typeof useRestoreExamMutation
>;
export type RestoreExamMutationResult =
  ApolloReactCommon.MutationResult<RestoreExamMutation>;
export type RestoreExamMutationOptions = ApolloReactCommon.MutationHookOptions<
  RestoreExamMutation,
  RestoreExamMutationVariables
>;
export const ArchiveExamDocument = gql`
  mutation ArchiveExam($id: ID!) {
    archiveExam(id: $id) {
      ...AdminExamShellFields
    }
  }
  ${AdminExamShellFieldsFragmentDoc}
`;
export type ArchiveExamMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ArchiveExamMutation,
    ArchiveExamMutationVariables
  >,
) => Promise<any>;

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
export function useArchiveExamMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ArchiveExamMutation,
    ArchiveExamMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ArchiveExamMutation,
    ArchiveExamMutationVariables
  >(ArchiveExamDocument, options);
}
export type ArchiveExamMutationHookResult = ReturnType<
  typeof useArchiveExamMutation
>;
export type ArchiveExamMutationResult =
  ApolloReactCommon.MutationResult<ArchiveExamMutation>;
export type ArchiveExamMutationOptions = ApolloReactCommon.MutationHookOptions<
  ArchiveExamMutation,
  ArchiveExamMutationVariables
>;
export const SubmitExamForReviewDocument = gql`
  mutation SubmitExamForReview($id: ID!) {
    submitExamForReview(id: $id) {
      ...AdminExamShellFields
    }
  }
  ${AdminExamShellFieldsFragmentDoc}
`;
export type SubmitExamForReviewMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SubmitExamForReviewMutation,
    SubmitExamForReviewMutationVariables
  >,
) => Promise<any>;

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
export function useSubmitExamForReviewMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitExamForReviewMutation,
    SubmitExamForReviewMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SubmitExamForReviewMutation,
    SubmitExamForReviewMutationVariables
  >(SubmitExamForReviewDocument, options);
}
export type SubmitExamForReviewMutationHookResult = ReturnType<
  typeof useSubmitExamForReviewMutation
>;
export type SubmitExamForReviewMutationResult =
  ApolloReactCommon.MutationResult<SubmitExamForReviewMutation>;
export type SubmitExamForReviewMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SubmitExamForReviewMutation,
    SubmitExamForReviewMutationVariables
  >;
export const ApproveExamDocument = gql`
  mutation ApproveExam($id: ID!) {
    approveExam(id: $id) {
      ...AdminExamShellFields
    }
  }
  ${AdminExamShellFieldsFragmentDoc}
`;
export type ApproveExamMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ApproveExamMutation,
    ApproveExamMutationVariables
  >,
) => Promise<any>;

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
export function useApproveExamMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ApproveExamMutation,
    ApproveExamMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ApproveExamMutation,
    ApproveExamMutationVariables
  >(ApproveExamDocument, options);
}
export type ApproveExamMutationHookResult = ReturnType<
  typeof useApproveExamMutation
>;
export type ApproveExamMutationResult =
  ApolloReactCommon.MutationResult<ApproveExamMutation>;
export type ApproveExamMutationOptions = ApolloReactCommon.MutationHookOptions<
  ApproveExamMutation,
  ApproveExamMutationVariables
>;
export const RejectExamDocument = gql`
  mutation RejectExam($id: ID!, $note: String!) {
    rejectExam(id: $id, note: $note) {
      ...AdminExamShellFields
    }
  }
  ${AdminExamShellFieldsFragmentDoc}
`;
export type RejectExamMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RejectExamMutation,
    RejectExamMutationVariables
  >,
) => Promise<any>;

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
export function useRejectExamMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RejectExamMutation,
    RejectExamMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RejectExamMutation,
    RejectExamMutationVariables
  >(RejectExamDocument, options);
}
export type RejectExamMutationHookResult = ReturnType<
  typeof useRejectExamMutation
>;
export type RejectExamMutationResult =
  ApolloReactCommon.MutationResult<RejectExamMutation>;
export type RejectExamMutationOptions = ApolloReactCommon.MutationHookOptions<
  RejectExamMutation,
  RejectExamMutationVariables
>;
export const StartFullTestPaperDocument = gql`
  mutation StartFullTestPaper($sittingId: ID!, $onOpen: OpenAttemptChoice) {
    startFullTestPaper(sittingId: $sittingId, onOpen: $onOpen) {
      ...ExamAttemptFields
    }
  }
  ${ExamAttemptFieldsFragmentDoc}
`;
export type StartFullTestPaperMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartFullTestPaperMutation,
    StartFullTestPaperMutationVariables
  >,
) => Promise<any>;

/**
 * __useStartFullTestPaperMutation__
 *
 * To run a mutation, you first call `useStartFullTestPaperMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartFullTestPaperMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startFullTestPaperMutation, { data, loading, error }] = useStartFullTestPaperMutation({
 *   variables: {
 *      sittingId: // value for 'sittingId'
 *      onOpen: // value for 'onOpen'
 *   },
 * });
 */
export function useStartFullTestPaperMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartFullTestPaperMutation,
    StartFullTestPaperMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartFullTestPaperMutation,
    StartFullTestPaperMutationVariables
  >(StartFullTestPaperDocument, options);
}
export type StartFullTestPaperMutationHookResult = ReturnType<
  typeof useStartFullTestPaperMutation
>;
export type StartFullTestPaperMutationResult =
  ApolloReactCommon.MutationResult<StartFullTestPaperMutation>;
export type StartFullTestPaperMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartFullTestPaperMutation,
    StartFullTestPaperMutationVariables
  >;
export const ActiveExamAttemptDocument = gql`
  query ActiveExamAttempt($examId: ID!, $mode: ExamAttemptMode!) {
    activeExamAttempt(examId: $examId, mode: $mode) {
      ...ExamAttemptFields
    }
  }
  ${ExamAttemptFieldsFragmentDoc}
`;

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
export function useActiveExamAttemptQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    ActiveExamAttemptQuery,
    ActiveExamAttemptQueryVariables
  > &
    (
      | { variables: ActiveExamAttemptQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    ActiveExamAttemptQuery,
    ActiveExamAttemptQueryVariables
  >(ActiveExamAttemptDocument, options);
}
export function useActiveExamAttemptLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ActiveExamAttemptQuery,
    ActiveExamAttemptQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ActiveExamAttemptQuery,
    ActiveExamAttemptQueryVariables
  >(ActiveExamAttemptDocument, options);
}
export function useActiveExamAttemptSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ActiveExamAttemptQuery,
    ActiveExamAttemptQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ActiveExamAttemptQuery,
  ActiveExamAttemptQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useActiveExamAttemptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ActiveExamAttemptQuery,
        ActiveExamAttemptQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ActiveExamAttemptQuery | undefined,
  ActiveExamAttemptQueryVariables
>;
export function useActiveExamAttemptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ActiveExamAttemptQuery,
        ActiveExamAttemptQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ActiveExamAttemptQuery,
    ActiveExamAttemptQueryVariables
  >(ActiveExamAttemptDocument, options as any);
}
export type ActiveExamAttemptQueryHookResult = ReturnType<
  typeof useActiveExamAttemptQuery
>;
export type ActiveExamAttemptLazyQueryHookResult = ReturnType<
  typeof useActiveExamAttemptLazyQuery
>;
export type ActiveExamAttemptSuspenseQueryHookResult = ReturnType<
  typeof useActiveExamAttemptSuspenseQuery
>;
export type ActiveExamAttemptQueryResult = ApolloReactCommon.QueryResult<
  ActiveExamAttemptQuery,
  ActiveExamAttemptQueryVariables
>;
export const ExamDraftDocument = gql`
  query ExamDraft($attemptId: ID!) {
    examDraft(attemptId: $attemptId) {
      answers {
        questionId
        selectedOptionIds
        textAnswer
      }
      version
      savedAt
    }
  }
`;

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
export function useExamDraftQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    ExamDraftQuery,
    ExamDraftQueryVariables
  > &
    (
      { variables: ExamDraftQueryVariables; skip?: boolean } | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<ExamDraftQuery, ExamDraftQueryVariables>(
    ExamDraftDocument,
    options,
  );
}
export function useExamDraftLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ExamDraftQuery,
    ExamDraftQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<ExamDraftQuery, ExamDraftQueryVariables>(
    ExamDraftDocument,
    options,
  );
}
export function useExamDraftSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ExamDraftQuery,
    ExamDraftQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamDraftQuery,
  ExamDraftQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamDraftSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamDraftQuery,
        ExamDraftQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamDraftQuery | undefined,
  ExamDraftQueryVariables
>;
export function useExamDraftSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamDraftQuery,
        ExamDraftQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ExamDraftQuery,
    ExamDraftQueryVariables
  >(ExamDraftDocument, options as any);
}
export type ExamDraftQueryHookResult = ReturnType<typeof useExamDraftQuery>;
export type ExamDraftLazyQueryHookResult = ReturnType<
  typeof useExamDraftLazyQuery
>;
export type ExamDraftSuspenseQueryHookResult = ReturnType<
  typeof useExamDraftSuspenseQuery
>;
export type ExamDraftQueryResult = ApolloReactCommon.QueryResult<
  ExamDraftQuery,
  ExamDraftQueryVariables
>;
export const SaveExamDraftDocument = gql`
  mutation SaveExamDraft(
    $attemptId: ID!
    $version: Int!
    $answers: [SubmitAnswerInput!]!
  ) {
    saveExamDraft(attemptId: $attemptId, version: $version, answers: $answers) {
      answers {
        questionId
        selectedOptionIds
        textAnswer
      }
      version
      savedAt
    }
  }
`;
export type SaveExamDraftMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SaveExamDraftMutation,
    SaveExamDraftMutationVariables
  >,
) => Promise<any>;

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
export function useSaveExamDraftMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SaveExamDraftMutation,
    SaveExamDraftMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SaveExamDraftMutation,
    SaveExamDraftMutationVariables
  >(SaveExamDraftDocument, options);
}
export type SaveExamDraftMutationHookResult = ReturnType<
  typeof useSaveExamDraftMutation
>;
export type SaveExamDraftMutationResult =
  ApolloReactCommon.MutationResult<SaveExamDraftMutation>;
export type SaveExamDraftMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SaveExamDraftMutation,
    SaveExamDraftMutationVariables
  >;
export const StartExamAttemptDocument = gql`
  mutation StartExamAttempt($examId: ID!, $input: StartExamAttemptInput) {
    startExamAttempt(examId: $examId, input: $input) {
      ...ExamAttemptFields
    }
  }
  ${ExamAttemptFieldsFragmentDoc}
`;
export type StartExamAttemptMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartExamAttemptMutation,
    StartExamAttemptMutationVariables
  >,
) => Promise<any>;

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
export function useStartExamAttemptMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartExamAttemptMutation,
    StartExamAttemptMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartExamAttemptMutation,
    StartExamAttemptMutationVariables
  >(StartExamAttemptDocument, options);
}
export type StartExamAttemptMutationHookResult = ReturnType<
  typeof useStartExamAttemptMutation
>;
export type StartExamAttemptMutationResult =
  ApolloReactCommon.MutationResult<StartExamAttemptMutation>;
export type StartExamAttemptMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartExamAttemptMutation,
    StartExamAttemptMutationVariables
  >;
export const AttemptPaperDocument = gql`
  query AttemptPaper($attemptId: ID!) {
    attemptPaper(attemptId: $attemptId) {
      id
      title
      description
      examType
      certificateType
      certificateVariant
      targetLevel
      durationSeconds
      maxRawScore
      passScore
      versionNumber
      sections {
        id
        sectionType
        orderNo
        maxRawScore
        scoredByCriteria
        timeLimitSeconds
        parts {
          id
          orderNo
          title
          instruction
          content
          audioUrl
          imageUrl
          questionSets {
            id
            title
            instruction
            orderNo
            content
            audioUrl
            imageUrl
            questions {
              id
              questionType
              content
              difficultyLevel
              skillType
              questionCategory
              orderNo
              maxRawScore
              numberFrom
              numberTo
              choiceLimit
              options {
                id
                content
                orderNo
              }
            }
            setOptions {
              id
              label
              content
              orderNo
            }
          }
        }
      }
    }
  }
`;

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
export function useAttemptPaperQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    AttemptPaperQuery,
    AttemptPaperQueryVariables
  > &
    (
      | { variables: AttemptPaperQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AttemptPaperQuery,
    AttemptPaperQueryVariables
  >(AttemptPaperDocument, options);
}
export function useAttemptPaperLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AttemptPaperQuery,
    AttemptPaperQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AttemptPaperQuery,
    AttemptPaperQueryVariables
  >(AttemptPaperDocument, options);
}
export function useAttemptPaperSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AttemptPaperQuery,
    AttemptPaperQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AttemptPaperQuery,
  AttemptPaperQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAttemptPaperSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AttemptPaperQuery,
        AttemptPaperQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AttemptPaperQuery | undefined,
  AttemptPaperQueryVariables
>;
export function useAttemptPaperSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AttemptPaperQuery,
        AttemptPaperQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AttemptPaperQuery,
    AttemptPaperQueryVariables
  >(AttemptPaperDocument, options as any);
}
export type AttemptPaperQueryHookResult = ReturnType<
  typeof useAttemptPaperQuery
>;
export type AttemptPaperLazyQueryHookResult = ReturnType<
  typeof useAttemptPaperLazyQuery
>;
export type AttemptPaperSuspenseQueryHookResult = ReturnType<
  typeof useAttemptPaperSuspenseQuery
>;
export type AttemptPaperQueryResult = ApolloReactCommon.QueryResult<
  AttemptPaperQuery,
  AttemptPaperQueryVariables
>;
export const SubmitExamAttemptDocument = gql`
  mutation SubmitExamAttempt($attemptId: ID!, $answers: [SubmitAnswerInput!]!) {
    submitExamAttempt(attemptId: $attemptId, answers: $answers) {
      ...ExamAttemptFields
      questions {
        ...AttemptReviewFields
      }
      sections {
        ...AttemptSectionScoreFields
      }
    }
  }
  ${ExamAttemptFieldsFragmentDoc}
  ${AttemptReviewFieldsFragmentDoc}
  ${AttemptSectionScoreFieldsFragmentDoc}
`;
export type SubmitExamAttemptMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SubmitExamAttemptMutation,
    SubmitExamAttemptMutationVariables
  >,
) => Promise<any>;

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
export function useSubmitExamAttemptMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitExamAttemptMutation,
    SubmitExamAttemptMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SubmitExamAttemptMutation,
    SubmitExamAttemptMutationVariables
  >(SubmitExamAttemptDocument, options);
}
export type SubmitExamAttemptMutationHookResult = ReturnType<
  typeof useSubmitExamAttemptMutation
>;
export type SubmitExamAttemptMutationResult =
  ApolloReactCommon.MutationResult<SubmitExamAttemptMutation>;
export type SubmitExamAttemptMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SubmitExamAttemptMutation,
    SubmitExamAttemptMutationVariables
  >;
export const ExamAttemptResultDocument = gql`
  query ExamAttemptResult($id: ID!) {
    examAttempt(id: $id) {
      ...ExamAttemptFields
      questions {
        ...AttemptReviewFields
      }
      sections {
        ...AttemptSectionScoreFields
      }
    }
  }
  ${ExamAttemptFieldsFragmentDoc}
  ${AttemptReviewFieldsFragmentDoc}
  ${AttemptSectionScoreFieldsFragmentDoc}
`;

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
export function useExamAttemptResultQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    ExamAttemptResultQuery,
    ExamAttemptResultQueryVariables
  > &
    (
      | { variables: ExamAttemptResultQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    ExamAttemptResultQuery,
    ExamAttemptResultQueryVariables
  >(ExamAttemptResultDocument, options);
}
export function useExamAttemptResultLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ExamAttemptResultQuery,
    ExamAttemptResultQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ExamAttemptResultQuery,
    ExamAttemptResultQueryVariables
  >(ExamAttemptResultDocument, options);
}
export function useExamAttemptResultSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ExamAttemptResultQuery,
    ExamAttemptResultQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamAttemptResultQuery,
  ExamAttemptResultQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamAttemptResultSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamAttemptResultQuery,
        ExamAttemptResultQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamAttemptResultQuery | undefined,
  ExamAttemptResultQueryVariables
>;
export function useExamAttemptResultSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamAttemptResultQuery,
        ExamAttemptResultQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ExamAttemptResultQuery,
    ExamAttemptResultQueryVariables
  >(ExamAttemptResultDocument, options as any);
}
export type ExamAttemptResultQueryHookResult = ReturnType<
  typeof useExamAttemptResultQuery
>;
export type ExamAttemptResultLazyQueryHookResult = ReturnType<
  typeof useExamAttemptResultLazyQuery
>;
export type ExamAttemptResultSuspenseQueryHookResult = ReturnType<
  typeof useExamAttemptResultSuspenseQuery
>;
export type ExamAttemptResultQueryResult = ApolloReactCommon.QueryResult<
  ExamAttemptResultQuery,
  ExamAttemptResultQueryVariables
>;
export const ExamAttemptHistoryDocument = gql`
  query ExamAttemptHistory($page: Int, $size: Int) {
    examAttempts(page: $page, size: $size) {
      items {
        ...ExamAttemptFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${ExamAttemptFieldsFragmentDoc}
`;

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
export function useExamAttemptHistoryQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    ExamAttemptHistoryQuery,
    ExamAttemptHistoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    ExamAttemptHistoryQuery,
    ExamAttemptHistoryQueryVariables
  >(ExamAttemptHistoryDocument, options);
}
export function useExamAttemptHistoryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ExamAttemptHistoryQuery,
    ExamAttemptHistoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ExamAttemptHistoryQuery,
    ExamAttemptHistoryQueryVariables
  >(ExamAttemptHistoryDocument, options);
}
export function useExamAttemptHistorySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ExamAttemptHistoryQuery,
    ExamAttemptHistoryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamAttemptHistoryQuery,
  ExamAttemptHistoryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamAttemptHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamAttemptHistoryQuery,
        ExamAttemptHistoryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamAttemptHistoryQuery | undefined,
  ExamAttemptHistoryQueryVariables
>;
export function useExamAttemptHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamAttemptHistoryQuery,
        ExamAttemptHistoryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ExamAttemptHistoryQuery,
    ExamAttemptHistoryQueryVariables
  >(ExamAttemptHistoryDocument, options as any);
}
export type ExamAttemptHistoryQueryHookResult = ReturnType<
  typeof useExamAttemptHistoryQuery
>;
export type ExamAttemptHistoryLazyQueryHookResult = ReturnType<
  typeof useExamAttemptHistoryLazyQuery
>;
export type ExamAttemptHistorySuspenseQueryHookResult = ReturnType<
  typeof useExamAttemptHistorySuspenseQuery
>;
export type ExamAttemptHistoryQueryResult = ApolloReactCommon.QueryResult<
  ExamAttemptHistoryQuery,
  ExamAttemptHistoryQueryVariables
>;
export const HeartbeatExamAttemptDocument = gql`
  mutation HeartbeatExamAttempt($attemptId: ID!) {
    heartbeatExamAttempt(attemptId: $attemptId)
  }
`;
export type HeartbeatExamAttemptMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    HeartbeatExamAttemptMutation,
    HeartbeatExamAttemptMutationVariables
  >,
) => Promise<any>;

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
export function useHeartbeatExamAttemptMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    HeartbeatExamAttemptMutation,
    HeartbeatExamAttemptMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    HeartbeatExamAttemptMutation,
    HeartbeatExamAttemptMutationVariables
  >(HeartbeatExamAttemptDocument, options);
}
export type HeartbeatExamAttemptMutationHookResult = ReturnType<
  typeof useHeartbeatExamAttemptMutation
>;
export type HeartbeatExamAttemptMutationResult =
  ApolloReactCommon.MutationResult<HeartbeatExamAttemptMutation>;
export type HeartbeatExamAttemptMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    HeartbeatExamAttemptMutation,
    HeartbeatExamAttemptMutationVariables
  >;
export const ExamLibraryDocument = gql`
  query ExamLibrary(
    $examType: ExamType
    $certificateType: CertificateType
    $certificateVariant: CertificateVariant
    $targetLevel: TargetLevel
    $title: String
    $sortBy: ExamSortBy
    $page: Int
    $size: Int
  ) {
    exams(
      examType: $examType
      certificateType: $certificateType
      certificateVariant: $certificateVariant
      targetLevel: $targetLevel
      title: $title
      sortBy: $sortBy
      page: $page
      size: $size
    ) {
      items {
        id
        title
        description
        examType
        certificateType
        certificateVariant
        targetLevel
        durationSeconds
        maxRawScore
        passScore
        questionCount
        status
        publishedAt
        bestScorePercentage
        attemptStatus
      }
      page
      size
      totalItems
      totalPages
    }
  }
`;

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
export function useExamLibraryQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    ExamLibraryQuery,
    ExamLibraryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<ExamLibraryQuery, ExamLibraryQueryVariables>(
    ExamLibraryDocument,
    options,
  );
}
export function useExamLibraryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ExamLibraryQuery,
    ExamLibraryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ExamLibraryQuery,
    ExamLibraryQueryVariables
  >(ExamLibraryDocument, options);
}
export function useExamLibrarySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ExamLibraryQuery,
    ExamLibraryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamLibraryQuery,
  ExamLibraryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamLibrarySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamLibraryQuery,
        ExamLibraryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamLibraryQuery | undefined,
  ExamLibraryQueryVariables
>;
export function useExamLibrarySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamLibraryQuery,
        ExamLibraryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ExamLibraryQuery,
    ExamLibraryQueryVariables
  >(ExamLibraryDocument, options as any);
}
export type ExamLibraryQueryHookResult = ReturnType<typeof useExamLibraryQuery>;
export type ExamLibraryLazyQueryHookResult = ReturnType<
  typeof useExamLibraryLazyQuery
>;
export type ExamLibrarySuspenseQueryHookResult = ReturnType<
  typeof useExamLibrarySuspenseQuery
>;
export type ExamLibraryQueryResult = ApolloReactCommon.QueryResult<
  ExamLibraryQuery,
  ExamLibraryQueryVariables
>;
export const ExamDetailDocument = gql`
  query ExamDetail($id: ID!) {
    exam(id: $id) {
      id
      title
      description
      examType
      certificateType
      certificateVariant
      targetLevel
      durationSeconds
      maxRawScore
      passScore
      questionCount
      status
      publishedAt
      bestScorePercentage
      attemptStatus
    }
  }
`;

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
export function useExamDetailQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    ExamDetailQuery,
    ExamDetailQueryVariables
  > &
    (
      | { variables: ExamDetailQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<ExamDetailQuery, ExamDetailQueryVariables>(
    ExamDetailDocument,
    options,
  );
}
export function useExamDetailLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ExamDetailQuery,
    ExamDetailQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ExamDetailQuery,
    ExamDetailQueryVariables
  >(ExamDetailDocument, options);
}
export function useExamDetailSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ExamDetailQuery,
    ExamDetailQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamDetailQuery,
  ExamDetailQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamDetailQuery,
        ExamDetailQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamDetailQuery | undefined,
  ExamDetailQueryVariables
>;
export function useExamDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamDetailQuery,
        ExamDetailQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ExamDetailQuery,
    ExamDetailQueryVariables
  >(ExamDetailDocument, options as any);
}
export type ExamDetailQueryHookResult = ReturnType<typeof useExamDetailQuery>;
export type ExamDetailLazyQueryHookResult = ReturnType<
  typeof useExamDetailLazyQuery
>;
export type ExamDetailSuspenseQueryHookResult = ReturnType<
  typeof useExamDetailSuspenseQuery
>;
export type ExamDetailQueryResult = ApolloReactCommon.QueryResult<
  ExamDetailQuery,
  ExamDetailQueryVariables
>;
export const PlacementExamDocument = gql`
  query PlacementExam {
    placementExam {
      id
      title
      description
      durationSeconds
      questionCount
    }
  }
`;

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
export function usePlacementExamQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    PlacementExamQuery,
    PlacementExamQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    PlacementExamQuery,
    PlacementExamQueryVariables
  >(PlacementExamDocument, options);
}
export function usePlacementExamLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    PlacementExamQuery,
    PlacementExamQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    PlacementExamQuery,
    PlacementExamQueryVariables
  >(PlacementExamDocument, options);
}
export function usePlacementExamSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    PlacementExamQuery,
    PlacementExamQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  PlacementExamQuery,
  PlacementExamQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function usePlacementExamSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        PlacementExamQuery,
        PlacementExamQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  PlacementExamQuery | undefined,
  PlacementExamQueryVariables
>;
export function usePlacementExamSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        PlacementExamQuery,
        PlacementExamQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    PlacementExamQuery,
    PlacementExamQueryVariables
  >(PlacementExamDocument, options as any);
}
export type PlacementExamQueryHookResult = ReturnType<
  typeof usePlacementExamQuery
>;
export type PlacementExamLazyQueryHookResult = ReturnType<
  typeof usePlacementExamLazyQuery
>;
export type PlacementExamSuspenseQueryHookResult = ReturnType<
  typeof usePlacementExamSuspenseQuery
>;
export type PlacementExamQueryResult = ApolloReactCommon.QueryResult<
  PlacementExamQuery,
  PlacementExamQueryVariables
>;
export const ExamOutlineDocument = gql`
  query ExamOutline($examId: ID!) {
    examOutline(examId: $examId) {
      examId
      sections {
        id
        sectionType
        orderNo
        parts {
          id
          orderNo
          title
          questionCount
        }
      }
    }
  }
`;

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
export function useExamOutlineQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    ExamOutlineQuery,
    ExamOutlineQueryVariables
  > &
    (
      | { variables: ExamOutlineQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<ExamOutlineQuery, ExamOutlineQueryVariables>(
    ExamOutlineDocument,
    options,
  );
}
export function useExamOutlineLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    ExamOutlineQuery,
    ExamOutlineQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    ExamOutlineQuery,
    ExamOutlineQueryVariables
  >(ExamOutlineDocument, options);
}
export function useExamOutlineSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    ExamOutlineQuery,
    ExamOutlineQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamOutlineQuery,
  ExamOutlineQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useExamOutlineSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamOutlineQuery,
        ExamOutlineQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  ExamOutlineQuery | undefined,
  ExamOutlineQueryVariables
>;
export function useExamOutlineSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        ExamOutlineQuery,
        ExamOutlineQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    ExamOutlineQuery,
    ExamOutlineQueryVariables
  >(ExamOutlineDocument, options as any);
}
export type ExamOutlineQueryHookResult = ReturnType<typeof useExamOutlineQuery>;
export type ExamOutlineLazyQueryHookResult = ReturnType<
  typeof useExamOutlineLazyQuery
>;
export type ExamOutlineSuspenseQueryHookResult = ReturnType<
  typeof useExamOutlineSuspenseQuery
>;
export type ExamOutlineQueryResult = ApolloReactCommon.QueryResult<
  ExamOutlineQuery,
  ExamOutlineQueryVariables
>;
export const IeltsFullTestCatalogueDocument = gql`
  query IeltsFullTestCatalogue {
    fullTests {
      id
      title
      description
      certificateVariant
    }
    myFullTestSittings(page: 0, size: 50) {
      id
      fullTestId
      status
      overallBand
      provisionalBand
    }
  }
`;

/**
 * __useIeltsFullTestCatalogueQuery__
 *
 * To run a query within a React component, call `useIeltsFullTestCatalogueQuery` and pass it any options that fit your needs.
 * When your component renders, `useIeltsFullTestCatalogueQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useIeltsFullTestCatalogueQuery({
 *   variables: {
 *   },
 * });
 */
export function useIeltsFullTestCatalogueQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    IeltsFullTestCatalogueQuery,
    IeltsFullTestCatalogueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    IeltsFullTestCatalogueQuery,
    IeltsFullTestCatalogueQueryVariables
  >(IeltsFullTestCatalogueDocument, options);
}
export function useIeltsFullTestCatalogueLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    IeltsFullTestCatalogueQuery,
    IeltsFullTestCatalogueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    IeltsFullTestCatalogueQuery,
    IeltsFullTestCatalogueQueryVariables
  >(IeltsFullTestCatalogueDocument, options);
}
export function useIeltsFullTestCatalogueSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    IeltsFullTestCatalogueQuery,
    IeltsFullTestCatalogueQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  IeltsFullTestCatalogueQuery,
  IeltsFullTestCatalogueQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useIeltsFullTestCatalogueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        IeltsFullTestCatalogueQuery,
        IeltsFullTestCatalogueQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  IeltsFullTestCatalogueQuery | undefined,
  IeltsFullTestCatalogueQueryVariables
>;
export function useIeltsFullTestCatalogueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        IeltsFullTestCatalogueQuery,
        IeltsFullTestCatalogueQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    IeltsFullTestCatalogueQuery,
    IeltsFullTestCatalogueQueryVariables
  >(IeltsFullTestCatalogueDocument, options as any);
}
export type IeltsFullTestCatalogueQueryHookResult = ReturnType<
  typeof useIeltsFullTestCatalogueQuery
>;
export type IeltsFullTestCatalogueLazyQueryHookResult = ReturnType<
  typeof useIeltsFullTestCatalogueLazyQuery
>;
export type IeltsFullTestCatalogueSuspenseQueryHookResult = ReturnType<
  typeof useIeltsFullTestCatalogueSuspenseQuery
>;
export type IeltsFullTestCatalogueQueryResult = ApolloReactCommon.QueryResult<
  IeltsFullTestCatalogueQuery,
  IeltsFullTestCatalogueQueryVariables
>;
export const FlashcardSetsDocument = gql`
  query FlashcardSets(
    $scope: FlashcardSetScope
    $topic: String
    $title: String
    $sortBy: String
    $page: Int
    $size: Int
  ) {
    flashcardCatalogueInfo {
      topics
      totalDueCount
    }
    flashcardSets(
      scope: $scope
      topic: $topic
      title: $title
      sortBy: $sortBy
      page: $page
      size: $size
    ) {
      items {
        ...FlashcardSetFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${FlashcardSetFieldsFragmentDoc}
`;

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
export function useFlashcardSetsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FlashcardSetsQuery,
    FlashcardSetsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FlashcardSetsQuery,
    FlashcardSetsQueryVariables
  >(FlashcardSetsDocument, options);
}
export function useFlashcardSetsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FlashcardSetsQuery,
    FlashcardSetsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FlashcardSetsQuery,
    FlashcardSetsQueryVariables
  >(FlashcardSetsDocument, options);
}
export function useFlashcardSetsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FlashcardSetsQuery,
    FlashcardSetsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardSetsQuery,
  FlashcardSetsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardSetsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardSetsQuery,
        FlashcardSetsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardSetsQuery | undefined,
  FlashcardSetsQueryVariables
>;
export function useFlashcardSetsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardSetsQuery,
        FlashcardSetsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FlashcardSetsQuery,
    FlashcardSetsQueryVariables
  >(FlashcardSetsDocument, options as any);
}
export type FlashcardSetsQueryHookResult = ReturnType<
  typeof useFlashcardSetsQuery
>;
export type FlashcardSetsLazyQueryHookResult = ReturnType<
  typeof useFlashcardSetsLazyQuery
>;
export type FlashcardSetsSuspenseQueryHookResult = ReturnType<
  typeof useFlashcardSetsSuspenseQuery
>;
export type FlashcardSetsQueryResult = ApolloReactCommon.QueryResult<
  FlashcardSetsQuery,
  FlashcardSetsQueryVariables
>;
export const FlashcardSetSummaryDocument = gql`
  query FlashcardSetSummary($id: ID!) {
    flashcardSetSummary(id: $id) {
      ...FlashcardSetFields
    }
  }
  ${FlashcardSetFieldsFragmentDoc}
`;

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
export function useFlashcardSetSummaryQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    FlashcardSetSummaryQuery,
    FlashcardSetSummaryQueryVariables
  > &
    (
      | { variables: FlashcardSetSummaryQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FlashcardSetSummaryQuery,
    FlashcardSetSummaryQueryVariables
  >(FlashcardSetSummaryDocument, options);
}
export function useFlashcardSetSummaryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FlashcardSetSummaryQuery,
    FlashcardSetSummaryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FlashcardSetSummaryQuery,
    FlashcardSetSummaryQueryVariables
  >(FlashcardSetSummaryDocument, options);
}
export function useFlashcardSetSummarySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FlashcardSetSummaryQuery,
    FlashcardSetSummaryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardSetSummaryQuery,
  FlashcardSetSummaryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardSetSummarySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardSetSummaryQuery,
        FlashcardSetSummaryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardSetSummaryQuery | undefined,
  FlashcardSetSummaryQueryVariables
>;
export function useFlashcardSetSummarySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardSetSummaryQuery,
        FlashcardSetSummaryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FlashcardSetSummaryQuery,
    FlashcardSetSummaryQueryVariables
  >(FlashcardSetSummaryDocument, options as any);
}
export type FlashcardSetSummaryQueryHookResult = ReturnType<
  typeof useFlashcardSetSummaryQuery
>;
export type FlashcardSetSummaryLazyQueryHookResult = ReturnType<
  typeof useFlashcardSetSummaryLazyQuery
>;
export type FlashcardSetSummarySuspenseQueryHookResult = ReturnType<
  typeof useFlashcardSetSummarySuspenseQuery
>;
export type FlashcardSetSummaryQueryResult = ApolloReactCommon.QueryResult<
  FlashcardSetSummaryQuery,
  FlashcardSetSummaryQueryVariables
>;
export const FlashcardSetDetailDocument = gql`
  query FlashcardSetDetail($id: ID!, $page: Int, $size: Int) {
    flashcardSet(id: $id, page: $page, size: $size) {
      set {
        ...FlashcardSetFields
      }
      cards {
        ...FlashcardFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${FlashcardSetFieldsFragmentDoc}
  ${FlashcardFieldsFragmentDoc}
`;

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
export function useFlashcardSetDetailQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    FlashcardSetDetailQuery,
    FlashcardSetDetailQueryVariables
  > &
    (
      | { variables: FlashcardSetDetailQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FlashcardSetDetailQuery,
    FlashcardSetDetailQueryVariables
  >(FlashcardSetDetailDocument, options);
}
export function useFlashcardSetDetailLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FlashcardSetDetailQuery,
    FlashcardSetDetailQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FlashcardSetDetailQuery,
    FlashcardSetDetailQueryVariables
  >(FlashcardSetDetailDocument, options);
}
export function useFlashcardSetDetailSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FlashcardSetDetailQuery,
    FlashcardSetDetailQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardSetDetailQuery,
  FlashcardSetDetailQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardSetDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardSetDetailQuery,
        FlashcardSetDetailQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardSetDetailQuery | undefined,
  FlashcardSetDetailQueryVariables
>;
export function useFlashcardSetDetailSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardSetDetailQuery,
        FlashcardSetDetailQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FlashcardSetDetailQuery,
    FlashcardSetDetailQueryVariables
  >(FlashcardSetDetailDocument, options as any);
}
export type FlashcardSetDetailQueryHookResult = ReturnType<
  typeof useFlashcardSetDetailQuery
>;
export type FlashcardSetDetailLazyQueryHookResult = ReturnType<
  typeof useFlashcardSetDetailLazyQuery
>;
export type FlashcardSetDetailSuspenseQueryHookResult = ReturnType<
  typeof useFlashcardSetDetailSuspenseQuery
>;
export type FlashcardSetDetailQueryResult = ApolloReactCommon.QueryResult<
  FlashcardSetDetailQuery,
  FlashcardSetDetailQueryVariables
>;
export const FlashcardStudyQueueDocument = gql`
  query FlashcardStudyQueue($setId: ID!, $limit: Int) {
    flashcardStudyQueue(setId: $setId, limit: $limit) {
      ...FlashcardFields
    }
  }
  ${FlashcardFieldsFragmentDoc}
`;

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
export function useFlashcardStudyQueueQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    FlashcardStudyQueueQuery,
    FlashcardStudyQueueQueryVariables
  > &
    (
      | { variables: FlashcardStudyQueueQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FlashcardStudyQueueQuery,
    FlashcardStudyQueueQueryVariables
  >(FlashcardStudyQueueDocument, options);
}
export function useFlashcardStudyQueueLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FlashcardStudyQueueQuery,
    FlashcardStudyQueueQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FlashcardStudyQueueQuery,
    FlashcardStudyQueueQueryVariables
  >(FlashcardStudyQueueDocument, options);
}
export function useFlashcardStudyQueueSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FlashcardStudyQueueQuery,
    FlashcardStudyQueueQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardStudyQueueQuery,
  FlashcardStudyQueueQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardStudyQueueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardStudyQueueQuery,
        FlashcardStudyQueueQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardStudyQueueQuery | undefined,
  FlashcardStudyQueueQueryVariables
>;
export function useFlashcardStudyQueueSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardStudyQueueQuery,
        FlashcardStudyQueueQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FlashcardStudyQueueQuery,
    FlashcardStudyQueueQueryVariables
  >(FlashcardStudyQueueDocument, options as any);
}
export type FlashcardStudyQueueQueryHookResult = ReturnType<
  typeof useFlashcardStudyQueueQuery
>;
export type FlashcardStudyQueueLazyQueryHookResult = ReturnType<
  typeof useFlashcardStudyQueueLazyQuery
>;
export type FlashcardStudyQueueSuspenseQueryHookResult = ReturnType<
  typeof useFlashcardStudyQueueSuspenseQuery
>;
export type FlashcardStudyQueueQueryResult = ApolloReactCommon.QueryResult<
  FlashcardStudyQueueQuery,
  FlashcardStudyQueueQueryVariables
>;
export const RateFlashcardDocument = gql`
  mutation RateFlashcard(
    $flashcardId: ID!
    $rating: ReviewRating!
    $timeSpentSeconds: Int!
  ) {
    rateFlashcard(
      flashcardId: $flashcardId
      rating: $rating
      timeSpentSeconds: $timeSpentSeconds
    ) {
      flashcardId
      status
      repetitions
      intervalDays
      dueAt
      lapseCount
      xpAwarded
    }
  }
`;
export type RateFlashcardMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RateFlashcardMutation,
    RateFlashcardMutationVariables
  >,
) => Promise<any>;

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
export function useRateFlashcardMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RateFlashcardMutation,
    RateFlashcardMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RateFlashcardMutation,
    RateFlashcardMutationVariables
  >(RateFlashcardDocument, options);
}
export type RateFlashcardMutationHookResult = ReturnType<
  typeof useRateFlashcardMutation
>;
export type RateFlashcardMutationResult =
  ApolloReactCommon.MutationResult<RateFlashcardMutation>;
export type RateFlashcardMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RateFlashcardMutation,
    RateFlashcardMutationVariables
  >;
export const FlashcardStatsDocument = gql`
  query FlashcardStats($periodDays: Int) {
    flashcardStats(periodDays: $periodDays) {
      periodDays
      cardsStudied
      retentionPercent
      studySeconds
      streakDays
      activity {
        day
        cardCount
      }
      difficultCards {
        flashcardId
        lemma
        setName
        lapseCount
        lastReviewed
      }
      history {
        day
        setId
        setName
        cardCount
        recallPercent
        studySeconds
      }
    }
  }
`;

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
export function useFlashcardStatsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FlashcardStatsQuery,
    FlashcardStatsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FlashcardStatsQuery,
    FlashcardStatsQueryVariables
  >(FlashcardStatsDocument, options);
}
export function useFlashcardStatsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FlashcardStatsQuery,
    FlashcardStatsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FlashcardStatsQuery,
    FlashcardStatsQueryVariables
  >(FlashcardStatsDocument, options);
}
export function useFlashcardStatsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FlashcardStatsQuery,
    FlashcardStatsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardStatsQuery,
  FlashcardStatsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardStatsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardStatsQuery,
        FlashcardStatsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardStatsQuery | undefined,
  FlashcardStatsQueryVariables
>;
export function useFlashcardStatsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardStatsQuery,
        FlashcardStatsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FlashcardStatsQuery,
    FlashcardStatsQueryVariables
  >(FlashcardStatsDocument, options as any);
}
export type FlashcardStatsQueryHookResult = ReturnType<
  typeof useFlashcardStatsQuery
>;
export type FlashcardStatsLazyQueryHookResult = ReturnType<
  typeof useFlashcardStatsLazyQuery
>;
export type FlashcardStatsSuspenseQueryHookResult = ReturnType<
  typeof useFlashcardStatsSuspenseQuery
>;
export type FlashcardStatsQueryResult = ApolloReactCommon.QueryResult<
  FlashcardStatsQuery,
  FlashcardStatsQueryVariables
>;
export const MyFlashcardSetDocument = gql`
  query MyFlashcardSet($id: ID!) {
    myFlashcardSet(id: $id) {
      ...PersonalFlashcardSetFields
    }
  }
  ${PersonalFlashcardSetFieldsFragmentDoc}
`;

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
export function useMyFlashcardSetQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    MyFlashcardSetQuery,
    MyFlashcardSetQueryVariables
  > &
    (
      | { variables: MyFlashcardSetQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    MyFlashcardSetQuery,
    MyFlashcardSetQueryVariables
  >(MyFlashcardSetDocument, options);
}
export function useMyFlashcardSetLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    MyFlashcardSetQuery,
    MyFlashcardSetQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    MyFlashcardSetQuery,
    MyFlashcardSetQueryVariables
  >(MyFlashcardSetDocument, options);
}
export function useMyFlashcardSetSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    MyFlashcardSetQuery,
    MyFlashcardSetQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  MyFlashcardSetQuery,
  MyFlashcardSetQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useMyFlashcardSetSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        MyFlashcardSetQuery,
        MyFlashcardSetQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  MyFlashcardSetQuery | undefined,
  MyFlashcardSetQueryVariables
>;
export function useMyFlashcardSetSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        MyFlashcardSetQuery,
        MyFlashcardSetQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    MyFlashcardSetQuery,
    MyFlashcardSetQueryVariables
  >(MyFlashcardSetDocument, options as any);
}
export type MyFlashcardSetQueryHookResult = ReturnType<
  typeof useMyFlashcardSetQuery
>;
export type MyFlashcardSetLazyQueryHookResult = ReturnType<
  typeof useMyFlashcardSetLazyQuery
>;
export type MyFlashcardSetSuspenseQueryHookResult = ReturnType<
  typeof useMyFlashcardSetSuspenseQuery
>;
export type MyFlashcardSetQueryResult = ApolloReactCommon.QueryResult<
  MyFlashcardSetQuery,
  MyFlashcardSetQueryVariables
>;
export const CreateMyFlashcardSetDocument = gql`
  mutation CreateMyFlashcardSet($input: SavePersonalFlashcardSetInput!) {
    createMyFlashcardSet(input: $input) {
      ...PersonalFlashcardSetFields
    }
  }
  ${PersonalFlashcardSetFieldsFragmentDoc}
`;
export type CreateMyFlashcardSetMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CreateMyFlashcardSetMutation,
    CreateMyFlashcardSetMutationVariables
  >,
) => Promise<any>;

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
export function useCreateMyFlashcardSetMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CreateMyFlashcardSetMutation,
    CreateMyFlashcardSetMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CreateMyFlashcardSetMutation,
    CreateMyFlashcardSetMutationVariables
  >(CreateMyFlashcardSetDocument, options);
}
export type CreateMyFlashcardSetMutationHookResult = ReturnType<
  typeof useCreateMyFlashcardSetMutation
>;
export type CreateMyFlashcardSetMutationResult =
  ApolloReactCommon.MutationResult<CreateMyFlashcardSetMutation>;
export type CreateMyFlashcardSetMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CreateMyFlashcardSetMutation,
    CreateMyFlashcardSetMutationVariables
  >;
export const UpdateMyFlashcardSetDocument = gql`
  mutation UpdateMyFlashcardSet(
    $id: ID!
    $input: SavePersonalFlashcardSetInput!
  ) {
    updateMyFlashcardSet(id: $id, input: $input) {
      ...PersonalFlashcardSetFields
    }
  }
  ${PersonalFlashcardSetFieldsFragmentDoc}
`;
export type UpdateMyFlashcardSetMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UpdateMyFlashcardSetMutation,
    UpdateMyFlashcardSetMutationVariables
  >,
) => Promise<any>;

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
export function useUpdateMyFlashcardSetMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UpdateMyFlashcardSetMutation,
    UpdateMyFlashcardSetMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UpdateMyFlashcardSetMutation,
    UpdateMyFlashcardSetMutationVariables
  >(UpdateMyFlashcardSetDocument, options);
}
export type UpdateMyFlashcardSetMutationHookResult = ReturnType<
  typeof useUpdateMyFlashcardSetMutation
>;
export type UpdateMyFlashcardSetMutationResult =
  ApolloReactCommon.MutationResult<UpdateMyFlashcardSetMutation>;
export type UpdateMyFlashcardSetMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UpdateMyFlashcardSetMutation,
    UpdateMyFlashcardSetMutationVariables
  >;
export const DeleteMyFlashcardSetDocument = gql`
  mutation DeleteMyFlashcardSet($id: ID!) {
    deleteMyFlashcardSet(id: $id)
  }
`;
export type DeleteMyFlashcardSetMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    DeleteMyFlashcardSetMutation,
    DeleteMyFlashcardSetMutationVariables
  >,
) => Promise<any>;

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
export function useDeleteMyFlashcardSetMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    DeleteMyFlashcardSetMutation,
    DeleteMyFlashcardSetMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    DeleteMyFlashcardSetMutation,
    DeleteMyFlashcardSetMutationVariables
  >(DeleteMyFlashcardSetDocument, options);
}
export type DeleteMyFlashcardSetMutationHookResult = ReturnType<
  typeof useDeleteMyFlashcardSetMutation
>;
export type DeleteMyFlashcardSetMutationResult =
  ApolloReactCommon.MutationResult<DeleteMyFlashcardSetMutation>;
export type DeleteMyFlashcardSetMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    DeleteMyFlashcardSetMutation,
    DeleteMyFlashcardSetMutationVariables
  >;
export const AddMyFlashcardDocument = gql`
  mutation AddMyFlashcard($setId: ID!, $input: PersonalFlashcardInput!) {
    addMyFlashcard(setId: $setId, input: $input) {
      ...PersonalFlashcardFields
    }
  }
  ${PersonalFlashcardFieldsFragmentDoc}
`;
export type AddMyFlashcardMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AddMyFlashcardMutation,
    AddMyFlashcardMutationVariables
  >,
) => Promise<any>;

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
export function useAddMyFlashcardMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AddMyFlashcardMutation,
    AddMyFlashcardMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AddMyFlashcardMutation,
    AddMyFlashcardMutationVariables
  >(AddMyFlashcardDocument, options);
}
export type AddMyFlashcardMutationHookResult = ReturnType<
  typeof useAddMyFlashcardMutation
>;
export type AddMyFlashcardMutationResult =
  ApolloReactCommon.MutationResult<AddMyFlashcardMutation>;
export type AddMyFlashcardMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AddMyFlashcardMutation,
    AddMyFlashcardMutationVariables
  >;
export const UpdateMyFlashcardDocument = gql`
  mutation UpdateMyFlashcard(
    $setId: ID!
    $cardId: ID!
    $input: PersonalFlashcardInput!
  ) {
    updateMyFlashcard(setId: $setId, cardId: $cardId, input: $input) {
      ...PersonalFlashcardFields
    }
  }
  ${PersonalFlashcardFieldsFragmentDoc}
`;
export type UpdateMyFlashcardMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UpdateMyFlashcardMutation,
    UpdateMyFlashcardMutationVariables
  >,
) => Promise<any>;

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
export function useUpdateMyFlashcardMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UpdateMyFlashcardMutation,
    UpdateMyFlashcardMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UpdateMyFlashcardMutation,
    UpdateMyFlashcardMutationVariables
  >(UpdateMyFlashcardDocument, options);
}
export type UpdateMyFlashcardMutationHookResult = ReturnType<
  typeof useUpdateMyFlashcardMutation
>;
export type UpdateMyFlashcardMutationResult =
  ApolloReactCommon.MutationResult<UpdateMyFlashcardMutation>;
export type UpdateMyFlashcardMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    UpdateMyFlashcardMutation,
    UpdateMyFlashcardMutationVariables
  >;
export const DeleteMyFlashcardDocument = gql`
  mutation DeleteMyFlashcard($setId: ID!, $cardId: ID!) {
    deleteMyFlashcard(setId: $setId, cardId: $cardId)
  }
`;
export type DeleteMyFlashcardMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    DeleteMyFlashcardMutation,
    DeleteMyFlashcardMutationVariables
  >,
) => Promise<any>;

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
export function useDeleteMyFlashcardMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    DeleteMyFlashcardMutation,
    DeleteMyFlashcardMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    DeleteMyFlashcardMutation,
    DeleteMyFlashcardMutationVariables
  >(DeleteMyFlashcardDocument, options);
}
export type DeleteMyFlashcardMutationHookResult = ReturnType<
  typeof useDeleteMyFlashcardMutation
>;
export type DeleteMyFlashcardMutationResult =
  ApolloReactCommon.MutationResult<DeleteMyFlashcardMutation>;
export type DeleteMyFlashcardMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    DeleteMyFlashcardMutation,
    DeleteMyFlashcardMutationVariables
  >;
export const FlashcardTopicsDocument = gql`
  query FlashcardTopics {
    flashcardCatalogueInfo {
      topics
    }
  }
`;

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
export function useFlashcardTopicsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FlashcardTopicsQuery,
    FlashcardTopicsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FlashcardTopicsQuery,
    FlashcardTopicsQueryVariables
  >(FlashcardTopicsDocument, options);
}
export function useFlashcardTopicsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FlashcardTopicsQuery,
    FlashcardTopicsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FlashcardTopicsQuery,
    FlashcardTopicsQueryVariables
  >(FlashcardTopicsDocument, options);
}
export function useFlashcardTopicsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FlashcardTopicsQuery,
    FlashcardTopicsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardTopicsQuery,
  FlashcardTopicsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFlashcardTopicsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardTopicsQuery,
        FlashcardTopicsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FlashcardTopicsQuery | undefined,
  FlashcardTopicsQueryVariables
>;
export function useFlashcardTopicsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FlashcardTopicsQuery,
        FlashcardTopicsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FlashcardTopicsQuery,
    FlashcardTopicsQueryVariables
  >(FlashcardTopicsDocument, options as any);
}
export type FlashcardTopicsQueryHookResult = ReturnType<
  typeof useFlashcardTopicsQuery
>;
export type FlashcardTopicsLazyQueryHookResult = ReturnType<
  typeof useFlashcardTopicsLazyQuery
>;
export type FlashcardTopicsSuspenseQueryHookResult = ReturnType<
  typeof useFlashcardTopicsSuspenseQuery
>;
export type FlashcardTopicsQueryResult = ApolloReactCommon.QueryResult<
  FlashcardTopicsQuery,
  FlashcardTopicsQueryVariables
>;
export const BlockedUsersDocument = gql`
  query BlockedUsers($page: Int, $size: Int) {
    blockedUsers(page: $page, size: $size) {
      items {
        userId
        displayName
        avatarUrl
        blockedAt
      }
      page
      size
      totalItems
      totalPages
    }
  }
`;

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
export function useBlockedUsersQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    BlockedUsersQuery,
    BlockedUsersQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    BlockedUsersQuery,
    BlockedUsersQueryVariables
  >(BlockedUsersDocument, options);
}
export function useBlockedUsersLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    BlockedUsersQuery,
    BlockedUsersQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    BlockedUsersQuery,
    BlockedUsersQueryVariables
  >(BlockedUsersDocument, options);
}
export function useBlockedUsersSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    BlockedUsersQuery,
    BlockedUsersQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlockedUsersQuery,
  BlockedUsersQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useBlockedUsersSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlockedUsersQuery,
        BlockedUsersQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  BlockedUsersQuery | undefined,
  BlockedUsersQueryVariables
>;
export function useBlockedUsersSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        BlockedUsersQuery,
        BlockedUsersQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    BlockedUsersQuery,
    BlockedUsersQueryVariables
  >(BlockedUsersDocument, options as any);
}
export type BlockedUsersQueryHookResult = ReturnType<
  typeof useBlockedUsersQuery
>;
export type BlockedUsersLazyQueryHookResult = ReturnType<
  typeof useBlockedUsersLazyQuery
>;
export type BlockedUsersSuspenseQueryHookResult = ReturnType<
  typeof useBlockedUsersSuspenseQuery
>;
export type BlockedUsersQueryResult = ApolloReactCommon.QueryResult<
  BlockedUsersQuery,
  BlockedUsersQueryVariables
>;
export const SendFriendRequestDocument = gql`
  mutation SendFriendRequest($addresseeId: ID!) {
    sendFriendRequest(addresseeId: $addresseeId) {
      ...FriendRequestOutcomeFields
    }
  }
  ${FriendRequestOutcomeFieldsFragmentDoc}
`;
export type SendFriendRequestMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SendFriendRequestMutation,
    SendFriendRequestMutationVariables
  >,
) => Promise<any>;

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
export function useSendFriendRequestMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SendFriendRequestMutation,
    SendFriendRequestMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SendFriendRequestMutation,
    SendFriendRequestMutationVariables
  >(SendFriendRequestDocument, options);
}
export type SendFriendRequestMutationHookResult = ReturnType<
  typeof useSendFriendRequestMutation
>;
export type SendFriendRequestMutationResult =
  ApolloReactCommon.MutationResult<SendFriendRequestMutation>;
export type SendFriendRequestMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SendFriendRequestMutation,
    SendFriendRequestMutationVariables
  >;
export const AcceptFriendRequestDocument = gql`
  mutation AcceptFriendRequest($requestId: ID!) {
    acceptFriendRequest(requestId: $requestId) {
      ...FriendRequestOutcomeFields
    }
  }
  ${FriendRequestOutcomeFieldsFragmentDoc}
`;
export type AcceptFriendRequestMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AcceptFriendRequestMutation,
    AcceptFriendRequestMutationVariables
  >,
) => Promise<any>;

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
export function useAcceptFriendRequestMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AcceptFriendRequestMutation,
    AcceptFriendRequestMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AcceptFriendRequestMutation,
    AcceptFriendRequestMutationVariables
  >(AcceptFriendRequestDocument, options);
}
export type AcceptFriendRequestMutationHookResult = ReturnType<
  typeof useAcceptFriendRequestMutation
>;
export type AcceptFriendRequestMutationResult =
  ApolloReactCommon.MutationResult<AcceptFriendRequestMutation>;
export type AcceptFriendRequestMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AcceptFriendRequestMutation,
    AcceptFriendRequestMutationVariables
  >;
export const WithdrawFriendRequestDocument = gql`
  mutation WithdrawFriendRequest($requestId: ID!) {
    withdrawFriendRequest(requestId: $requestId)
  }
`;
export type WithdrawFriendRequestMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    WithdrawFriendRequestMutation,
    WithdrawFriendRequestMutationVariables
  >,
) => Promise<any>;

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
export function useWithdrawFriendRequestMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    WithdrawFriendRequestMutation,
    WithdrawFriendRequestMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    WithdrawFriendRequestMutation,
    WithdrawFriendRequestMutationVariables
  >(WithdrawFriendRequestDocument, options);
}
export type WithdrawFriendRequestMutationHookResult = ReturnType<
  typeof useWithdrawFriendRequestMutation
>;
export type WithdrawFriendRequestMutationResult =
  ApolloReactCommon.MutationResult<WithdrawFriendRequestMutation>;
export type WithdrawFriendRequestMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    WithdrawFriendRequestMutation,
    WithdrawFriendRequestMutationVariables
  >;
export const UnfriendDocument = gql`
  mutation Unfriend($userId: ID!) {
    unfriend(userId: $userId)
  }
`;
export type UnfriendMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UnfriendMutation,
    UnfriendMutationVariables
  >,
) => Promise<any>;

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
export function useUnfriendMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UnfriendMutation,
    UnfriendMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UnfriendMutation,
    UnfriendMutationVariables
  >(UnfriendDocument, options);
}
export type UnfriendMutationHookResult = ReturnType<typeof useUnfriendMutation>;
export type UnfriendMutationResult =
  ApolloReactCommon.MutationResult<UnfriendMutation>;
export type UnfriendMutationOptions = ApolloReactCommon.MutationHookOptions<
  UnfriendMutation,
  UnfriendMutationVariables
>;
export const BlockUserDocument = gql`
  mutation BlockUser($userId: ID!) {
    blockUser(userId: $userId)
  }
`;
export type BlockUserMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    BlockUserMutation,
    BlockUserMutationVariables
  >,
) => Promise<any>;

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
export function useBlockUserMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    BlockUserMutation,
    BlockUserMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    BlockUserMutation,
    BlockUserMutationVariables
  >(BlockUserDocument, options);
}
export type BlockUserMutationHookResult = ReturnType<
  typeof useBlockUserMutation
>;
export type BlockUserMutationResult =
  ApolloReactCommon.MutationResult<BlockUserMutation>;
export type BlockUserMutationOptions = ApolloReactCommon.MutationHookOptions<
  BlockUserMutation,
  BlockUserMutationVariables
>;
export const UnblockUserDocument = gql`
  mutation UnblockUser($userId: ID!) {
    unblockUser(userId: $userId)
  }
`;
export type UnblockUserMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    UnblockUserMutation,
    UnblockUserMutationVariables
  >,
) => Promise<any>;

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
export function useUnblockUserMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    UnblockUserMutation,
    UnblockUserMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    UnblockUserMutation,
    UnblockUserMutationVariables
  >(UnblockUserDocument, options);
}
export type UnblockUserMutationHookResult = ReturnType<
  typeof useUnblockUserMutation
>;
export type UnblockUserMutationResult =
  ApolloReactCommon.MutationResult<UnblockUserMutation>;
export type UnblockUserMutationOptions = ApolloReactCommon.MutationHookOptions<
  UnblockUserMutation,
  UnblockUserMutationVariables
>;
export const IncomingFriendRequestsDocument = gql`
  query IncomingFriendRequests($page: Int, $size: Int) {
    incomingFriendRequests(page: $page, size: $size) {
      items {
        ...FriendRequestFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${FriendRequestFieldsFragmentDoc}
`;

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
export function useIncomingFriendRequestsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    IncomingFriendRequestsQuery,
    IncomingFriendRequestsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    IncomingFriendRequestsQuery,
    IncomingFriendRequestsQueryVariables
  >(IncomingFriendRequestsDocument, options);
}
export function useIncomingFriendRequestsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    IncomingFriendRequestsQuery,
    IncomingFriendRequestsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    IncomingFriendRequestsQuery,
    IncomingFriendRequestsQueryVariables
  >(IncomingFriendRequestsDocument, options);
}
export function useIncomingFriendRequestsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    IncomingFriendRequestsQuery,
    IncomingFriendRequestsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  IncomingFriendRequestsQuery,
  IncomingFriendRequestsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useIncomingFriendRequestsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        IncomingFriendRequestsQuery,
        IncomingFriendRequestsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  IncomingFriendRequestsQuery | undefined,
  IncomingFriendRequestsQueryVariables
>;
export function useIncomingFriendRequestsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        IncomingFriendRequestsQuery,
        IncomingFriendRequestsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    IncomingFriendRequestsQuery,
    IncomingFriendRequestsQueryVariables
  >(IncomingFriendRequestsDocument, options as any);
}
export type IncomingFriendRequestsQueryHookResult = ReturnType<
  typeof useIncomingFriendRequestsQuery
>;
export type IncomingFriendRequestsLazyQueryHookResult = ReturnType<
  typeof useIncomingFriendRequestsLazyQuery
>;
export type IncomingFriendRequestsSuspenseQueryHookResult = ReturnType<
  typeof useIncomingFriendRequestsSuspenseQuery
>;
export type IncomingFriendRequestsQueryResult = ApolloReactCommon.QueryResult<
  IncomingFriendRequestsQuery,
  IncomingFriendRequestsQueryVariables
>;
export const OutgoingFriendRequestsDocument = gql`
  query OutgoingFriendRequests($page: Int, $size: Int) {
    outgoingFriendRequests(page: $page, size: $size) {
      items {
        ...FriendRequestFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${FriendRequestFieldsFragmentDoc}
`;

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
export function useOutgoingFriendRequestsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    OutgoingFriendRequestsQuery,
    OutgoingFriendRequestsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    OutgoingFriendRequestsQuery,
    OutgoingFriendRequestsQueryVariables
  >(OutgoingFriendRequestsDocument, options);
}
export function useOutgoingFriendRequestsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    OutgoingFriendRequestsQuery,
    OutgoingFriendRequestsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    OutgoingFriendRequestsQuery,
    OutgoingFriendRequestsQueryVariables
  >(OutgoingFriendRequestsDocument, options);
}
export function useOutgoingFriendRequestsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    OutgoingFriendRequestsQuery,
    OutgoingFriendRequestsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  OutgoingFriendRequestsQuery,
  OutgoingFriendRequestsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useOutgoingFriendRequestsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        OutgoingFriendRequestsQuery,
        OutgoingFriendRequestsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  OutgoingFriendRequestsQuery | undefined,
  OutgoingFriendRequestsQueryVariables
>;
export function useOutgoingFriendRequestsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        OutgoingFriendRequestsQuery,
        OutgoingFriendRequestsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    OutgoingFriendRequestsQuery,
    OutgoingFriendRequestsQueryVariables
  >(OutgoingFriendRequestsDocument, options as any);
}
export type OutgoingFriendRequestsQueryHookResult = ReturnType<
  typeof useOutgoingFriendRequestsQuery
>;
export type OutgoingFriendRequestsLazyQueryHookResult = ReturnType<
  typeof useOutgoingFriendRequestsLazyQuery
>;
export type OutgoingFriendRequestsSuspenseQueryHookResult = ReturnType<
  typeof useOutgoingFriendRequestsSuspenseQuery
>;
export type OutgoingFriendRequestsQueryResult = ApolloReactCommon.QueryResult<
  OutgoingFriendRequestsQuery,
  OutgoingFriendRequestsQueryVariables
>;
export const FriendsDocument = gql`
  query Friends($page: Int, $size: Int) {
    friends(page: $page, size: $size) {
      items {
        userId
        displayName
        avatarUrl
        friendsSince
      }
      page
      size
      totalItems
      totalPages
    }
  }
`;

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
export function useFriendsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FriendsQuery,
    FriendsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<FriendsQuery, FriendsQueryVariables>(
    FriendsDocument,
    options,
  );
}
export function useFriendsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FriendsQuery,
    FriendsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<FriendsQuery, FriendsQueryVariables>(
    FriendsDocument,
    options,
  );
}
export function useFriendsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FriendsQuery,
    FriendsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<FriendsQuery, FriendsQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFriendsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FriendsQuery,
        FriendsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FriendsQuery | undefined,
  FriendsQueryVariables
>;
export function useFriendsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FriendsQuery,
        FriendsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<FriendsQuery, FriendsQueryVariables>(
    FriendsDocument,
    options as any,
  );
}
export type FriendsQueryHookResult = ReturnType<typeof useFriendsQuery>;
export type FriendsLazyQueryHookResult = ReturnType<typeof useFriendsLazyQuery>;
export type FriendsSuspenseQueryHookResult = ReturnType<
  typeof useFriendsSuspenseQuery
>;
export type FriendsQueryResult = ApolloReactCommon.QueryResult<
  FriendsQuery,
  FriendsQueryVariables
>;
export const IncomingFriendRequestCountDocument = gql`
  query IncomingFriendRequestCount {
    incomingFriendRequestCount
  }
`;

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
export function useIncomingFriendRequestCountQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    IncomingFriendRequestCountQuery,
    IncomingFriendRequestCountQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    IncomingFriendRequestCountQuery,
    IncomingFriendRequestCountQueryVariables
  >(IncomingFriendRequestCountDocument, options);
}
export function useIncomingFriendRequestCountLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    IncomingFriendRequestCountQuery,
    IncomingFriendRequestCountQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    IncomingFriendRequestCountQuery,
    IncomingFriendRequestCountQueryVariables
  >(IncomingFriendRequestCountDocument, options);
}
export function useIncomingFriendRequestCountSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    IncomingFriendRequestCountQuery,
    IncomingFriendRequestCountQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  IncomingFriendRequestCountQuery,
  IncomingFriendRequestCountQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useIncomingFriendRequestCountSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        IncomingFriendRequestCountQuery,
        IncomingFriendRequestCountQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  IncomingFriendRequestCountQuery | undefined,
  IncomingFriendRequestCountQueryVariables
>;
export function useIncomingFriendRequestCountSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        IncomingFriendRequestCountQuery,
        IncomingFriendRequestCountQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    IncomingFriendRequestCountQuery,
    IncomingFriendRequestCountQueryVariables
  >(IncomingFriendRequestCountDocument, options as any);
}
export type IncomingFriendRequestCountQueryHookResult = ReturnType<
  typeof useIncomingFriendRequestCountQuery
>;
export type IncomingFriendRequestCountLazyQueryHookResult = ReturnType<
  typeof useIncomingFriendRequestCountLazyQuery
>;
export type IncomingFriendRequestCountSuspenseQueryHookResult = ReturnType<
  typeof useIncomingFriendRequestCountSuspenseQuery
>;
export type IncomingFriendRequestCountQueryResult =
  ApolloReactCommon.QueryResult<
    IncomingFriendRequestCountQuery,
    IncomingFriendRequestCountQueryVariables
  >;
export const RelationshipDocument = gql`
  query Relationship($userId: ID!) {
    relationship(userId: $userId) {
      ...RelationshipFields
    }
  }
  ${RelationshipFieldsFragmentDoc}
`;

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
export function useRelationshipQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    RelationshipQuery,
    RelationshipQueryVariables
  > &
    (
      | { variables: RelationshipQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    RelationshipQuery,
    RelationshipQueryVariables
  >(RelationshipDocument, options);
}
export function useRelationshipLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    RelationshipQuery,
    RelationshipQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    RelationshipQuery,
    RelationshipQueryVariables
  >(RelationshipDocument, options);
}
export function useRelationshipSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    RelationshipQuery,
    RelationshipQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  RelationshipQuery,
  RelationshipQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useRelationshipSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        RelationshipQuery,
        RelationshipQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  RelationshipQuery | undefined,
  RelationshipQueryVariables
>;
export function useRelationshipSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        RelationshipQuery,
        RelationshipQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    RelationshipQuery,
    RelationshipQueryVariables
  >(RelationshipDocument, options as any);
}
export type RelationshipQueryHookResult = ReturnType<
  typeof useRelationshipQuery
>;
export type RelationshipLazyQueryHookResult = ReturnType<
  typeof useRelationshipLazyQuery
>;
export type RelationshipSuspenseQueryHookResult = ReturnType<
  typeof useRelationshipSuspenseQuery
>;
export type RelationshipQueryResult = ApolloReactCommon.QueryResult<
  RelationshipQuery,
  RelationshipQueryVariables
>;
export const SearchLearnersDocument = gql`
  query SearchLearners($q: String!, $page: Int, $size: Int) {
    searchLearners(q: $q, page: $page, size: $size) {
      items {
        userId
        displayName
        avatarUrl
        relationship
        requestId
      }
      page
      size
      totalItems
      totalPages
    }
  }
`;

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
export function useSearchLearnersQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    SearchLearnersQuery,
    SearchLearnersQueryVariables
  > &
    (
      | { variables: SearchLearnersQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    SearchLearnersQuery,
    SearchLearnersQueryVariables
  >(SearchLearnersDocument, options);
}
export function useSearchLearnersLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    SearchLearnersQuery,
    SearchLearnersQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    SearchLearnersQuery,
    SearchLearnersQueryVariables
  >(SearchLearnersDocument, options);
}
export function useSearchLearnersSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    SearchLearnersQuery,
    SearchLearnersQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SearchLearnersQuery,
  SearchLearnersQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSearchLearnersSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SearchLearnersQuery,
        SearchLearnersQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SearchLearnersQuery | undefined,
  SearchLearnersQueryVariables
>;
export function useSearchLearnersSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SearchLearnersQuery,
        SearchLearnersQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    SearchLearnersQuery,
    SearchLearnersQueryVariables
  >(SearchLearnersDocument, options as any);
}
export type SearchLearnersQueryHookResult = ReturnType<
  typeof useSearchLearnersQuery
>;
export type SearchLearnersLazyQueryHookResult = ReturnType<
  typeof useSearchLearnersLazyQuery
>;
export type SearchLearnersSuspenseQueryHookResult = ReturnType<
  typeof useSearchLearnersSuspenseQuery
>;
export type SearchLearnersQueryResult = ApolloReactCommon.QueryResult<
  SearchLearnersQuery,
  SearchLearnersQueryVariables
>;
export const UserWallDocument = gql`
  query UserWall($userId: ID!, $postsPage: Int, $postsSize: Int) {
    userWall(userId: $userId) {
      userId
      available
      friendCount
      relationship {
        ...RelationshipFields
      }
      profile {
        userId
        displayName
        avatarUrl
        bannerUrl
        staff
        joinedAt
      }
      posts(page: $postsPage, size: $postsSize) {
        ...BlogPostPageFields
      }
    }
  }
  ${RelationshipFieldsFragmentDoc}
  ${BlogPostPageFieldsFragmentDoc}
`;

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
export function useUserWallQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    UserWallQuery,
    UserWallQueryVariables
  > &
    ({ variables: UserWallQueryVariables; skip?: boolean } | { skip: boolean }),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<UserWallQuery, UserWallQueryVariables>(
    UserWallDocument,
    options,
  );
}
export function useUserWallLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    UserWallQuery,
    UserWallQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<UserWallQuery, UserWallQueryVariables>(
    UserWallDocument,
    options,
  );
}
export function useUserWallSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    UserWallQuery,
    UserWallQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  UserWallQuery,
  UserWallQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useUserWallSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        UserWallQuery,
        UserWallQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  UserWallQuery | undefined,
  UserWallQueryVariables
>;
export function useUserWallSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        UserWallQuery,
        UserWallQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    UserWallQuery,
    UserWallQueryVariables
  >(UserWallDocument, options as any);
}
export type UserWallQueryHookResult = ReturnType<typeof useUserWallQuery>;
export type UserWallLazyQueryHookResult = ReturnType<
  typeof useUserWallLazyQuery
>;
export type UserWallSuspenseQueryHookResult = ReturnType<
  typeof useUserWallSuspenseQuery
>;
export type UserWallQueryResult = ApolloReactCommon.QueryResult<
  UserWallQuery,
  UserWallQueryVariables
>;
export const AdminFullTestsDocument = gql`
  query AdminFullTests {
    adminFullTests {
      ...AdminFullTestFields
    }
  }
  ${AdminFullTestFieldsFragmentDoc}
`;

/**
 * __useAdminFullTestsQuery__
 *
 * To run a query within a React component, call `useAdminFullTestsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAdminFullTestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAdminFullTestsQuery({
 *   variables: {
 *   },
 * });
 */
export function useAdminFullTestsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AdminFullTestsQuery,
    AdminFullTestsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminFullTestsQuery,
    AdminFullTestsQueryVariables
  >(AdminFullTestsDocument, options);
}
export function useAdminFullTestsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminFullTestsQuery,
    AdminFullTestsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminFullTestsQuery,
    AdminFullTestsQueryVariables
  >(AdminFullTestsDocument, options);
}
export function useAdminFullTestsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminFullTestsQuery,
    AdminFullTestsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminFullTestsQuery,
  AdminFullTestsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminFullTestsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminFullTestsQuery,
        AdminFullTestsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminFullTestsQuery | undefined,
  AdminFullTestsQueryVariables
>;
export function useAdminFullTestsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminFullTestsQuery,
        AdminFullTestsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminFullTestsQuery,
    AdminFullTestsQueryVariables
  >(AdminFullTestsDocument, options as any);
}
export type AdminFullTestsQueryHookResult = ReturnType<
  typeof useAdminFullTestsQuery
>;
export type AdminFullTestsLazyQueryHookResult = ReturnType<
  typeof useAdminFullTestsLazyQuery
>;
export type AdminFullTestsSuspenseQueryHookResult = ReturnType<
  typeof useAdminFullTestsSuspenseQuery
>;
export type AdminFullTestsQueryResult = ApolloReactCommon.QueryResult<
  AdminFullTestsQuery,
  AdminFullTestsQueryVariables
>;
export const FullTestComponentsDocument = gql`
  query FullTestComponents {
    papers: adminExams(status: PUBLISHED, examType: MOCK, page: 0, size: 100) {
      items {
        id
        title
        certificateType
        certificateVariant
      }
    }
    writingTasks: authoringAssessmentTasks(
      skill: WRITING
      status: PUBLISHED
      page: 0
      size: 100
    ) {
      items {
        id
        title
        taskType
        certificateType
        imageUrl
      }
    }
    speakingTasks: authoringAssessmentTasks(
      skill: SPEAKING
      status: PUBLISHED
      page: 0
      size: 100
    ) {
      items {
        id
        title
        taskType
        certificateType
      }
    }
  }
`;

/**
 * __useFullTestComponentsQuery__
 *
 * To run a query within a React component, call `useFullTestComponentsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFullTestComponentsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFullTestComponentsQuery({
 *   variables: {
 *   },
 * });
 */
export function useFullTestComponentsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FullTestComponentsQuery,
    FullTestComponentsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FullTestComponentsQuery,
    FullTestComponentsQueryVariables
  >(FullTestComponentsDocument, options);
}
export function useFullTestComponentsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FullTestComponentsQuery,
    FullTestComponentsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FullTestComponentsQuery,
    FullTestComponentsQueryVariables
  >(FullTestComponentsDocument, options);
}
export function useFullTestComponentsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FullTestComponentsQuery,
    FullTestComponentsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FullTestComponentsQuery,
  FullTestComponentsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFullTestComponentsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FullTestComponentsQuery,
        FullTestComponentsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FullTestComponentsQuery | undefined,
  FullTestComponentsQueryVariables
>;
export function useFullTestComponentsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FullTestComponentsQuery,
        FullTestComponentsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FullTestComponentsQuery,
    FullTestComponentsQueryVariables
  >(FullTestComponentsDocument, options as any);
}
export type FullTestComponentsQueryHookResult = ReturnType<
  typeof useFullTestComponentsQuery
>;
export type FullTestComponentsLazyQueryHookResult = ReturnType<
  typeof useFullTestComponentsLazyQuery
>;
export type FullTestComponentsSuspenseQueryHookResult = ReturnType<
  typeof useFullTestComponentsSuspenseQuery
>;
export type FullTestComponentsQueryResult = ApolloReactCommon.QueryResult<
  FullTestComponentsQuery,
  FullTestComponentsQueryVariables
>;
export const SaveFullTestDocument = gql`
  mutation SaveFullTest($id: ID, $input: SaveFullTestInput!) {
    saveFullTest(id: $id, input: $input) {
      ...AdminFullTestFields
    }
  }
  ${AdminFullTestFieldsFragmentDoc}
`;
export type SaveFullTestMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SaveFullTestMutation,
    SaveFullTestMutationVariables
  >,
) => Promise<any>;

/**
 * __useSaveFullTestMutation__
 *
 * To run a mutation, you first call `useSaveFullTestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSaveFullTestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [saveFullTestMutation, { data, loading, error }] = useSaveFullTestMutation({
 *   variables: {
 *      id: // value for 'id'
 *      input: // value for 'input'
 *   },
 * });
 */
export function useSaveFullTestMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SaveFullTestMutation,
    SaveFullTestMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SaveFullTestMutation,
    SaveFullTestMutationVariables
  >(SaveFullTestDocument, options);
}
export type SaveFullTestMutationHookResult = ReturnType<
  typeof useSaveFullTestMutation
>;
export type SaveFullTestMutationResult =
  ApolloReactCommon.MutationResult<SaveFullTestMutation>;
export type SaveFullTestMutationOptions = ApolloReactCommon.MutationHookOptions<
  SaveFullTestMutation,
  SaveFullTestMutationVariables
>;
export const SubmitFullTestForReviewDocument = gql`
  mutation SubmitFullTestForReview($id: ID!) {
    submitFullTestForReview(id: $id) {
      ...AdminFullTestFields
    }
  }
  ${AdminFullTestFieldsFragmentDoc}
`;
export type SubmitFullTestForReviewMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SubmitFullTestForReviewMutation,
    SubmitFullTestForReviewMutationVariables
  >,
) => Promise<any>;

/**
 * __useSubmitFullTestForReviewMutation__
 *
 * To run a mutation, you first call `useSubmitFullTestForReviewMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitFullTestForReviewMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitFullTestForReviewMutation, { data, loading, error }] = useSubmitFullTestForReviewMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSubmitFullTestForReviewMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitFullTestForReviewMutation,
    SubmitFullTestForReviewMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SubmitFullTestForReviewMutation,
    SubmitFullTestForReviewMutationVariables
  >(SubmitFullTestForReviewDocument, options);
}
export type SubmitFullTestForReviewMutationHookResult = ReturnType<
  typeof useSubmitFullTestForReviewMutation
>;
export type SubmitFullTestForReviewMutationResult =
  ApolloReactCommon.MutationResult<SubmitFullTestForReviewMutation>;
export type SubmitFullTestForReviewMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SubmitFullTestForReviewMutation,
    SubmitFullTestForReviewMutationVariables
  >;
export const ApproveFullTestDocument = gql`
  mutation ApproveFullTest($id: ID!) {
    approveFullTest(id: $id) {
      ...AdminFullTestFields
    }
  }
  ${AdminFullTestFieldsFragmentDoc}
`;
export type ApproveFullTestMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ApproveFullTestMutation,
    ApproveFullTestMutationVariables
  >,
) => Promise<any>;

/**
 * __useApproveFullTestMutation__
 *
 * To run a mutation, you first call `useApproveFullTestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useApproveFullTestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [approveFullTestMutation, { data, loading, error }] = useApproveFullTestMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useApproveFullTestMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ApproveFullTestMutation,
    ApproveFullTestMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ApproveFullTestMutation,
    ApproveFullTestMutationVariables
  >(ApproveFullTestDocument, options);
}
export type ApproveFullTestMutationHookResult = ReturnType<
  typeof useApproveFullTestMutation
>;
export type ApproveFullTestMutationResult =
  ApolloReactCommon.MutationResult<ApproveFullTestMutation>;
export type ApproveFullTestMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ApproveFullTestMutation,
    ApproveFullTestMutationVariables
  >;
export const RejectFullTestDocument = gql`
  mutation RejectFullTest($id: ID!, $note: String!) {
    rejectFullTest(id: $id, note: $note) {
      ...AdminFullTestFields
    }
  }
  ${AdminFullTestFieldsFragmentDoc}
`;
export type RejectFullTestMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RejectFullTestMutation,
    RejectFullTestMutationVariables
  >,
) => Promise<any>;

/**
 * __useRejectFullTestMutation__
 *
 * To run a mutation, you first call `useRejectFullTestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRejectFullTestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [rejectFullTestMutation, { data, loading, error }] = useRejectFullTestMutation({
 *   variables: {
 *      id: // value for 'id'
 *      note: // value for 'note'
 *   },
 * });
 */
export function useRejectFullTestMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RejectFullTestMutation,
    RejectFullTestMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RejectFullTestMutation,
    RejectFullTestMutationVariables
  >(RejectFullTestDocument, options);
}
export type RejectFullTestMutationHookResult = ReturnType<
  typeof useRejectFullTestMutation
>;
export type RejectFullTestMutationResult =
  ApolloReactCommon.MutationResult<RejectFullTestMutation>;
export type RejectFullTestMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RejectFullTestMutation,
    RejectFullTestMutationVariables
  >;
export const ArchiveFullTestDocument = gql`
  mutation ArchiveFullTest($id: ID!) {
    archiveFullTest(id: $id) {
      ...AdminFullTestFields
    }
  }
  ${AdminFullTestFieldsFragmentDoc}
`;
export type ArchiveFullTestMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ArchiveFullTestMutation,
    ArchiveFullTestMutationVariables
  >,
) => Promise<any>;

/**
 * __useArchiveFullTestMutation__
 *
 * To run a mutation, you first call `useArchiveFullTestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useArchiveFullTestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [archiveFullTestMutation, { data, loading, error }] = useArchiveFullTestMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useArchiveFullTestMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ArchiveFullTestMutation,
    ArchiveFullTestMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ArchiveFullTestMutation,
    ArchiveFullTestMutationVariables
  >(ArchiveFullTestDocument, options);
}
export type ArchiveFullTestMutationHookResult = ReturnType<
  typeof useArchiveFullTestMutation
>;
export type ArchiveFullTestMutationResult =
  ApolloReactCommon.MutationResult<ArchiveFullTestMutation>;
export type ArchiveFullTestMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ArchiveFullTestMutation,
    ArchiveFullTestMutationVariables
  >;
export const FullTestLibraryDocument = gql`
  query FullTestLibrary($page: Int = 0) {
    fullTests {
      id
      title
      description
      certificateVariant
      examId
      writingTask1Id
      writingTask2Id
      speakingPart1Id
      speakingPart2Id
      speakingPart3Id
    }
    myFullTestSittings(page: $page, size: 20) {
      ...FullTestSittingFields
    }
  }
  ${FullTestSittingFieldsFragmentDoc}
`;

/**
 * __useFullTestLibraryQuery__
 *
 * To run a query within a React component, call `useFullTestLibraryQuery` and pass it any options that fit your needs.
 * When your component renders, `useFullTestLibraryQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFullTestLibraryQuery({
 *   variables: {
 *      page: // value for 'page'
 *   },
 * });
 */
export function useFullTestLibraryQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FullTestLibraryQuery,
    FullTestLibraryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FullTestLibraryQuery,
    FullTestLibraryQueryVariables
  >(FullTestLibraryDocument, options);
}
export function useFullTestLibraryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FullTestLibraryQuery,
    FullTestLibraryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FullTestLibraryQuery,
    FullTestLibraryQueryVariables
  >(FullTestLibraryDocument, options);
}
export function useFullTestLibrarySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FullTestLibraryQuery,
    FullTestLibraryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FullTestLibraryQuery,
  FullTestLibraryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFullTestLibrarySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FullTestLibraryQuery,
        FullTestLibraryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FullTestLibraryQuery | undefined,
  FullTestLibraryQueryVariables
>;
export function useFullTestLibrarySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FullTestLibraryQuery,
        FullTestLibraryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FullTestLibraryQuery,
    FullTestLibraryQueryVariables
  >(FullTestLibraryDocument, options as any);
}
export type FullTestLibraryQueryHookResult = ReturnType<
  typeof useFullTestLibraryQuery
>;
export type FullTestLibraryLazyQueryHookResult = ReturnType<
  typeof useFullTestLibraryLazyQuery
>;
export type FullTestLibrarySuspenseQueryHookResult = ReturnType<
  typeof useFullTestLibrarySuspenseQuery
>;
export type FullTestLibraryQueryResult = ApolloReactCommon.QueryResult<
  FullTestLibraryQuery,
  FullTestLibraryQueryVariables
>;
export const StartFullTestAssessmentDocument = gql`
  mutation StartFullTestAssessment(
    $sittingId: ID!
    $slot: FullTestSlot!
    $taskId: ID!
    $contentType: String
    $contentLength: Int
  ) {
    startFullTestAssessment(
      sittingId: $sittingId
      slot: $slot
      taskId: $taskId
      contentType: $contentType
      contentLength: $contentLength
    ) {
      attemptId
      uploadUrl
    }
  }
`;
export type StartFullTestAssessmentMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartFullTestAssessmentMutation,
    StartFullTestAssessmentMutationVariables
  >,
) => Promise<any>;

/**
 * __useStartFullTestAssessmentMutation__
 *
 * To run a mutation, you first call `useStartFullTestAssessmentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartFullTestAssessmentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startFullTestAssessmentMutation, { data, loading, error }] = useStartFullTestAssessmentMutation({
 *   variables: {
 *      sittingId: // value for 'sittingId'
 *      slot: // value for 'slot'
 *      taskId: // value for 'taskId'
 *      contentType: // value for 'contentType'
 *      contentLength: // value for 'contentLength'
 *   },
 * });
 */
export function useStartFullTestAssessmentMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartFullTestAssessmentMutation,
    StartFullTestAssessmentMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartFullTestAssessmentMutation,
    StartFullTestAssessmentMutationVariables
  >(StartFullTestAssessmentDocument, options);
}
export type StartFullTestAssessmentMutationHookResult = ReturnType<
  typeof useStartFullTestAssessmentMutation
>;
export type StartFullTestAssessmentMutationResult =
  ApolloReactCommon.MutationResult<StartFullTestAssessmentMutation>;
export type StartFullTestAssessmentMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartFullTestAssessmentMutation,
    StartFullTestAssessmentMutationVariables
  >;
export const FullTestSittingDocument = gql`
  query FullTestSitting($id: ID!) {
    fullTestSitting(id: $id) {
      ...FullTestSittingFields
    }
  }
  ${FullTestSittingFieldsFragmentDoc}
`;

/**
 * __useFullTestSittingQuery__
 *
 * To run a query within a React component, call `useFullTestSittingQuery` and pass it any options that fit your needs.
 * When your component renders, `useFullTestSittingQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFullTestSittingQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useFullTestSittingQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    FullTestSittingQuery,
    FullTestSittingQueryVariables
  > &
    (
      | { variables: FullTestSittingQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    FullTestSittingQuery,
    FullTestSittingQueryVariables
  >(FullTestSittingDocument, options);
}
export function useFullTestSittingLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FullTestSittingQuery,
    FullTestSittingQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    FullTestSittingQuery,
    FullTestSittingQueryVariables
  >(FullTestSittingDocument, options);
}
export function useFullTestSittingSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FullTestSittingQuery,
    FullTestSittingQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FullTestSittingQuery,
  FullTestSittingQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useFullTestSittingSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FullTestSittingQuery,
        FullTestSittingQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  FullTestSittingQuery | undefined,
  FullTestSittingQueryVariables
>;
export function useFullTestSittingSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FullTestSittingQuery,
        FullTestSittingQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    FullTestSittingQuery,
    FullTestSittingQueryVariables
  >(FullTestSittingDocument, options as any);
}
export type FullTestSittingQueryHookResult = ReturnType<
  typeof useFullTestSittingQuery
>;
export type FullTestSittingLazyQueryHookResult = ReturnType<
  typeof useFullTestSittingLazyQuery
>;
export type FullTestSittingSuspenseQueryHookResult = ReturnType<
  typeof useFullTestSittingSuspenseQuery
>;
export type FullTestSittingQueryResult = ApolloReactCommon.QueryResult<
  FullTestSittingQuery,
  FullTestSittingQueryVariables
>;
export const StartFullTestDocument = gql`
  mutation StartFullTest($fullTestId: ID!) {
    startFullTest(fullTestId: $fullTestId) {
      ...FullTestSittingFields
    }
  }
  ${FullTestSittingFieldsFragmentDoc}
`;
export type StartFullTestMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartFullTestMutation,
    StartFullTestMutationVariables
  >,
) => Promise<any>;

/**
 * __useStartFullTestMutation__
 *
 * To run a mutation, you first call `useStartFullTestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useStartFullTestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [startFullTestMutation, { data, loading, error }] = useStartFullTestMutation({
 *   variables: {
 *      fullTestId: // value for 'fullTestId'
 *   },
 * });
 */
export function useStartFullTestMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartFullTestMutation,
    StartFullTestMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartFullTestMutation,
    StartFullTestMutationVariables
  >(StartFullTestDocument, options);
}
export type StartFullTestMutationHookResult = ReturnType<
  typeof useStartFullTestMutation
>;
export type StartFullTestMutationResult =
  ApolloReactCommon.MutationResult<StartFullTestMutation>;
export type StartFullTestMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartFullTestMutation,
    StartFullTestMutationVariables
  >;
export const PlacementFullTestsDocument = gql`
  query PlacementFullTests {
    fullTests {
      id
      certificateVariant
    }
  }
`;

/**
 * __usePlacementFullTestsQuery__
 *
 * To run a query within a React component, call `usePlacementFullTestsQuery` and pass it any options that fit your needs.
 * When your component renders, `usePlacementFullTestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePlacementFullTestsQuery({
 *   variables: {
 *   },
 * });
 */
export function usePlacementFullTestsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    PlacementFullTestsQuery,
    PlacementFullTestsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    PlacementFullTestsQuery,
    PlacementFullTestsQueryVariables
  >(PlacementFullTestsDocument, options);
}
export function usePlacementFullTestsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    PlacementFullTestsQuery,
    PlacementFullTestsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    PlacementFullTestsQuery,
    PlacementFullTestsQueryVariables
  >(PlacementFullTestsDocument, options);
}
export function usePlacementFullTestsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    PlacementFullTestsQuery,
    PlacementFullTestsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  PlacementFullTestsQuery,
  PlacementFullTestsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function usePlacementFullTestsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        PlacementFullTestsQuery,
        PlacementFullTestsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  PlacementFullTestsQuery | undefined,
  PlacementFullTestsQueryVariables
>;
export function usePlacementFullTestsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        PlacementFullTestsQuery,
        PlacementFullTestsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    PlacementFullTestsQuery,
    PlacementFullTestsQueryVariables
  >(PlacementFullTestsDocument, options as any);
}
export type PlacementFullTestsQueryHookResult = ReturnType<
  typeof usePlacementFullTestsQuery
>;
export type PlacementFullTestsLazyQueryHookResult = ReturnType<
  typeof usePlacementFullTestsLazyQuery
>;
export type PlacementFullTestsSuspenseQueryHookResult = ReturnType<
  typeof usePlacementFullTestsSuspenseQuery
>;
export type PlacementFullTestsQueryResult = ApolloReactCommon.QueryResult<
  PlacementFullTestsQuery,
  PlacementFullTestsQueryVariables
>;
export const AdminGenerationDocument = gql`
  query AdminGeneration($page: Int) {
    generationRequests(page: $page, size: 20) {
      items {
        ...GenerationRequestFields
      }
      page
      totalPages
    }
    generationAllowance {
      limit
      used
      remaining
      inProgress
    }
  }
  ${GenerationRequestFieldsFragmentDoc}
`;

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
export function useAdminGenerationQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AdminGenerationQuery,
    AdminGenerationQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminGenerationQuery,
    AdminGenerationQueryVariables
  >(AdminGenerationDocument, options);
}
export function useAdminGenerationLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminGenerationQuery,
    AdminGenerationQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminGenerationQuery,
    AdminGenerationQueryVariables
  >(AdminGenerationDocument, options);
}
export function useAdminGenerationSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminGenerationQuery,
    AdminGenerationQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminGenerationQuery,
  AdminGenerationQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminGenerationSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminGenerationQuery,
        AdminGenerationQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminGenerationQuery | undefined,
  AdminGenerationQueryVariables
>;
export function useAdminGenerationSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminGenerationQuery,
        AdminGenerationQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminGenerationQuery,
    AdminGenerationQueryVariables
  >(AdminGenerationDocument, options as any);
}
export type AdminGenerationQueryHookResult = ReturnType<
  typeof useAdminGenerationQuery
>;
export type AdminGenerationLazyQueryHookResult = ReturnType<
  typeof useAdminGenerationLazyQuery
>;
export type AdminGenerationSuspenseQueryHookResult = ReturnType<
  typeof useAdminGenerationSuspenseQuery
>;
export type AdminGenerationQueryResult = ApolloReactCommon.QueryResult<
  AdminGenerationQuery,
  AdminGenerationQueryVariables
>;
export const RequestGenerationDocument = gql`
  mutation RequestGeneration($kind: GenerationKind!, $brief: String) {
    requestGeneration(kind: $kind, brief: $brief) {
      ...GenerationRequestFields
    }
  }
  ${GenerationRequestFieldsFragmentDoc}
`;
export type RequestGenerationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RequestGenerationMutation,
    RequestGenerationMutationVariables
  >,
) => Promise<any>;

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
export function useRequestGenerationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RequestGenerationMutation,
    RequestGenerationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RequestGenerationMutation,
    RequestGenerationMutationVariables
  >(RequestGenerationDocument, options);
}
export type RequestGenerationMutationHookResult = ReturnType<
  typeof useRequestGenerationMutation
>;
export type RequestGenerationMutationResult =
  ApolloReactCommon.MutationResult<RequestGenerationMutation>;
export type RequestGenerationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RequestGenerationMutation,
    RequestGenerationMutationVariables
  >;
export const ResumeGenerationDocument = gql`
  mutation ResumeGeneration($id: ID!) {
    resumeGeneration(id: $id) {
      ...GenerationRequestFields
    }
  }
  ${GenerationRequestFieldsFragmentDoc}
`;
export type ResumeGenerationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    ResumeGenerationMutation,
    ResumeGenerationMutationVariables
  >,
) => Promise<any>;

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
export function useResumeGenerationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    ResumeGenerationMutation,
    ResumeGenerationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    ResumeGenerationMutation,
    ResumeGenerationMutationVariables
  >(ResumeGenerationDocument, options);
}
export type ResumeGenerationMutationHookResult = ReturnType<
  typeof useResumeGenerationMutation
>;
export type ResumeGenerationMutationResult =
  ApolloReactCommon.MutationResult<ResumeGenerationMutation>;
export type ResumeGenerationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    ResumeGenerationMutation,
    ResumeGenerationMutationVariables
  >;
export const LearningPurposesDocument = gql`
  query LearningPurposes {
    learningPurposes {
      id
      purposeCode
      displayName
    }
  }
`;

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
export function useLearningPurposesQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    LearningPurposesQuery,
    LearningPurposesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    LearningPurposesQuery,
    LearningPurposesQueryVariables
  >(LearningPurposesDocument, options);
}
export function useLearningPurposesLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    LearningPurposesQuery,
    LearningPurposesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    LearningPurposesQuery,
    LearningPurposesQueryVariables
  >(LearningPurposesDocument, options);
}
export function useLearningPurposesSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    LearningPurposesQuery,
    LearningPurposesQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  LearningPurposesQuery,
  LearningPurposesQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useLearningPurposesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        LearningPurposesQuery,
        LearningPurposesQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  LearningPurposesQuery | undefined,
  LearningPurposesQueryVariables
>;
export function useLearningPurposesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        LearningPurposesQuery,
        LearningPurposesQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    LearningPurposesQuery,
    LearningPurposesQueryVariables
  >(LearningPurposesDocument, options as any);
}
export type LearningPurposesQueryHookResult = ReturnType<
  typeof useLearningPurposesQuery
>;
export type LearningPurposesLazyQueryHookResult = ReturnType<
  typeof useLearningPurposesLazyQuery
>;
export type LearningPurposesSuspenseQueryHookResult = ReturnType<
  typeof useLearningPurposesSuspenseQuery
>;
export type LearningPurposesQueryResult = ApolloReactCommon.QueryResult<
  LearningPurposesQuery,
  LearningPurposesQueryVariables
>;
export const SelectLearningPurposesDocument = gql`
  mutation SelectLearningPurposes($purposeIds: [Int!]!) {
    selectLearningPurposes(purposeIds: $purposeIds) {
      ...OnboardingStateFields
    }
  }
  ${OnboardingStateFieldsFragmentDoc}
`;
export type SelectLearningPurposesMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SelectLearningPurposesMutation,
    SelectLearningPurposesMutationVariables
  >,
) => Promise<any>;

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
export function useSelectLearningPurposesMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SelectLearningPurposesMutation,
    SelectLearningPurposesMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SelectLearningPurposesMutation,
    SelectLearningPurposesMutationVariables
  >(SelectLearningPurposesDocument, options);
}
export type SelectLearningPurposesMutationHookResult = ReturnType<
  typeof useSelectLearningPurposesMutation
>;
export type SelectLearningPurposesMutationResult =
  ApolloReactCommon.MutationResult<SelectLearningPurposesMutation>;
export type SelectLearningPurposesMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SelectLearningPurposesMutation,
    SelectLearningPurposesMutationVariables
  >;
export const SetCertificateTargetDocument = gql`
  mutation SetCertificateTarget($certificateType: TargetCertificate!) {
    setCertificateTarget(certificateType: $certificateType) {
      ...OnboardingStateFields
    }
  }
  ${OnboardingStateFieldsFragmentDoc}
`;
export type SetCertificateTargetMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SetCertificateTargetMutation,
    SetCertificateTargetMutationVariables
  >,
) => Promise<any>;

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
export function useSetCertificateTargetMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SetCertificateTargetMutation,
    SetCertificateTargetMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SetCertificateTargetMutation,
    SetCertificateTargetMutationVariables
  >(SetCertificateTargetDocument, options);
}
export type SetCertificateTargetMutationHookResult = ReturnType<
  typeof useSetCertificateTargetMutation
>;
export type SetCertificateTargetMutationResult =
  ApolloReactCommon.MutationResult<SetCertificateTargetMutation>;
export type SetCertificateTargetMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SetCertificateTargetMutation,
    SetCertificateTargetMutationVariables
  >;
export const SetCurrentLevelDocument = gql`
  mutation SetCurrentLevel($level: CefrLevel!) {
    setCurrentLevel(level: $level) {
      ...OnboardingStateFields
    }
  }
  ${OnboardingStateFieldsFragmentDoc}
`;
export type SetCurrentLevelMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SetCurrentLevelMutation,
    SetCurrentLevelMutationVariables
  >,
) => Promise<any>;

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
export function useSetCurrentLevelMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SetCurrentLevelMutation,
    SetCurrentLevelMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SetCurrentLevelMutation,
    SetCurrentLevelMutationVariables
  >(SetCurrentLevelDocument, options);
}
export type SetCurrentLevelMutationHookResult = ReturnType<
  typeof useSetCurrentLevelMutation
>;
export type SetCurrentLevelMutationResult =
  ApolloReactCommon.MutationResult<SetCurrentLevelMutation>;
export type SetCurrentLevelMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SetCurrentLevelMutation,
    SetCurrentLevelMutationVariables
  >;
export const SetLearningGoalDocument = gql`
  mutation SetLearningGoal($input: LearningGoalInput!) {
    setLearningGoal(input: $input) {
      ...OnboardingStateFields
    }
  }
  ${OnboardingStateFieldsFragmentDoc}
`;
export type SetLearningGoalMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SetLearningGoalMutation,
    SetLearningGoalMutationVariables
  >,
) => Promise<any>;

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
export function useSetLearningGoalMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SetLearningGoalMutation,
    SetLearningGoalMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SetLearningGoalMutation,
    SetLearningGoalMutationVariables
  >(SetLearningGoalDocument, options);
}
export type SetLearningGoalMutationHookResult = ReturnType<
  typeof useSetLearningGoalMutation
>;
export type SetLearningGoalMutationResult =
  ApolloReactCommon.MutationResult<SetLearningGoalMutation>;
export type SetLearningGoalMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SetLearningGoalMutation,
    SetLearningGoalMutationVariables
  >;
export const SelectTargetSkillsDocument = gql`
  mutation SelectTargetSkills($skills: [LearningSkill!]!) {
    selectTargetSkills(skills: $skills) {
      ...OnboardingStateFields
    }
  }
  ${OnboardingStateFieldsFragmentDoc}
`;
export type SelectTargetSkillsMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SelectTargetSkillsMutation,
    SelectTargetSkillsMutationVariables
  >,
) => Promise<any>;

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
export function useSelectTargetSkillsMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SelectTargetSkillsMutation,
    SelectTargetSkillsMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SelectTargetSkillsMutation,
    SelectTargetSkillsMutationVariables
  >(SelectTargetSkillsDocument, options);
}
export type SelectTargetSkillsMutationHookResult = ReturnType<
  typeof useSelectTargetSkillsMutation
>;
export type SelectTargetSkillsMutationResult =
  ApolloReactCommon.MutationResult<SelectTargetSkillsMutation>;
export type SelectTargetSkillsMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SelectTargetSkillsMutation,
    SelectTargetSkillsMutationVariables
  >;
export const CompleteOnboardingDocument = gql`
  mutation CompleteOnboarding {
    completeOnboarding {
      ...OnboardingStateFields
    }
  }
  ${OnboardingStateFieldsFragmentDoc}
`;
export type CompleteOnboardingMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CompleteOnboardingMutation,
    CompleteOnboardingMutationVariables
  >,
) => Promise<any>;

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
export function useCompleteOnboardingMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CompleteOnboardingMutation,
    CompleteOnboardingMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CompleteOnboardingMutation,
    CompleteOnboardingMutationVariables
  >(CompleteOnboardingDocument, options);
}
export type CompleteOnboardingMutationHookResult = ReturnType<
  typeof useCompleteOnboardingMutation
>;
export type CompleteOnboardingMutationResult =
  ApolloReactCommon.MutationResult<CompleteOnboardingMutation>;
export type CompleteOnboardingMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CompleteOnboardingMutation,
    CompleteOnboardingMutationVariables
  >;
export const SpeakingPromptsDocument = gql`
  query SpeakingPrompts(
    $category: String
    $title: String
    $page: Int
    $size: Int
  ) {
    speakingPrompts(
      category: $category
      title: $title
      page: $page
      size: $size
    ) {
      items {
        ...SpeakingPromptFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${SpeakingPromptFieldsFragmentDoc}
`;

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
export function useSpeakingPromptsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    SpeakingPromptsQuery,
    SpeakingPromptsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    SpeakingPromptsQuery,
    SpeakingPromptsQueryVariables
  >(SpeakingPromptsDocument, options);
}
export function useSpeakingPromptsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    SpeakingPromptsQuery,
    SpeakingPromptsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    SpeakingPromptsQuery,
    SpeakingPromptsQueryVariables
  >(SpeakingPromptsDocument, options);
}
export function useSpeakingPromptsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    SpeakingPromptsQuery,
    SpeakingPromptsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SpeakingPromptsQuery,
  SpeakingPromptsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSpeakingPromptsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SpeakingPromptsQuery,
        SpeakingPromptsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SpeakingPromptsQuery | undefined,
  SpeakingPromptsQueryVariables
>;
export function useSpeakingPromptsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SpeakingPromptsQuery,
        SpeakingPromptsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    SpeakingPromptsQuery,
    SpeakingPromptsQueryVariables
  >(SpeakingPromptsDocument, options as any);
}
export type SpeakingPromptsQueryHookResult = ReturnType<
  typeof useSpeakingPromptsQuery
>;
export type SpeakingPromptsLazyQueryHookResult = ReturnType<
  typeof useSpeakingPromptsLazyQuery
>;
export type SpeakingPromptsSuspenseQueryHookResult = ReturnType<
  typeof useSpeakingPromptsSuspenseQuery
>;
export type SpeakingPromptsQueryResult = ApolloReactCommon.QueryResult<
  SpeakingPromptsQuery,
  SpeakingPromptsQueryVariables
>;
export const SpeakingPromptDocument = gql`
  query SpeakingPrompt($id: ID!) {
    speakingPrompt(id: $id) {
      ...SpeakingPromptFields
    }
  }
  ${SpeakingPromptFieldsFragmentDoc}
`;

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
export function useSpeakingPromptQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    SpeakingPromptQuery,
    SpeakingPromptQueryVariables
  > &
    (
      | { variables: SpeakingPromptQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    SpeakingPromptQuery,
    SpeakingPromptQueryVariables
  >(SpeakingPromptDocument, options);
}
export function useSpeakingPromptLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    SpeakingPromptQuery,
    SpeakingPromptQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    SpeakingPromptQuery,
    SpeakingPromptQueryVariables
  >(SpeakingPromptDocument, options);
}
export function useSpeakingPromptSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    SpeakingPromptQuery,
    SpeakingPromptQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SpeakingPromptQuery,
  SpeakingPromptQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSpeakingPromptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SpeakingPromptQuery,
        SpeakingPromptQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SpeakingPromptQuery | undefined,
  SpeakingPromptQueryVariables
>;
export function useSpeakingPromptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SpeakingPromptQuery,
        SpeakingPromptQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    SpeakingPromptQuery,
    SpeakingPromptQueryVariables
  >(SpeakingPromptDocument, options as any);
}
export type SpeakingPromptQueryHookResult = ReturnType<
  typeof useSpeakingPromptQuery
>;
export type SpeakingPromptLazyQueryHookResult = ReturnType<
  typeof useSpeakingPromptLazyQuery
>;
export type SpeakingPromptSuspenseQueryHookResult = ReturnType<
  typeof useSpeakingPromptSuspenseQuery
>;
export type SpeakingPromptQueryResult = ApolloReactCommon.QueryResult<
  SpeakingPromptQuery,
  SpeakingPromptQueryVariables
>;
export const SpeakingAttemptDocument = gql`
  query SpeakingAttempt($id: ID!) {
    speakingAttempt(id: $id) {
      ...SpeakingAttemptFields
    }
  }
  ${SpeakingAttemptFieldsFragmentDoc}
`;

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
export function useSpeakingAttemptQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    SpeakingAttemptQuery,
    SpeakingAttemptQueryVariables
  > &
    (
      | { variables: SpeakingAttemptQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    SpeakingAttemptQuery,
    SpeakingAttemptQueryVariables
  >(SpeakingAttemptDocument, options);
}
export function useSpeakingAttemptLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    SpeakingAttemptQuery,
    SpeakingAttemptQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    SpeakingAttemptQuery,
    SpeakingAttemptQueryVariables
  >(SpeakingAttemptDocument, options);
}
export function useSpeakingAttemptSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    SpeakingAttemptQuery,
    SpeakingAttemptQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SpeakingAttemptQuery,
  SpeakingAttemptQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSpeakingAttemptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SpeakingAttemptQuery,
        SpeakingAttemptQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SpeakingAttemptQuery | undefined,
  SpeakingAttemptQueryVariables
>;
export function useSpeakingAttemptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SpeakingAttemptQuery,
        SpeakingAttemptQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    SpeakingAttemptQuery,
    SpeakingAttemptQueryVariables
  >(SpeakingAttemptDocument, options as any);
}
export type SpeakingAttemptQueryHookResult = ReturnType<
  typeof useSpeakingAttemptQuery
>;
export type SpeakingAttemptLazyQueryHookResult = ReturnType<
  typeof useSpeakingAttemptLazyQuery
>;
export type SpeakingAttemptSuspenseQueryHookResult = ReturnType<
  typeof useSpeakingAttemptSuspenseQuery
>;
export type SpeakingAttemptQueryResult = ApolloReactCommon.QueryResult<
  SpeakingAttemptQuery,
  SpeakingAttemptQueryVariables
>;
export const SpeakingAttemptsDocument = gql`
  query SpeakingAttempts($promptId: ID!) {
    speakingAttempts(promptId: $promptId) {
      ...SpeakingAttemptFields
    }
  }
  ${SpeakingAttemptFieldsFragmentDoc}
`;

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
export function useSpeakingAttemptsQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    SpeakingAttemptsQuery,
    SpeakingAttemptsQueryVariables
  > &
    (
      | { variables: SpeakingAttemptsQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    SpeakingAttemptsQuery,
    SpeakingAttemptsQueryVariables
  >(SpeakingAttemptsDocument, options);
}
export function useSpeakingAttemptsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    SpeakingAttemptsQuery,
    SpeakingAttemptsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    SpeakingAttemptsQuery,
    SpeakingAttemptsQueryVariables
  >(SpeakingAttemptsDocument, options);
}
export function useSpeakingAttemptsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    SpeakingAttemptsQuery,
    SpeakingAttemptsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SpeakingAttemptsQuery,
  SpeakingAttemptsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useSpeakingAttemptsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SpeakingAttemptsQuery,
        SpeakingAttemptsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  SpeakingAttemptsQuery | undefined,
  SpeakingAttemptsQueryVariables
>;
export function useSpeakingAttemptsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        SpeakingAttemptsQuery,
        SpeakingAttemptsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    SpeakingAttemptsQuery,
    SpeakingAttemptsQueryVariables
  >(SpeakingAttemptsDocument, options as any);
}
export type SpeakingAttemptsQueryHookResult = ReturnType<
  typeof useSpeakingAttemptsQuery
>;
export type SpeakingAttemptsLazyQueryHookResult = ReturnType<
  typeof useSpeakingAttemptsLazyQuery
>;
export type SpeakingAttemptsSuspenseQueryHookResult = ReturnType<
  typeof useSpeakingAttemptsSuspenseQuery
>;
export type SpeakingAttemptsQueryResult = ApolloReactCommon.QueryResult<
  SpeakingAttemptsQuery,
  SpeakingAttemptsQueryVariables
>;
export const StartSpeakingAttemptDocument = gql`
  mutation StartSpeakingAttempt(
    $promptId: ID!
    $contentType: String!
    $contentLength: Int!
  ) {
    startSpeakingAttempt(
      promptId: $promptId
      contentType: $contentType
      contentLength: $contentLength
    ) {
      attemptId
      uploadUrl
      contentType
      expiresInSeconds
    }
  }
`;
export type StartSpeakingAttemptMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartSpeakingAttemptMutation,
    StartSpeakingAttemptMutationVariables
  >,
) => Promise<any>;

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
export function useStartSpeakingAttemptMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartSpeakingAttemptMutation,
    StartSpeakingAttemptMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartSpeakingAttemptMutation,
    StartSpeakingAttemptMutationVariables
  >(StartSpeakingAttemptDocument, options);
}
export type StartSpeakingAttemptMutationHookResult = ReturnType<
  typeof useStartSpeakingAttemptMutation
>;
export type StartSpeakingAttemptMutationResult =
  ApolloReactCommon.MutationResult<StartSpeakingAttemptMutation>;
export type StartSpeakingAttemptMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartSpeakingAttemptMutation,
    StartSpeakingAttemptMutationVariables
  >;
export const SubmitSpeakingAttemptDocument = gql`
  mutation SubmitSpeakingAttempt($attemptId: ID!) {
    submitSpeakingAttempt(attemptId: $attemptId) {
      ...SpeakingAttemptFields
    }
  }
  ${SpeakingAttemptFieldsFragmentDoc}
`;
export type SubmitSpeakingAttemptMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SubmitSpeakingAttemptMutation,
    SubmitSpeakingAttemptMutationVariables
  >,
) => Promise<any>;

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
export function useSubmitSpeakingAttemptMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitSpeakingAttemptMutation,
    SubmitSpeakingAttemptMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SubmitSpeakingAttemptMutation,
    SubmitSpeakingAttemptMutationVariables
  >(SubmitSpeakingAttemptDocument, options);
}
export type SubmitSpeakingAttemptMutationHookResult = ReturnType<
  typeof useSubmitSpeakingAttemptMutation
>;
export type SubmitSpeakingAttemptMutationResult =
  ApolloReactCommon.MutationResult<SubmitSpeakingAttemptMutation>;
export type SubmitSpeakingAttemptMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SubmitSpeakingAttemptMutation,
    SubmitSpeakingAttemptMutationVariables
  >;
export const DailyPathDocument = gql`
  query DailyPath {
    dailyPath {
      streakDays
      totalXp
      level
      xpIntoLevel
      levelCostXp
      tasks {
        kind
        status
        targetId
        title
        order
        unitsRemaining
        unitsDoneToday
        completionPercent
        xpReward
      }
      quests {
        kind
        progress
        target
        completed
      }
      roadmapStageTitle
    }
  }
`;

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
export function useDailyPathQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    DailyPathQuery,
    DailyPathQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<DailyPathQuery, DailyPathQueryVariables>(
    DailyPathDocument,
    options,
  );
}
export function useDailyPathLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    DailyPathQuery,
    DailyPathQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<DailyPathQuery, DailyPathQueryVariables>(
    DailyPathDocument,
    options,
  );
}
export function useDailyPathSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    DailyPathQuery,
    DailyPathQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DailyPathQuery,
  DailyPathQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useDailyPathSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DailyPathQuery,
        DailyPathQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  DailyPathQuery | undefined,
  DailyPathQueryVariables
>;
export function useDailyPathSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        DailyPathQuery,
        DailyPathQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    DailyPathQuery,
    DailyPathQueryVariables
  >(DailyPathDocument, options as any);
}
export type DailyPathQueryHookResult = ReturnType<typeof useDailyPathQuery>;
export type DailyPathLazyQueryHookResult = ReturnType<
  typeof useDailyPathLazyQuery
>;
export type DailyPathSuspenseQueryHookResult = ReturnType<
  typeof useDailyPathSuspenseQuery
>;
export type DailyPathQueryResult = ApolloReactCommon.QueryResult<
  DailyPathQuery,
  DailyPathQueryVariables
>;
export const QuizzesDocument = gql`
  query Quizzes($category: String, $title: String, $page: Int, $size: Int) {
    quizzes(category: $category, title: $title, page: $page, size: $size) {
      items {
        ...QuizFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${QuizFieldsFragmentDoc}
`;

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
export function useQuizzesQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    QuizzesQuery,
    QuizzesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<QuizzesQuery, QuizzesQueryVariables>(
    QuizzesDocument,
    options,
  );
}
export function useQuizzesLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    QuizzesQuery,
    QuizzesQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<QuizzesQuery, QuizzesQueryVariables>(
    QuizzesDocument,
    options,
  );
}
export function useQuizzesSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    QuizzesQuery,
    QuizzesQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<QuizzesQuery, QuizzesQueryVariables>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizzesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizzesQuery,
        QuizzesQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizzesQuery | undefined,
  QuizzesQueryVariables
>;
export function useQuizzesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizzesQuery,
        QuizzesQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<QuizzesQuery, QuizzesQueryVariables>(
    QuizzesDocument,
    options as any,
  );
}
export type QuizzesQueryHookResult = ReturnType<typeof useQuizzesQuery>;
export type QuizzesLazyQueryHookResult = ReturnType<typeof useQuizzesLazyQuery>;
export type QuizzesSuspenseQueryHookResult = ReturnType<
  typeof useQuizzesSuspenseQuery
>;
export type QuizzesQueryResult = ApolloReactCommon.QueryResult<
  QuizzesQuery,
  QuizzesQueryVariables
>;
export const QuizSummaryDocument = gql`
  query QuizSummary($id: ID!) {
    quizSummary(id: $id) {
      ...QuizFields
    }
  }
  ${QuizFieldsFragmentDoc}
`;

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
export function useQuizSummaryQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    QuizSummaryQuery,
    QuizSummaryQueryVariables
  > &
    (
      | { variables: QuizSummaryQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<QuizSummaryQuery, QuizSummaryQueryVariables>(
    QuizSummaryDocument,
    options,
  );
}
export function useQuizSummaryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    QuizSummaryQuery,
    QuizSummaryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    QuizSummaryQuery,
    QuizSummaryQueryVariables
  >(QuizSummaryDocument, options);
}
export function useQuizSummarySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    QuizSummaryQuery,
    QuizSummaryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizSummaryQuery,
  QuizSummaryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizSummarySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizSummaryQuery,
        QuizSummaryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizSummaryQuery | undefined,
  QuizSummaryQueryVariables
>;
export function useQuizSummarySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizSummaryQuery,
        QuizSummaryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    QuizSummaryQuery,
    QuizSummaryQueryVariables
  >(QuizSummaryDocument, options as any);
}
export type QuizSummaryQueryHookResult = ReturnType<typeof useQuizSummaryQuery>;
export type QuizSummaryLazyQueryHookResult = ReturnType<
  typeof useQuizSummaryLazyQuery
>;
export type QuizSummarySuspenseQueryHookResult = ReturnType<
  typeof useQuizSummarySuspenseQuery
>;
export type QuizSummaryQueryResult = ApolloReactCommon.QueryResult<
  QuizSummaryQuery,
  QuizSummaryQueryVariables
>;
export const QuizAttemptHistoryDocument = gql`
  query QuizAttemptHistory($quizId: ID!, $page: Int!, $size: Int!) {
    quizAttemptHistory(quizId: $quizId, page: $page, size: $size) {
      items {
        id
        quizId
        startedAt
        submittedAt
        scorePercentage
        correctAnswerCount
        questionCount
        passed
      }
      page
      size
      totalItems
      totalPages
    }
  }
`;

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
export function useQuizAttemptHistoryQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    QuizAttemptHistoryQuery,
    QuizAttemptHistoryQueryVariables
  > &
    (
      | { variables: QuizAttemptHistoryQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    QuizAttemptHistoryQuery,
    QuizAttemptHistoryQueryVariables
  >(QuizAttemptHistoryDocument, options);
}
export function useQuizAttemptHistoryLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    QuizAttemptHistoryQuery,
    QuizAttemptHistoryQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    QuizAttemptHistoryQuery,
    QuizAttemptHistoryQueryVariables
  >(QuizAttemptHistoryDocument, options);
}
export function useQuizAttemptHistorySuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    QuizAttemptHistoryQuery,
    QuizAttemptHistoryQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizAttemptHistoryQuery,
  QuizAttemptHistoryQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizAttemptHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizAttemptHistoryQuery,
        QuizAttemptHistoryQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizAttemptHistoryQuery | undefined,
  QuizAttemptHistoryQueryVariables
>;
export function useQuizAttemptHistorySuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizAttemptHistoryQuery,
        QuizAttemptHistoryQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    QuizAttemptHistoryQuery,
    QuizAttemptHistoryQueryVariables
  >(QuizAttemptHistoryDocument, options as any);
}
export type QuizAttemptHistoryQueryHookResult = ReturnType<
  typeof useQuizAttemptHistoryQuery
>;
export type QuizAttemptHistoryLazyQueryHookResult = ReturnType<
  typeof useQuizAttemptHistoryLazyQuery
>;
export type QuizAttemptHistorySuspenseQueryHookResult = ReturnType<
  typeof useQuizAttemptHistorySuspenseQuery
>;
export type QuizAttemptHistoryQueryResult = ApolloReactCommon.QueryResult<
  QuizAttemptHistoryQuery,
  QuizAttemptHistoryQueryVariables
>;
export const StartQuizAttemptDocument = gql`
  mutation StartQuizAttempt($quizId: ID!) {
    startQuizAttempt(quizId: $quizId) {
      ...QuizAttemptFields
    }
  }
  ${QuizAttemptFieldsFragmentDoc}
`;
export type StartQuizAttemptMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartQuizAttemptMutation,
    StartQuizAttemptMutationVariables
  >,
) => Promise<any>;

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
export function useStartQuizAttemptMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartQuizAttemptMutation,
    StartQuizAttemptMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartQuizAttemptMutation,
    StartQuizAttemptMutationVariables
  >(StartQuizAttemptDocument, options);
}
export type StartQuizAttemptMutationHookResult = ReturnType<
  typeof useStartQuizAttemptMutation
>;
export type StartQuizAttemptMutationResult =
  ApolloReactCommon.MutationResult<StartQuizAttemptMutation>;
export type StartQuizAttemptMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartQuizAttemptMutation,
    StartQuizAttemptMutationVariables
  >;
export const QuizPaperDocument = gql`
  query QuizPaper($attemptId: ID!) {
    quizPaper(attemptId: $attemptId) {
      attemptId
      quizId
      title
      description
      timeLimitSeconds
      expiresAt
      questions {
        id
        orderNo
        questionType
        title
        prompt
        points
        beforeText
        afterText
        originalSentence
        rewriteKeyword
        options {
          id
          orderNo
          label
          content
        }
        wordBank
        scrambledWords
        leftTexts
        rightTexts
      }
    }
  }
`;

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
export function useQuizPaperQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    QuizPaperQuery,
    QuizPaperQueryVariables
  > &
    (
      { variables: QuizPaperQueryVariables; skip?: boolean } | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<QuizPaperQuery, QuizPaperQueryVariables>(
    QuizPaperDocument,
    options,
  );
}
export function useQuizPaperLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    QuizPaperQuery,
    QuizPaperQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<QuizPaperQuery, QuizPaperQueryVariables>(
    QuizPaperDocument,
    options,
  );
}
export function useQuizPaperSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    QuizPaperQuery,
    QuizPaperQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizPaperQuery,
  QuizPaperQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizPaperSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizPaperQuery,
        QuizPaperQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizPaperQuery | undefined,
  QuizPaperQueryVariables
>;
export function useQuizPaperSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizPaperQuery,
        QuizPaperQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    QuizPaperQuery,
    QuizPaperQueryVariables
  >(QuizPaperDocument, options as any);
}
export type QuizPaperQueryHookResult = ReturnType<typeof useQuizPaperQuery>;
export type QuizPaperLazyQueryHookResult = ReturnType<
  typeof useQuizPaperLazyQuery
>;
export type QuizPaperSuspenseQueryHookResult = ReturnType<
  typeof useQuizPaperSuspenseQuery
>;
export type QuizPaperQueryResult = ApolloReactCommon.QueryResult<
  QuizPaperQuery,
  QuizPaperQueryVariables
>;
export const QuizAttemptResultDocument = gql`
  query QuizAttemptResult($id: ID!) {
    quizAttempt(id: $id) {
      ...QuizAttemptFields
      reviews {
        ...QuizReviewFields
      }
    }
  }
  ${QuizAttemptFieldsFragmentDoc}
  ${QuizReviewFieldsFragmentDoc}
`;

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
export function useQuizAttemptResultQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    QuizAttemptResultQuery,
    QuizAttemptResultQueryVariables
  > &
    (
      | { variables: QuizAttemptResultQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    QuizAttemptResultQuery,
    QuizAttemptResultQueryVariables
  >(QuizAttemptResultDocument, options);
}
export function useQuizAttemptResultLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    QuizAttemptResultQuery,
    QuizAttemptResultQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    QuizAttemptResultQuery,
    QuizAttemptResultQueryVariables
  >(QuizAttemptResultDocument, options);
}
export function useQuizAttemptResultSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    QuizAttemptResultQuery,
    QuizAttemptResultQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizAttemptResultQuery,
  QuizAttemptResultQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useQuizAttemptResultSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizAttemptResultQuery,
        QuizAttemptResultQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  QuizAttemptResultQuery | undefined,
  QuizAttemptResultQueryVariables
>;
export function useQuizAttemptResultSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        QuizAttemptResultQuery,
        QuizAttemptResultQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    QuizAttemptResultQuery,
    QuizAttemptResultQueryVariables
  >(QuizAttemptResultDocument, options as any);
}
export type QuizAttemptResultQueryHookResult = ReturnType<
  typeof useQuizAttemptResultQuery
>;
export type QuizAttemptResultLazyQueryHookResult = ReturnType<
  typeof useQuizAttemptResultLazyQuery
>;
export type QuizAttemptResultSuspenseQueryHookResult = ReturnType<
  typeof useQuizAttemptResultSuspenseQuery
>;
export type QuizAttemptResultQueryResult = ApolloReactCommon.QueryResult<
  QuizAttemptResultQuery,
  QuizAttemptResultQueryVariables
>;
export const SubmitQuizAttemptDocument = gql`
  mutation SubmitQuizAttempt($attemptId: ID!, $answers: [QuizAnswerInput!]!) {
    submitQuizAttempt(attemptId: $attemptId, answers: $answers) {
      ...QuizAttemptFields
      reviews {
        ...QuizReviewFields
      }
    }
  }
  ${QuizAttemptFieldsFragmentDoc}
  ${QuizReviewFieldsFragmentDoc}
`;
export type SubmitQuizAttemptMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SubmitQuizAttemptMutation,
    SubmitQuizAttemptMutationVariables
  >,
) => Promise<any>;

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
export function useSubmitQuizAttemptMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitQuizAttemptMutation,
    SubmitQuizAttemptMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SubmitQuizAttemptMutation,
    SubmitQuizAttemptMutationVariables
  >(SubmitQuizAttemptDocument, options);
}
export type SubmitQuizAttemptMutationHookResult = ReturnType<
  typeof useSubmitQuizAttemptMutation
>;
export type SubmitQuizAttemptMutationResult =
  ApolloReactCommon.MutationResult<SubmitQuizAttemptMutation>;
export type SubmitQuizAttemptMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SubmitQuizAttemptMutation,
    SubmitQuizAttemptMutationVariables
  >;
export const LearnerRoadmapDocument = gql`
  query LearnerRoadmap {
    roadmap {
      ...RoadmapFields
    }
  }
  ${RoadmapFieldsFragmentDoc}
`;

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
export function useLearnerRoadmapQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    LearnerRoadmapQuery,
    LearnerRoadmapQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    LearnerRoadmapQuery,
    LearnerRoadmapQueryVariables
  >(LearnerRoadmapDocument, options);
}
export function useLearnerRoadmapLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    LearnerRoadmapQuery,
    LearnerRoadmapQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    LearnerRoadmapQuery,
    LearnerRoadmapQueryVariables
  >(LearnerRoadmapDocument, options);
}
export function useLearnerRoadmapSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    LearnerRoadmapQuery,
    LearnerRoadmapQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  LearnerRoadmapQuery,
  LearnerRoadmapQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useLearnerRoadmapSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        LearnerRoadmapQuery,
        LearnerRoadmapQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  LearnerRoadmapQuery | undefined,
  LearnerRoadmapQueryVariables
>;
export function useLearnerRoadmapSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        LearnerRoadmapQuery,
        LearnerRoadmapQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    LearnerRoadmapQuery,
    LearnerRoadmapQueryVariables
  >(LearnerRoadmapDocument, options as any);
}
export type LearnerRoadmapQueryHookResult = ReturnType<
  typeof useLearnerRoadmapQuery
>;
export type LearnerRoadmapLazyQueryHookResult = ReturnType<
  typeof useLearnerRoadmapLazyQuery
>;
export type LearnerRoadmapSuspenseQueryHookResult = ReturnType<
  typeof useLearnerRoadmapSuspenseQuery
>;
export type LearnerRoadmapQueryResult = ApolloReactCommon.QueryResult<
  LearnerRoadmapQuery,
  LearnerRoadmapQueryVariables
>;
export const CreateRoadmapDocument = gql`
  mutation CreateRoadmap {
    createRoadmap {
      ...RoadmapFields
    }
  }
  ${RoadmapFieldsFragmentDoc}
`;
export type CreateRoadmapMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CreateRoadmapMutation,
    CreateRoadmapMutationVariables
  >,
) => Promise<any>;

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
export function useCreateRoadmapMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CreateRoadmapMutation,
    CreateRoadmapMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CreateRoadmapMutation,
    CreateRoadmapMutationVariables
  >(CreateRoadmapDocument, options);
}
export type CreateRoadmapMutationHookResult = ReturnType<
  typeof useCreateRoadmapMutation
>;
export type CreateRoadmapMutationResult =
  ApolloReactCommon.MutationResult<CreateRoadmapMutation>;
export type CreateRoadmapMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CreateRoadmapMutation,
    CreateRoadmapMutationVariables
  >;
export const AbandonRoadmapDocument = gql`
  mutation AbandonRoadmap {
    abandonRoadmap
  }
`;
export type AbandonRoadmapMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    AbandonRoadmapMutation,
    AbandonRoadmapMutationVariables
  >,
) => Promise<any>;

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
export function useAbandonRoadmapMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    AbandonRoadmapMutation,
    AbandonRoadmapMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    AbandonRoadmapMutation,
    AbandonRoadmapMutationVariables
  >(AbandonRoadmapDocument, options);
}
export type AbandonRoadmapMutationHookResult = ReturnType<
  typeof useAbandonRoadmapMutation
>;
export type AbandonRoadmapMutationResult =
  ApolloReactCommon.MutationResult<AbandonRoadmapMutation>;
export type AbandonRoadmapMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    AbandonRoadmapMutation,
    AbandonRoadmapMutationVariables
  >;
export const RecordMilestoneSittingDocument = gql`
  mutation RecordMilestoneSitting($milestoneId: ID!, $examAttemptId: ID!) {
    recordMilestoneSitting(
      milestoneId: $milestoneId
      examAttemptId: $examAttemptId
    ) {
      ...RoadmapFields
    }
  }
  ${RoadmapFieldsFragmentDoc}
`;
export type RecordMilestoneSittingMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    RecordMilestoneSittingMutation,
    RecordMilestoneSittingMutationVariables
  >,
) => Promise<any>;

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
export function useRecordMilestoneSittingMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    RecordMilestoneSittingMutation,
    RecordMilestoneSittingMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    RecordMilestoneSittingMutation,
    RecordMilestoneSittingMutationVariables
  >(RecordMilestoneSittingDocument, options);
}
export type RecordMilestoneSittingMutationHookResult = ReturnType<
  typeof useRecordMilestoneSittingMutation
>;
export type RecordMilestoneSittingMutationResult =
  ApolloReactCommon.MutationResult<RecordMilestoneSittingMutation>;
export type RecordMilestoneSittingMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    RecordMilestoneSittingMutation,
    RecordMilestoneSittingMutationVariables
  >;
export const LatestLevelCheckDocument = gql`
  query LatestLevelCheck {
    latestLevelCheck {
      ...LevelCheckFields
    }
  }
  ${LevelCheckFieldsFragmentDoc}
`;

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
export function useLatestLevelCheckQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    LatestLevelCheckQuery,
    LatestLevelCheckQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    LatestLevelCheckQuery,
    LatestLevelCheckQueryVariables
  >(LatestLevelCheckDocument, options);
}
export function useLatestLevelCheckLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    LatestLevelCheckQuery,
    LatestLevelCheckQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    LatestLevelCheckQuery,
    LatestLevelCheckQueryVariables
  >(LatestLevelCheckDocument, options);
}
export function useLatestLevelCheckSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    LatestLevelCheckQuery,
    LatestLevelCheckQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  LatestLevelCheckQuery,
  LatestLevelCheckQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useLatestLevelCheckSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        LatestLevelCheckQuery,
        LatestLevelCheckQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  LatestLevelCheckQuery | undefined,
  LatestLevelCheckQueryVariables
>;
export function useLatestLevelCheckSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        LatestLevelCheckQuery,
        LatestLevelCheckQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    LatestLevelCheckQuery,
    LatestLevelCheckQueryVariables
  >(LatestLevelCheckDocument, options as any);
}
export type LatestLevelCheckQueryHookResult = ReturnType<
  typeof useLatestLevelCheckQuery
>;
export type LatestLevelCheckLazyQueryHookResult = ReturnType<
  typeof useLatestLevelCheckLazyQuery
>;
export type LatestLevelCheckSuspenseQueryHookResult = ReturnType<
  typeof useLatestLevelCheckSuspenseQuery
>;
export type LatestLevelCheckQueryResult = ApolloReactCommon.QueryResult<
  LatestLevelCheckQuery,
  LatestLevelCheckQueryVariables
>;
export const StartLevelCheckDocument = gql`
  mutation StartLevelCheck($purpose: LevelCheckPurpose!, $milestoneId: ID) {
    startLevelCheck(purpose: $purpose, milestoneId: $milestoneId) {
      ...LevelCheckFields
    }
  }
  ${LevelCheckFieldsFragmentDoc}
`;
export type StartLevelCheckMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartLevelCheckMutation,
    StartLevelCheckMutationVariables
  >,
) => Promise<any>;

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
 *      purpose: // value for 'purpose'
 *      milestoneId: // value for 'milestoneId'
 *   },
 * });
 */
export function useStartLevelCheckMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartLevelCheckMutation,
    StartLevelCheckMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartLevelCheckMutation,
    StartLevelCheckMutationVariables
  >(StartLevelCheckDocument, options);
}
export type StartLevelCheckMutationHookResult = ReturnType<
  typeof useStartLevelCheckMutation
>;
export type StartLevelCheckMutationResult =
  ApolloReactCommon.MutationResult<StartLevelCheckMutation>;
export type StartLevelCheckMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartLevelCheckMutation,
    StartLevelCheckMutationVariables
  >;
export const SkipLevelCheckSpeakingDocument = gql`
  mutation SkipLevelCheckSpeaking($id: ID!) {
    skipLevelCheckSpeaking(id: $id) {
      ...LevelCheckFields
    }
  }
  ${LevelCheckFieldsFragmentDoc}
`;
export type SkipLevelCheckSpeakingMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SkipLevelCheckSpeakingMutation,
    SkipLevelCheckSpeakingMutationVariables
  >,
) => Promise<any>;

/**
 * __useSkipLevelCheckSpeakingMutation__
 *
 * To run a mutation, you first call `useSkipLevelCheckSpeakingMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSkipLevelCheckSpeakingMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [skipLevelCheckSpeakingMutation, { data, loading, error }] = useSkipLevelCheckSpeakingMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useSkipLevelCheckSpeakingMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SkipLevelCheckSpeakingMutation,
    SkipLevelCheckSpeakingMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SkipLevelCheckSpeakingMutation,
    SkipLevelCheckSpeakingMutationVariables
  >(SkipLevelCheckSpeakingDocument, options);
}
export type SkipLevelCheckSpeakingMutationHookResult = ReturnType<
  typeof useSkipLevelCheckSpeakingMutation
>;
export type SkipLevelCheckSpeakingMutationResult =
  ApolloReactCommon.MutationResult<SkipLevelCheckSpeakingMutation>;
export type SkipLevelCheckSpeakingMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SkipLevelCheckSpeakingMutation,
    SkipLevelCheckSpeakingMutationVariables
  >;
export const MySupportTicketsDocument = gql`
  query MySupportTickets($page: Int, $size: Int) {
    mySupportTickets(page: $page, size: $size) {
      items {
        ...SupportTicketFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${SupportTicketFieldsFragmentDoc}
`;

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
export function useMySupportTicketsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    MySupportTicketsQuery,
    MySupportTicketsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    MySupportTicketsQuery,
    MySupportTicketsQueryVariables
  >(MySupportTicketsDocument, options);
}
export function useMySupportTicketsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    MySupportTicketsQuery,
    MySupportTicketsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    MySupportTicketsQuery,
    MySupportTicketsQueryVariables
  >(MySupportTicketsDocument, options);
}
export function useMySupportTicketsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    MySupportTicketsQuery,
    MySupportTicketsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  MySupportTicketsQuery,
  MySupportTicketsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useMySupportTicketsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        MySupportTicketsQuery,
        MySupportTicketsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  MySupportTicketsQuery | undefined,
  MySupportTicketsQueryVariables
>;
export function useMySupportTicketsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        MySupportTicketsQuery,
        MySupportTicketsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    MySupportTicketsQuery,
    MySupportTicketsQueryVariables
  >(MySupportTicketsDocument, options as any);
}
export type MySupportTicketsQueryHookResult = ReturnType<
  typeof useMySupportTicketsQuery
>;
export type MySupportTicketsLazyQueryHookResult = ReturnType<
  typeof useMySupportTicketsLazyQuery
>;
export type MySupportTicketsSuspenseQueryHookResult = ReturnType<
  typeof useMySupportTicketsSuspenseQuery
>;
export type MySupportTicketsQueryResult = ApolloReactCommon.QueryResult<
  MySupportTicketsQuery,
  MySupportTicketsQueryVariables
>;
export const AdminSupportTicketsDocument = gql`
  query AdminSupportTickets(
    $status: SupportTicketStatus
    $page: Int
    $size: Int
  ) {
    adminSupportTickets(status: $status, page: $page, size: $size) {
      items {
        ...SupportTicketFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${SupportTicketFieldsFragmentDoc}
`;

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
export function useAdminSupportTicketsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    AdminSupportTicketsQuery,
    AdminSupportTicketsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    AdminSupportTicketsQuery,
    AdminSupportTicketsQueryVariables
  >(AdminSupportTicketsDocument, options);
}
export function useAdminSupportTicketsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    AdminSupportTicketsQuery,
    AdminSupportTicketsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    AdminSupportTicketsQuery,
    AdminSupportTicketsQueryVariables
  >(AdminSupportTicketsDocument, options);
}
export function useAdminSupportTicketsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    AdminSupportTicketsQuery,
    AdminSupportTicketsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminSupportTicketsQuery,
  AdminSupportTicketsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useAdminSupportTicketsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminSupportTicketsQuery,
        AdminSupportTicketsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  AdminSupportTicketsQuery | undefined,
  AdminSupportTicketsQueryVariables
>;
export function useAdminSupportTicketsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        AdminSupportTicketsQuery,
        AdminSupportTicketsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    AdminSupportTicketsQuery,
    AdminSupportTicketsQueryVariables
  >(AdminSupportTicketsDocument, options as any);
}
export type AdminSupportTicketsQueryHookResult = ReturnType<
  typeof useAdminSupportTicketsQuery
>;
export type AdminSupportTicketsLazyQueryHookResult = ReturnType<
  typeof useAdminSupportTicketsLazyQuery
>;
export type AdminSupportTicketsSuspenseQueryHookResult = ReturnType<
  typeof useAdminSupportTicketsSuspenseQuery
>;
export type AdminSupportTicketsQueryResult = ApolloReactCommon.QueryResult<
  AdminSupportTicketsQuery,
  AdminSupportTicketsQueryVariables
>;
export const CreateSupportTicketDocument = gql`
  mutation CreateSupportTicket($input: CreateSupportTicketInput!) {
    createSupportTicket(input: $input) {
      ...SupportTicketFields
    }
  }
  ${SupportTicketFieldsFragmentDoc}
`;
export type CreateSupportTicketMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CreateSupportTicketMutation,
    CreateSupportTicketMutationVariables
  >,
) => Promise<any>;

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
export function useCreateSupportTicketMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CreateSupportTicketMutation,
    CreateSupportTicketMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CreateSupportTicketMutation,
    CreateSupportTicketMutationVariables
  >(CreateSupportTicketDocument, options);
}
export type CreateSupportTicketMutationHookResult = ReturnType<
  typeof useCreateSupportTicketMutation
>;
export type CreateSupportTicketMutationResult =
  ApolloReactCommon.MutationResult<CreateSupportTicketMutation>;
export type CreateSupportTicketMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CreateSupportTicketMutation,
    CreateSupportTicketMutationVariables
  >;
export const StartSupportImageUploadDocument = gql`
  mutation StartSupportImageUpload(
    $contentType: String!
    $contentLength: Int!
  ) {
    startSupportImageUpload(
      contentType: $contentType
      contentLength: $contentLength
    ) {
      imageId
      uploadUrl
      contentType
    }
  }
`;
export type StartSupportImageUploadMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    StartSupportImageUploadMutation,
    StartSupportImageUploadMutationVariables
  >,
) => Promise<any>;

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
export function useStartSupportImageUploadMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    StartSupportImageUploadMutation,
    StartSupportImageUploadMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    StartSupportImageUploadMutation,
    StartSupportImageUploadMutationVariables
  >(StartSupportImageUploadDocument, options);
}
export type StartSupportImageUploadMutationHookResult = ReturnType<
  typeof useStartSupportImageUploadMutation
>;
export type StartSupportImageUploadMutationResult =
  ApolloReactCommon.MutationResult<StartSupportImageUploadMutation>;
export type StartSupportImageUploadMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    StartSupportImageUploadMutation,
    StartSupportImageUploadMutationVariables
  >;
export const HandleSupportTicketDocument = gql`
  mutation HandleSupportTicket($id: ID!, $input: HandleSupportTicketInput!) {
    handleSupportTicket(id: $id, input: $input) {
      ...SupportTicketFields
    }
  }
  ${SupportTicketFieldsFragmentDoc}
`;
export type HandleSupportTicketMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    HandleSupportTicketMutation,
    HandleSupportTicketMutationVariables
  >,
) => Promise<any>;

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
export function useHandleSupportTicketMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    HandleSupportTicketMutation,
    HandleSupportTicketMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    HandleSupportTicketMutation,
    HandleSupportTicketMutationVariables
  >(HandleSupportTicketDocument, options);
}
export type HandleSupportTicketMutationHookResult = ReturnType<
  typeof useHandleSupportTicketMutation
>;
export type HandleSupportTicketMutationResult =
  ApolloReactCommon.MutationResult<HandleSupportTicketMutation>;
export type HandleSupportTicketMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    HandleSupportTicketMutation,
    HandleSupportTicketMutationVariables
  >;
export const MyTourStatusDocument = gql`
  query MyTourStatus {
    myTourStatus {
      completed
    }
  }
`;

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
export function useMyTourStatusQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    MyTourStatusQuery,
    MyTourStatusQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    MyTourStatusQuery,
    MyTourStatusQueryVariables
  >(MyTourStatusDocument, options);
}
export function useMyTourStatusLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    MyTourStatusQuery,
    MyTourStatusQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    MyTourStatusQuery,
    MyTourStatusQueryVariables
  >(MyTourStatusDocument, options);
}
export function useMyTourStatusSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    MyTourStatusQuery,
    MyTourStatusQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  MyTourStatusQuery,
  MyTourStatusQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useMyTourStatusSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        MyTourStatusQuery,
        MyTourStatusQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  MyTourStatusQuery | undefined,
  MyTourStatusQueryVariables
>;
export function useMyTourStatusSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        MyTourStatusQuery,
        MyTourStatusQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    MyTourStatusQuery,
    MyTourStatusQueryVariables
  >(MyTourStatusDocument, options as any);
}
export type MyTourStatusQueryHookResult = ReturnType<
  typeof useMyTourStatusQuery
>;
export type MyTourStatusLazyQueryHookResult = ReturnType<
  typeof useMyTourStatusLazyQuery
>;
export type MyTourStatusSuspenseQueryHookResult = ReturnType<
  typeof useMyTourStatusSuspenseQuery
>;
export type MyTourStatusQueryResult = ApolloReactCommon.QueryResult<
  MyTourStatusQuery,
  MyTourStatusQueryVariables
>;
export const CompleteMyTourDocument = gql`
  mutation CompleteMyTour {
    completeMyTour {
      completed
    }
  }
`;
export type CompleteMyTourMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    CompleteMyTourMutation,
    CompleteMyTourMutationVariables
  >,
) => Promise<any>;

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
export function useCompleteMyTourMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CompleteMyTourMutation,
    CompleteMyTourMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    CompleteMyTourMutation,
    CompleteMyTourMutationVariables
  >(CompleteMyTourDocument, options);
}
export type CompleteMyTourMutationHookResult = ReturnType<
  typeof useCompleteMyTourMutation
>;
export type CompleteMyTourMutationResult =
  ApolloReactCommon.MutationResult<CompleteMyTourMutation>;
export type CompleteMyTourMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    CompleteMyTourMutation,
    CompleteMyTourMutationVariables
  >;
export const TranslationSetsDocument = gql`
  query TranslationSets(
    $topic: String
    $title: String
    $page: Int
    $size: Int
  ) {
    translationSets(topic: $topic, title: $title, page: $page, size: $size) {
      items {
        ...TranslationSetFields
      }
      page
      size
      totalItems
      totalPages
    }
  }
  ${TranslationSetFieldsFragmentDoc}
`;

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
export function useTranslationSetsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    TranslationSetsQuery,
    TranslationSetsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TranslationSetsQuery,
    TranslationSetsQueryVariables
  >(TranslationSetsDocument, options);
}
export function useTranslationSetsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TranslationSetsQuery,
    TranslationSetsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TranslationSetsQuery,
    TranslationSetsQueryVariables
  >(TranslationSetsDocument, options);
}
export function useTranslationSetsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TranslationSetsQuery,
    TranslationSetsQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TranslationSetsQuery,
  TranslationSetsQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTranslationSetsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TranslationSetsQuery,
        TranslationSetsQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TranslationSetsQuery | undefined,
  TranslationSetsQueryVariables
>;
export function useTranslationSetsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TranslationSetsQuery,
        TranslationSetsQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TranslationSetsQuery,
    TranslationSetsQueryVariables
  >(TranslationSetsDocument, options as any);
}
export type TranslationSetsQueryHookResult = ReturnType<
  typeof useTranslationSetsQuery
>;
export type TranslationSetsLazyQueryHookResult = ReturnType<
  typeof useTranslationSetsLazyQuery
>;
export type TranslationSetsSuspenseQueryHookResult = ReturnType<
  typeof useTranslationSetsSuspenseQuery
>;
export type TranslationSetsQueryResult = ApolloReactCommon.QueryResult<
  TranslationSetsQuery,
  TranslationSetsQueryVariables
>;
export const TranslationSetDocument = gql`
  query TranslationSet($id: ID!) {
    translationSet(id: $id) {
      set {
        ...TranslationSetFields
      }
      items {
        id
        orderNo
        sourceVi
        latestAttempt {
          id
          status
          score
        }
      }
    }
  }
  ${TranslationSetFieldsFragmentDoc}
`;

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
export function useTranslationSetQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TranslationSetQuery,
    TranslationSetQueryVariables
  > &
    (
      | { variables: TranslationSetQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TranslationSetQuery,
    TranslationSetQueryVariables
  >(TranslationSetDocument, options);
}
export function useTranslationSetLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TranslationSetQuery,
    TranslationSetQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TranslationSetQuery,
    TranslationSetQueryVariables
  >(TranslationSetDocument, options);
}
export function useTranslationSetSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TranslationSetQuery,
    TranslationSetQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TranslationSetQuery,
  TranslationSetQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTranslationSetSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TranslationSetQuery,
        TranslationSetQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TranslationSetQuery | undefined,
  TranslationSetQueryVariables
>;
export function useTranslationSetSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TranslationSetQuery,
        TranslationSetQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TranslationSetQuery,
    TranslationSetQueryVariables
  >(TranslationSetDocument, options as any);
}
export type TranslationSetQueryHookResult = ReturnType<
  typeof useTranslationSetQuery
>;
export type TranslationSetLazyQueryHookResult = ReturnType<
  typeof useTranslationSetLazyQuery
>;
export type TranslationSetSuspenseQueryHookResult = ReturnType<
  typeof useTranslationSetSuspenseQuery
>;
export type TranslationSetQueryResult = ApolloReactCommon.QueryResult<
  TranslationSetQuery,
  TranslationSetQueryVariables
>;
export const TranslationAttemptDocument = gql`
  query TranslationAttempt($id: ID!) {
    translationAttempt(id: $id) {
      ...TranslationAttemptFields
    }
  }
  ${TranslationAttemptFieldsFragmentDoc}
`;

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
export function useTranslationAttemptQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    TranslationAttemptQuery,
    TranslationAttemptQueryVariables
  > &
    (
      | { variables: TranslationAttemptQueryVariables; skip?: boolean }
      | { skip: boolean }
    ),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<
    TranslationAttemptQuery,
    TranslationAttemptQueryVariables
  >(TranslationAttemptDocument, options);
}
export function useTranslationAttemptLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    TranslationAttemptQuery,
    TranslationAttemptQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    TranslationAttemptQuery,
    TranslationAttemptQueryVariables
  >(TranslationAttemptDocument, options);
}
export function useTranslationAttemptSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    TranslationAttemptQuery,
    TranslationAttemptQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TranslationAttemptQuery,
  TranslationAttemptQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useTranslationAttemptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TranslationAttemptQuery,
        TranslationAttemptQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  TranslationAttemptQuery | undefined,
  TranslationAttemptQueryVariables
>;
export function useTranslationAttemptSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        TranslationAttemptQuery,
        TranslationAttemptQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    TranslationAttemptQuery,
    TranslationAttemptQueryVariables
  >(TranslationAttemptDocument, options as any);
}
export type TranslationAttemptQueryHookResult = ReturnType<
  typeof useTranslationAttemptQuery
>;
export type TranslationAttemptLazyQueryHookResult = ReturnType<
  typeof useTranslationAttemptLazyQuery
>;
export type TranslationAttemptSuspenseQueryHookResult = ReturnType<
  typeof useTranslationAttemptSuspenseQuery
>;
export type TranslationAttemptQueryResult = ApolloReactCommon.QueryResult<
  TranslationAttemptQuery,
  TranslationAttemptQueryVariables
>;
export const SubmitTranslationDocument = gql`
  mutation SubmitTranslation($itemId: ID!, $response: String!) {
    submitTranslation(itemId: $itemId, response: $response) {
      ...TranslationAttemptFields
    }
  }
  ${TranslationAttemptFieldsFragmentDoc}
`;
export type SubmitTranslationMutationFn = (
  options?: ApolloReactCommon.MutationFunctionOptions<
    SubmitTranslationMutation,
    SubmitTranslationMutationVariables
  >,
) => Promise<any>;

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
export function useSubmitTranslationMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitTranslationMutation,
    SubmitTranslationMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useMutation<
    SubmitTranslationMutation,
    SubmitTranslationMutationVariables
  >(SubmitTranslationDocument, options);
}
export type SubmitTranslationMutationHookResult = ReturnType<
  typeof useSubmitTranslationMutation
>;
export type SubmitTranslationMutationResult =
  ApolloReactCommon.MutationResult<SubmitTranslationMutation>;
export type SubmitTranslationMutationOptions =
  ApolloReactCommon.MutationHookOptions<
    SubmitTranslationMutation,
    SubmitTranslationMutationVariables
  >;
export const CurrentUserDocument = gql`
  query CurrentUser {
    me {
      id
      email
      fullName
      displayName
      gender
      birthDate
      avatarUrl
      bannerUrl
      onboardingStep
      role
      onboardingState {
        certificateLearner
        currentLevel
        targetCertificateType
        targetScore
        targetDate
        targetLevel
        dailyStudyMinutes
        targetSkills
        placementAttemptId
      }
    }
  }
`;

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
export function useCurrentUserQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    CurrentUserQuery,
    CurrentUserQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useQuery<CurrentUserQuery, CurrentUserQueryVariables>(
    CurrentUserDocument,
    options,
  );
}
export function useCurrentUserLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    CurrentUserQuery,
    CurrentUserQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useLazyQuery<
    CurrentUserQuery,
    CurrentUserQueryVariables
  >(CurrentUserDocument, options);
}
export function useCurrentUserSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    CurrentUserQuery,
    CurrentUserQueryVariables
  >,
): ApolloReactHooks.UseSuspenseQueryResult<
  CurrentUserQuery,
  CurrentUserQueryVariables
>;
// @ts-expect-error - see scripts/fixSuspenseOverload.mjs
export function useCurrentUserSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        CurrentUserQuery,
        CurrentUserQueryVariables
      >,
): ApolloReactHooks.UseSuspenseQueryResult<
  CurrentUserQuery | undefined,
  CurrentUserQueryVariables
>;
export function useCurrentUserSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        CurrentUserQuery,
        CurrentUserQueryVariables
      >,
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return ApolloReactHooks.useSuspenseQuery<
    CurrentUserQuery,
    CurrentUserQueryVariables
  >(CurrentUserDocument, options as any);
}
export type CurrentUserQueryHookResult = ReturnType<typeof useCurrentUserQuery>;
export type CurrentUserLazyQueryHookResult = ReturnType<
  typeof useCurrentUserLazyQuery
>;
export type CurrentUserSuspenseQueryHookResult = ReturnType<
  typeof useCurrentUserSuspenseQuery
>;
export type CurrentUserQueryResult = ApolloReactCommon.QueryResult<
  CurrentUserQuery,
  CurrentUserQueryVariables
>;
