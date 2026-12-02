import type { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import type { GraphQLContext } from '../graphql/context.js';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: string; output: string; }
  DateTime: { input: string; output: string; }
};

export type AdjustmentReason =
  | 'AHEAD_OF_SCHEDULE'
  | 'BEHIND_SCHEDULE'
  | 'GOAL_CHANGED'
  | 'LEVEL_REASSESSED'
  | 'MILESTONE_FAILED'
  | 'MILESTONE_PASSED';

/**
 * The administrator's landing page: what is waiting on a decision, how much is
 * live, and whether anyone is using it.
 */
export type AdminOverview = {
  __typename?: 'AdminOverview';
  /** Learners who did anything within the period, each counted once. */
  activeLearners: Scalars['Int']['output'];
  cardReviews: Scalars['Int']['output'];
  content: Array<OverviewContentCounts>;
  dictationSentences: Scalars['Int']['output'];
  examsSubmitted: Scalars['Int']['output'];
  learners: Scalars['Int']['output'];
  /** Learners who signed up within the period. */
  newLearners: Scalars['Int']['output'];
  /** Items of every kind waiting on review. */
  pendingReviewTotal: Scalars['Int']['output'];
  /** Days the activity figures cover. */
  periodDays: Scalars['Int']['output'];
  quizzesSubmitted: Scalars['Int']['output'];
};

export type AssessmentAssignment = {
  __typename?: 'AssessmentAssignment';
  attemptId: Scalars['ID']['output'];
  history: Array<AssessmentAssignmentEntry>;
  reviewerId?: Maybe<Scalars['ID']['output']>;
  reviewerName?: Maybe<Scalars['String']['output']>;
  version: Scalars['Int']['output'];
};

export type AssessmentAssignmentEntry = {
  __typename?: 'AssessmentAssignmentEntry';
  assignedByUserId?: Maybe<Scalars['ID']['output']>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  note: Scalars['String']['output'];
  reviewerId?: Maybe<Scalars['ID']['output']>;
};

export type AssessmentAttempt = {
  __typename?: 'AssessmentAttempt';
  answerText: Scalars['String']['output'];
  assessedAt?: Maybe<Scalars['DateTime']['output']>;
  audioUrl?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  errorCode?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  learnerId?: Maybe<Scalars['ID']['output']>;
  learnerName?: Maybe<Scalars['String']['output']>;
  recognizedText?: Maybe<Scalars['String']['output']>;
  report?: Maybe<Scalars['String']['output']>;
  skill: AssessmentSkill;
  source?: Maybe<Scalars['String']['output']>;
  status: AssessmentAttemptStatus;
  submittedAt?: Maybe<Scalars['DateTime']['output']>;
  task: AssessmentTask;
  taskId: Scalars['ID']['output'];
  version: Scalars['Int']['output'];
  wordCount: Scalars['Int']['output'];
};

export type AssessmentAttemptPage = {
  __typename?: 'AssessmentAttemptPage';
  items: Array<AssessmentAttempt>;
  page: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type AssessmentAttemptStatus =
  | 'COMPLETED'
  | 'DRAFT'
  | 'FAILED'
  | 'NEEDS_REVIEW'
  | 'QUEUED';

export type AssessmentCapabilities = {
  __typename?: 'AssessmentCapabilities';
  automaticSpeaking: Scalars['Boolean']['output'];
  automaticWriting: Scalars['Boolean']['output'];
  humanReview: Scalars['Boolean']['output'];
};

export type AssessmentNotification = {
  __typename?: 'AssessmentNotification';
  assessedAt: Scalars['DateTime']['output'];
  attemptId: Scalars['ID']['output'];
  skill: AssessmentSkill;
  title: Scalars['String']['output'];
  version: Scalars['Int']['output'];
};

export type AssessmentNotificationPage = {
  __typename?: 'AssessmentNotificationPage';
  items: Array<AssessmentNotification>;
  page: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type AssessmentReview = {
  __typename?: 'AssessmentReview';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  note: Scalars['String']['output'];
  previousReport?: Maybe<Scalars['String']['output']>;
  report: Scalars['String']['output'];
  reviewerId: Scalars['ID']['output'];
  reviewerName?: Maybe<Scalars['String']['output']>;
};

export type AssessmentReviewer = {
  __typename?: 'AssessmentReviewer';
  displayName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type AssessmentSkill =
  | 'SPEAKING'
  | 'WRITING';

export type AssessmentSubmissionPage = {
  __typename?: 'AssessmentSubmissionPage';
  items: Array<AssessmentSubmissionSummary>;
  page: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type AssessmentSubmissionSummary = {
  __typename?: 'AssessmentSubmissionSummary';
  id: Scalars['ID']['output'];
  learnerId: Scalars['ID']['output'];
  learnerName?: Maybe<Scalars['String']['output']>;
  skill: AssessmentSkill;
  status: AssessmentAttemptStatus;
  submittedAt?: Maybe<Scalars['DateTime']['output']>;
  task: AssessmentSubmissionTask;
  version: Scalars['Int']['output'];
};

export type AssessmentSubmissionTask = {
  __typename?: 'AssessmentSubmissionTask';
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type AssessmentTask = {
  __typename?: 'AssessmentTask';
  certificateType?: Maybe<CertificateType>;
  id: Scalars['ID']['output'];
  /**
   * Writing Task 1's chart to describe, signed for a few hours. Uploaded through
   * the REST authoring route (ASSESSMENT_TASK media), not GraphQL.
   */
  imageUrl?: Maybe<Scalars['String']['output']>;
  instructions: Scalars['String']['output'];
  minimumWords: Scalars['Int']['output'];
  purpose: AssessmentTaskPurpose;
  reviewNote?: Maybe<Scalars['String']['output']>;
  rubricNotes?: Maybe<Scalars['String']['output']>;
  sampleAnswer?: Maybe<Scalars['String']['output']>;
  skill: AssessmentSkill;
  status: AssessmentTaskStatus;
  targetLevel?: Maybe<CefrLevel>;
  taskType: Scalars['String']['output'];
  timeLimitSeconds: Scalars['Int']['output'];
  title: Scalars['String']['output'];
  version: Scalars['Int']['output'];
};

export type AssessmentTaskInput = {
  /** Set for IELTS/TOEIC preparation; leave empty for general practice. */
  certificateType?: InputMaybe<CertificateType>;
  instructions: Scalars['String']['input'];
  minimumWords: Scalars['Int']['input'];
  /**
   * Defaults to PRACTICE. LEVEL_CHECK is refused for a Writing task
   * (TASK_PURPOSE_SKILL).
   */
  purpose?: InputMaybe<AssessmentTaskPurpose>;
  rubricNotes?: InputMaybe<Scalars['String']['input']>;
  sampleAnswer?: InputMaybe<Scalars['String']['input']>;
  skill: AssessmentSkill;
  targetLevel?: InputMaybe<CefrLevel>;
  taskType: Scalars['String']['input'];
  timeLimitSeconds: Scalars['Int']['input'];
  title: Scalars['String']['input'];
};

export type AssessmentTaskPage = {
  __typename?: 'AssessmentTaskPage';
  items: Array<AssessmentTask>;
  page: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type AssessmentTaskPurpose =
  /**
   * The spoken part of the roadmap's level check (Speaking only). Kept out of
   * the learner catalogue.
   */
  | 'LEVEL_CHECK'
  | 'PRACTICE';

export type AssessmentTaskStatus =
  | 'ARCHIVED'
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'PUBLISHED'
  | 'REJECTED';

export type AssessmentUpload = {
  __typename?: 'AssessmentUpload';
  attempt: AssessmentAttempt;
  uploadUrl?: Maybe<Scalars['String']['output']>;
};

export type AssessmentWorkload = {
  __typename?: 'AssessmentWorkload';
  completed: Scalars['Int']['output'];
  drafts: Scalars['Int']['output'];
  failed: Scalars['Int']['output'];
  needsReview: Scalars['Int']['output'];
  pendingReview: Scalars['Int']['output'];
  published: Scalars['Int']['output'];
  rejected: Scalars['Int']['output'];
};

export type AttemptOptionReview = {
  __typename?: 'AttemptOptionReview';
  correct: Scalars['Boolean']['output'];
  explanation?: Maybe<Scalars['String']['output']>;
  optionId: Scalars['ID']['output'];
};

/** A part a practice covered. */
export type AttemptPart = {
  __typename?: 'AttemptPart';
  id: Scalars['ID']['output'];
  sectionType?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type AttemptQuestionReview = {
  __typename?: 'AttemptQuestionReview';
  /** The spellings a TEXT_ENTRY question accepts; empty on a choice question. */
  acceptedAnswers: Array<Scalars['String']['output']>;
  awardedRawScore: Scalars['Float']['output'];
  correct: Scalars['Boolean']['output'];
  correctOptionIds: Array<Scalars['ID']['output']>;
  explanation?: Maybe<Scalars['String']['output']>;
  numberFrom: Scalars['Int']['output'];
  numberTo: Scalars['Int']['output'];
  options: Array<AttemptOptionReview>;
  questionId: Scalars['ID']['output'];
  selectedOptionIds: Array<Scalars['ID']['output']>;
  /** What was typed on a TEXT_ENTRY question; null otherwise or when left blank. */
  textAnswer?: Maybe<Scalars['String']['output']>;
};

/**
 * One section of a scored attempt. band is the estimated certificate band for a
 * full section the certificate converts (IELTS Listening and Reading out of 40);
 * null for a practice, a TOEIC section, or anything the table does not cover.
 */
export type AttemptSectionScore = {
  __typename?: 'AttemptSectionScore';
  band?: Maybe<Scalars['Float']['output']>;
  correctAnswerCount?: Maybe<Scalars['Int']['output']>;
  maxRawScore: Scalars['Float']['output'];
  questionCount: Scalars['Int']['output'];
  rawScore?: Maybe<Scalars['Float']['output']>;
  sectionType: Scalars['String']['output'];
};

/**
 * A profile picture to choose from. There is no upload: a profile wears one of
 * these, served by the web app.
 */
export type AvatarPreset = {
  __typename?: 'AvatarPreset';
  id: Scalars['ID']['output'];
  url: Scalars['String']['output'];
};

export type BlockedUser = {
  __typename?: 'BlockedUser';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  blockedAt: Scalars['DateTime']['output'];
  displayName: Scalars['String']['output'];
  userId: Scalars['ID']['output'];
};

export type BlockedUserPage = {
  __typename?: 'BlockedUserPage';
  items: Array<BlockedUser>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/**
 * Null wherever an author appears means the account was erased: the content
 * stays, as by a deleted user.
 */
export type BlogAuthor = {
  __typename?: 'BlogAuthor';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  userId: Scalars['ID']['output'];
};

export type BlogComment = {
  __typename?: 'BlogComment';
  author?: Maybe<BlogAuthor>;
  body: Scalars['String']['output'];
  canEdit: Scalars['Boolean']['output'];
  createdAt: Scalars['DateTime']['output'];
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  postId: Scalars['ID']['output'];
  status: BlogCommentStatus;
};

export type BlogCommentPage = {
  __typename?: 'BlogCommentPage';
  items: Array<BlogComment>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/**
 * VISIBLE for everyone. A comment the viewer wrote that moderation hid or
 * removed is still listed for them, with the status; nobody else sees it.
 */
export type BlogCommentStatus =
  | 'HIDDEN'
  | 'REMOVED'
  | 'VISIBLE';

/**
 * An image of a post: the Markdown names it blog-image:<id>, and url is a link
 * that expires (a few hours) to show it from.
 */
export type BlogImage = {
  __typename?: 'BlogImage';
  id: Scalars['ID']['output'];
  url: Scalars['String']['output'];
};

/**
 * Where to PUT the image bytes (with the same content type). Once that is done,
 * write reference - blog-image:<id> - into the Markdown where the image goes and
 * save the post.
 */
export type BlogImageUpload = {
  __typename?: 'BlogImageUpload';
  contentType: Scalars['String']['output'];
  expiresInSeconds: Scalars['Int']['output'];
  imageId: Scalars['ID']['output'];
  reference: Scalars['String']['output'];
  uploadUrl: Scalars['String']['output'];
};

export type BlogLikeState = {
  __typename?: 'BlogLikeState';
  likeCount: Scalars['Int']['output'];
  liked: Scalars['Boolean']['output'];
};

/**
 * What a moderator does to content. DISMISS closes its open reports and leaves
 * it as it is.
 */
export type BlogModerationAction =
  | 'DISMISS'
  | 'HIDE'
  | 'REMOVE'
  | 'RESTORE';

export type BlogModerationActionPage = {
  __typename?: 'BlogModerationActionPage';
  items: Array<BlogModerationActionRecord>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/** One entry of the history of moderation, with what it was done to. */
export type BlogModerationActionRecord = {
  __typename?: 'BlogModerationActionRecord';
  action: BlogModerationAction;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  moderator?: Maybe<BlogAuthor>;
  reason: Scalars['String']['output'];
  targetId: Scalars['ID']['output'];
  targetType: BlogTargetType;
};

/**
 * What a moderator is reading. For a comment, title and postId are those of the
 * post it is on, and images and tags are empty; for a post postId is null.
 */
export type BlogModerationContent = {
  __typename?: 'BlogModerationContent';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  images: Array<BlogImage>;
  postId?: Maybe<Scalars['ID']['output']>;
  tags: Array<BlogTag>;
  title?: Maybe<Scalars['String']['output']>;
};

/**
 * One piece of reported content in the moderation queue, however many reports it
 * has. Once the author deleted it (targetStatus DELETED) title, excerpt and
 * author are null.
 */
export type BlogModerationQueueItem = {
  __typename?: 'BlogModerationQueueItem';
  author?: Maybe<BlogAuthor>;
  excerpt?: Maybe<Scalars['String']['output']>;
  firstReportedAt: Scalars['DateTime']['output'];
  lastReportedAt: Scalars['DateTime']['output'];
  openReports: Scalars['Int']['output'];
  reasons: Array<BlogReportReason>;
  targetId: Scalars['ID']['output'];
  targetStatus: BlogTargetStatus;
  targetType: BlogTargetType;
  /** A post's title; for a comment, the title of the post it is on. */
  title?: Maybe<Scalars['String']['output']>;
};

export type BlogModerationQueuePage = {
  __typename?: 'BlogModerationQueuePage';
  items: Array<BlogModerationQueueItem>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type BlogModerationReport = {
  __typename?: 'BlogModerationReport';
  createdAt: Scalars['DateTime']['output'];
  detail?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  reason: BlogReportReason;
  reporter?: Maybe<BlogAuthor>;
  resolutionNote?: Maybe<Scalars['String']['output']>;
  resolvedAt?: Maybe<Scalars['DateTime']['output']>;
  status: BlogReportStatus;
};

/**
 * Reported content in any status, with every report about it and the history of
 * what was done. content and author are null once the author deleted it.
 */
export type BlogModerationTarget = {
  __typename?: 'BlogModerationTarget';
  actions: Array<BlogModerationTargetAction>;
  author?: Maybe<BlogAuthor>;
  content?: Maybe<BlogModerationContent>;
  reports: Array<BlogModerationReport>;
  targetId: Scalars['ID']['output'];
  targetStatus: BlogTargetStatus;
  targetType: BlogTargetType;
};

/** One thing a moderator did to the content in front of them. */
export type BlogModerationTargetAction = {
  __typename?: 'BlogModerationTargetAction';
  action: BlogModerationAction;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  moderator?: Maybe<BlogAuthor>;
  reason: Scalars['String']['output'];
};

/**
 * One post in full. body is the Markdown as written, with blog-image:<id> where
 * an image goes; images gives each id a link to show it from.
 */
export type BlogPost = {
  __typename?: 'BlogPost';
  author?: Maybe<BlogAuthor>;
  body: Scalars['String']['output'];
  canEdit: Scalars['Boolean']['output'];
  /**
   * Whether comments and likes are open: false for a post that is hidden or
   * removed.
   */
  canInteract: Scalars['Boolean']['output'];
  commentCount: Scalars['Int']['output'];
  createdAt: Scalars['DateTime']['output'];
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  images: Array<BlogImage>;
  likeCount: Scalars['Int']['output'];
  likedByMe: Scalars['Boolean']['output'];
  /**
   * Why a moderator hid or removed the post. Set only for its author, and only
   * while it is not published.
   */
  moderationNote?: Maybe<Scalars['String']['output']>;
  status: BlogPostStatus;
  tags: Array<BlogTag>;
  title: Scalars['String']['output'];
  /**
   * What an edit sends back (updateBlogPost) so a post that changed since it was
   * opened - a moderator hid it, say - is refused instead of overwritten. A
   * Float, on purpose: the backend counts it as 64-bit, and GraphQL's Int is
   * 32-bit.
   */
  version: Scalars['Float']['output'];
};

export type BlogPostPage = {
  __typename?: 'BlogPostPage';
  items: Array<BlogPostSummary>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type BlogPostSort =
  | 'MOST_LIKED'
  | 'NEWEST';

/**
 * PUBLISHED for everyone. HIDDEN (reversible) and REMOVED (permanent) are
 * moderation's, and only the author sees a post in either - on their own wall,
 * and by its link.
 */
export type BlogPostStatus =
  | 'HIDDEN'
  | 'PUBLISHED'
  | 'REMOVED';

/** One post in a list: an excerpt, no body. */
export type BlogPostSummary = {
  __typename?: 'BlogPostSummary';
  author?: Maybe<BlogAuthor>;
  commentCount: Scalars['Int']['output'];
  createdAt: Scalars['DateTime']['output'];
  editedAt?: Maybe<Scalars['DateTime']['output']>;
  excerpt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  likeCount: Scalars['Int']['output'];
  likedByMe: Scalars['Boolean']['output'];
  /** Whether the viewer saved it. A saved post is the viewer's alone to see. */
  savedByMe: Scalars['Boolean']['output'];
  /**
   * PUBLISHED, except when an author lists their own posts: then hidden and
   * removed ones are in the list, marked.
   */
  status: BlogPostStatus;
  tags: Array<BlogTag>;
  title: Scalars['String']['output'];
};

export type BlogQueueSort =
  | 'MOST_REPORTED'
  | 'OLDEST';

/**
 * A post and why it is recommended. matchedTags are the post's tags that are
 * what the viewer declared (their certificate, skills and level); empty for
 * POPULAR_THIS_WEEK and LATEST.
 */
export type BlogRecommendation = {
  __typename?: 'BlogRecommendation';
  kind: BlogRecommendationKind;
  matchedTags: Array<BlogTag>;
  post: BlogPostSummary;
};

/**
 * Why a post is recommended. PROFILE: it fits what the viewer declared (see
 * matchedTags). POPULAR_THIS_WEEK: fewer posts fit than were asked for, or the
 * viewer declared nothing (Staff and Admin), so it is what readers liked in the
 * last week. LATEST: what is still missing after that, the newest posts.
 */
export type BlogRecommendationKind =
  | 'LATEST'
  | 'POPULAR_THIS_WEEK'
  | 'PROFILE';

export type BlogReport = {
  __typename?: 'BlogReport';
  createdAt: Scalars['DateTime']['output'];
  detail?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  reason: BlogReportReason;
  status: BlogReportStatus;
  targetId: Scalars['ID']['output'];
  targetType: BlogTargetType;
};

export type BlogReportReason =
  | 'HARASSMENT'
  | 'INAPPROPRIATE'
  | 'MISINFORMATION'
  | 'OTHER'
  | 'SPAM';

export type BlogReportStatus =
  | 'DISMISSED'
  | 'OPEN'
  | 'RESOLVED';

export type BlogSaveState = {
  __typename?: 'BlogSaveState';
  postId: Scalars['ID']['output'];
  saved: Scalars['Boolean']['output'];
};

export type BlogTag = {
  __typename?: 'BlogTag';
  kind: BlogTagKind;
  value: Scalars['String']['output'];
};

/** The words a post may be tagged with, one list for each kind. */
export type BlogTagCatalogue = {
  __typename?: 'BlogTagCatalogue';
  certificates: Array<Scalars['String']['output']>;
  levels: Array<Scalars['String']['output']>;
  skills: Array<Scalars['String']['output']>;
};

export type BlogTagInput = {
  kind: BlogTagKind;
  value: Scalars['String']['input'];
};

/**
 * The three kinds of tag a post can carry. Their values (WRITING, B2, IELTS...)
 * are plain strings here, listed by blogTagCatalogue: the backend owns them, and
 * a copy of its enums in this schema would be one more place to keep in step.
 */
export type BlogTagKind =
  | 'CERTIFICATE'
  | 'LEVEL'
  | 'SKILL';

/**
 * The status of reported content, as moderation sees it: a post's, or a
 * comment's, or DELETED once its author deleted it (then the content and the
 * author are gone and only the reports and the history remain).
 */
export type BlogTargetStatus =
  | 'DELETED'
  | 'HIDDEN'
  | 'PUBLISHED'
  | 'REMOVED'
  | 'VISIBLE';

export type BlogTargetType =
  | 'COMMENT'
  | 'POST';

export type CefrLevel =
  | 'A1'
  | 'A2'
  | 'B1'
  | 'B2'
  | 'C1'
  | 'C2';

export type CertificateType =
  | 'IELTS'
  | 'TOEIC';

export type CertificateVariant =
  | 'ACADEMIC'
  | 'GENERAL'
  | 'LR'
  | 'SW';

export type ChatConversation = {
  __typename?: 'ChatConversation';
  /**
   * Set only when one conversation is asked for or opened, null in the list.
   * False once the two are no longer friends (history stays readable).
   */
  canSend?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['ID']['output'];
  /** Null for a conversation nobody has written in yet. */
  lastMessage?: Maybe<ChatLastMessage>;
  lastReadSeq: Scalars['Float']['output'];
  lastSeq: Scalars['Float']['output'];
  /**
   * Null when the other person erased their account: the conversation stays,
   * as "a deleted user".
   */
  otherUser?: Maybe<ChatOtherUser>;
  /** max(0, lastSeq - lastReadSeq). */
  unreadCount: Scalars['Float']['output'];
};

export type ChatConversationPage = {
  __typename?: 'ChatConversationPage';
  items: Array<ChatConversation>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/**
 * Where to PUT the image bytes (with the same content type), then send a
 * message naming uploadId.
 */
export type ChatImageUpload = {
  __typename?: 'ChatImageUpload';
  contentType: Scalars['String']['output'];
  expiresInSeconds: Scalars['Int']['output'];
  uploadId: Scalars['ID']['output'];
  uploadUrl: Scalars['String']['output'];
};

export type ChatLastMessage = {
  __typename?: 'ChatLastMessage';
  hasImage: Scalars['Boolean']['output'];
  /** Null once recalled, and for an image without text. */
  preview?: Maybe<Scalars['String']['output']>;
  recalled: Scalars['Boolean']['output'];
  /** Null for a deleted user. */
  senderId?: Maybe<Scalars['ID']['output']>;
  sentAt: Scalars['DateTime']['output'];
  seq: Scalars['Float']['output'];
};

export type ChatMessage = {
  __typename?: 'ChatMessage';
  /** Null once recalled. */
  body?: Maybe<Scalars['String']['output']>;
  /** Only on the caller's own messages. */
  clientId?: Maybe<Scalars['String']['output']>;
  conversationId: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  /** A link that expires after an hour. Null once recalled, and for text only. */
  imageUrl?: Maybe<Scalars['String']['output']>;
  recalled: Scalars['Boolean']['output'];
  /** Null for a deleted user. */
  senderId?: Maybe<Scalars['ID']['output']>;
  sentAt: Scalars['DateTime']['output'];
  seq: Scalars['Float']['output'];
};

/**
 * Every sequence number in this module - seq, lastSeq, lastReadSeq, upToSeq,
 * afterSeq, beforeSeq and the unread count (a difference of two of them) - is a
 * Float, on purpose. The backend counts them as 64-bit and GraphQL's Int is
 * 32-bit; a Float carries a whole number exactly up to 2^53, far more than a
 * conversation will ever hold. One choice for all of them, so a seq read from
 * one field can be sent back through another without a conversion.
 */
export type ChatOtherUser = {
  __typename?: 'ChatOtherUser';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  userId: Scalars['ID']['output'];
};

/**
 * Opens one chat socket, once, within expiresInSeconds. A new one is made on
 * every call; never keep or log it.
 */
export type ChatSocketTicket = {
  __typename?: 'ChatSocketTicket';
  expiresInSeconds: Scalars['Int']['output'];
  ticket: Scalars['String']['output'];
};

/**
 * The four kinds of authored content. They share one review workflow, so this
 * schema presents one surface over four backend resources rather than four
 * copies of the same six operations.
 */
export type ContentKind =
  | 'DICTATION_LESSON'
  | 'FLASHCARD_SET'
  | 'QUIZ'
  | 'SPEAKING_PROMPT'
  | 'TRANSLATION_SET';

/**
 * A piece of content as its author and reviewer see it. Never sent to a learner:
 * it carries the rejection note, and nobody studying should read "rejected
 * because the audio is unusable".
 */
export type ContentReview = {
  __typename?: 'ContentReview';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  /**
   * Cards, questions or sentences - whatever this kind is made of. Null for a
   * speaking prompt, which is one sentence rather than a collection: "1 item"
   * would be true and would tell a reviewer nothing.
   */
  itemCount?: Maybe<Scalars['Int']['output']>;
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Why it came back, in the reviewer words. Required when rejecting. */
  reviewNote?: Maybe<Scalars['String']['output']>;
  reviewedAt?: Maybe<Scalars['DateTime']['output']>;
  reviewedByUserId?: Maybe<Scalars['ID']['output']>;
  slug: Scalars['String']['output'];
  status: ContentStatus;
  submittedForReviewAt?: Maybe<Scalars['DateTime']['output']>;
  title: Scalars['String']['output'];
};

export type ContentReviewPage = {
  __typename?: 'ContentReviewPage';
  items: Array<ContentReview>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/**
 * DRAFT -> PENDING_REVIEW -> PUBLISHED, with REJECTED as the way back. The
 * backend keeps a separate enum per content type; the values are identical by
 * construction and this is what validates them on the wire.
 */
export type ContentStatus =
  | 'ARCHIVED'
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'PUBLISHED'
  | 'REJECTED';

export type CreateSupportTicketInput = {
  description: Scalars['String']['input'];
  imageId?: InputMaybe<Scalars['ID']['input']>;
  title: Scalars['String']['input'];
};

export type DailyPath = {
  __typename?: 'DailyPath';
  level: Scalars['Int']['output'];
  levelCostXp: Scalars['Int']['output'];
  quests: Array<DailyQuest>;
  /**
   * The roadmap stage today's work comes from, or null when the learner has no
   * active roadmap and the general rules chose the work.
   */
  roadmapStageTitle?: Maybe<Scalars['String']['output']>;
  /** Consecutive days with any practice, counted across every feature. */
  streakDays: Scalars['Int']['output'];
  tasks: Array<DailyTask>;
  /** Derived from the activity tables on every read. There is no points ledger. */
  totalXp: Scalars['Int']['output'];
  xpIntoLevel: Scalars['Int']['output'];
};

export type DailyQuest = {
  __typename?: 'DailyQuest';
  completed: Scalars['Boolean']['output'];
  kind: DailyQuestKind;
  progress: Scalars['Int']['output'];
  target: Scalars['Int']['output'];
};

export type DailyQuestKind =
  | 'PASS_A_QUIZ'
  | 'PRACTISE_EVERY_DAY'
  | 'REVIEW_DUE_CARDS'
  | 'TYPE_SENTENCES';

export type DailyTask = {
  __typename?: 'DailyTask';
  /** How far through it the learner is, or null if they have never opened it. */
  completionPercent?: Maybe<Scalars['Int']['output']>;
  kind: DailyTaskKind;
  order: Scalars['Int']['output'];
  status: DailyTaskStatus;
  /** The set, lesson or quiz to open. The link is built from this and the kind. */
  targetId: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  unitsDoneToday: Scalars['Int']['output'];
  /** Cards due, sentences left, or questions in the quiz. */
  unitsRemaining: Scalars['Int']['output'];
  /** What finishing it pays, from the same weights the counter pays from. */
  xpReward: Scalars['Int']['output'];
};

export type DailyTaskKind =
  | 'DICTATION'
  /** Cards the spaced-repetition schedule says are due. */
  | 'FLASHCARD_REVIEW'
  /**
   * The test closing the current roadmap stage. targetId is the milestone; the
   * roadmap page shows how to take it.
   */
  | 'MILESTONE'
  /** A pronunciation prompt scheduled by the learner's roadmap. */
  | 'PRONUNCIATION'
  | 'QUIZ'
  | 'SPEAKING'
  | 'WRITING';

/**
 * There is deliberately no LOCKED. Nothing gates one piece of content behind
 * another, so UPCOMING says "not started" rather than "you may not".
 */
export type DailyTaskStatus =
  | 'COMPLETED'
  | 'CURRENT'
  | 'UPCOMING';

export type DictationCatalogue = {
  __typename?: 'DictationCatalogue';
  continueLesson?: Maybe<DictationLesson>;
  items: Array<DictationLesson>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type DictationDailyAccuracy = {
  __typename?: 'DictationDailyAccuracy';
  accuracyPercent: Scalars['Int']['output'];
  attemptCount: Scalars['Int']['output'];
  day: Scalars['Date']['output'];
};

export type DictationDifficultSentence = {
  __typename?: 'DictationDifficultSentence';
  accuracyPercent: Scalars['Int']['output'];
  attemptCount: Scalars['Int']['output'];
  /** The lesson the line belongs to - where its practise button leads. */
  lessonId: Scalars['ID']['output'];
  sentenceId: Scalars['ID']['output'];
  text: Scalars['String']['output'];
  topic: Scalars['String']['output'];
};

export type DictationLesson = {
  __typename?: 'DictationLesson';
  /** Per learner: sentences whose best attempt cleared the completion threshold. */
  completedSentenceCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  lastPractisedAt?: Maybe<Scalars['DateTime']['output']>;
  /** When the lesson went live; what "newest first" sorts on. */
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  sentenceCount: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
  targetLevel?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  topic: Scalars['String']['output'];
  totalDurationSeconds: Scalars['Int']['output'];
};

export type DictationLessonDetail = {
  __typename?: 'DictationLessonDetail';
  lesson: DictationLesson;
  sentences: Array<DictationSentence>;
};

export type DictationLessonPage = {
  __typename?: 'DictationLessonPage';
  items: Array<DictationLesson>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type DictationMissedWord = {
  __typename?: 'DictationMissedWord';
  accuracyPercent: Scalars['Int']['output'];
  correctCount: Scalars['Int']['output'];
  missedCount: Scalars['Int']['output'];
  word: Scalars['String']['output'];
};

/**
 * A sentence as the learner practises it. It carries the transcript so the
 * screen can mark an answer the moment it is typed instead of waiting on a
 * round trip per check. What is recorded is still the server's: a submission
 * is scored again from the stored transcript.
 */
export type DictationSentence = {
  __typename?: 'DictationSentence';
  audioDurationSeconds: Scalars['Int']['output'];
  audioEndMs?: Maybe<Scalars['Int']['output']>;
  /**
   * Where this sentence begins inside audioUrl, for a lesson cut from one long
   * recording. Null on both means the file is this sentence and nothing else,
   * which is what a lesson with a clip per line has always meant - so a player
   * that ignores them keeps working on older content.
   */
  audioStartMs?: Maybe<Scalars['Int']['output']>;
  /** Pre-signed and short-lived. */
  audioUrl: Scalars['String']['output'];
  /** The learner's best attempt on this line so far. Null if never tried. */
  bestAccuracyPercent?: Maybe<Scalars['Float']['output']>;
  hintFirstLetters?: Maybe<Scalars['String']['output']>;
  hintPartialTranscript?: Maybe<Scalars['String']['output']>;
  hintRevealWord?: Maybe<Scalars['String']['output']>;
  /** Counted by the same scorer that marks the answer, so the two agree. */
  hintWordCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  orderNo: Scalars['Int']['output'];
  /** What is said in the audio, for marking an answer in the browser. */
  text: Scalars['String']['output'];
  /** The Vietnamese meaning, shown with the result. */
  translationVi?: Maybe<Scalars['String']['output']>;
};

export type DictationSessionSummary = {
  __typename?: 'DictationSessionSummary';
  accuracyPercent: Scalars['Int']['output'];
  day: Scalars['Date']['output'];
  lessonId: Scalars['ID']['output'];
  lessonTitle: Scalars['String']['output'];
  listeningSeconds: Scalars['Int']['output'];
  sentenceCount: Scalars['Int']['output'];
};

export type DictationStats = {
  __typename?: 'DictationStats';
  activity: Array<DictationDailyAccuracy>;
  averageAccuracyPercent: Scalars['Int']['output'];
  difficultSentences: Array<DictationDifficultSentence>;
  history: Array<DictationSessionSummary>;
  lessonsCompleted: Scalars['Int']['output'];
  listeningSeconds: Scalars['Int']['output'];
  /**
   * Recomputed from recent answers rather than stored - ordered by accuracy, so
   * a word missed twice out of two ranks above one missed three times in thirty.
   */
  missedWords: Array<DictationMissedWord>;
  periodDays: Scalars['Int']['output'];
  sentencesPractised: Scalars['Int']['output'];
  streakDays: Scalars['Int']['output'];
};

/** The only type that carries the transcript. */
export type DictationSubmission = {
  __typename?: 'DictationSubmission';
  accuracyPercent: Scalars['Float']['output'];
  /**
   * Whether the line now counts as done, by the server's one rule. Sent so no
   * screen compares the accuracy to a threshold of its own.
   */
  cleared: Scalars['Boolean']['output'];
  correctText: Scalars['String']['output'];
  correctWordCount: Scalars['Int']['output'];
  response: Scalars['String']['output'];
  sentenceId: Scalars['ID']['output'];
  totalWordCount: Scalars['Int']['output'];
  translationVi?: Maybe<Scalars['String']['output']>;
};

/** The full paper shell returned by create, update, publish and archive. */
export type Exam = {
  __typename?: 'Exam';
  certificateType?: Maybe<CertificateType>;
  certificateVariant?: Maybe<CertificateVariant>;
  createdByUserId: Scalars['ID']['output'];
  description: Scalars['String']['output'];
  durationSeconds: Scalars['Int']['output'];
  examType: ExamType;
  id: Scalars['ID']['output'];
  maxRawScore: Scalars['Float']['output'];
  passScore?: Maybe<Scalars['Float']['output']>;
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  reviewNote?: Maybe<Scalars['String']['output']>;
  reviewedAt?: Maybe<Scalars['DateTime']['output']>;
  reviewedByUserId?: Maybe<Scalars['ID']['output']>;
  status: ExamStatus;
  submittedForReviewAt?: Maybe<Scalars['DateTime']['output']>;
  targetLevel?: Maybe<TargetLevel>;
  title: Scalars['String']['output'];
  versionNumber: Scalars['Int']['output'];
};

export type ExamAttempt = {
  __typename?: 'ExamAttempt';
  convertedScore?: Maybe<Scalars['Float']['output']>;
  correctAnswerCount?: Maybe<Scalars['Int']['output']>;
  deadlineAt?: Maybe<Scalars['DateTime']['output']>;
  examId: Scalars['ID']['output'];
  /** Null except on a history row - a sitting knows its own paper's name. */
  examTitle?: Maybe<Scalars['String']['output']>;
  /**
   * The deadline the backend issued. This is the only authority on remaining
   * time - a countdown from durationSeconds drifts across a sleeping laptop.
   */
  expiresAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  maxRawScore: Scalars['Float']['output'];
  mode: ExamAttemptMode;
  /** Parts a practice covers; empty for a full attempt. */
  parts: Array<AttemptPart>;
  questionCount: Scalars['Int']['output'];
  /** Empty while the attempt is IN_PROGRESS - it carries the answer key. */
  questions: Array<AttemptQuestionReview>;
  /** Null until the attempt is scored. */
  rawScore?: Maybe<Scalars['Float']['output']>;
  /** True when the backend handed back an attempt that was already open. */
  resumed: Scalars['Boolean']['output'];
  scorePercentage?: Maybe<Scalars['Float']['output']>;
  scoredAt?: Maybe<Scalars['DateTime']['output']>;
  /** Each section's points and band; empty until the attempt is scored. */
  sections: Array<AttemptSectionScore>;
  startedAt: Scalars['DateTime']['output'];
  status: ExamAttemptStatus;
  submittedAt?: Maybe<Scalars['DateTime']['output']>;
  /**
   * Null only for an untimed practice; expiresAt is then a far safety net and
   * the client shows no countdown.
   */
  timeLimitSeconds?: Maybe<Scalars['Int']['output']>;
};

/**
 * FULL is the real sitting: every part on the paper's own clock, and the only
 * mode that counts toward progress, the best score and placement. PRACTICE
 * covers chosen parts on a clock the learner picked, or none.
 */
export type ExamAttemptMode =
  | 'FULL'
  | 'PRACTICE';

export type ExamAttemptPage = {
  __typename?: 'ExamAttemptPage';
  items: Array<ExamAttempt>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type ExamAttemptStatus =
  | 'AWAITING_GRADES'
  | 'EXPIRED'
  | 'IN_PROGRESS'
  | 'SCORED';

export type ExamDraft = {
  __typename?: 'ExamDraft';
  answers: Array<ExamDraftAnswer>;
  savedAt: Scalars['DateTime']['output'];
  version: Scalars['Int']['output'];
};

export type ExamDraftAnswer = {
  __typename?: 'ExamDraftAnswer';
  questionId: Scalars['ID']['output'];
  selectedOptionIds: Array<Scalars['ID']['output']>;
  textAnswer?: Maybe<Scalars['String']['output']>;
};

export type ExamListItem = {
  __typename?: 'ExamListItem';
  /**
   * Null on a paper with no certificate (e.g. a PLACEMENT exam) - the backend
   * allows that combination, so this cannot be non-null.
   */
  certificateType?: Maybe<CertificateType>;
  certificateVariant?: Maybe<CertificateVariant>;
  createdAt: Scalars['DateTime']['output'];
  createdByUserId: Scalars['ID']['output'];
  examType: ExamType;
  id: Scalars['ID']['output'];
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  /**
   * Why the paper came back, in the reviewer words. On the list rather than only
   * on the detail screen: this is where an author finds out and what to change.
   */
  reviewNote?: Maybe<Scalars['String']['output']>;
  status: ExamStatus;
  submittedForReviewAt?: Maybe<Scalars['DateTime']['output']>;
  targetLevel?: Maybe<TargetLevel>;
  title: Scalars['String']['output'];
  versionNumber: Scalars['Int']['output'];
};

export type ExamOutline = {
  __typename?: 'ExamOutline';
  examId: Scalars['ID']['output'];
  sections: Array<ExamOutlineSection>;
};

export type ExamOutlinePart = {
  __typename?: 'ExamOutlinePart';
  id: Scalars['ID']['output'];
  orderNo: Scalars['Int']['output'];
  questionCount: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export type ExamOutlineSection = {
  __typename?: 'ExamOutlineSection';
  id: Scalars['ID']['output'];
  orderNo: Scalars['Int']['output'];
  parts: Array<ExamOutlinePart>;
  sectionType: Scalars['String']['output'];
};

export type ExamPage = {
  __typename?: 'ExamPage';
  items: Array<ExamListItem>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type ExamPaper = {
  __typename?: 'ExamPaper';
  certificateType?: Maybe<CertificateType>;
  certificateVariant?: Maybe<CertificateVariant>;
  description: Scalars['String']['output'];
  durationSeconds: Scalars['Int']['output'];
  examType: ExamType;
  id: Scalars['ID']['output'];
  maxRawScore: Scalars['Float']['output'];
  passScore?: Maybe<Scalars['Float']['output']>;
  sections: Array<ExamSectionDetail>;
  targetLevel?: Maybe<TargetLevel>;
  title: Scalars['String']['output'];
  versionNumber: Scalars['Int']['output'];
};

export type ExamQuestion = {
  __typename?: 'ExamQuestion';
  /**
   * How many options may be chosen: N on a choose-N question, 1 on a single
   * choice or matching question, 0 on a TEXT_ENTRY question.
   */
  choiceLimit: Scalars['Int']['output'];
  content: Scalars['String']['output'];
  difficultyLevel: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  maxRawScore: Scalars['Float']['output'];
  /**
   * The number shown to the learner. The backend numbers the whole paper, so a
   * practice keeps the numbers its parts have in the full test, and IELTS starts
   * each section at 1. Never count questions on the client.
   */
  numberFrom: Scalars['Int']['output'];
  /** Equals numberFrom except on a "choose N letters" question, which takes N. */
  numberTo: Scalars['Int']['output'];
  /**
   * Empty on a TEXT_ENTRY question, which is typed, and on a MATCHING question,
   * which chooses from its set's setOptions.
   */
  options: Array<QuestionOption>;
  orderNo: Scalars['Int']['output'];
  questionCategory?: Maybe<Scalars['String']['output']>;
  questionType: ExamQuestionType;
  skillType: Scalars['String']['output'];
};

export type ExamQuestionSet = {
  __typename?: 'ExamQuestionSet';
  /** Pre-signed and short-lived - the backend resolves the object key for us. */
  audioUrl?: Maybe<Scalars['String']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  instruction?: Maybe<Scalars['String']['output']>;
  orderNo: Scalars['Int']['output'];
  questions: Array<ExamQuestion>;
  /**
   * The list this set's MATCHING questions choose from; empty when it has none.
   * A gap in content is written {{n}}, n being a question's orderNo in this set.
   */
  setOptions: Array<QuestionSetOption>;
  title?: Maybe<Scalars['String']['output']>;
};

/**
 * How a question is answered. SINGLE_CHOICE and MULTIPLE_CHOICE choose from the
 * question's own options (MULTIPLE_CHOICE is "choose N", N being choiceLimit);
 * TEXT_ENTRY is typed; MATCHING chooses one entry of its set's setOptions.
 */
export type ExamQuestionType =
  | 'MATCHING'
  | 'MULTIPLE_CHOICE'
  | 'SINGLE_CHOICE'
  | 'SPOKEN_RESPONSE'
  | 'TEXT_ENTRY'
  | 'WRITTEN_RESPONSE';

export type ExamSectionDetail = {
  __typename?: 'ExamSectionDetail';
  id: Scalars['ID']['output'];
  maxRawScore: Scalars['Float']['output'];
  orderNo: Scalars['Int']['output'];
  parts: Array<ExamSectionPart>;
  scoredByCriteria: Scalars['Boolean']['output'];
  sectionType: Scalars['String']['output'];
  timeLimitSeconds?: Maybe<Scalars['Int']['output']>;
};

export type ExamSectionPart = {
  __typename?: 'ExamSectionPart';
  audioUrl?: Maybe<Scalars['String']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  instruction?: Maybe<Scalars['String']['output']>;
  orderNo: Scalars['Int']['output'];
  questionSets: Array<ExamQuestionSet>;
  title: Scalars['String']['output'];
};

/**
 * How the learner catalogue is ordered, applied to the whole catalogue before
 * it is cut into pages. Papers that tie come out as a numbered series
 * ("Test 2" before "Test 10").
 */
export type ExamSortBy =
  | 'LEVEL_ASC'
  | 'LEVEL_DESC'
  | 'NEWEST'
  | 'SCORE_DESC';

/**
 * DRAFT -> PENDING_REVIEW -> PUBLISHED, with REJECTED as the way back. There is
 * no locked-style dead end: a rejected paper is editable, or its author could
 * never answer the note.
 */
export type ExamStatus =
  | 'ARCHIVED'
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'PUBLISHED'
  | 'REJECTED';

export type ExamType =
  /**
   * The written part of the roadmap's level check: vocabulary and grammar in
   * its READING section, plus LISTENING. Taken in full only, and kept out of
   * the learner catalogue.
   */
  | 'LEVEL_CHECK'
  | 'MOCK'
  | 'PLACEMENT';

/**
 * A catalogue card fills every field. A card a learner wrote may carry only
 * the term (lemma) and its Vietnamese meaning, so the rest can be null.
 */
export type Flashcard = {
  __typename?: 'Flashcard';
  audioUkUrl?: Maybe<Scalars['String']['output']>;
  /** Pre-signed and short-lived - the backend resolves the object key. */
  audioUsUrl?: Maybe<Scalars['String']['output']>;
  cefrLevel?: Maybe<Scalars['String']['output']>;
  definitionEn?: Maybe<Scalars['String']['output']>;
  definitionVi: Scalars['String']['output'];
  /** Null for a card the learner has never answered. */
  dueAt?: Maybe<Scalars['DateTime']['output']>;
  exampleSentence?: Maybe<Scalars['String']['output']>;
  exampleTranslationVi?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  ipaUk?: Maybe<Scalars['String']['output']>;
  ipaUs?: Maybe<Scalars['String']['output']>;
  lapseCount: Scalars['Int']['output'];
  lemma: Scalars['String']['output'];
  mnemonicTipVi?: Maybe<Scalars['String']['output']>;
  orderNo: Scalars['Int']['output'];
  partOfSpeech?: Maybe<Scalars['String']['output']>;
  /** Which sense the card teaches - "bank (river)" is not "bank (money)". */
  senseLabel?: Maybe<Scalars['String']['output']>;
  status: FlashcardReviewStatus;
};

export type FlashcardCatalogueInfo = {
  __typename?: 'FlashcardCatalogueInfo';
  topics: Array<Scalars['String']['output']>;
  totalDueCount: Scalars['Int']['output'];
};

export type FlashcardDailyActivity = {
  __typename?: 'FlashcardDailyActivity';
  cardCount: Scalars['Int']['output'];
  day: Scalars['Date']['output'];
};

export type FlashcardDifficultCard = {
  __typename?: 'FlashcardDifficultCard';
  flashcardId: Scalars['ID']['output'];
  /**
   * Times the card was lost after having been learned. Not the same as times
   * failed: failing a card still being learned is ordinary progress.
   */
  lapseCount: Scalars['Int']['output'];
  lastReviewed?: Maybe<Scalars['DateTime']['output']>;
  lemma: Scalars['String']['output'];
  setName: Scalars['String']['output'];
};

export type FlashcardPerson = {
  __typename?: 'FlashcardPerson';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type FlashcardReview = {
  __typename?: 'FlashcardReview';
  dueAt: Scalars['DateTime']['output'];
  flashcardId: Scalars['ID']['output'];
  intervalDays: Scalars['Int']['output'];
  lapseCount: Scalars['Int']['output'];
  repetitions: Scalars['Int']['output'];
  status: FlashcardReviewStatus;
  /** Progress XP earned by this saved review, regardless of the rating. */
  xpAwarded: Scalars['Int']['output'];
};

export type FlashcardReviewStatus =
  | 'LEARNING'
  | 'MASTERED'
  | 'NEW'
  | 'REVIEW';

export type FlashcardSessionSummary = {
  __typename?: 'FlashcardSessionSummary';
  cardCount: Scalars['Int']['output'];
  day: Scalars['Date']['output'];
  recallPercent: Scalars['Int']['output'];
  setId: Scalars['ID']['output'];
  setName: Scalars['String']['output'];
  studySeconds: Scalars['Int']['output'];
};

export type FlashcardSet = {
  __typename?: 'FlashcardSet';
  /** True only on the viewer's own set - the one they may edit and delete. */
  canEdit: Scalars['Boolean']['output'];
  cardCount: Scalars['Int']['output'];
  description: Scalars['String']['output'];
  /**
   * Per learner, not per set: two learners looking at the same set see
   * different numbers, which is why these are not fields of the set itself.
   */
  dueCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  kind: FlashcardSetKind;
  /** Null until the learner has answered a card in this set. */
  lastStudiedAt?: Maybe<Scalars['DateTime']['output']>;
  masteredCount: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  /** Who made a learner's own set. Null on a catalogue set. */
  owner?: Maybe<FlashcardPerson>;
  slug: Scalars['String']['output'];
  /** Null on a set that deliberately mixes levels. */
  targetLevel?: Maybe<Scalars['String']['output']>;
  topic: Scalars['String']['output'];
  visibility: FlashcardSetVisibility;
};

export type FlashcardSetDetail = {
  __typename?: 'FlashcardSetDetail';
  cards: Array<Flashcard>;
  page: Scalars['Int']['output'];
  set: FlashcardSet;
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/** CATALOGUE is reviewed staff content; PERSONAL is a set a learner made. */
export type FlashcardSetKind =
  | 'CATALOGUE'
  | 'PERSONAL';

export type FlashcardSetPage = {
  __typename?: 'FlashcardSetPage';
  items: Array<FlashcardSet>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/**
 * Which shelf to browse: the catalogue, the learner's own sets, or what other
 * learners made public or shared with them.
 */
export type FlashcardSetScope =
  | 'CATALOGUE'
  | 'COMMUNITY'
  | 'MINE';

/**
 * Who besides its owner may see a learner's own set. A catalogue set is
 * always PUBLIC. SELECTED_FRIENDS means a list the owner chose, each of whom
 * must still be their friend.
 */
export type FlashcardSetVisibility =
  | 'PRIVATE'
  | 'PUBLIC'
  | 'SELECTED_FRIENDS';

export type FlashcardStats = {
  __typename?: 'FlashcardStats';
  activity: Array<FlashcardDailyActivity>;
  cardsStudied: Scalars['Int']['output'];
  difficultCards: Array<FlashcardDifficultCard>;
  history: Array<FlashcardSessionSummary>;
  periodDays: Scalars['Int']['output'];
  retentionPercent: Scalars['Int']['output'];
  /** Counted over a year, not the period - a 7-day view still shows a 40-day streak. */
  streakDays: Scalars['Int']['output'];
  studySeconds: Scalars['Int']['output'];
};

export type Friend = {
  __typename?: 'Friend';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  friendsSince: Scalars['DateTime']['output'];
  userId: Scalars['ID']['output'];
};

export type FriendPage = {
  __typename?: 'FriendPage';
  items: Array<Friend>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type FriendRequest = {
  __typename?: 'FriendRequest';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  requestId: Scalars['ID']['output'];
  requestedAt: Scalars['DateTime']['output'];
  userId: Scalars['ID']['output'];
};

export type FriendRequestOutcome = {
  __typename?: 'FriendRequestOutcome';
  acceptedAt?: Maybe<Scalars['DateTime']['output']>;
  requestId: Scalars['ID']['output'];
  requestedAt: Scalars['DateTime']['output'];
  status: FriendRequestStatus;
  userId: Scalars['ID']['output'];
};

export type FriendRequestPage = {
  __typename?: 'FriendRequestPage';
  items: Array<FriendRequest>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type FriendRequestStatus =
  | 'ACCEPTED'
  | 'PENDING';

/**
 * An IELTS full test: one Listening + Reading paper and five Writing and
 * Speaking tasks, sat as one test with one overall band. It is the IELTS
 * learner's placement test and is also in the catalogue. Reviewed like a paper.
 */
export type FullTest = {
  __typename?: 'FullTest';
  certificateVariant: CertificateVariant;
  description: Scalars['String']['output'];
  /** The Listening + Reading mock paper, sat through startExamAttempt. */
  examId: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  reviewNote?: Maybe<Scalars['String']['output']>;
  speakingPart1Id: Scalars['ID']['output'];
  speakingPart2Id: Scalars['ID']['output'];
  speakingPart3Id: Scalars['ID']['output'];
  status: ExamStatus;
  title: Scalars['String']['output'];
  version: Scalars['Int']['output'];
  writingTask1Id: Scalars['ID']['output'];
  writingTask2Id: Scalars['ID']['output'];
};

/** One Writing or Speaking part: the task to answer, and the answer attached. */
export type FullTestPart = {
  __typename?: 'FullTestPart';
  /** Null until an answer submitted since the sitting began is picked up. */
  attemptId?: Maybe<Scalars['ID']['output']>;
  /** Null with no answer attached, and in myFullTestSittings. */
  grading?: Maybe<FullTestPartGrading>;
  slot: FullTestSlot;
  taskId: Scalars['ID']['output'];
};

/** How grading of a part's attached answer stands. */
export type FullTestPartGrading =
  /** Waiting for a person to grade it. */
  | 'AWAITING_REVIEW'
  /** The automatic grader gave up; resend it or ask for a person. */
  | 'FAILED'
  | 'GRADED'
  /** Queued for the automatic grader. */
  | 'GRADING';

export type FullTestPartStart = {
  __typename?: 'FullTestPartStart';
  attemptId: Scalars['ID']['output'];
  uploadUrl?: Maybe<Scalars['String']['output']>;
};

export type FullTestSitting = {
  __typename?: 'FullTestSitting';
  bandRevision: Scalars['Int']['output'];
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Every part must be submitted by then; grading may finish later. */
  deadlineAt: Scalars['DateTime']['output'];
  examAttemptId?: Maybe<Scalars['ID']['output']>;
  /** The paper to sit in full. */
  examId: Scalars['ID']['output'];
  fullTestId: Scalars['ID']['output'];
  /**
   * A sitting still missing a grade then expires and keeps its provisional
   * band (a week after deadlineAt).
   */
  gradesDueAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  listeningBand?: Maybe<Scalars['Float']['output']>;
  overallBand?: Maybe<Scalars['Float']['output']>;
  parts: Array<FullTestPart>;
  /**
   * The lower of Listening and Reading, shown as an estimate until overallBand
   * exists. It is also recorded as the learner's level.
   */
  provisionalBand?: Maybe<Scalars['Float']['output']>;
  readingBand?: Maybe<Scalars['Float']['output']>;
  revisedAt?: Maybe<Scalars['DateTime']['output']>;
  speakingBand?: Maybe<Scalars['Float']['output']>;
  startedAt: Scalars['DateTime']['output'];
  status: FullTestSittingStatus;
  title: Scalars['String']['output'];
  writingBand?: Maybe<Scalars['Float']['output']>;
};

export type FullTestSittingStatus =
  /** Every part is in; at least one is not graded yet. */
  | 'AWAITING_GRADES'
  /** Every part graded; overallBand is set. */
  | 'COMPLETED'
  /**
   * The seven days ran out with parts missing, or grading was still missing at
   * gradesDueAt; provisionalBand stays.
   */
  | 'EXPIRED'
  /** Parts may still be taken, until deadlineAt. */
  | 'IN_PROGRESS';

export type FullTestSlot =
  | 'SPEAKING_PART_1'
  | 'SPEAKING_PART_2'
  | 'SPEAKING_PART_3'
  | 'WRITING_TASK_1'
  | 'WRITING_TASK_2';

export type Gender =
  | 'FEMALE'
  | 'MALE'
  | 'OTHER';

/** Today's requests for the signed-in user; a failed request does not count. */
export type GenerationAllowance = {
  __typename?: 'GenerationAllowance';
  inProgress: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  remaining: Scalars['Int']['output'];
  used: Scalars['Int']['output'];
};

export type GenerationKind =
  /** A Listening + Reading paper, five Writing and Speaking tasks, a draft full test. */
  | 'IELTS_FULL_TEST';

/**
 * One press of "generate". The backend runs it step by step - plan, Listening
 * parts, Reading passages, Writing, Speaking, assemble, chart, recordings,
 * finish - and a screen follows it by asking again.
 */
export type GenerationRequest = {
  __typename?: 'GenerationRequest';
  /** Attempts already spent on the current step (at most 3). */
  attempt: Scalars['Int']['output'];
  brief?: Maybe<Scalars['String']['output']>;
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  createdAt: Scalars['DateTime']['output'];
  examId?: Maybe<Scalars['ID']['output']>;
  failureCode?: Maybe<Scalars['String']['output']>;
  failureMessage?: Maybe<Scalars['String']['output']>;
  fullTestId?: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  kind: GenerationKind;
  /** What the model got wrong on its last attempt at the current step. */
  lastProblems: Array<Scalars['String']['output']>;
  requestedByName?: Maybe<Scalars['String']['output']>;
  /** The request failed and may still be resumed from the step it stopped at. */
  resumable: Scalars['Boolean']['output'];
  /** How many times this request was picked up again after failing (at most 3). */
  resumeCount: Scalars['Int']['output'];
  status: GenerationStatus;
  /** The step running, or where the request stopped. */
  step?: Maybe<Scalars['String']['output']>;
  stepIndex: Scalars['Int']['output'];
  stepsTotal: Scalars['Int']['output'];
  taskIds: Array<Scalars['ID']['output']>;
  /** The set's title once the plan is written. */
  title?: Maybe<Scalars['String']['output']>;
};

export type GenerationRequestPage = {
  __typename?: 'GenerationRequestPage';
  items: Array<GenerationRequest>;
  page: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type GenerationStatus =
  /** The drafts are waiting for review. */
  | 'COMPLETED'
  /** Stopped at a step; failureCode and failureMessage say why. */
  | 'FAILED'
  | 'QUEUED'
  | 'RUNNING';

export type HandleSupportTicketInput = {
  response?: InputMaybe<Scalars['String']['input']>;
  status: SupportTicketStatus;
  version: Scalars['Int']['input'];
};

export type LearnerAttemptStatus =
  | 'COMPLETED'
  | 'IN_PROGRESS'
  | 'NOT_STARTED';

export type LearnerExamItem = {
  __typename?: 'LearnerExamItem';
  attemptStatus: LearnerAttemptStatus;
  /** Per learner. Null until they have finished a sitting. */
  bestScorePercentage?: Maybe<Scalars['Float']['output']>;
  certificateType?: Maybe<CertificateType>;
  certificateVariant?: Maybe<CertificateVariant>;
  description: Scalars['String']['output'];
  durationSeconds: Scalars['Int']['output'];
  examType: ExamType;
  id: Scalars['ID']['output'];
  maxRawScore: Scalars['Float']['output'];
  passScore?: Maybe<Scalars['Float']['output']>;
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  questionCount: Scalars['Int']['output'];
  status: ExamStatus;
  targetLevel?: Maybe<TargetLevel>;
  title: Scalars['String']['output'];
};

export type LearnerExamPage = {
  __typename?: 'LearnerExamPage';
  items: Array<LearnerExamItem>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type LearnerSearchPage = {
  __typename?: 'LearnerSearchPage';
  items: Array<LearnerSearchResult>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type LearnerSearchResult = {
  __typename?: 'LearnerSearchResult';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  relationship: RelationshipStatus;
  /**
   * Set only when the learner has asked the viewer (REQUEST_RECEIVED): the
   * id to accept or decline.
   */
  requestId?: Maybe<Scalars['ID']['output']>;
  userId: Scalars['ID']['output'];
};

export type LearningGoalInput = {
  certificateType: TargetCertificate;
  /**
   * Minutes a day the learner means to study, 10-240. The roadmap plans each
   * week within it.
   */
  dailyStudyMinutes?: InputMaybe<Scalars['Int']['input']>;
  targetDate?: InputMaybe<Scalars['Date']['input']>;
  /**
   * Only a learner without a certificate goal may send this, and it must be
   * above their current level (TARGET_LEVEL_NOT_ABOVE_CURRENT otherwise).
   */
  targetLevel?: InputMaybe<CefrLevel>;
  /** Only a certificate learner may send this - the backend refuses it otherwise. */
  targetScore?: InputMaybe<Scalars['Float']['input']>;
};

export type LearningPurpose = {
  __typename?: 'LearningPurpose';
  displayName: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  purposeCode: Scalars['String']['output'];
};

export type LearningSkill =
  | 'GRAMMAR'
  | 'LISTENING'
  | 'PRONUNCIATION'
  | 'READING'
  | 'SPEAKING'
  | 'VOCABULARY'
  | 'WRITING';

export type LevelCheck = {
  __typename?: 'LevelCheck';
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  createdAt: Scalars['DateTime']['output'];
  examAttemptId?: Maybe<Scalars['ID']['output']>;
  /** The paper to sit (vocabulary/grammar and listening), through the exam screens. */
  examId: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  listeningLevel?: Maybe<CefrLevel>;
  milestoneId?: Maybe<Scalars['ID']['output']>;
  /** The band from the written parts alone while the spoken part is outstanding. */
  provisionalLevel?: Maybe<CefrLevel>;
  purpose: LevelCheckPurpose;
  resultLevel?: Maybe<CefrLevel>;
  speakingAttemptId?: Maybe<Scalars['ID']['output']>;
  /** The spoken answer could not be graded; answer again or skip it. */
  speakingFailed: Scalars['Boolean']['output'];
  speakingLevel?: Maybe<CefrLevel>;
  speakingSkipped: Scalars['Boolean']['output'];
  /** The spoken task to answer; null when none is published. */
  speakingTaskId?: Maybe<Scalars['ID']['output']>;
  status: LevelCheckStatus;
  vocabLevel?: Maybe<CefrLevel>;
};

export type LevelCheckPurpose =
  /** The test closing a stage of a level roadmap. */
  | 'MILESTONE'
  /** The starting level of a learner without a certificate goal. */
  | 'ONBOARDING';

export type LevelCheckStatus =
  /** The paper is scored; the spoken answer is not graded yet, or not given. */
  | 'AWAITING_SPEAKING'
  | 'COMPLETED'
  /** The paper is not scored yet. */
  | 'IN_PROGRESS';

export type LevelCheckWeightChange = {
  __typename?: 'LevelCheckWeightChange';
  /** Who set it; null for the seeded defaults. */
  changedBy?: Maybe<Scalars['String']['output']>;
  effectiveFrom: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  listening: Scalars['Int']['output'];
  priority: Scalars['Int']['output'];
  purposeCode: Scalars['String']['output'];
  speaking: Scalars['Int']['output'];
  vocabulary: Scalars['Int']['output'];
};

export type LevelCheckWeightInput = {
  listening: Scalars['Int']['input'];
  /** Among a learner's purposes, the highest priority decides. 0-100. */
  priority: Scalars['Int']['input'];
  purposeCode: Scalars['String']['input'];
  speaking: Scalars['Int']['input'];
  vocabulary: Scalars['Int']['input'];
};

export type LevelCheckWeightPurpose = {
  __typename?: 'LevelCheckWeightPurpose';
  /** The purpose's name as learners see it; null for DEFAULT. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The purpose's own weights in force now; null when it falls back to DEFAULT. */
  inForce?: Maybe<LevelCheckWeightChange>;
  /** DEFAULT, or a learning purpose code. */
  purposeCode: Scalars['String']['output'];
};

export type LevelCheckWeights = {
  __typename?: 'LevelCheckWeights';
  /** The latest changes, newest first. */
  history: Array<LevelCheckWeightChange>;
  purposes: Array<LevelCheckWeightPurpose>;
};

export type Me = {
  __typename?: 'Me';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  bannerUrl?: Maybe<Scalars['String']['output']>;
  birthDate?: Maybe<Scalars['Date']['output']>;
  displayName: Scalars['String']['output'];
  email: Scalars['String']['output'];
  fullName: Scalars['String']['output'];
  gender?: Maybe<Gender>;
  id: Scalars['ID']['output'];
  onboardingState?: Maybe<OnboardingState>;
  onboardingStep: OnboardingStep;
  role: Role;
};

export type MilestoneKind =
  /** Sit examId (or, for IELTS, the full test fullTestId) and reach requiredScore on the certificate scale. */
  | 'CERTIFICATE_MOCK'
  /** Take a level check and reach requiredLevel. */
  | 'LEVEL_CHECK';

export type MilestoneStatus =
  /** The last attempt fell short; it can be taken again. */
  | 'FAILED'
  | 'PASSED'
  | 'PENDING';

/**
 * One line to practise again.
 *
 * No transcript, like DictationSentence. It used to carry one - every row is a
 * line the learner has already answered - but the screen then graded in the
 * browser and never told the server, so reviewed lines were never recorded and
 * came back on the next visit. Review now submits like practice does, and the
 * answer arrives in that response, after one has been committed.
 */
export type MistakeSentence = {
  __typename?: 'MistakeSentence';
  attemptCount: Scalars['Int']['output'];
  audioDurationSeconds: Scalars['Int']['output'];
  audioEndMs?: Maybe<Scalars['Int']['output']>;
  /** Where the line sits inside audioUrl, for a lesson cut from one passage. */
  audioStartMs?: Maybe<Scalars['Int']['output']>;
  /** Pre-signed and short-lived. */
  audioUrl: Scalars['String']['output'];
  /** Their best attempt so far - the reason this line is still in the queue. */
  bestAccuracyPercent: Scalars['Int']['output'];
  /** The last thing they typed, so the screen can show what changed. */
  lastResponse?: Maybe<Scalars['String']['output']>;
  lessonId: Scalars['ID']['output'];
  lessonTitle: Scalars['String']['output'];
  sentenceId: Scalars['ID']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  _empty?: Maybe<Scalars['Boolean']['output']>;
  abandonRoadmap: Scalars['Boolean']['output'];
  acceptFriendRequest: FriendRequestOutcome;
  addMyFlashcard: PersonalFlashcard;
  /**
   * Staff and Admin. Answers with the content as it is afterwards. Refused for
   * content the moderator wrote (BLOG_MODERATION_OWN_CONTENT).
   */
  adminModerateBlog: BlogModerationTarget;
  /**
   * PENDING_REVIEW -> PUBLISHED, administrators only. Approving publishes in the
   * same step - there is no approved-but-unpublished state.
   */
  approveContent: ContentReview;
  /**
   * PENDING_REVIEW -> PUBLISHED, administrators only. Approving publishes in
   * the same step - there is no approved-but-unpublished state.
   */
  approveExam: Exam;
  /** PENDING_REVIEW -> PUBLISHED, administrators only. */
  approveFullTest: FullTest;
  /** Anything -> ARCHIVED. Administrators only. There is no delete. */
  archiveContent: ContentReview;
  /**
   * DRAFT or PUBLISHED -> ARCHIVED. There is no delete; archiving is the
   * retirement path. Archiving an already-archived paper fails with
   * extensions.backendCode: EXAM_ALREADY_ARCHIVED.
   */
  archiveExam: Exam;
  archiveFullTest: FullTest;
  archiveTutorConversation: TutorConversationSummary;
  assignAssessment: AssessmentAssignment;
  attachLevelCheckExamAttempt: LevelCheck;
  attachLevelCheckSpeakingAttempt: LevelCheck;
  blockUser: Scalars['Boolean']['output'];
  branchTutorConversation: TutorConversation;
  cancelTutorReply: TutorMessage;
  /**
   * A mutation, not a query: every call makes a new single-use ticket, which
   * must never be served from a cache.
   */
  chatSocketTicket: ChatSocketTicket;
  /**
   * Wears one of the preset pictures. Refused with extensions.backendCode
   * AVATAR_PRESET_UNKNOWN for an id that names none.
   */
  chooseAvatar: Me;
  clearTutorMemory: Scalars['Boolean']['output'];
  completeMyTour: UserTourStatus;
  /**
   * Final step. Refuses with ONBOARDING_PURPOSE_REQUIRED,
   * ONBOARDING_LEVEL_REQUIRED or ONBOARDING_CERTIFICATE_TARGET_REQUIRED when an
   * earlier step is missing.
   */
  completeOnboarding: OnboardingState;
  createAssessmentTask: AssessmentTask;
  createBlogComment: BlogComment;
  createBlogPost: BlogPost;
  createMyFlashcardSet: PersonalFlashcardSet;
  /**
   * A plan for the learner's current goal. The same goal returns the same plan;
   * a changed score, level or date adjusts it; a different goal replaces it.
   * Refuses with ROADMAP_LEVEL_UNKNOWN or ROADMAP_GOAL_INCOMPLETE before
   * onboarding has a level and a goal, ROADMAP_NO_CONTENT when nothing is
   * published to plan with, and ROADMAP_DAILY_LIMIT after five a day.
   */
  createRoadmap: Roadmap;
  createSupportTicket: SupportTicket;
  createTutorResource: TutorResource;
  deleteBlogComment: Scalars['Boolean']['output'];
  deleteBlogPost: Scalars['Boolean']['output'];
  deleteMyFlashcard: Scalars['Boolean']['output'];
  /** Deletes the set with its cards and everyone's progress on them. */
  deleteMyFlashcardSet: Scalars['Boolean']['output'];
  editAssessmentTask: AssessmentTask;
  gradeAssessment: AssessmentAttempt;
  handleSupportTicket: SupportTicket;
  /**
   * The browser is still on a full sitting. Returns whether the sitting is still
   * open: a sitting nobody has reported on for a couple of minutes is ended by
   * the backend, and a screen that was away learns that here.
   */
  heartbeatExamAttempt: Scalars['Boolean']['output'];
  likeBlogPost: BlogLikeState;
  markChatRead: Scalars['Boolean']['output'];
  /** Opens the conversation with a friend, or returns the one they already have. */
  openChat: ChatConversation;
  /** DRAFT -> PUBLISHED, skipping review. Administrators only. */
  publishContent: ContentReview;
  /**
   * DRAFT -> PUBLISHED. The backend refuses a paper that is not a draft, has
   * no section or question, whose section scores do not total maxRawScore, or
   * that has an ungradeable question - the reason arrives as
   * extensions.backendCode on the error (e.g. EXAM_SCORE_MISMATCH).
   */
  publishExam: Exam;
  /**
   * Records one answer and returns where the card now sits. Creates the review
   * row on first sight, so browsing a set costs nothing until it is studied.
   */
  rateFlashcard: FlashcardReview;
  readAssessmentResult: Scalars['Boolean']['output'];
  /** Only the sender, once. Fails with CHAT_MESSAGE_ALREADY_RECALLED the second time. */
  recallChatMessage: ChatMessage;
  /** A finished sitting of the current stage's mock paper. */
  recordMilestoneSitting: Roadmap;
  regenerateTutorReply: TutorConversation;
  /**
   * PENDING_REVIEW -> REJECTED, administrators only. The note is required: the
   * backend refuses a blank one with REVIEW_NOTE_REQUIRED, because "rejected"
   * alone leaves the author nothing to change.
   */
  rejectContent: ContentReview;
  /**
   * PENDING_REVIEW -> REJECTED, administrators only. The note is required: the
   * backend refuses a blank one with EXAM_REVIEW_NOTE_REQUIRED, because
   * "rejected" alone leaves the author nothing to change.
   */
  rejectExam: Exam;
  /** PENDING_REVIEW -> REJECTED, administrators only; the note is required. */
  rejectFullTest: FullTest;
  /** Drops a Writing Task 1's chart while the task is still a draft or rejected. */
  removeAssessmentTaskImage: AssessmentTask;
  renameTutorConversation: TutorConversationSummary;
  reportBlogComment: BlogReport;
  /**
   * Reporting again while the viewer's own report of it is open answers with that
   * report.
   */
  reportBlogPost: BlogReport;
  /** Reports an answer as wrong or inappropriate. The note is optional. */
  reportTutorMessage: TutorMessage;
  requestAssessmentReview: AssessmentAttempt;
  /**
   * Starts a request for the signed-in staff member or administrator. Refused
   * with extensions.backendCode GENERATION_DAILY_LIMIT or
   * GENERATION_IN_PROGRESS.
   */
  requestGeneration: GenerationRequest;
  /**
   * ARCHIVED -> back where it was: PUBLISHED if it had been published (it is
   * never edited, so it needs no second review), DRAFT otherwise.
   * Administrators only. Anything not archived fails with
   * extensions.backendCode: <KIND>_NOT_ARCHIVED.
   */
  restoreContent: ContentReview;
  /**
   * ARCHIVED -> PUBLISHED if the paper had been published, DRAFT otherwise.
   * Administrators only; anything not archived fails with
   * extensions.backendCode: EXAM_NOT_ARCHIVED.
   */
  restoreExam: Exam;
  restoreTutorConversation: TutorConversationSummary;
  /**
   * Picks a failed request up again at the step it stopped at, keeping what the
   * model already wrote. Runs as the person who asked for it, so their limits
   * apply. Refused with extensions.backendCode GENERATION_NOT_RESUMABLE,
   * GENERATION_RESUME_LIMIT (three resumes), GENERATION_IN_PROGRESS or
   * GENERATION_DAILY_LIMIT.
   */
  resumeGeneration: GenerationRequest;
  retryAssessment: AssessmentAttempt;
  retryTutorReply: TutorConversation;
  reviewTutorReport: TutorReport;
  reviewTutorResource: TutorResource;
  saveAssessmentDraft: AssessmentAttempt;
  saveBlogPost: BlogSaveState;
  saveExamDraft: ExamDraft;
  /** Creates a draft when id is omitted. Components are checked at review. */
  saveFullTest: FullTest;
  /**
   * Records the purposes and advances the step. Which step comes next is the
   * backend's decision: a learner who picked the certificate purpose goes to
   * CERTIFICATE_TARGET, everyone else skips straight to CURRENT_LEVEL. Read the
   * new step from the result's step rather than assuming either branch.
   */
  selectLearningPurposes: OnboardingState;
  /**
   * An empty list means "I don't know yet" and is allowed. This does not
   * advance the step - the backend leaves the learner on TARGET_SKILLS until
   * completeOnboarding is called.
   */
  selectTargetSkills: OnboardingState;
  selectTutorReply: TutorConversation;
  /**
   * Sends a message. clientId is chosen by the caller for each message and kept
   * when it retries, so a retry returns the first message instead of sending a
   * second. At least one of body and imageUploadId is needed.
   */
  sendChatMessage: ChatMessage;
  sendFriendRequest: FriendRequestOutcome;
  /**
   * Sends a question. Omit conversationId to start a new thread - whether one
   * already exists is not the learner's concern.
   */
  sendTutorMessage: TutorConversation;
  /**
   * Only valid for a certificate learner - the backend answers
   * extensions.backendCode: CERTIFICATE_TARGET_NOT_APPLICABLE for anyone else.
   */
  setCertificateTarget: OnboardingState;
  /**
   * Non-null on purpose: the backend accepts a null level only to route the
   * learner into a placement test or levelling quiz, and neither exists yet, so
   * it answers PLACEMENT_NOT_AVAILABLE / QUIZ_NOT_AVAILABLE. Offering the field
   * as nullable here would advertise a path that always fails.
   */
  setCurrentLevel: OnboardingState;
  /** Refuses with ONBOARDING_LEVEL_REQUIRED until the level step is done. */
  setLearningGoal: OnboardingState;
  /**
   * New weights for one purpose, in force from now; checks already completed
   * keep theirs. Refuses with LEVEL_CHECK_WEIGHTS_INVALID unless the three add
   * up to 100 with something on the written side, and LEVEL_CHECK_PURPOSE_UNKNOWN
   * for a purpose that does not exist. Administrator only.
   */
  setLevelCheckWeight: LevelCheckWeights;
  skipLevelCheckSpeaking: LevelCheck;
  startAssessment: AssessmentUpload;
  startBlogImageUpload: BlogImageUpload;
  startChatImageUpload: ChatImageUpload;
  /**
   * Opens an attempt, or returns the one already open with resumed: true. The
   * backend enforces one live attempt per learner, exam and mode, so calling this
   * twice does not create two.
   */
  startExamAttempt: ExamAttempt;
  /**
   * Starts a sitting, or returns the one still open. Refused with
   * extensions.backendCode FULL_TEST_IELTS_ONLY for a learner not preparing
   * for IELTS.
   */
  startFullTest: FullTestSitting;
  startFullTestAssessment: FullTestPartStart;
  startFullTestPaper: ExamAttempt;
  /** Starts a check, or returns the one already open for the same purpose. */
  startLevelCheck: LevelCheck;
  /**
   * Opens an attempt, or returns the one already open with resumed: true. The
   * backend enforces one live attempt per learner and quiz.
   */
  startQuizAttempt: QuizAttempt;
  /**
   * Opens an attempt and returns somewhere to PUT the recording. The format is
   * checked now rather than at assessment time, so an unusable one is refused
   * before the learner records anything.
   */
  startSpeakingAttempt: SpeakingUploadTicket;
  startSupportImageUpload: SupportImageUpload;
  submitAssessment: AssessmentAttempt;
  /**
   * DRAFT or REJECTED -> PENDING_REVIEW. Staff as well as administrators. Held
   * to the publication rules at this end too, so a reviewer is never handed an
   * empty set: the refusal arrives as extensions.backendCode.
   */
  submitContentForReview: ContentReview;
  /**
   * Marks one transcription and returns the correct text with it. An empty
   * answer is a real answer - it scores zero rather than being rejected.
   */
  submitDictation: DictationSubmission;
  /**
   * Submits and scores in one step. The backend rejects a submission after
   * expiresAt, which is why the client must never decide expiry itself.
   */
  submitExamAttempt: ExamAttempt;
  /**
   * DRAFT or REJECTED -> PENDING_REVIEW. Staff as well as administrators may
   * call it. Held to the publication rules at this end too, so a reviewer is
   * never handed a paper with no questions: the refusal arrives as
   * extensions.backendCode (e.g. EXAM_HAS_NO_QUESTION).
   */
  submitExamForReview: Exam;
  /**
   * DRAFT or REJECTED -> PENDING_REVIEW. Refused with FULL_TEST_PAPER_INVALID,
   * FULL_TEST_TASK_INVALID or FULL_TEST_TASK1_NEEDS_CHART when a component is
   * not a published IELTS one of the right kind.
   */
  submitFullTestForReview: FullTest;
  /**
   * Submits and scores in one step. A question left out is marked wrong rather
   * than skipped, so the percentage means what it says.
   */
  submitQuizAttempt: QuizAttempt;
  /**
   * The upload is done; queue the assessment. Refused with
   * extensions.backendCode SPEAKING_RECORDING_MISSING if the recording is not
   * actually in storage.
   */
  submitSpeakingAttempt: SpeakingAttempt;
  /**
   * Records the translation and queues its grading. Refused with
   * extensions.backendCode TRANSLATION_DAILY_LIMIT_REACHED once today's AI
   * allowance is spent.
   */
  submitTranslation: TranslationAttempt;
  summarizeTutorConversation: TutorConversation;
  transitionAssessmentTask: AssessmentTask;
  unblockUser: Scalars['Boolean']['output'];
  unfriend: Scalars['Boolean']['output'];
  unlikeBlogPost: BlogLikeState;
  unsaveBlogPost: BlogSaveState;
  updateBlogComment: BlogComment;
  /**
   * version is the one the post had when it was opened. A post that changed since
   * is refused with extensions.backendCode BLOG_POST_STALE.
   */
  updateBlogPost: BlogPost;
  updateMyFlashcard: PersonalFlashcard;
  updateMyFlashcardSet: PersonalFlashcardSet;
  updateProfile: Me;
  updateTutorPolicy: TutorPolicy;
  updateTutorResource: TutorResource;
  /** Declines a request sent to the viewer, or cancels one the viewer sent. */
  withdrawFriendRequest: Scalars['Boolean']['output'];
};


export type MutationAcceptFriendRequestArgs = {
  requestId: Scalars['ID']['input'];
};


export type MutationAddMyFlashcardArgs = {
  input: PersonalFlashcardInput;
  setId: Scalars['ID']['input'];
};


export type MutationAdminModerateBlogArgs = {
  action: BlogModerationAction;
  id: Scalars['ID']['input'];
  reason: Scalars['String']['input'];
  type: BlogTargetType;
};


export type MutationApproveContentArgs = {
  id: Scalars['ID']['input'];
  kind: ContentKind;
};


export type MutationApproveExamArgs = {
  id: Scalars['ID']['input'];
};


export type MutationApproveFullTestArgs = {
  id: Scalars['ID']['input'];
};


export type MutationArchiveContentArgs = {
  id: Scalars['ID']['input'];
  kind: ContentKind;
};


export type MutationArchiveExamArgs = {
  id: Scalars['ID']['input'];
};


export type MutationArchiveFullTestArgs = {
  id: Scalars['ID']['input'];
};


export type MutationArchiveTutorConversationArgs = {
  id: Scalars['ID']['input'];
};


export type MutationAssignAssessmentArgs = {
  id: Scalars['ID']['input'];
  note: Scalars['String']['input'];
  reviewerId?: InputMaybe<Scalars['ID']['input']>;
  version: Scalars['Int']['input'];
};


export type MutationAttachLevelCheckExamAttemptArgs = {
  attemptId: Scalars['ID']['input'];
  id: Scalars['ID']['input'];
};


export type MutationAttachLevelCheckSpeakingAttemptArgs = {
  attemptId: Scalars['ID']['input'];
  id: Scalars['ID']['input'];
};


export type MutationBlockUserArgs = {
  userId: Scalars['ID']['input'];
};


export type MutationBranchTutorConversationArgs = {
  clientMessageId: Scalars['ID']['input'];
  conversationId: Scalars['ID']['input'];
  message: Scalars['String']['input'];
  messageId: Scalars['ID']['input'];
  personalized?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationCancelTutorReplyArgs = {
  conversationId: Scalars['ID']['input'];
  messageId: Scalars['ID']['input'];
};


export type MutationChooseAvatarArgs = {
  preset: Scalars['ID']['input'];
};


export type MutationClearTutorMemoryArgs = {
  conversationId: Scalars['ID']['input'];
};


export type MutationCreateAssessmentTaskArgs = {
  input: AssessmentTaskInput;
};


export type MutationCreateBlogCommentArgs = {
  body: Scalars['String']['input'];
  postId: Scalars['ID']['input'];
};


export type MutationCreateBlogPostArgs = {
  input: SaveBlogPostInput;
};


export type MutationCreateMyFlashcardSetArgs = {
  input: SavePersonalFlashcardSetInput;
};


export type MutationCreateSupportTicketArgs = {
  input: CreateSupportTicketInput;
};


export type MutationCreateTutorResourceArgs = {
  input: TutorResourceInput;
};


export type MutationDeleteBlogCommentArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteBlogPostArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteMyFlashcardArgs = {
  cardId: Scalars['ID']['input'];
  setId: Scalars['ID']['input'];
};


export type MutationDeleteMyFlashcardSetArgs = {
  id: Scalars['ID']['input'];
};


export type MutationEditAssessmentTaskArgs = {
  id: Scalars['ID']['input'];
  input: AssessmentTaskInput;
  version: Scalars['Int']['input'];
};


export type MutationGradeAssessmentArgs = {
  id: Scalars['ID']['input'];
  note: Scalars['String']['input'];
  report: Scalars['String']['input'];
  transcript?: InputMaybe<Scalars['String']['input']>;
  version: Scalars['Int']['input'];
};


export type MutationHandleSupportTicketArgs = {
  id: Scalars['ID']['input'];
  input: HandleSupportTicketInput;
};


export type MutationHeartbeatExamAttemptArgs = {
  attemptId: Scalars['ID']['input'];
};


export type MutationLikeBlogPostArgs = {
  id: Scalars['ID']['input'];
};


export type MutationMarkChatReadArgs = {
  conversationId: Scalars['ID']['input'];
  upToSeq: Scalars['Float']['input'];
};


export type MutationOpenChatArgs = {
  friendId: Scalars['ID']['input'];
};


export type MutationPublishContentArgs = {
  id: Scalars['ID']['input'];
  kind: ContentKind;
};


export type MutationPublishExamArgs = {
  id: Scalars['ID']['input'];
};


export type MutationRateFlashcardArgs = {
  flashcardId: Scalars['ID']['input'];
  rating: ReviewRating;
  timeSpentSeconds: Scalars['Int']['input'];
};


export type MutationReadAssessmentResultArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['Int']['input'];
};


export type MutationRecallChatMessageArgs = {
  messageId: Scalars['ID']['input'];
};


export type MutationRecordMilestoneSittingArgs = {
  examAttemptId: Scalars['ID']['input'];
  milestoneId: Scalars['ID']['input'];
};


export type MutationRegenerateTutorReplyArgs = {
  clientMessageId: Scalars['ID']['input'];
  conversationId: Scalars['ID']['input'];
  messageId: Scalars['ID']['input'];
};


export type MutationRejectContentArgs = {
  id: Scalars['ID']['input'];
  kind: ContentKind;
  note: Scalars['String']['input'];
};


export type MutationRejectExamArgs = {
  id: Scalars['ID']['input'];
  note: Scalars['String']['input'];
};


export type MutationRejectFullTestArgs = {
  id: Scalars['ID']['input'];
  note: Scalars['String']['input'];
};


export type MutationRemoveAssessmentTaskImageArgs = {
  id: Scalars['ID']['input'];
};


export type MutationRenameTutorConversationArgs = {
  id: Scalars['ID']['input'];
  title: Scalars['String']['input'];
};


export type MutationReportBlogCommentArgs = {
  detail?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  reason: BlogReportReason;
};


export type MutationReportBlogPostArgs = {
  detail?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  reason: BlogReportReason;
};


export type MutationReportTutorMessageArgs = {
  conversationId: Scalars['ID']['input'];
  messageId: Scalars['ID']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
};


export type MutationRequestAssessmentReviewArgs = {
  id: Scalars['ID']['input'];
};


export type MutationRequestGenerationArgs = {
  brief?: InputMaybe<Scalars['String']['input']>;
  kind: GenerationKind;
};


export type MutationRestoreContentArgs = {
  id: Scalars['ID']['input'];
  kind: ContentKind;
};


export type MutationRestoreExamArgs = {
  id: Scalars['ID']['input'];
};


export type MutationRestoreTutorConversationArgs = {
  id: Scalars['ID']['input'];
};


export type MutationResumeGenerationArgs = {
  id: Scalars['ID']['input'];
};


export type MutationRetryAssessmentArgs = {
  id: Scalars['ID']['input'];
};


export type MutationRetryTutorReplyArgs = {
  clientMessageId: Scalars['ID']['input'];
  conversationId: Scalars['ID']['input'];
  messageId: Scalars['ID']['input'];
};


export type MutationReviewTutorReportArgs = {
  id: Scalars['ID']['input'];
  input: TutorReviewInput;
};


export type MutationReviewTutorResourceArgs = {
  id: Scalars['ID']['input'];
  input: TutorReviewInput;
};


export type MutationSaveAssessmentDraftArgs = {
  answerText: Scalars['String']['input'];
  id: Scalars['ID']['input'];
  version: Scalars['Int']['input'];
};


export type MutationSaveBlogPostArgs = {
  id: Scalars['ID']['input'];
};


export type MutationSaveExamDraftArgs = {
  answers: Array<SubmitAnswerInput>;
  attemptId: Scalars['ID']['input'];
  version: Scalars['Int']['input'];
};


export type MutationSaveFullTestArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
  input: SaveFullTestInput;
};


export type MutationSelectLearningPurposesArgs = {
  purposeIds: Array<Scalars['Int']['input']>;
};


export type MutationSelectTargetSkillsArgs = {
  skills: Array<LearningSkill>;
};


export type MutationSelectTutorReplyArgs = {
  clientMessageId: Scalars['ID']['input'];
  conversationId: Scalars['ID']['input'];
  messageId: Scalars['ID']['input'];
  revision: Scalars['Int']['input'];
};


export type MutationSendChatMessageArgs = {
  body?: InputMaybe<Scalars['String']['input']>;
  clientId: Scalars['String']['input'];
  conversationId: Scalars['ID']['input'];
  imageUploadId?: InputMaybe<Scalars['ID']['input']>;
};


export type MutationSendFriendRequestArgs = {
  addresseeId: Scalars['ID']['input'];
};


export type MutationSendTutorMessageArgs = {
  assessmentAttemptId?: InputMaybe<Scalars['ID']['input']>;
  clientMessageId?: InputMaybe<Scalars['ID']['input']>;
  conversationId?: InputMaybe<Scalars['ID']['input']>;
  examAttemptId?: InputMaybe<Scalars['ID']['input']>;
  examQuestionId?: InputMaybe<Scalars['ID']['input']>;
  message: Scalars['String']['input'];
  mode?: InputMaybe<Scalars['String']['input']>;
  personalized?: InputMaybe<Scalars['Boolean']['input']>;
  quizAttemptId?: InputMaybe<Scalars['ID']['input']>;
  quizQuestionId?: InputMaybe<Scalars['ID']['input']>;
  topic?: InputMaybe<Scalars['String']['input']>;
};


export type MutationSetCertificateTargetArgs = {
  certificateType: TargetCertificate;
};


export type MutationSetCurrentLevelArgs = {
  level: CefrLevel;
};


export type MutationSetLearningGoalArgs = {
  input: LearningGoalInput;
};


export type MutationSetLevelCheckWeightArgs = {
  input: LevelCheckWeightInput;
};


export type MutationSkipLevelCheckSpeakingArgs = {
  id: Scalars['ID']['input'];
};


export type MutationStartAssessmentArgs = {
  clientKey: Scalars['ID']['input'];
  contentLength?: InputMaybe<Scalars['Int']['input']>;
  contentType?: InputMaybe<Scalars['String']['input']>;
  taskId: Scalars['ID']['input'];
};


export type MutationStartBlogImageUploadArgs = {
  contentLength: Scalars['Int']['input'];
  contentType: Scalars['String']['input'];
};


export type MutationStartChatImageUploadArgs = {
  contentLength: Scalars['Int']['input'];
  contentType: Scalars['String']['input'];
  conversationId: Scalars['ID']['input'];
};


export type MutationStartExamAttemptArgs = {
  examId: Scalars['ID']['input'];
  input?: InputMaybe<StartExamAttemptInput>;
};


export type MutationStartFullTestArgs = {
  fullTestId: Scalars['ID']['input'];
};


export type MutationStartFullTestAssessmentArgs = {
  contentLength?: InputMaybe<Scalars['Int']['input']>;
  contentType?: InputMaybe<Scalars['String']['input']>;
  sittingId: Scalars['ID']['input'];
  slot: FullTestSlot;
  taskId: Scalars['ID']['input'];
};


export type MutationStartFullTestPaperArgs = {
  onOpen?: InputMaybe<OpenAttemptChoice>;
  sittingId: Scalars['ID']['input'];
};


export type MutationStartLevelCheckArgs = {
  milestoneId?: InputMaybe<Scalars['ID']['input']>;
  purpose: LevelCheckPurpose;
};


export type MutationStartQuizAttemptArgs = {
  quizId: Scalars['ID']['input'];
};


export type MutationStartSpeakingAttemptArgs = {
  contentLength: Scalars['Int']['input'];
  contentType: Scalars['String']['input'];
  promptId: Scalars['ID']['input'];
};


export type MutationStartSupportImageUploadArgs = {
  contentLength: Scalars['Int']['input'];
  contentType: Scalars['String']['input'];
};


export type MutationSubmitAssessmentArgs = {
  id: Scalars['ID']['input'];
};


export type MutationSubmitContentForReviewArgs = {
  id: Scalars['ID']['input'];
  kind: ContentKind;
};


export type MutationSubmitDictationArgs = {
  response: Scalars['String']['input'];
  sentenceId: Scalars['ID']['input'];
  submissionId?: InputMaybe<Scalars['ID']['input']>;
};


export type MutationSubmitExamAttemptArgs = {
  answers: Array<SubmitAnswerInput>;
  attemptId: Scalars['ID']['input'];
};


export type MutationSubmitExamForReviewArgs = {
  id: Scalars['ID']['input'];
};


export type MutationSubmitFullTestForReviewArgs = {
  id: Scalars['ID']['input'];
};


export type MutationSubmitQuizAttemptArgs = {
  answers: Array<QuizAnswerInput>;
  attemptId: Scalars['ID']['input'];
};


export type MutationSubmitSpeakingAttemptArgs = {
  attemptId: Scalars['ID']['input'];
};


export type MutationSubmitTranslationArgs = {
  itemId: Scalars['ID']['input'];
  response: Scalars['String']['input'];
};


export type MutationSummarizeTutorConversationArgs = {
  clientMessageId: Scalars['ID']['input'];
  conversationId: Scalars['ID']['input'];
};


export type MutationTransitionAssessmentTaskArgs = {
  action: Scalars['String']['input'];
  id: Scalars['ID']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUnblockUserArgs = {
  userId: Scalars['ID']['input'];
};


export type MutationUnfriendArgs = {
  userId: Scalars['ID']['input'];
};


export type MutationUnlikeBlogPostArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUnsaveBlogPostArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateBlogCommentArgs = {
  body: Scalars['String']['input'];
  id: Scalars['ID']['input'];
};


export type MutationUpdateBlogPostArgs = {
  id: Scalars['ID']['input'];
  input: SaveBlogPostInput;
  version: Scalars['Float']['input'];
};


export type MutationUpdateMyFlashcardArgs = {
  cardId: Scalars['ID']['input'];
  input: PersonalFlashcardInput;
  setId: Scalars['ID']['input'];
};


export type MutationUpdateMyFlashcardSetArgs = {
  id: Scalars['ID']['input'];
  input: SavePersonalFlashcardSetInput;
};


export type MutationUpdateProfileArgs = {
  input: UpdateProfileInput;
};


export type MutationUpdateTutorPolicyArgs = {
  input: TutorPolicyInput;
};


export type MutationUpdateTutorResourceArgs = {
  id: Scalars['ID']['input'];
  input: TutorResourceInput;
};


export type MutationWithdrawFriendRequestArgs = {
  requestId: Scalars['ID']['input'];
};

export type OnboardingState = {
  __typename?: 'OnboardingState';
  certificateLearner: Scalars['Boolean']['output'];
  currentLevel?: Maybe<CefrLevel>;
  dailyStudyMinutes?: Maybe<Scalars['Int']['output']>;
  learningPurposeIds: Array<Scalars['Int']['output']>;
  /**
   * The placement attempt the current level was measured by. Null when the
   * learner chose their level themselves or has not taken the test.
   */
  placementAttemptId?: Maybe<Scalars['ID']['output']>;
  /**
   * The step after this write. Every onboarding write answers with it, so the
   * client can move to the next screen without reading Me again.
   */
  step: OnboardingStep;
  targetCertificateType?: Maybe<Scalars['String']['output']>;
  targetDate?: Maybe<Scalars['Date']['output']>;
  /** The CEFR level a learner without a certificate goal is aiming for. */
  targetLevel?: Maybe<CefrLevel>;
  targetScore?: Maybe<Scalars['Float']['output']>;
  targetSkills: Array<LearningSkill>;
};

export type OnboardingStep =
  | 'CERTIFICATE_TARGET'
  | 'COMPLETED'
  | 'CURRENT_LEVEL'
  | 'LEARNING_GOAL'
  | 'LEARNING_PURPOSES'
  | 'TARGET_SKILLS';

/** What to do when another attempt at this exam is already open. */
export type OpenAttemptChoice =
  /** Finalize the open attempt from its saved answers, then start the new one. */
  | 'REPLACE'
  /** Keep the open attempt and return it. */
  | 'RESUME';

export type OverviewContentCounts = {
  __typename?: 'OverviewContentCounts';
  drafts: Scalars['Int']['output'];
  kind: OverviewContentKind;
  pendingReview: Scalars['Int']['output'];
  published: Scalars['Int']['output'];
};

/** Everything the overview counts: the four kinds of authored content, and exams. */
export type OverviewContentKind =
  | 'DICTATION_LESSON'
  | 'EXAM'
  | 'FLASHCARD_SET'
  | 'QUIZ'
  | 'SPEAKING_ASSESSMENT'
  | 'SPEAKING_PROMPT'
  | 'WRITING_ASSESSMENT';

/** A card in the owner's editor: what they wrote, without study progress. */
export type PersonalFlashcard = {
  __typename?: 'PersonalFlashcard';
  definitionEn?: Maybe<Scalars['String']['output']>;
  definitionVi: Scalars['String']['output'];
  exampleSentence?: Maybe<Scalars['String']['output']>;
  exampleTranslationVi?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  ipaUs?: Maybe<Scalars['String']['output']>;
  lemma: Scalars['String']['output'];
  mnemonicTipVi?: Maybe<Scalars['String']['output']>;
  orderNo: Scalars['Int']['output'];
  partOfSpeech?: Maybe<Scalars['String']['output']>;
};

export type PersonalFlashcardInput = {
  definitionEn?: InputMaybe<Scalars['String']['input']>;
  definitionVi: Scalars['String']['input'];
  exampleSentence?: InputMaybe<Scalars['String']['input']>;
  exampleTranslationVi?: InputMaybe<Scalars['String']['input']>;
  ipaUs?: InputMaybe<Scalars['String']['input']>;
  lemma: Scalars['String']['input'];
  mnemonicTipVi?: InputMaybe<Scalars['String']['input']>;
  partOfSpeech?: InputMaybe<Scalars['String']['input']>;
};

/**
 * A learner's own set as its owner edits it. Send version back with the next
 * save; a stale one is refused rather than overwriting a newer save.
 */
export type PersonalFlashcardSet = {
  __typename?: 'PersonalFlashcardSet';
  cards: Array<PersonalFlashcard>;
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  /** Friends a SELECTED_FRIENDS set is shown to - only those still friends. */
  sharedWith: Array<FlashcardPerson>;
  targetLevel?: Maybe<Scalars['String']['output']>;
  topic: Scalars['String']['output'];
  version: Scalars['Int']['output'];
  visibility: FlashcardSetVisibility;
};

/**
 * What anyone may see of an account on its wall. Deliberately nothing about
 * level, goals or scores.
 */
export type PublicProfile = {
  __typename?: 'PublicProfile';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  bannerUrl?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  joinedAt: Scalars['DateTime']['output'];
  /** True for a staff or admin account: it has a wall but no friend actions. */
  staff: Scalars['Boolean']['output'];
  userId: Scalars['ID']['output'];
};

export type Query = {
  __typename?: 'Query';
  activeExamAttempt?: Maybe<ExamAttempt>;
  /** Staff and Admin. What moderators did, newest first. */
  adminBlogActions: BlogModerationActionPage;
  /**
   * Staff and Admin. Content with open reports, one entry for each however many
   * reports it has.
   */
  adminBlogQueue: BlogModerationQueuePage;
  adminBlogTarget: BlogModerationTarget;
  /**
   * The authoring list for one kind of content, at every status. Omitting
   * status asks for all of them, so this serves both the full list and the
   * review queue. Staff and administrators only - the backend answers 403 to
   * anyone else.
   */
  adminContent: ContentReviewPage;
  /**
   * Admin catalogue search - returns drafts and archived papers too, so the
   * backend restricts it to ADMIN. Sorted newest first by the backend.
   */
  adminExams: ExamPage;
  adminFullTest: FullTest;
  adminFullTests: Array<FullTest>;
  /** Staff and administrators only. */
  adminOverview: AdminOverview;
  adminSupportTickets: SupportTicketPage;
  assessmentAssignment: AssessmentAssignment;
  assessmentAttempt: AssessmentAttempt;
  assessmentCapabilities: AssessmentCapabilities;
  assessmentHistory: AssessmentAttemptPage;
  assessmentNotifications: AssessmentNotificationPage;
  assessmentReviewers: Array<AssessmentReviewer>;
  assessmentReviews: Array<AssessmentReview>;
  assessmentSubmission: AssessmentAttempt;
  assessmentSubmissions: AssessmentSubmissionPage;
  assessmentTask: AssessmentTask;
  assessmentTasks: AssessmentTaskPage;
  assessmentWorkload: AssessmentWorkload;
  /**
   * The paper to sit, reachable only through an open attempt. There is no
   * lookup by exam id: the answer key is stripped per attempt, and handing out
   * a paper without one would mean handing it out unscoped.
   */
  attemptPaper: ExamPaper;
  authoringAssessmentTask: AssessmentTask;
  authoringAssessmentTasks: AssessmentTaskPage;
  avatarPresets: Array<AvatarPreset>;
  blockedUsers: BlockedUserPage;
  /**
   * Comments of a post, oldest first. The viewer's own hidden or removed ones are
   * in the list, with their status.
   */
  blogComments: BlogCommentPage;
  /**
   * One post. A post that does not exist, is hidden from the viewer or is by
   * someone they have a block with is the same BLOG_POST_NOT_FOUND.
   */
  blogPost: BlogPost;
  /**
   * Published posts. q searches titles and is refused with extensions.backendCode
   * SEARCH_TERM_TOO_SHORT below the backend's minimum. skill, level and
   * certificate are values from blogTagCatalogue and combine with AND. authorId
   * lists one person's posts - the viewer's own include every status.
   */
  blogPosts: BlogPostPage;
  /**
   * The best posts for the viewer, best first: the same ones for the same data,
   * nothing rotates. Fewer than limit (3 unless asked, at most 10) when fewer
   * qualify, and an empty list when nothing does.
   */
  blogRecommendations: Array<BlogRecommendation>;
  blogTagCatalogue: BlogTagCatalogue;
  /**
   * One conversation, with canSend. Fails with extensions.backendCode
   * CHAT_CONVERSATION_NOT_FOUND when it does not exist or is not the caller's.
   */
  chatConversation: ChatConversation;
  /** The caller's conversations that have a message, newest first. */
  chatConversations: ChatConversationPage;
  /**
   * Messages in ascending seq order, at most 100. afterSeq catches up after a
   * reconnect, beforeSeq scrolls back, neither gives the newest; giving both is
   * refused (CHAT_HISTORY_CURSOR_CONFLICT).
   */
  chatMessages: Array<ChatMessage>;
  /**
   * How many conversations hold something unread - the badge, not a count of
   * messages.
   */
  chatUnreadCount: Scalars['Int']['output'];
  /**
   * The learner's own plan for today: streak, points, roadmap and goals. Takes
   * no argument because the only path anyone can read is their own.
   */
  dailyPath: DailyPath;
  dictationCatalogue: DictationCatalogue;
  dictationLesson: DictationLessonDetail;
  dictationLessons: DictationLessonPage;
  /**
   * Lines this learner keeps getting wrong, worst first, across every lesson.
   * Not per lesson: "what do I keep getting wrong" is a question about the
   * learner, and the worst ten in one lesson are usually not the ten worth
   * practising.
   */
  dictationMistakes: Array<MistakeSentence>;
  dictationStats: DictationStats;
  /** Learner exam detail by id */
  exam?: Maybe<LearnerExamItem>;
  /**
   * The scored attempt. Carries the answer key, so it is only worth reading
   * once the attempt has left IN_PROGRESS.
   */
  examAttempt: ExamAttempt;
  /**
   * The learner's own sittings, newest first. Rows carry no review - that
   * structure holds the answer key.
   */
  examAttempts: ExamAttemptPage;
  examDraft: ExamDraft;
  /**
   * The paper's skills and parts with how many questions each holds - what a
   * practice is picked from. No question content.
   */
  examOutline: ExamOutline;
  /** Learner exam catalogue search - returns published exams. */
  exams: LearnerExamPage;
  flashcardCatalogueInfo: FlashcardCatalogueInfo;
  flashcardSet: FlashcardSetDetail;
  flashcardSetSummary: FlashcardSet;
  flashcardSets: FlashcardSetPage;
  /**
   * Everything the statistics screen shows, in one call. Six round trips to
   * draw one page is the problem a BFF exists to avoid.
   */
  flashcardStats: FlashcardStats;
  /**
   * What to study now: cards that are due, then unseen ones to fill the
   * session. The ordering is the backend's - a card about to be forgotten is
   * worth more than a new one, and reordering here would undo the schedule.
   */
  flashcardStudyQueue: Array<Flashcard>;
  friends: FriendPage;
  /** Brought up to date with every part graded so far. */
  fullTestSitting: FullTestSitting;
  /** Published full tests, newest first. */
  fullTests: Array<FullTest>;
  generationAllowance: GenerationAllowance;
  generationRequest: GenerationRequest;
  generationRequests: GenerationRequestPage;
  health: Scalars['String']['output'];
  incomingFriendRequestCount: Scalars['Int']['output'];
  incomingFriendRequests: FriendRequestPage;
  /** The learner's most recent level check, or null. */
  latestLevelCheck?: Maybe<LevelCheck>;
  learningPurposes: Array<LearningPurpose>;
  /** Reading a check picks up any grade that arrived since the last look. */
  levelCheck: LevelCheck;
  /**
   * How the level check's parts are weighted, by learning purpose.
   * Administrator only (FORBIDDEN otherwise).
   */
  levelCheckWeights: LevelCheckWeights;
  me: Me;
  /**
   * One of the caller's own sets, for the editor. Not found for anyone
   * else's, even one the caller can study.
   */
  myFlashcardSet: PersonalFlashcardSet;
  myFullTestSittings: Array<FullTestSitting>;
  mySupportTickets: SupportTicketPage;
  myTourStatus: UserTourStatus;
  outgoingFriendRequests: FriendRequestPage;
  /**
   * The placement paper, for a learner who does not know their level. Errors
   * with NOT_FOUND when the deployment has no published placement exam, which
   * is a normal state rather than a fault.
   */
  placementExam: LearnerExamItem;
  /** The scored attempt. Carries the answer key, so only worth reading once scored. */
  quizAttempt: QuizAttempt;
  /** Scored attempts owned by the current learner, newest first. */
  quizAttemptHistory: QuizAttemptHistoryPage;
  /** The paper to sit, reachable only through an open attempt. */
  quizPaper: QuizPaper;
  /** Published quiz metadata, safe to show before creating an attempt. */
  quizSummary: Quiz;
  quizzes: QuizPage;
  relationship: Relationship;
  /**
   * The plan in play, else the newest one (failed or finished), else null.
   * Reading it can start an automatic replan when the learner is a week behind.
   */
  roadmap?: Maybe<Roadmap>;
  /** The posts the viewer saved and may still read, the latest save first. */
  savedBlogPosts: BlogPostPage;
  /**
   * Learners by display name. Refused with extensions.backendCode
   * SEARCH_TERM_TOO_SHORT below the backend's minimum length.
   */
  searchLearners: LearnerSearchPage;
  /** What the screen polls while it waits for a score. */
  speakingAttempt: SpeakingAttempt;
  /** This learner's own attempts at one prompt, newest first. No word breakdown. */
  speakingAttempts: Array<SpeakingAttempt>;
  speakingPrompt: SpeakingPrompt;
  speakingPrompts: SpeakingPromptPage;
  /** What the practice screen polls while it waits for a grade. */
  translationAttempt: TranslationAttempt;
  /** This learner's own attempts, newest first. */
  translationAttempts: TranslationAttemptPage;
  translationSet: TranslationSetDetail;
  translationSets: TranslationSetPage;
  tutorConversation: TutorConversation;
  tutorHistory: TutorHistoryPage;
  tutorMemory: TutorMemory;
  tutorMessages: TutorMessagePage;
  tutorOperations: TutorOperations;
  tutorPolicy: TutorPolicy;
  tutorReceipt: TutorConversation;
  tutorReply: TutorMessage;
  tutorReplyHistory: TutorReplyHistory;
  tutorReport: TutorReport;
  tutorReports: TutorReportPage;
  tutorResource: TutorResource;
  tutorResources: TutorResourcePage;
  tutorStaffMembers: Array<TutorStaffMember>;
  tutorUsage: TutorUsage;
  userWall: UserWall;
};


export type QueryActiveExamAttemptArgs = {
  examId: Scalars['ID']['input'];
  mode: ExamAttemptMode;
};


export type QueryAdminBlogActionsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAdminBlogQueueArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<BlogQueueSort>;
  type?: InputMaybe<BlogTargetType>;
};


export type QueryAdminBlogTargetArgs = {
  id: Scalars['ID']['input'];
  type: BlogTargetType;
};


export type QueryAdminContentArgs = {
  kind: ContentKind;
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<ContentStatus>;
  title?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAdminExamsArgs = {
  examType?: InputMaybe<ExamType>;
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<ExamStatus>;
  title?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAdminFullTestArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAdminSupportTicketsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<SupportTicketStatus>;
};


export type QueryAssessmentAssignmentArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAssessmentAttemptArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAssessmentHistoryArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  skill?: InputMaybe<AssessmentSkill>;
  status?: InputMaybe<AssessmentAttemptStatus>;
  taskId?: InputMaybe<Scalars['ID']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAssessmentNotificationsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAssessmentReviewsArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAssessmentSubmissionArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAssessmentSubmissionsArgs = {
  oldest?: InputMaybe<Scalars['Boolean']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  skill?: InputMaybe<AssessmentSkill>;
  status?: InputMaybe<AssessmentAttemptStatus>;
  term?: InputMaybe<Scalars['String']['input']>;
};


export type QueryAssessmentTaskArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAssessmentTasksArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  skill?: InputMaybe<AssessmentSkill>;
};


export type QueryAttemptPaperArgs = {
  attemptId: Scalars['ID']['input'];
};


export type QueryAuthoringAssessmentTaskArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAuthoringAssessmentTasksArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  skill?: InputMaybe<AssessmentSkill>;
  status?: InputMaybe<AssessmentTaskStatus>;
};


export type QueryBlockedUsersArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBlogCommentsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  postId: Scalars['ID']['input'];
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBlogPostArgs = {
  id: Scalars['ID']['input'];
};


export type QueryBlogPostsArgs = {
  authorId?: InputMaybe<Scalars['ID']['input']>;
  certificate?: InputMaybe<Scalars['String']['input']>;
  level?: InputMaybe<Scalars['String']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  q?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  skill?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<BlogPostSort>;
};


export type QueryBlogRecommendationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryChatConversationArgs = {
  id: Scalars['ID']['input'];
};


export type QueryChatConversationsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryChatMessagesArgs = {
  afterSeq?: InputMaybe<Scalars['Float']['input']>;
  beforeSeq?: InputMaybe<Scalars['Float']['input']>;
  conversationId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDictationCatalogueArgs = {
  level?: InputMaybe<Scalars['String']['input']>;
  order?: InputMaybe<Scalars['String']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  progress?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  topic?: InputMaybe<Scalars['String']['input']>;
};


export type QueryDictationLessonArgs = {
  id: Scalars['ID']['input'];
};


export type QueryDictationLessonsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  topic?: InputMaybe<Scalars['String']['input']>;
};


export type QueryDictationStatsArgs = {
  periodDays?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryExamArgs = {
  id: Scalars['ID']['input'];
};


export type QueryExamAttemptArgs = {
  id: Scalars['ID']['input'];
};


export type QueryExamAttemptsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryExamDraftArgs = {
  attemptId: Scalars['ID']['input'];
};


export type QueryExamOutlineArgs = {
  examId: Scalars['ID']['input'];
};


export type QueryExamsArgs = {
  certificateType?: InputMaybe<CertificateType>;
  certificateVariant?: InputMaybe<CertificateVariant>;
  examType?: InputMaybe<ExamType>;
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  sortBy?: InputMaybe<ExamSortBy>;
  targetLevel?: InputMaybe<TargetLevel>;
  title?: InputMaybe<Scalars['String']['input']>;
};


export type QueryFlashcardSetArgs = {
  id: Scalars['ID']['input'];
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFlashcardSetSummaryArgs = {
  id: Scalars['ID']['input'];
};


export type QueryFlashcardSetsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  scope?: InputMaybe<FlashcardSetScope>;
  size?: InputMaybe<Scalars['Int']['input']>;
  sortBy?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  topic?: InputMaybe<Scalars['String']['input']>;
};


export type QueryFlashcardStatsArgs = {
  periodDays?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFlashcardStudyQueueArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  setId: Scalars['ID']['input'];
};


export type QueryFriendsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFullTestSittingArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGenerationRequestArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGenerationRequestsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryIncomingFriendRequestsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLevelCheckArgs = {
  id: Scalars['ID']['input'];
};


export type QueryMyFlashcardSetArgs = {
  id: Scalars['ID']['input'];
};


export type QueryMyFullTestSittingsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMySupportTicketsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOutgoingFriendRequestsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQuizAttemptArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQuizAttemptHistoryArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  quizId: Scalars['ID']['input'];
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQuizPaperArgs = {
  attemptId: Scalars['ID']['input'];
};


export type QueryQuizSummaryArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQuizzesArgs = {
  category?: InputMaybe<Scalars['String']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};


export type QueryRelationshipArgs = {
  userId: Scalars['ID']['input'];
};


export type QuerySavedBlogPostsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySearchLearnersArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  q: Scalars['String']['input'];
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySpeakingAttemptArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySpeakingAttemptsArgs = {
  promptId: Scalars['ID']['input'];
};


export type QuerySpeakingPromptArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySpeakingPromptsArgs = {
  category?: InputMaybe<Scalars['String']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTranslationAttemptArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTranslationAttemptsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTranslationSetArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTranslationSetsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  topic?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTutorConversationArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTutorHistoryArgs = {
  archived?: InputMaybe<Scalars['Boolean']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTutorMemoryArgs = {
  conversationId: Scalars['ID']['input'];
};


export type QueryTutorMessagesArgs = {
  id: Scalars['ID']['input'];
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTutorReceiptArgs = {
  clientMessageId: Scalars['ID']['input'];
};


export type QueryTutorReplyArgs = {
  conversationId: Scalars['ID']['input'];
  messageId: Scalars['ID']['input'];
};


export type QueryTutorReplyHistoryArgs = {
  conversationId: Scalars['ID']['input'];
  messageId: Scalars['ID']['input'];
};


export type QueryTutorReportArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTutorReportsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTutorResourceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTutorResourcesArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};


export type QueryUserWallArgs = {
  userId: Scalars['ID']['input'];
};

/**
 * An option as the learner sees it while sitting: no correctness flag and no
 * explanation. Both arrive afterwards on AttemptOptionReview.
 */
export type QuestionOption = {
  __typename?: 'QuestionOption';
  content: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  orderNo: Scalars['Int']['output'];
};

/**
 * An entry of the list a question set's MATCHING questions share - a heading
 * "iv", a person "B", a map label "F". Which question it answers is never sent.
 */
export type QuestionSetOption = {
  __typename?: 'QuestionSetOption';
  content?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  orderNo: Scalars['Int']['output'];
};

export type Quiz = {
  __typename?: 'Quiz';
  attemptCount: Scalars['Int']['output'];
  /** Per learner. Null until they have finished one. */
  bestScorePercent?: Maybe<Scalars['Float']['output']>;
  category: Scalars['String']['output'];
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  /** Percentage, so a quiz can gain a question without its pass mark shifting. */
  passingScorePercent: Scalars['Int']['output'];
  questionCount: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
  targetLevel?: Maybe<Scalars['String']['output']>;
  timeLimitSeconds: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export type QuizAnswerInput = {
  questionId: Scalars['ID']['input'];
  /**
   * What an answer means depends on the type: an option id, a typed phrase, the
   * chosen words joined by spaces, or the matched halves joined by "|".
   */
  response: Scalars['String']['input'];
};

export type QuizAttempt = {
  __typename?: 'QuizAttempt';
  correctAnswerCount?: Maybe<Scalars['Int']['output']>;
  expiresAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  maxScore: Scalars['Float']['output'];
  passed?: Maybe<Scalars['Boolean']['output']>;
  questionCount: Scalars['Int']['output'];
  quizId: Scalars['ID']['output'];
  quizTitle: Scalars['String']['output'];
  /** True when the backend handed back an attempt that was already open. */
  resumed: Scalars['Boolean']['output'];
  /** Empty while the attempt is IN_PROGRESS - it carries the answer key. */
  reviews: Array<QuizQuestionReview>;
  /** Null until the attempt is scored. */
  score?: Maybe<Scalars['Float']['output']>;
  scorePercentage?: Maybe<Scalars['Float']['output']>;
  startedAt: Scalars['DateTime']['output'];
  status: QuizAttemptStatus;
  submittedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type QuizAttemptHistoryItem = {
  __typename?: 'QuizAttemptHistoryItem';
  correctAnswerCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  passed: Scalars['Boolean']['output'];
  questionCount: Scalars['Int']['output'];
  quizId: Scalars['ID']['output'];
  scorePercentage: Scalars['Float']['output'];
  startedAt: Scalars['DateTime']['output'];
  submittedAt: Scalars['DateTime']['output'];
};

export type QuizAttemptHistoryPage = {
  __typename?: 'QuizAttemptHistoryPage';
  items: Array<QuizAttemptHistoryItem>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type QuizAttemptStatus =
  | 'EXPIRED'
  | 'IN_PROGRESS'
  | 'SCORED';

/**
 * An option as the learner sees it while sitting. There is no correctness flag
 * on this type at all - the answer key is a different shape entirely, so there
 * is no field here to forget to clear.
 */
export type QuizOption = {
  __typename?: 'QuizOption';
  content: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  orderNo: Scalars['Int']['output'];
};

export type QuizPage = {
  __typename?: 'QuizPage';
  items: Array<Quiz>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type QuizPaper = {
  __typename?: 'QuizPaper';
  attemptId: Scalars['ID']['output'];
  description: Scalars['String']['output'];
  expiresAt: Scalars['DateTime']['output'];
  questions: Array<QuizPaperQuestion>;
  quizId: Scalars['ID']['output'];
  timeLimitSeconds: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export type QuizPaperQuestion = {
  __typename?: 'QuizPaperQuestion';
  afterText?: Maybe<Scalars['String']['output']>;
  /** FILL_BLANK renders as "<before> ___ <after>"; null on every other type. */
  beforeText?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  leftTexts: Array<Scalars['String']['output']>;
  options: Array<QuizOption>;
  orderNo: Scalars['Int']['output'];
  originalSentence?: Maybe<Scalars['String']['output']>;
  points: Scalars['Int']['output'];
  prompt: Scalars['String']['output'];
  questionType: QuizQuestionType;
  rewriteKeyword?: Maybe<Scalars['String']['output']>;
  /**
   * Shuffled by the backend, seeded from the attempt: the stored order is the
   * answer, and reloading must not deal a new puzzle.
   */
  rightTexts: Array<Scalars['String']['output']>;
  scrambledWords: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  wordBank: Array<Scalars['String']['output']>;
};

export type QuizQuestionReview = {
  __typename?: 'QuizQuestionReview';
  correct: Scalars['Boolean']['output'];
  correctAnswerText: Scalars['String']['output'];
  explanation: Scalars['String']['output'];
  pointsEarned: Scalars['Float']['output'];
  pointsPossible: Scalars['Int']['output'];
  prompt: Scalars['String']['output'];
  questionId: Scalars['ID']['output'];
  questionType: QuizQuestionType;
  userAnswerText: Scalars['String']['output'];
};

export type QuizQuestionType =
  | 'FILL_BLANK'
  | 'MATCHING'
  | 'MULTIPLE_CHOICE'
  | 'REORDER'
  | 'REWRITE';

export type Relationship = {
  __typename?: 'Relationship';
  /** Set only for REQUEST_RECEIVED: the id to accept or decline. */
  requestId?: Maybe<Scalars['ID']['output']>;
  status: RelationshipStatus;
  userId: Scalars['ID']['output'];
};

/**
 * How the viewer stands with one account. Only NONE offers "add friend"; the
 * last three offer nothing. UNAVAILABLE is the other side having blocked the
 * viewer - it never says why, so a block is not revealed to the person it was
 * placed on.
 */
export type RelationshipStatus =
  | 'BLOCKED_BY_ME'
  | 'FRIENDS'
  | 'NONE'
  | 'NOT_APPLICABLE'
  | 'REQUEST_RECEIVED'
  | 'REQUEST_SENT'
  | 'SELF'
  | 'UNAVAILABLE';

/**
 * What the learner said about a card. SM-2 grades answers 0-5; these are the
 * four buttons the interface offers, and the backend maps them onto the
 * algorithm. Only AGAIN counts as a failure.
 */
export type ReviewRating =
  | 'AGAIN'
  | 'EASY'
  | 'GOOD'
  | 'HARD';

export type Roadmap = {
  __typename?: 'Roadmap';
  /** An adjustment is being worked out; the stages shown stay in force meanwhile. */
  adjusting: Scalars['Boolean']['output'];
  adjustments: Array<RoadmapAdjustment>;
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  createdAt: Scalars['DateTime']['output'];
  dailyMinutes?: Maybe<Scalars['Int']['output']>;
  failureCode?: Maybe<Scalars['String']['output']>;
  goalType: RoadmapGoalType;
  id: Scalars['ID']['output'];
  pendingReason?: Maybe<AdjustmentReason>;
  schedule: RoadmapSchedule;
  stages: Array<RoadmapStage>;
  startLevel: CefrLevel;
  startScore?: Maybe<Scalars['Float']['output']>;
  status: RoadmapStatus;
  targetCertificate?: Maybe<Scalars['String']['output']>;
  targetDate?: Maybe<Scalars['Date']['output']>;
  targetLevel?: Maybe<CefrLevel>;
  targetScore?: Maybe<Scalars['Float']['output']>;
};

export type RoadmapAdjustment = {
  __typename?: 'RoadmapAdjustment';
  createdAt: Scalars['DateTime']['output'];
  reason: AdjustmentReason;
};

export type RoadmapContentKind =
  | 'ASSESSMENT_TASK'
  | 'DICTATION_LESSON'
  | 'FLASHCARD_SET'
  | 'QUIZ'
  | 'SPEAKING_PROMPT';

export type RoadmapGoalType =
  | 'CERTIFICATE'
  | 'LEVEL';

export type RoadmapItem = {
  __typename?: 'RoadmapItem';
  /**
   * The set, lesson, quiz, prompt or task to open; the link is built from this
   * and the kind (and skill, for a writing or speaking task).
   */
  contentId: Scalars['ID']['output'];
  done: Scalars['Boolean']['output'];
  estimatedMinutes: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  kind: RoadmapContentKind;
  /** Derived from the learner's activity on every read. */
  percentDone: Scalars['Int']['output'];
  plannedWeek: Scalars['Int']['output'];
  required: Scalars['Boolean']['output'];
  skill?: Maybe<Scalars['String']['output']>;
  targetPercent: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

export type RoadmapMilestone = {
  __typename?: 'RoadmapMilestone';
  achievedAt?: Maybe<Scalars['DateTime']['output']>;
  attemptCount: Scalars['Int']['output'];
  examId?: Maybe<Scalars['ID']['output']>;
  /** Set instead of examId on an IELTS mock: the full test to sit, passed on its overall band. */
  fullTestId?: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  kind: MilestoneKind;
  /** Every required item of the stage is done. */
  ready: Scalars['Boolean']['output'];
  requiredLevel?: Maybe<CefrLevel>;
  requiredScore?: Maybe<Scalars['Float']['output']>;
  resultLevel?: Maybe<CefrLevel>;
  resultScore?: Maybe<Scalars['Float']['output']>;
  status: MilestoneStatus;
};

export type RoadmapSchedule =
  /** The current stage ran past its planned end. */
  | 'BEHIND'
  | 'ON_TRACK';

export type RoadmapStage = {
  __typename?: 'RoadmapStage';
  focusSkills: Array<Scalars['String']['output']>;
  fromLevel: CefrLevel;
  id: Scalars['ID']['output'];
  items: Array<RoadmapItem>;
  milestone?: Maybe<RoadmapMilestone>;
  orderNo: Scalars['Int']['output'];
  /** Mean progress across the stage's required items. */
  percentDone: Scalars['Int']['output'];
  plannedEnd: Scalars['Date']['output'];
  plannedStart: Scalars['Date']['output'];
  status: RoadmapStageStatus;
  summary: Scalars['String']['output'];
  title: Scalars['String']['output'];
  toLevel: CefrLevel;
};

export type RoadmapStageStatus =
  | 'CURRENT'
  | 'LOCKED'
  | 'PASSED'
  /** Taken out by an adjustment. Never returned in a roadmap's stages. */
  | 'REPLACED';

export type RoadmapStatus =
  /** The learner turned the roadmap off. */
  | 'ABANDONED'
  | 'ACTIVE'
  | 'COMPLETED'
  /** The first plan could not be made; createRoadmap asks again. */
  | 'FAILED'
  /** Waiting for the first plan from the AI. */
  | 'GENERATING'
  /** Replaced by a plan for a different goal. */
  | 'SUPERSEDED';

/**
 * What the account may do. For drawing the interface only - every gate is
 * enforced on the backend from the verified token, never from this field.
 */
export type Role =
  | 'ADMIN'
  | 'LEARNER'
  | 'STAFF';

export type SaveBlogPostInput = {
  body: Scalars['String']['input'];
  tags: Array<BlogTagInput>;
  title: Scalars['String']['input'];
};

export type SaveFullTestInput = {
  certificateVariant: CertificateVariant;
  description?: InputMaybe<Scalars['String']['input']>;
  examId: Scalars['ID']['input'];
  speakingPart1Id: Scalars['ID']['input'];
  speakingPart2Id: Scalars['ID']['input'];
  speakingPart3Id: Scalars['ID']['input'];
  title: Scalars['String']['input'];
  version?: InputMaybe<Scalars['Int']['input']>;
  writingTask1Id: Scalars['ID']['input'];
  writingTask2Id: Scalars['ID']['input'];
};

export type SavePersonalFlashcardSetInput = {
  /**
   * Read on create only. After that, cards are edited one at a time so that
   * progress on untouched cards is kept.
   */
  cards?: InputMaybe<Array<PersonalFlashcardInput>>;
  description?: InputMaybe<Scalars['String']['input']>;
  /** Required, and non-empty, for SELECTED_FRIENDS; empty otherwise. */
  friendIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  name: Scalars['String']['input'];
  targetLevel?: InputMaybe<Scalars['String']['input']>;
  topic: Scalars['String']['input'];
  /** Required when editing: the version the editor loaded. */
  version?: InputMaybe<Scalars['Int']['input']>;
  visibility: FlashcardSetVisibility;
};

/**
 * One recording and its score.
 *
 * Every score is nullable and stays that way. The provider omits what it did
 * not measure - prosody unless asked for, accuracy on a recording of silence -
 * so a missing measurement is shown as missing. A zero would tell a learner
 * they scored nothing when nothing was measured.
 */
export type SpeakingAttempt = {
  __typename?: 'SpeakingAttempt';
  accuracyPercent?: Maybe<Scalars['Float']['output']>;
  assessedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Pre-signed and short-lived. */
  audioUrl: Scalars['String']['output'];
  completenessPercent?: Maybe<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  /** Why no score will arrive, when none will. */
  errorCode?: Maybe<Scalars['String']['output']>;
  fluencyPercent?: Maybe<Scalars['Float']['output']>;
  id: Scalars['ID']['output'];
  promptTitle: Scalars['String']['output'];
  pronunciationPercent?: Maybe<Scalars['Float']['output']>;
  prosodyPercent?: Maybe<Scalars['Float']['output']>;
  /** What the provider heard. Null until assessed. */
  recognizedText?: Maybe<Scalars['String']['output']>;
  referenceText: Scalars['String']['output'];
  speakingPromptId: Scalars['ID']['output'];
  status: SpeakingAttemptStatus;
  /** Empty while the assessment is still queued. */
  words: Array<SpeakingWord>;
};

/**
 * Where one recording stands. There is no RUNNING: whether a worker currently
 * has the job in hand is the queue's business, and QUEUED is all a learner
 * watching a spinner needs to know.
 */
export type SpeakingAttemptStatus =
  | 'ASSESSED'
  | 'AWAITING_UPLOAD'
  | 'FAILED'
  | 'QUEUED';

export type SpeakingPhonemeScore = {
  __typename?: 'SpeakingPhonemeScore';
  accuracy?: Maybe<Scalars['Float']['output']>;
  phoneme: Scalars['String']['output'];
};

export type SpeakingPrompt = {
  __typename?: 'SpeakingPrompt';
  /** Per learner. Null until they have finished one. */
  bestScorePercent?: Maybe<Scalars['Float']['output']>;
  category: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  ipaTranscript?: Maybe<Scalars['String']['output']>;
  /** The sound being drilled, e.g. "/iː/ vs /ɪ/". */
  phonemeTarget?: Maybe<Scalars['String']['output']>;
  /** What the learner is asked to say. The accuracy score is accuracy against this. */
  referenceText: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  targetLevel?: Maybe<Scalars['String']['output']>;
  tips: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  translationVi?: Maybe<Scalars['String']['output']>;
};

export type SpeakingPromptPage = {
  __typename?: 'SpeakingPromptPage';
  items: Array<SpeakingPrompt>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/** Where to put a recording, and for how long that offer stands. */
export type SpeakingUploadTicket = {
  __typename?: 'SpeakingUploadTicket';
  attemptId: Scalars['ID']['output'];
  contentType: Scalars['String']['output'];
  /** Told to the client so it can say "start again" rather than failing on an expired URL. */
  expiresInSeconds: Scalars['Int']['output'];
  /**
   * A presigned PUT straight to object storage. The browser uploads there, not
   * through this BFF: a minute of audio through a request thread costs a thread
   * for a minute and lands in the same bucket either way.
   */
  uploadUrl: Scalars['String']['output'];
};

export type SpeakingWord = {
  __typename?: 'SpeakingWord';
  accuracyPercent?: Maybe<Scalars['Float']['output']>;
  durationMs?: Maybe<Scalars['Int']['output']>;
  /** The provider's own label: Mispronunciation, Omission, Insertion, None. */
  errorType?: Maybe<Scalars['String']['output']>;
  offsetMs?: Maybe<Scalars['Int']['output']>;
  orderNo: Scalars['Int']['output'];
  phonemes: Array<SpeakingPhonemeScore>;
  word: Scalars['String']['output'];
};

export type StartExamAttemptInput = {
  mode?: InputMaybe<ExamAttemptMode>;
  /**
   * Without it, an open attempt that is not the one asked for fails with
   * extensions.backendCode: ATTEMPT_IN_PROGRESS so the learner can choose.
   */
  onOpen?: InputMaybe<OpenAttemptChoice>;
  /** Parts a practice covers. Ignored for FULL. */
  partIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  /** A practice's clock, 1-300 minutes; null for none. Ignored for FULL. */
  timeLimitMinutes?: InputMaybe<Scalars['Int']['input']>;
};

export type SubmitAnswerInput = {
  questionId: Scalars['ID']['input'];
  /**
   * Empty for a question the learner skipped; several for a multi-select. On a
   * MATCHING question, the chosen entry of the set's setOptions.
   */
  selectedOptionIds: Array<Scalars['ID']['input']>;
  /**
   * What was typed on a TEXT_ENTRY question, at most 200 characters; omit it on
   * a choice question - the backend refuses it there.
   */
  textAnswer?: InputMaybe<Scalars['String']['input']>;
};

export type SupportImageUpload = {
  __typename?: 'SupportImageUpload';
  contentType: Scalars['String']['output'];
  imageId: Scalars['ID']['output'];
  uploadUrl: Scalars['String']['output'];
};

export type SupportTicket = {
  __typename?: 'SupportTicket';
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  handledBy?: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  reporterId: Scalars['ID']['output'];
  response?: Maybe<Scalars['String']['output']>;
  status: SupportTicketStatus;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  version: Scalars['Int']['output'];
};

export type SupportTicketPage = {
  __typename?: 'SupportTicketPage';
  items: Array<SupportTicket>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type SupportTicketStatus =
  | 'CLOSED'
  | 'IN_PROGRESS'
  | 'OPEN'
  | 'RESOLVED';

/**
 * The certificate a learner aims at. Deliberately not the exam module's
 * CertificateType: that one describes a paper, this one describes a learner's
 * goal, and the backend keeps user.entity.CertificateType apart from
 * exam.entity.CertificateType for the same reason.
 */
export type TargetCertificate =
  | 'IELTS'
  | 'TOEIC';

/**
 * CEFR band a paper is aimed at. Separate from CefrLevel, which is a learner's
 * own level - the backend keeps the two enums apart for the same reason.
 */
export type TargetLevel =
  | 'A1'
  | 'A2'
  | 'B1'
  | 'B2'
  | 'C1'
  | 'C2';

export type TranslationAttempt = {
  __typename?: 'TranslationAttempt';
  createdAt: Scalars['DateTime']['output'];
  errorCode?: Maybe<Scalars['String']['output']>;
  feedback?: Maybe<TranslationFeedback>;
  gradedAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  itemId: Scalars['ID']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  /** Null while the attempt is still waiting. */
  referenceEn?: Maybe<Scalars['String']['output']>;
  response: Scalars['String']['output'];
  /** 0 to 100. Null until graded. */
  score?: Maybe<Scalars['Int']['output']>;
  setId: Scalars['ID']['output'];
  sourceVi: Scalars['String']['output'];
  status: TranslationAttemptStatus;
};

export type TranslationAttemptPage = {
  __typename?: 'TranslationAttemptPage';
  items: Array<TranslationAttempt>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/**
 * Where one translation stands. There is no RUNNING: QUEUED - "we have it and
 * there is no grade yet" - is all a learner waiting needs to know.
 */
export type TranslationAttemptStatus =
  | 'FAILED'
  | 'GRADED'
  | 'QUEUED';

export type TranslationFeedback = {
  __typename?: 'TranslationFeedback';
  errors: Array<TranslationMistake>;
  /** The learner's sentence corrected and made natural. */
  improved: Scalars['String']['output'];
  parts: TranslationParts;
  summary: Scalars['String']['output'];
  verdict: TranslationVerdict;
};

/**
 * One Vietnamese sentence to translate. The reference translation is not here:
 * it comes with a graded attempt, after the learner has answered.
 */
export type TranslationItem = {
  __typename?: 'TranslationItem';
  id: Scalars['ID']['output'];
  latestAttempt?: Maybe<TranslationLatestAttempt>;
  orderNo: Scalars['Int']['output'];
  sourceVi: Scalars['String']['output'];
};

export type TranslationLatestAttempt = {
  __typename?: 'TranslationLatestAttempt';
  id: Scalars['ID']['output'];
  score?: Maybe<Scalars['Int']['output']>;
  status: TranslationAttemptStatus;
};

export type TranslationMistake = {
  __typename?: 'TranslationMistake';
  correction: Scalars['String']['output'];
  /** In Vietnamese. */
  explanation: Scalars['String']['output'];
  /** The learner's own words. */
  original: Scalars['String']['output'];
  type: TranslationMistakeType;
};

export type TranslationMistakeType =
  | 'GRAMMAR'
  | 'MEANING'
  | 'OTHER'
  | 'SPELLING'
  | 'VOCABULARY'
  | 'WORD_ORDER';

/** Points per part: meaning out of 40, grammar 30, vocabulary 20, naturalness 10. */
export type TranslationParts = {
  __typename?: 'TranslationParts';
  grammar: Scalars['Int']['output'];
  meaning: Scalars['Int']['output'];
  naturalness: Scalars['Int']['output'];
  vocabulary: Scalars['Int']['output'];
};

export type TranslationSet = {
  __typename?: 'TranslationSet';
  description?: Maybe<Scalars['String']['output']>;
  /** Sentences this learner has a graded attempt at. */
  gradedCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  itemCount: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
  targetLevel?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  topic: Scalars['String']['output'];
};

export type TranslationSetDetail = {
  __typename?: 'TranslationSetDetail';
  items: Array<TranslationItem>;
  set: TranslationSet;
};

export type TranslationSetPage = {
  __typename?: 'TranslationSetPage';
  items: Array<TranslationSet>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

/** A band derived on the server from the total, never asked of the model. */
export type TranslationVerdict =
  | 'EXCELLENT'
  | 'GOOD'
  | 'NEEDS_WORK'
  | 'PARTIAL';

export type TutorConversation = {
  __typename?: 'TutorConversation';
  conversation: TutorConversationSummary;
  messages: Array<TutorMessage>;
};

export type TutorConversationSummary = {
  __typename?: 'TutorConversationSummary';
  archivedAt?: Maybe<Scalars['DateTime']['output']>;
  assessmentAttemptId?: Maybe<Scalars['ID']['output']>;
  createdAt: Scalars['DateTime']['output'];
  examAttemptId?: Maybe<Scalars['ID']['output']>;
  examQuestionId?: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  lastMessageAt: Scalars['DateTime']['output'];
  messageCount: Scalars['Int']['output'];
  quizAttemptId?: Maybe<Scalars['ID']['output']>;
  quizQuestionId?: Maybe<Scalars['ID']['output']>;
  /** Taken from the first thing the learner said, so the list reads as what they asked. */
  title: Scalars['String']['output'];
  topic?: Maybe<Scalars['String']['output']>;
  useLearningContext: Scalars['Boolean']['output'];
};

export type TutorFailureCount = {
  __typename?: 'TutorFailureCount';
  code: Scalars['String']['output'];
  count: Scalars['Int']['output'];
};

export type TutorHistoryPage = {
  __typename?: 'TutorHistoryPage';
  items: Array<TutorConversationSummary>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type TutorMemory = {
  __typename?: 'TutorMemory';
  batchSize: Scalars['Int']['output'];
  content?: Maybe<Scalars['String']['output']>;
  enabled: Scalars['Boolean']['output'];
  pendingMessageId?: Maybe<Scalars['ID']['output']>;
  remainingMessages: Scalars['Int']['output'];
  throughOrder: Scalars['Int']['output'];
};

export type TutorMessage = {
  __typename?: 'TutorMessage';
  answeredAt?: Maybe<Scalars['DateTime']['output']>;
  /**
   * Null while a reply is pending. Nullable on purpose: a screen has to tell
   * "still thinking" from "answered with nothing", and an empty string for both
   * would make that impossible.
   */
  content?: Maybe<Scalars['String']['output']>;
  correction?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  /** Why no answer came, when none did. */
  errorCode?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  model?: Maybe<Scalars['String']['output']>;
  orderNo: Scalars['Int']['output'];
  reportStatus?: Maybe<Scalars['String']['output']>;
  reported: Scalars['Boolean']['output'];
  restartCount: Scalars['Int']['output'];
  revision: Scalars['Int']['output'];
  role: TutorMessageRole;
  sources: Array<TutorSource>;
  status: TutorMessageStatus;
  summary?: Maybe<Scalars['Boolean']['output']>;
};

export type TutorMessagePage = {
  __typename?: 'TutorMessagePage';
  conversation: TutorConversationSummary;
  messages: Array<TutorMessage>;
  page: Scalars['Int']['output'];
  totalElements: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type TutorMessageRole =
  | 'ASSISTANT'
  | 'USER';

/**
 * Whether a turn has something to show yet. Only the tutor's side is ever
 * PENDING; the learner's own message is READY the moment it arrives.
 */
export type TutorMessageStatus =
  | 'CANCELLED'
  | 'FAILED'
  | 'PENDING'
  | 'READY';

export type TutorOperations = {
  __typename?: 'TutorOperations';
  completedToday: Scalars['Int']['output'];
  failedToday: Scalars['Int']['output'];
  metrics?: Maybe<TutorQueueMetrics>;
  oldestPendingAt?: Maybe<Scalars['DateTime']['output']>;
  pending: Scalars['Int']['output'];
  running: Scalars['Int']['output'];
  scope: Scalars['String']['output'];
};

export type TutorPolicy = {
  __typename?: 'TutorPolicy';
  accepting: Scalars['Boolean']['output'];
  allowedModes: Array<Scalars['String']['output']>;
  dailyLimit: Scalars['Int']['output'];
  environmentEnabled: Scalars['Boolean']['output'];
  model: Scalars['String']['output'];
  streamingEnabled: Scalars['Boolean']['output'];
  version: Scalars['Int']['output'];
  voiceEnabled: Scalars['Boolean']['output'];
};

export type TutorPolicyInput = {
  accepting: Scalars['Boolean']['input'];
  allowedModes: Array<Scalars['String']['input']>;
  reason: Scalars['String']['input'];
  version: Scalars['Int']['input'];
};

export type TutorQueueMetrics = {
  __typename?: 'TutorQueueMetrics';
  completionP95Ms?: Maybe<Scalars['Float']['output']>;
  failures: Array<TutorFailureCount>;
  knownInputTokens: Scalars['Float']['output'];
  knownOutputTokens: Scalars['Float']['output'];
  queueP95Ms?: Maybe<Scalars['Float']['output']>;
  samples: Scalars['Int']['output'];
  unknownUsageJobs: Scalars['Int']['output'];
};

export type TutorReplyHistory = {
  __typename?: 'TutorReplyHistory';
  canSelect: Scalars['Boolean']['output'];
  currentRevision: Scalars['Int']['output'];
  items: Array<TutorReplyVersion>;
};

export type TutorReplyVersion = {
  __typename?: 'TutorReplyVersion';
  content?: Maybe<Scalars['String']['output']>;
  correction?: Maybe<Scalars['String']['output']>;
  model?: Maybe<Scalars['String']['output']>;
  revision: Scalars['Int']['output'];
  status: Scalars['String']['output'];
};

export type TutorReport = {
  __typename?: 'TutorReport';
  answer?: Maybe<Scalars['String']['output']>;
  assignedTo?: Maybe<Scalars['ID']['output']>;
  correction?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  learnerNote?: Maybe<Scalars['String']['output']>;
  messageId: Scalars['ID']['output'];
  question?: Maybe<Scalars['String']['output']>;
  resolvedAt?: Maybe<Scalars['DateTime']['output']>;
  reviewerNote?: Maybe<Scalars['String']['output']>;
  revision: Scalars['Int']['output'];
  status: Scalars['String']['output'];
};

export type TutorReportPage = {
  __typename?: 'TutorReportPage';
  items: Array<TutorReport>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type TutorResource = {
  __typename?: 'TutorResource';
  authorId: Scalars['ID']['output'];
  body: Scalars['String']['output'];
  documentId: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  reviewNote?: Maybe<Scalars['String']['output']>;
  rowVersion: Scalars['Int']['output'];
  status: Scalars['String']['output'];
  title: Scalars['String']['output'];
  versionNumber: Scalars['Int']['output'];
};

export type TutorResourceInput = {
  body: Scalars['String']['input'];
  rowVersion?: InputMaybe<Scalars['Int']['input']>;
  title: Scalars['String']['input'];
};

export type TutorResourcePage = {
  __typename?: 'TutorResourcePage';
  items: Array<TutorResource>;
  page: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
  totalItems: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type TutorReviewInput = {
  action: Scalars['String']['input'];
  assignedTo?: InputMaybe<Scalars['ID']['input']>;
  correction?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
};

export type TutorSource = {
  __typename?: 'TutorSource';
  excerpt: Scalars['String']['output'];
  label: Scalars['String']['output'];
  resourceId: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  versionNumber: Scalars['Int']['output'];
};

export type TutorStaffMember = {
  __typename?: 'TutorStaffMember';
  displayName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type TutorUsage = {
  __typename?: 'TutorUsage';
  allowedModes: Array<Scalars['String']['output']>;
  enabled: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  maxMessageLength: Scalars['Int']['output'];
  memorySupported: Scalars['Boolean']['output'];
  remaining: Scalars['Int']['output'];
  resetsAt: Scalars['DateTime']['output'];
  streaming: Scalars['Boolean']['output'];
  supportedContexts: Array<Scalars['String']['output']>;
  used: Scalars['Int']['output'];
  voice: Scalars['Boolean']['output'];
};

export type UpdateProfileInput = {
  birthDate?: InputMaybe<Scalars['Date']['input']>;
  displayName: Scalars['String']['input'];
  fullName: Scalars['String']['input'];
  gender?: InputMaybe<Gender>;
};

export type UserTourStatus = {
  __typename?: 'UserTourStatus';
  completed: Scalars['Boolean']['output'];
};

/** The wall of one account: composed from user, friendship and (later) blog. */
export type UserWall = {
  __typename?: 'UserWall';
  /**
   * False when either side blocked the other. userId and relationship stay set
   * (BLOCKED_BY_ME is what offers the viewer "unblock"); friendCount and profile
   * are then null, and nothing else is fetched.
   */
  available: Scalars['Boolean']['output'];
  /** Null for staff and when unavailable. */
  friendCount?: Maybe<Scalars['Int']['output']>;
  /**
   * Posts by the wall's owner. Null when the wall is unavailable (blocked either
   * way) or the call failed. On the viewer's own wall the backend also lists
   * their hidden and removed posts, with their status.
   */
  posts?: Maybe<BlogPostPage>;
  /**
   * Null when the wall is unavailable (blocked either way), or when the profile
   * call failed. An id that names no account fails with extensions.backendCode
   * USER_NOT_FOUND.
   */
  profile?: Maybe<PublicProfile>;
  relationship: Relationship;
  userId: Scalars['ID']['output'];
};


/** The wall of one account: composed from user, friendship and (later) blog. */
export type UserWallPostsArgs = {
  page?: InputMaybe<Scalars['Int']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  AdjustmentReason: AdjustmentReason;
  AdminOverview: ResolverTypeWrapper<AdminOverview>;
  AssessmentAssignment: ResolverTypeWrapper<AssessmentAssignment>;
  AssessmentAssignmentEntry: ResolverTypeWrapper<AssessmentAssignmentEntry>;
  AssessmentAttempt: ResolverTypeWrapper<AssessmentAttempt>;
  AssessmentAttemptPage: ResolverTypeWrapper<AssessmentAttemptPage>;
  AssessmentAttemptStatus: AssessmentAttemptStatus;
  AssessmentCapabilities: ResolverTypeWrapper<AssessmentCapabilities>;
  AssessmentNotification: ResolverTypeWrapper<AssessmentNotification>;
  AssessmentNotificationPage: ResolverTypeWrapper<AssessmentNotificationPage>;
  AssessmentReview: ResolverTypeWrapper<AssessmentReview>;
  AssessmentReviewer: ResolverTypeWrapper<AssessmentReviewer>;
  AssessmentSkill: AssessmentSkill;
  AssessmentSubmissionPage: ResolverTypeWrapper<AssessmentSubmissionPage>;
  AssessmentSubmissionSummary: ResolverTypeWrapper<AssessmentSubmissionSummary>;
  AssessmentSubmissionTask: ResolverTypeWrapper<AssessmentSubmissionTask>;
  AssessmentTask: ResolverTypeWrapper<AssessmentTask>;
  AssessmentTaskInput: AssessmentTaskInput;
  AssessmentTaskPage: ResolverTypeWrapper<AssessmentTaskPage>;
  AssessmentTaskPurpose: AssessmentTaskPurpose;
  AssessmentTaskStatus: AssessmentTaskStatus;
  AssessmentUpload: ResolverTypeWrapper<AssessmentUpload>;
  AssessmentWorkload: ResolverTypeWrapper<AssessmentWorkload>;
  AttemptOptionReview: ResolverTypeWrapper<AttemptOptionReview>;
  AttemptPart: ResolverTypeWrapper<AttemptPart>;
  AttemptQuestionReview: ResolverTypeWrapper<AttemptQuestionReview>;
  AttemptSectionScore: ResolverTypeWrapper<AttemptSectionScore>;
  AvatarPreset: ResolverTypeWrapper<AvatarPreset>;
  BlockedUser: ResolverTypeWrapper<BlockedUser>;
  BlockedUserPage: ResolverTypeWrapper<BlockedUserPage>;
  BlogAuthor: ResolverTypeWrapper<BlogAuthor>;
  BlogComment: ResolverTypeWrapper<BlogComment>;
  BlogCommentPage: ResolverTypeWrapper<BlogCommentPage>;
  BlogCommentStatus: BlogCommentStatus;
  BlogImage: ResolverTypeWrapper<BlogImage>;
  BlogImageUpload: ResolverTypeWrapper<BlogImageUpload>;
  BlogLikeState: ResolverTypeWrapper<BlogLikeState>;
  BlogModerationAction: BlogModerationAction;
  BlogModerationActionPage: ResolverTypeWrapper<BlogModerationActionPage>;
  BlogModerationActionRecord: ResolverTypeWrapper<BlogModerationActionRecord>;
  BlogModerationContent: ResolverTypeWrapper<BlogModerationContent>;
  BlogModerationQueueItem: ResolverTypeWrapper<BlogModerationQueueItem>;
  BlogModerationQueuePage: ResolverTypeWrapper<BlogModerationQueuePage>;
  BlogModerationReport: ResolverTypeWrapper<BlogModerationReport>;
  BlogModerationTarget: ResolverTypeWrapper<BlogModerationTarget>;
  BlogModerationTargetAction: ResolverTypeWrapper<BlogModerationTargetAction>;
  BlogPost: ResolverTypeWrapper<BlogPost>;
  BlogPostPage: ResolverTypeWrapper<BlogPostPage>;
  BlogPostSort: BlogPostSort;
  BlogPostStatus: BlogPostStatus;
  BlogPostSummary: ResolverTypeWrapper<BlogPostSummary>;
  BlogQueueSort: BlogQueueSort;
  BlogRecommendation: ResolverTypeWrapper<BlogRecommendation>;
  BlogRecommendationKind: BlogRecommendationKind;
  BlogReport: ResolverTypeWrapper<BlogReport>;
  BlogReportReason: BlogReportReason;
  BlogReportStatus: BlogReportStatus;
  BlogSaveState: ResolverTypeWrapper<BlogSaveState>;
  BlogTag: ResolverTypeWrapper<BlogTag>;
  BlogTagCatalogue: ResolverTypeWrapper<BlogTagCatalogue>;
  BlogTagInput: BlogTagInput;
  BlogTagKind: BlogTagKind;
  BlogTargetStatus: BlogTargetStatus;
  BlogTargetType: BlogTargetType;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  CefrLevel: CefrLevel;
  CertificateType: CertificateType;
  CertificateVariant: CertificateVariant;
  ChatConversation: ResolverTypeWrapper<ChatConversation>;
  ChatConversationPage: ResolverTypeWrapper<ChatConversationPage>;
  ChatImageUpload: ResolverTypeWrapper<ChatImageUpload>;
  ChatLastMessage: ResolverTypeWrapper<ChatLastMessage>;
  ChatMessage: ResolverTypeWrapper<ChatMessage>;
  ChatOtherUser: ResolverTypeWrapper<ChatOtherUser>;
  ChatSocketTicket: ResolverTypeWrapper<ChatSocketTicket>;
  ContentKind: ContentKind;
  ContentReview: ResolverTypeWrapper<ContentReview>;
  ContentReviewPage: ResolverTypeWrapper<ContentReviewPage>;
  ContentStatus: ContentStatus;
  CreateSupportTicketInput: CreateSupportTicketInput;
  DailyPath: ResolverTypeWrapper<DailyPath>;
  DailyQuest: ResolverTypeWrapper<DailyQuest>;
  DailyQuestKind: DailyQuestKind;
  DailyTask: ResolverTypeWrapper<DailyTask>;
  DailyTaskKind: DailyTaskKind;
  DailyTaskStatus: DailyTaskStatus;
  Date: ResolverTypeWrapper<Scalars['Date']['output']>;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  DictationCatalogue: ResolverTypeWrapper<DictationCatalogue>;
  DictationDailyAccuracy: ResolverTypeWrapper<DictationDailyAccuracy>;
  DictationDifficultSentence: ResolverTypeWrapper<DictationDifficultSentence>;
  DictationLesson: ResolverTypeWrapper<DictationLesson>;
  DictationLessonDetail: ResolverTypeWrapper<DictationLessonDetail>;
  DictationLessonPage: ResolverTypeWrapper<DictationLessonPage>;
  DictationMissedWord: ResolverTypeWrapper<DictationMissedWord>;
  DictationSentence: ResolverTypeWrapper<DictationSentence>;
  DictationSessionSummary: ResolverTypeWrapper<DictationSessionSummary>;
  DictationStats: ResolverTypeWrapper<DictationStats>;
  DictationSubmission: ResolverTypeWrapper<DictationSubmission>;
  Exam: ResolverTypeWrapper<Exam>;
  ExamAttempt: ResolverTypeWrapper<ExamAttempt>;
  ExamAttemptMode: ExamAttemptMode;
  ExamAttemptPage: ResolverTypeWrapper<ExamAttemptPage>;
  ExamAttemptStatus: ExamAttemptStatus;
  ExamDraft: ResolverTypeWrapper<ExamDraft>;
  ExamDraftAnswer: ResolverTypeWrapper<ExamDraftAnswer>;
  ExamListItem: ResolverTypeWrapper<ExamListItem>;
  ExamOutline: ResolverTypeWrapper<ExamOutline>;
  ExamOutlinePart: ResolverTypeWrapper<ExamOutlinePart>;
  ExamOutlineSection: ResolverTypeWrapper<ExamOutlineSection>;
  ExamPage: ResolverTypeWrapper<ExamPage>;
  ExamPaper: ResolverTypeWrapper<ExamPaper>;
  ExamQuestion: ResolverTypeWrapper<ExamQuestion>;
  ExamQuestionSet: ResolverTypeWrapper<ExamQuestionSet>;
  ExamQuestionType: ExamQuestionType;
  ExamSectionDetail: ResolverTypeWrapper<ExamSectionDetail>;
  ExamSectionPart: ResolverTypeWrapper<ExamSectionPart>;
  ExamSortBy: ExamSortBy;
  ExamStatus: ExamStatus;
  ExamType: ExamType;
  Flashcard: ResolverTypeWrapper<Flashcard>;
  FlashcardCatalogueInfo: ResolverTypeWrapper<FlashcardCatalogueInfo>;
  FlashcardDailyActivity: ResolverTypeWrapper<FlashcardDailyActivity>;
  FlashcardDifficultCard: ResolverTypeWrapper<FlashcardDifficultCard>;
  FlashcardPerson: ResolverTypeWrapper<FlashcardPerson>;
  FlashcardReview: ResolverTypeWrapper<FlashcardReview>;
  FlashcardReviewStatus: FlashcardReviewStatus;
  FlashcardSessionSummary: ResolverTypeWrapper<FlashcardSessionSummary>;
  FlashcardSet: ResolverTypeWrapper<FlashcardSet>;
  FlashcardSetDetail: ResolverTypeWrapper<FlashcardSetDetail>;
  FlashcardSetKind: FlashcardSetKind;
  FlashcardSetPage: ResolverTypeWrapper<FlashcardSetPage>;
  FlashcardSetScope: FlashcardSetScope;
  FlashcardSetVisibility: FlashcardSetVisibility;
  FlashcardStats: ResolverTypeWrapper<FlashcardStats>;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  Friend: ResolverTypeWrapper<Friend>;
  FriendPage: ResolverTypeWrapper<FriendPage>;
  FriendRequest: ResolverTypeWrapper<FriendRequest>;
  FriendRequestOutcome: ResolverTypeWrapper<FriendRequestOutcome>;
  FriendRequestPage: ResolverTypeWrapper<FriendRequestPage>;
  FriendRequestStatus: FriendRequestStatus;
  FullTest: ResolverTypeWrapper<FullTest>;
  FullTestPart: ResolverTypeWrapper<FullTestPart>;
  FullTestPartGrading: FullTestPartGrading;
  FullTestPartStart: ResolverTypeWrapper<FullTestPartStart>;
  FullTestSitting: ResolverTypeWrapper<FullTestSitting>;
  FullTestSittingStatus: FullTestSittingStatus;
  FullTestSlot: FullTestSlot;
  Gender: Gender;
  GenerationAllowance: ResolverTypeWrapper<GenerationAllowance>;
  GenerationKind: GenerationKind;
  GenerationRequest: ResolverTypeWrapper<GenerationRequest>;
  GenerationRequestPage: ResolverTypeWrapper<GenerationRequestPage>;
  GenerationStatus: GenerationStatus;
  HandleSupportTicketInput: HandleSupportTicketInput;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  LearnerAttemptStatus: LearnerAttemptStatus;
  LearnerExamItem: ResolverTypeWrapper<LearnerExamItem>;
  LearnerExamPage: ResolverTypeWrapper<LearnerExamPage>;
  LearnerSearchPage: ResolverTypeWrapper<LearnerSearchPage>;
  LearnerSearchResult: ResolverTypeWrapper<LearnerSearchResult>;
  LearningGoalInput: LearningGoalInput;
  LearningPurpose: ResolverTypeWrapper<LearningPurpose>;
  LearningSkill: LearningSkill;
  LevelCheck: ResolverTypeWrapper<LevelCheck>;
  LevelCheckPurpose: LevelCheckPurpose;
  LevelCheckStatus: LevelCheckStatus;
  LevelCheckWeightChange: ResolverTypeWrapper<LevelCheckWeightChange>;
  LevelCheckWeightInput: LevelCheckWeightInput;
  LevelCheckWeightPurpose: ResolverTypeWrapper<LevelCheckWeightPurpose>;
  LevelCheckWeights: ResolverTypeWrapper<LevelCheckWeights>;
  Me: ResolverTypeWrapper<Me>;
  MilestoneKind: MilestoneKind;
  MilestoneStatus: MilestoneStatus;
  MistakeSentence: ResolverTypeWrapper<MistakeSentence>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  OnboardingState: ResolverTypeWrapper<OnboardingState>;
  OnboardingStep: OnboardingStep;
  OpenAttemptChoice: OpenAttemptChoice;
  OverviewContentCounts: ResolverTypeWrapper<OverviewContentCounts>;
  OverviewContentKind: OverviewContentKind;
  PersonalFlashcard: ResolverTypeWrapper<PersonalFlashcard>;
  PersonalFlashcardInput: PersonalFlashcardInput;
  PersonalFlashcardSet: ResolverTypeWrapper<PersonalFlashcardSet>;
  PublicProfile: ResolverTypeWrapper<PublicProfile>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  QuestionOption: ResolverTypeWrapper<QuestionOption>;
  QuestionSetOption: ResolverTypeWrapper<QuestionSetOption>;
  Quiz: ResolverTypeWrapper<Quiz>;
  QuizAnswerInput: QuizAnswerInput;
  QuizAttempt: ResolverTypeWrapper<QuizAttempt>;
  QuizAttemptHistoryItem: ResolverTypeWrapper<QuizAttemptHistoryItem>;
  QuizAttemptHistoryPage: ResolverTypeWrapper<QuizAttemptHistoryPage>;
  QuizAttemptStatus: QuizAttemptStatus;
  QuizOption: ResolverTypeWrapper<QuizOption>;
  QuizPage: ResolverTypeWrapper<QuizPage>;
  QuizPaper: ResolverTypeWrapper<QuizPaper>;
  QuizPaperQuestion: ResolverTypeWrapper<QuizPaperQuestion>;
  QuizQuestionReview: ResolverTypeWrapper<QuizQuestionReview>;
  QuizQuestionType: QuizQuestionType;
  Relationship: ResolverTypeWrapper<Relationship>;
  RelationshipStatus: RelationshipStatus;
  ReviewRating: ReviewRating;
  Roadmap: ResolverTypeWrapper<Roadmap>;
  RoadmapAdjustment: ResolverTypeWrapper<RoadmapAdjustment>;
  RoadmapContentKind: RoadmapContentKind;
  RoadmapGoalType: RoadmapGoalType;
  RoadmapItem: ResolverTypeWrapper<RoadmapItem>;
  RoadmapMilestone: ResolverTypeWrapper<RoadmapMilestone>;
  RoadmapSchedule: RoadmapSchedule;
  RoadmapStage: ResolverTypeWrapper<RoadmapStage>;
  RoadmapStageStatus: RoadmapStageStatus;
  RoadmapStatus: RoadmapStatus;
  Role: Role;
  SaveBlogPostInput: SaveBlogPostInput;
  SaveFullTestInput: SaveFullTestInput;
  SavePersonalFlashcardSetInput: SavePersonalFlashcardSetInput;
  SpeakingAttempt: ResolverTypeWrapper<SpeakingAttempt>;
  SpeakingAttemptStatus: SpeakingAttemptStatus;
  SpeakingPhonemeScore: ResolverTypeWrapper<SpeakingPhonemeScore>;
  SpeakingPrompt: ResolverTypeWrapper<SpeakingPrompt>;
  SpeakingPromptPage: ResolverTypeWrapper<SpeakingPromptPage>;
  SpeakingUploadTicket: ResolverTypeWrapper<SpeakingUploadTicket>;
  SpeakingWord: ResolverTypeWrapper<SpeakingWord>;
  StartExamAttemptInput: StartExamAttemptInput;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  SubmitAnswerInput: SubmitAnswerInput;
  SupportImageUpload: ResolverTypeWrapper<SupportImageUpload>;
  SupportTicket: ResolverTypeWrapper<SupportTicket>;
  SupportTicketPage: ResolverTypeWrapper<SupportTicketPage>;
  SupportTicketStatus: SupportTicketStatus;
  TargetCertificate: TargetCertificate;
  TargetLevel: TargetLevel;
  TranslationAttempt: ResolverTypeWrapper<TranslationAttempt>;
  TranslationAttemptPage: ResolverTypeWrapper<TranslationAttemptPage>;
  TranslationAttemptStatus: TranslationAttemptStatus;
  TranslationFeedback: ResolverTypeWrapper<TranslationFeedback>;
  TranslationItem: ResolverTypeWrapper<TranslationItem>;
  TranslationLatestAttempt: ResolverTypeWrapper<TranslationLatestAttempt>;
  TranslationMistake: ResolverTypeWrapper<TranslationMistake>;
  TranslationMistakeType: TranslationMistakeType;
  TranslationParts: ResolverTypeWrapper<TranslationParts>;
  TranslationSet: ResolverTypeWrapper<TranslationSet>;
  TranslationSetDetail: ResolverTypeWrapper<TranslationSetDetail>;
  TranslationSetPage: ResolverTypeWrapper<TranslationSetPage>;
  TranslationVerdict: TranslationVerdict;
  TutorConversation: ResolverTypeWrapper<TutorConversation>;
  TutorConversationSummary: ResolverTypeWrapper<TutorConversationSummary>;
  TutorFailureCount: ResolverTypeWrapper<TutorFailureCount>;
  TutorHistoryPage: ResolverTypeWrapper<TutorHistoryPage>;
  TutorMemory: ResolverTypeWrapper<TutorMemory>;
  TutorMessage: ResolverTypeWrapper<TutorMessage>;
  TutorMessagePage: ResolverTypeWrapper<TutorMessagePage>;
  TutorMessageRole: TutorMessageRole;
  TutorMessageStatus: TutorMessageStatus;
  TutorOperations: ResolverTypeWrapper<TutorOperations>;
  TutorPolicy: ResolverTypeWrapper<TutorPolicy>;
  TutorPolicyInput: TutorPolicyInput;
  TutorQueueMetrics: ResolverTypeWrapper<TutorQueueMetrics>;
  TutorReplyHistory: ResolverTypeWrapper<TutorReplyHistory>;
  TutorReplyVersion: ResolverTypeWrapper<TutorReplyVersion>;
  TutorReport: ResolverTypeWrapper<TutorReport>;
  TutorReportPage: ResolverTypeWrapper<TutorReportPage>;
  TutorResource: ResolverTypeWrapper<TutorResource>;
  TutorResourceInput: TutorResourceInput;
  TutorResourcePage: ResolverTypeWrapper<TutorResourcePage>;
  TutorReviewInput: TutorReviewInput;
  TutorSource: ResolverTypeWrapper<TutorSource>;
  TutorStaffMember: ResolverTypeWrapper<TutorStaffMember>;
  TutorUsage: ResolverTypeWrapper<TutorUsage>;
  UpdateProfileInput: UpdateProfileInput;
  UserTourStatus: ResolverTypeWrapper<UserTourStatus>;
  UserWall: ResolverTypeWrapper<UserWall>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  AdminOverview: AdminOverview;
  AssessmentAssignment: AssessmentAssignment;
  AssessmentAssignmentEntry: AssessmentAssignmentEntry;
  AssessmentAttempt: AssessmentAttempt;
  AssessmentAttemptPage: AssessmentAttemptPage;
  AssessmentCapabilities: AssessmentCapabilities;
  AssessmentNotification: AssessmentNotification;
  AssessmentNotificationPage: AssessmentNotificationPage;
  AssessmentReview: AssessmentReview;
  AssessmentReviewer: AssessmentReviewer;
  AssessmentSubmissionPage: AssessmentSubmissionPage;
  AssessmentSubmissionSummary: AssessmentSubmissionSummary;
  AssessmentSubmissionTask: AssessmentSubmissionTask;
  AssessmentTask: AssessmentTask;
  AssessmentTaskInput: AssessmentTaskInput;
  AssessmentTaskPage: AssessmentTaskPage;
  AssessmentUpload: AssessmentUpload;
  AssessmentWorkload: AssessmentWorkload;
  AttemptOptionReview: AttemptOptionReview;
  AttemptPart: AttemptPart;
  AttemptQuestionReview: AttemptQuestionReview;
  AttemptSectionScore: AttemptSectionScore;
  AvatarPreset: AvatarPreset;
  BlockedUser: BlockedUser;
  BlockedUserPage: BlockedUserPage;
  BlogAuthor: BlogAuthor;
  BlogComment: BlogComment;
  BlogCommentPage: BlogCommentPage;
  BlogImage: BlogImage;
  BlogImageUpload: BlogImageUpload;
  BlogLikeState: BlogLikeState;
  BlogModerationActionPage: BlogModerationActionPage;
  BlogModerationActionRecord: BlogModerationActionRecord;
  BlogModerationContent: BlogModerationContent;
  BlogModerationQueueItem: BlogModerationQueueItem;
  BlogModerationQueuePage: BlogModerationQueuePage;
  BlogModerationReport: BlogModerationReport;
  BlogModerationTarget: BlogModerationTarget;
  BlogModerationTargetAction: BlogModerationTargetAction;
  BlogPost: BlogPost;
  BlogPostPage: BlogPostPage;
  BlogPostSummary: BlogPostSummary;
  BlogRecommendation: BlogRecommendation;
  BlogReport: BlogReport;
  BlogSaveState: BlogSaveState;
  BlogTag: BlogTag;
  BlogTagCatalogue: BlogTagCatalogue;
  BlogTagInput: BlogTagInput;
  Boolean: Scalars['Boolean']['output'];
  ChatConversation: ChatConversation;
  ChatConversationPage: ChatConversationPage;
  ChatImageUpload: ChatImageUpload;
  ChatLastMessage: ChatLastMessage;
  ChatMessage: ChatMessage;
  ChatOtherUser: ChatOtherUser;
  ChatSocketTicket: ChatSocketTicket;
  ContentReview: ContentReview;
  ContentReviewPage: ContentReviewPage;
  CreateSupportTicketInput: CreateSupportTicketInput;
  DailyPath: DailyPath;
  DailyQuest: DailyQuest;
  DailyTask: DailyTask;
  Date: Scalars['Date']['output'];
  DateTime: Scalars['DateTime']['output'];
  DictationCatalogue: DictationCatalogue;
  DictationDailyAccuracy: DictationDailyAccuracy;
  DictationDifficultSentence: DictationDifficultSentence;
  DictationLesson: DictationLesson;
  DictationLessonDetail: DictationLessonDetail;
  DictationLessonPage: DictationLessonPage;
  DictationMissedWord: DictationMissedWord;
  DictationSentence: DictationSentence;
  DictationSessionSummary: DictationSessionSummary;
  DictationStats: DictationStats;
  DictationSubmission: DictationSubmission;
  Exam: Exam;
  ExamAttempt: ExamAttempt;
  ExamAttemptPage: ExamAttemptPage;
  ExamDraft: ExamDraft;
  ExamDraftAnswer: ExamDraftAnswer;
  ExamListItem: ExamListItem;
  ExamOutline: ExamOutline;
  ExamOutlinePart: ExamOutlinePart;
  ExamOutlineSection: ExamOutlineSection;
  ExamPage: ExamPage;
  ExamPaper: ExamPaper;
  ExamQuestion: ExamQuestion;
  ExamQuestionSet: ExamQuestionSet;
  ExamSectionDetail: ExamSectionDetail;
  ExamSectionPart: ExamSectionPart;
  Flashcard: Flashcard;
  FlashcardCatalogueInfo: FlashcardCatalogueInfo;
  FlashcardDailyActivity: FlashcardDailyActivity;
  FlashcardDifficultCard: FlashcardDifficultCard;
  FlashcardPerson: FlashcardPerson;
  FlashcardReview: FlashcardReview;
  FlashcardSessionSummary: FlashcardSessionSummary;
  FlashcardSet: FlashcardSet;
  FlashcardSetDetail: FlashcardSetDetail;
  FlashcardSetPage: FlashcardSetPage;
  FlashcardStats: FlashcardStats;
  Float: Scalars['Float']['output'];
  Friend: Friend;
  FriendPage: FriendPage;
  FriendRequest: FriendRequest;
  FriendRequestOutcome: FriendRequestOutcome;
  FriendRequestPage: FriendRequestPage;
  FullTest: FullTest;
  FullTestPart: FullTestPart;
  FullTestPartStart: FullTestPartStart;
  FullTestSitting: FullTestSitting;
  GenerationAllowance: GenerationAllowance;
  GenerationRequest: GenerationRequest;
  GenerationRequestPage: GenerationRequestPage;
  HandleSupportTicketInput: HandleSupportTicketInput;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  LearnerExamItem: LearnerExamItem;
  LearnerExamPage: LearnerExamPage;
  LearnerSearchPage: LearnerSearchPage;
  LearnerSearchResult: LearnerSearchResult;
  LearningGoalInput: LearningGoalInput;
  LearningPurpose: LearningPurpose;
  LevelCheck: LevelCheck;
  LevelCheckWeightChange: LevelCheckWeightChange;
  LevelCheckWeightInput: LevelCheckWeightInput;
  LevelCheckWeightPurpose: LevelCheckWeightPurpose;
  LevelCheckWeights: LevelCheckWeights;
  Me: Me;
  MistakeSentence: MistakeSentence;
  Mutation: Record<PropertyKey, never>;
  OnboardingState: OnboardingState;
  OverviewContentCounts: OverviewContentCounts;
  PersonalFlashcard: PersonalFlashcard;
  PersonalFlashcardInput: PersonalFlashcardInput;
  PersonalFlashcardSet: PersonalFlashcardSet;
  PublicProfile: PublicProfile;
  Query: Record<PropertyKey, never>;
  QuestionOption: QuestionOption;
  QuestionSetOption: QuestionSetOption;
  Quiz: Quiz;
  QuizAnswerInput: QuizAnswerInput;
  QuizAttempt: QuizAttempt;
  QuizAttemptHistoryItem: QuizAttemptHistoryItem;
  QuizAttemptHistoryPage: QuizAttemptHistoryPage;
  QuizOption: QuizOption;
  QuizPage: QuizPage;
  QuizPaper: QuizPaper;
  QuizPaperQuestion: QuizPaperQuestion;
  QuizQuestionReview: QuizQuestionReview;
  Relationship: Relationship;
  Roadmap: Roadmap;
  RoadmapAdjustment: RoadmapAdjustment;
  RoadmapItem: RoadmapItem;
  RoadmapMilestone: RoadmapMilestone;
  RoadmapStage: RoadmapStage;
  SaveBlogPostInput: SaveBlogPostInput;
  SaveFullTestInput: SaveFullTestInput;
  SavePersonalFlashcardSetInput: SavePersonalFlashcardSetInput;
  SpeakingAttempt: SpeakingAttempt;
  SpeakingPhonemeScore: SpeakingPhonemeScore;
  SpeakingPrompt: SpeakingPrompt;
  SpeakingPromptPage: SpeakingPromptPage;
  SpeakingUploadTicket: SpeakingUploadTicket;
  SpeakingWord: SpeakingWord;
  StartExamAttemptInput: StartExamAttemptInput;
  String: Scalars['String']['output'];
  SubmitAnswerInput: SubmitAnswerInput;
  SupportImageUpload: SupportImageUpload;
  SupportTicket: SupportTicket;
  SupportTicketPage: SupportTicketPage;
  TranslationAttempt: TranslationAttempt;
  TranslationAttemptPage: TranslationAttemptPage;
  TranslationFeedback: TranslationFeedback;
  TranslationItem: TranslationItem;
  TranslationLatestAttempt: TranslationLatestAttempt;
  TranslationMistake: TranslationMistake;
  TranslationParts: TranslationParts;
  TranslationSet: TranslationSet;
  TranslationSetDetail: TranslationSetDetail;
  TranslationSetPage: TranslationSetPage;
  TutorConversation: TutorConversation;
  TutorConversationSummary: TutorConversationSummary;
  TutorFailureCount: TutorFailureCount;
  TutorHistoryPage: TutorHistoryPage;
  TutorMemory: TutorMemory;
  TutorMessage: TutorMessage;
  TutorMessagePage: TutorMessagePage;
  TutorOperations: TutorOperations;
  TutorPolicy: TutorPolicy;
  TutorPolicyInput: TutorPolicyInput;
  TutorQueueMetrics: TutorQueueMetrics;
  TutorReplyHistory: TutorReplyHistory;
  TutorReplyVersion: TutorReplyVersion;
  TutorReport: TutorReport;
  TutorReportPage: TutorReportPage;
  TutorResource: TutorResource;
  TutorResourceInput: TutorResourceInput;
  TutorResourcePage: TutorResourcePage;
  TutorReviewInput: TutorReviewInput;
  TutorSource: TutorSource;
  TutorStaffMember: TutorStaffMember;
  TutorUsage: TutorUsage;
  UpdateProfileInput: UpdateProfileInput;
  UserTourStatus: UserTourStatus;
  UserWall: UserWall;
}>;

export type AdminOverviewResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AdminOverview'] = ResolversParentTypes['AdminOverview']> = ResolversObject<{
  activeLearners?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  cardReviews?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  content?: Resolver<Array<ResolversTypes['OverviewContentCounts']>, ParentType, ContextType>;
  dictationSentences?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  examsSubmitted?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  learners?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  newLearners?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  pendingReviewTotal?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  periodDays?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  quizzesSubmitted?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentAssignmentResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentAssignment'] = ResolversParentTypes['AssessmentAssignment']> = ResolversObject<{
  attemptId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  history?: Resolver<Array<ResolversTypes['AssessmentAssignmentEntry']>, ParentType, ContextType>;
  reviewerId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  reviewerName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentAssignmentEntryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentAssignmentEntry'] = ResolversParentTypes['AssessmentAssignmentEntry']> = ResolversObject<{
  assignedByUserId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  note?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  reviewerId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
}>;

export type AssessmentAttemptResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentAttempt'] = ResolversParentTypes['AssessmentAttempt']> = ResolversObject<{
  answerText?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  assessedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  audioUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  errorCode?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  learnerId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  learnerName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  recognizedText?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  report?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  skill?: Resolver<ResolversTypes['AssessmentSkill'], ParentType, ContextType>;
  source?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['AssessmentAttemptStatus'], ParentType, ContextType>;
  submittedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  task?: Resolver<ResolversTypes['AssessmentTask'], ParentType, ContextType>;
  taskId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  wordCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentAttemptPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentAttemptPage'] = ResolversParentTypes['AssessmentAttemptPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['AssessmentAttempt']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentCapabilitiesResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentCapabilities'] = ResolversParentTypes['AssessmentCapabilities']> = ResolversObject<{
  automaticSpeaking?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  automaticWriting?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  humanReview?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type AssessmentNotificationResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentNotification'] = ResolversParentTypes['AssessmentNotification']> = ResolversObject<{
  assessedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  attemptId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  skill?: Resolver<ResolversTypes['AssessmentSkill'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentNotificationPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentNotificationPage'] = ResolversParentTypes['AssessmentNotificationPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['AssessmentNotification']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentReviewResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentReview'] = ResolversParentTypes['AssessmentReview']> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  note?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  previousReport?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  report?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  reviewerId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  reviewerName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type AssessmentReviewerResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentReviewer'] = ResolversParentTypes['AssessmentReviewer']> = ResolversObject<{
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type AssessmentSubmissionPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentSubmissionPage'] = ResolversParentTypes['AssessmentSubmissionPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['AssessmentSubmissionSummary']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentSubmissionSummaryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentSubmissionSummary'] = ResolversParentTypes['AssessmentSubmissionSummary']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  learnerId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  learnerName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  skill?: Resolver<ResolversTypes['AssessmentSkill'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['AssessmentAttemptStatus'], ParentType, ContextType>;
  submittedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  task?: Resolver<ResolversTypes['AssessmentSubmissionTask'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentSubmissionTaskResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentSubmissionTask'] = ResolversParentTypes['AssessmentSubmissionTask']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type AssessmentTaskResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentTask'] = ResolversParentTypes['AssessmentTask']> = ResolversObject<{
  certificateType?: Resolver<Maybe<ResolversTypes['CertificateType']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  imageUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  instructions?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  minimumWords?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  purpose?: Resolver<ResolversTypes['AssessmentTaskPurpose'], ParentType, ContextType>;
  reviewNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  rubricNotes?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  sampleAnswer?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  skill?: Resolver<ResolversTypes['AssessmentSkill'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['AssessmentTaskStatus'], ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  taskType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  timeLimitSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentTaskPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentTaskPage'] = ResolversParentTypes['AssessmentTaskPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['AssessmentTask']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AssessmentUploadResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentUpload'] = ResolversParentTypes['AssessmentUpload']> = ResolversObject<{
  attempt?: Resolver<ResolversTypes['AssessmentAttempt'], ParentType, ContextType>;
  uploadUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type AssessmentWorkloadResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AssessmentWorkload'] = ResolversParentTypes['AssessmentWorkload']> = ResolversObject<{
  completed?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  drafts?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  failed?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  needsReview?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  pendingReview?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  published?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  rejected?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type AttemptOptionReviewResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AttemptOptionReview'] = ResolversParentTypes['AttemptOptionReview']> = ResolversObject<{
  correct?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  explanation?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  optionId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type AttemptPartResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AttemptPart'] = ResolversParentTypes['AttemptPart']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  sectionType?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  title?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type AttemptQuestionReviewResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AttemptQuestionReview'] = ResolversParentTypes['AttemptQuestionReview']> = ResolversObject<{
  acceptedAnswers?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  awardedRawScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  correct?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  correctOptionIds?: Resolver<Array<ResolversTypes['ID']>, ParentType, ContextType>;
  explanation?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  numberFrom?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  numberTo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  options?: Resolver<Array<ResolversTypes['AttemptOptionReview']>, ParentType, ContextType>;
  questionId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  selectedOptionIds?: Resolver<Array<ResolversTypes['ID']>, ParentType, ContextType>;
  textAnswer?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type AttemptSectionScoreResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AttemptSectionScore'] = ResolversParentTypes['AttemptSectionScore']> = ResolversObject<{
  band?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  correctAnswerCount?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  maxRawScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  questionCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  rawScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  sectionType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type AvatarPresetResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['AvatarPreset'] = ResolversParentTypes['AvatarPreset']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  url?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type BlockedUserResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlockedUser'] = ResolversParentTypes['BlockedUser']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  blockedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type BlockedUserPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlockedUserPage'] = ResolversParentTypes['BlockedUserPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['BlockedUser']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type BlogAuthorResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogAuthor'] = ResolversParentTypes['BlogAuthor']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type BlogCommentResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogComment'] = ResolversParentTypes['BlogComment']> = ResolversObject<{
  author?: Resolver<Maybe<ResolversTypes['BlogAuthor']>, ParentType, ContextType>;
  body?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  canEdit?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  editedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  postId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['BlogCommentStatus'], ParentType, ContextType>;
}>;

export type BlogCommentPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogCommentPage'] = ResolversParentTypes['BlogCommentPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['BlogComment']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type BlogImageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogImage'] = ResolversParentTypes['BlogImage']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  url?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type BlogImageUploadResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogImageUpload'] = ResolversParentTypes['BlogImageUpload']> = ResolversObject<{
  contentType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  expiresInSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  imageId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  reference?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  uploadUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type BlogLikeStateResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogLikeState'] = ResolversParentTypes['BlogLikeState']> = ResolversObject<{
  likeCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  liked?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type BlogModerationActionPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogModerationActionPage'] = ResolversParentTypes['BlogModerationActionPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['BlogModerationActionRecord']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type BlogModerationActionRecordResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogModerationActionRecord'] = ResolversParentTypes['BlogModerationActionRecord']> = ResolversObject<{
  action?: Resolver<ResolversTypes['BlogModerationAction'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  moderator?: Resolver<Maybe<ResolversTypes['BlogAuthor']>, ParentType, ContextType>;
  reason?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  targetId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  targetType?: Resolver<ResolversTypes['BlogTargetType'], ParentType, ContextType>;
}>;

export type BlogModerationContentResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogModerationContent'] = ResolversParentTypes['BlogModerationContent']> = ResolversObject<{
  body?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  images?: Resolver<Array<ResolversTypes['BlogImage']>, ParentType, ContextType>;
  postId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  tags?: Resolver<Array<ResolversTypes['BlogTag']>, ParentType, ContextType>;
  title?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type BlogModerationQueueItemResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogModerationQueueItem'] = ResolversParentTypes['BlogModerationQueueItem']> = ResolversObject<{
  author?: Resolver<Maybe<ResolversTypes['BlogAuthor']>, ParentType, ContextType>;
  excerpt?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  firstReportedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  lastReportedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  openReports?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  reasons?: Resolver<Array<ResolversTypes['BlogReportReason']>, ParentType, ContextType>;
  targetId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  targetStatus?: Resolver<ResolversTypes['BlogTargetStatus'], ParentType, ContextType>;
  targetType?: Resolver<ResolversTypes['BlogTargetType'], ParentType, ContextType>;
  title?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type BlogModerationQueuePageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogModerationQueuePage'] = ResolversParentTypes['BlogModerationQueuePage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['BlogModerationQueueItem']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type BlogModerationReportResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogModerationReport'] = ResolversParentTypes['BlogModerationReport']> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  detail?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  reason?: Resolver<ResolversTypes['BlogReportReason'], ParentType, ContextType>;
  reporter?: Resolver<Maybe<ResolversTypes['BlogAuthor']>, ParentType, ContextType>;
  resolutionNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  resolvedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['BlogReportStatus'], ParentType, ContextType>;
}>;

export type BlogModerationTargetResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogModerationTarget'] = ResolversParentTypes['BlogModerationTarget']> = ResolversObject<{
  actions?: Resolver<Array<ResolversTypes['BlogModerationTargetAction']>, ParentType, ContextType>;
  author?: Resolver<Maybe<ResolversTypes['BlogAuthor']>, ParentType, ContextType>;
  content?: Resolver<Maybe<ResolversTypes['BlogModerationContent']>, ParentType, ContextType>;
  reports?: Resolver<Array<ResolversTypes['BlogModerationReport']>, ParentType, ContextType>;
  targetId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  targetStatus?: Resolver<ResolversTypes['BlogTargetStatus'], ParentType, ContextType>;
  targetType?: Resolver<ResolversTypes['BlogTargetType'], ParentType, ContextType>;
}>;

export type BlogModerationTargetActionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogModerationTargetAction'] = ResolversParentTypes['BlogModerationTargetAction']> = ResolversObject<{
  action?: Resolver<ResolversTypes['BlogModerationAction'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  moderator?: Resolver<Maybe<ResolversTypes['BlogAuthor']>, ParentType, ContextType>;
  reason?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type BlogPostResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogPost'] = ResolversParentTypes['BlogPost']> = ResolversObject<{
  author?: Resolver<Maybe<ResolversTypes['BlogAuthor']>, ParentType, ContextType>;
  body?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  canEdit?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  canInteract?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  commentCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  editedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  images?: Resolver<Array<ResolversTypes['BlogImage']>, ParentType, ContextType>;
  likeCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  likedByMe?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  moderationNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['BlogPostStatus'], ParentType, ContextType>;
  tags?: Resolver<Array<ResolversTypes['BlogTag']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
}>;

export type BlogPostPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogPostPage'] = ResolversParentTypes['BlogPostPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['BlogPostSummary']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type BlogPostSummaryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogPostSummary'] = ResolversParentTypes['BlogPostSummary']> = ResolversObject<{
  author?: Resolver<Maybe<ResolversTypes['BlogAuthor']>, ParentType, ContextType>;
  commentCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  editedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  excerpt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  likeCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  likedByMe?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  savedByMe?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['BlogPostStatus'], ParentType, ContextType>;
  tags?: Resolver<Array<ResolversTypes['BlogTag']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type BlogRecommendationResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogRecommendation'] = ResolversParentTypes['BlogRecommendation']> = ResolversObject<{
  kind?: Resolver<ResolversTypes['BlogRecommendationKind'], ParentType, ContextType>;
  matchedTags?: Resolver<Array<ResolversTypes['BlogTag']>, ParentType, ContextType>;
  post?: Resolver<ResolversTypes['BlogPostSummary'], ParentType, ContextType>;
}>;

export type BlogReportResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogReport'] = ResolversParentTypes['BlogReport']> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  detail?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  reason?: Resolver<ResolversTypes['BlogReportReason'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['BlogReportStatus'], ParentType, ContextType>;
  targetId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  targetType?: Resolver<ResolversTypes['BlogTargetType'], ParentType, ContextType>;
}>;

export type BlogSaveStateResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogSaveState'] = ResolversParentTypes['BlogSaveState']> = ResolversObject<{
  postId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  saved?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type BlogTagResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogTag'] = ResolversParentTypes['BlogTag']> = ResolversObject<{
  kind?: Resolver<ResolversTypes['BlogTagKind'], ParentType, ContextType>;
  value?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type BlogTagCatalogueResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['BlogTagCatalogue'] = ResolversParentTypes['BlogTagCatalogue']> = ResolversObject<{
  certificates?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  levels?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  skills?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type ChatConversationResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ChatConversation'] = ResolversParentTypes['ChatConversation']> = ResolversObject<{
  canSend?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  lastMessage?: Resolver<Maybe<ResolversTypes['ChatLastMessage']>, ParentType, ContextType>;
  lastReadSeq?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  lastSeq?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  otherUser?: Resolver<Maybe<ResolversTypes['ChatOtherUser']>, ParentType, ContextType>;
  unreadCount?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
}>;

export type ChatConversationPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ChatConversationPage'] = ResolversParentTypes['ChatConversationPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['ChatConversation']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ChatImageUploadResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ChatImageUpload'] = ResolversParentTypes['ChatImageUpload']> = ResolversObject<{
  contentType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  expiresInSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  uploadId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  uploadUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type ChatLastMessageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ChatLastMessage'] = ResolversParentTypes['ChatLastMessage']> = ResolversObject<{
  hasImage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  preview?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  recalled?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  senderId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  sentAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  seq?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
}>;

export type ChatMessageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ChatMessage'] = ResolversParentTypes['ChatMessage']> = ResolversObject<{
  body?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  clientId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  conversationId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  imageUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  recalled?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  senderId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  sentAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  seq?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
}>;

export type ChatOtherUserResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ChatOtherUser'] = ResolversParentTypes['ChatOtherUser']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type ChatSocketTicketResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ChatSocketTicket'] = ResolversParentTypes['ChatSocketTicket']> = ResolversObject<{
  expiresInSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  ticket?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type ContentReviewResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ContentReview'] = ResolversParentTypes['ContentReview']> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  itemCount?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  publishedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  reviewNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  reviewedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  reviewedByUserId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['ContentStatus'], ParentType, ContextType>;
  submittedForReviewAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type ContentReviewPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ContentReviewPage'] = ResolversParentTypes['ContentReviewPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['ContentReview']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type DailyPathResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DailyPath'] = ResolversParentTypes['DailyPath']> = ResolversObject<{
  level?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  levelCostXp?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  quests?: Resolver<Array<ResolversTypes['DailyQuest']>, ParentType, ContextType>;
  roadmapStageTitle?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  streakDays?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  tasks?: Resolver<Array<ResolversTypes['DailyTask']>, ParentType, ContextType>;
  totalXp?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  xpIntoLevel?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type DailyQuestResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DailyQuest'] = ResolversParentTypes['DailyQuest']> = ResolversObject<{
  completed?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes['DailyQuestKind'], ParentType, ContextType>;
  progress?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  target?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type DailyTaskResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DailyTask'] = ResolversParentTypes['DailyTask']> = ResolversObject<{
  completionPercent?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  kind?: Resolver<ResolversTypes['DailyTaskKind'], ParentType, ContextType>;
  order?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['DailyTaskStatus'], ParentType, ContextType>;
  targetId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  unitsDoneToday?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  unitsRemaining?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  xpReward?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export interface DateScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Date'], any> {
  name: 'Date';
}

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export type DictationCatalogueResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationCatalogue'] = ResolversParentTypes['DictationCatalogue']> = ResolversObject<{
  continueLesson?: Resolver<Maybe<ResolversTypes['DictationLesson']>, ParentType, ContextType>;
  items?: Resolver<Array<ResolversTypes['DictationLesson']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type DictationDailyAccuracyResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationDailyAccuracy'] = ResolversParentTypes['DictationDailyAccuracy']> = ResolversObject<{
  accuracyPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  attemptCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  day?: Resolver<ResolversTypes['Date'], ParentType, ContextType>;
}>;

export type DictationDifficultSentenceResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationDifficultSentence'] = ResolversParentTypes['DictationDifficultSentence']> = ResolversObject<{
  accuracyPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  attemptCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  lessonId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  sentenceId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  text?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  topic?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type DictationLessonResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationLesson'] = ResolversParentTypes['DictationLesson']> = ResolversObject<{
  completedSentenceCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  lastPractisedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  publishedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  sentenceCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  topic?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  totalDurationSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type DictationLessonDetailResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationLessonDetail'] = ResolversParentTypes['DictationLessonDetail']> = ResolversObject<{
  lesson?: Resolver<ResolversTypes['DictationLesson'], ParentType, ContextType>;
  sentences?: Resolver<Array<ResolversTypes['DictationSentence']>, ParentType, ContextType>;
}>;

export type DictationLessonPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationLessonPage'] = ResolversParentTypes['DictationLessonPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['DictationLesson']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type DictationMissedWordResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationMissedWord'] = ResolversParentTypes['DictationMissedWord']> = ResolversObject<{
  accuracyPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  correctCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  missedCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  word?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type DictationSentenceResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationSentence'] = ResolversParentTypes['DictationSentence']> = ResolversObject<{
  audioDurationSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  audioEndMs?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  audioStartMs?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  audioUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  bestAccuracyPercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  hintFirstLetters?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hintPartialTranscript?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hintRevealWord?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hintWordCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  text?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  translationVi?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type DictationSessionSummaryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationSessionSummary'] = ResolversParentTypes['DictationSessionSummary']> = ResolversObject<{
  accuracyPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  day?: Resolver<ResolversTypes['Date'], ParentType, ContextType>;
  lessonId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  lessonTitle?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  listeningSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  sentenceCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type DictationStatsResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationStats'] = ResolversParentTypes['DictationStats']> = ResolversObject<{
  activity?: Resolver<Array<ResolversTypes['DictationDailyAccuracy']>, ParentType, ContextType>;
  averageAccuracyPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  difficultSentences?: Resolver<Array<ResolversTypes['DictationDifficultSentence']>, ParentType, ContextType>;
  history?: Resolver<Array<ResolversTypes['DictationSessionSummary']>, ParentType, ContextType>;
  lessonsCompleted?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  listeningSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  missedWords?: Resolver<Array<ResolversTypes['DictationMissedWord']>, ParentType, ContextType>;
  periodDays?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  sentencesPractised?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  streakDays?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type DictationSubmissionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['DictationSubmission'] = ResolversParentTypes['DictationSubmission']> = ResolversObject<{
  accuracyPercent?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  cleared?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  correctText?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  correctWordCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  response?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  sentenceId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  totalWordCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  translationVi?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type ExamResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Exam'] = ResolversParentTypes['Exam']> = ResolversObject<{
  certificateType?: Resolver<Maybe<ResolversTypes['CertificateType']>, ParentType, ContextType>;
  certificateVariant?: Resolver<Maybe<ResolversTypes['CertificateVariant']>, ParentType, ContextType>;
  createdByUserId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  durationSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  examType?: Resolver<ResolversTypes['ExamType'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  maxRawScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  passScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  publishedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  reviewNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  reviewedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  reviewedByUserId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['ExamStatus'], ParentType, ContextType>;
  submittedForReviewAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['TargetLevel']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  versionNumber?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ExamAttemptResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamAttempt'] = ResolversParentTypes['ExamAttempt']> = ResolversObject<{
  convertedScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  correctAnswerCount?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  deadlineAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  examId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  examTitle?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  expiresAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  maxRawScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  mode?: Resolver<ResolversTypes['ExamAttemptMode'], ParentType, ContextType>;
  parts?: Resolver<Array<ResolversTypes['AttemptPart']>, ParentType, ContextType>;
  questionCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  questions?: Resolver<Array<ResolversTypes['AttemptQuestionReview']>, ParentType, ContextType>;
  rawScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  resumed?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  scorePercentage?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  scoredAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  sections?: Resolver<Array<ResolversTypes['AttemptSectionScore']>, ParentType, ContextType>;
  startedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['ExamAttemptStatus'], ParentType, ContextType>;
  submittedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  timeLimitSeconds?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
}>;

export type ExamAttemptPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamAttemptPage'] = ResolversParentTypes['ExamAttemptPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['ExamAttempt']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ExamDraftResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamDraft'] = ResolversParentTypes['ExamDraft']> = ResolversObject<{
  answers?: Resolver<Array<ResolversTypes['ExamDraftAnswer']>, ParentType, ContextType>;
  savedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ExamDraftAnswerResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamDraftAnswer'] = ResolversParentTypes['ExamDraftAnswer']> = ResolversObject<{
  questionId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  selectedOptionIds?: Resolver<Array<ResolversTypes['ID']>, ParentType, ContextType>;
  textAnswer?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type ExamListItemResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamListItem'] = ResolversParentTypes['ExamListItem']> = ResolversObject<{
  certificateType?: Resolver<Maybe<ResolversTypes['CertificateType']>, ParentType, ContextType>;
  certificateVariant?: Resolver<Maybe<ResolversTypes['CertificateVariant']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  createdByUserId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  examType?: Resolver<ResolversTypes['ExamType'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  publishedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  reviewNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['ExamStatus'], ParentType, ContextType>;
  submittedForReviewAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['TargetLevel']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  versionNumber?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ExamOutlineResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamOutline'] = ResolversParentTypes['ExamOutline']> = ResolversObject<{
  examId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  sections?: Resolver<Array<ResolversTypes['ExamOutlineSection']>, ParentType, ContextType>;
}>;

export type ExamOutlinePartResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamOutlinePart'] = ResolversParentTypes['ExamOutlinePart']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  questionCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type ExamOutlineSectionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamOutlineSection'] = ResolversParentTypes['ExamOutlineSection']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  parts?: Resolver<Array<ResolversTypes['ExamOutlinePart']>, ParentType, ContextType>;
  sectionType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type ExamPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamPage'] = ResolversParentTypes['ExamPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['ExamListItem']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ExamPaperResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamPaper'] = ResolversParentTypes['ExamPaper']> = ResolversObject<{
  certificateType?: Resolver<Maybe<ResolversTypes['CertificateType']>, ParentType, ContextType>;
  certificateVariant?: Resolver<Maybe<ResolversTypes['CertificateVariant']>, ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  durationSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  examType?: Resolver<ResolversTypes['ExamType'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  maxRawScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  passScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  sections?: Resolver<Array<ResolversTypes['ExamSectionDetail']>, ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['TargetLevel']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  versionNumber?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type ExamQuestionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamQuestion'] = ResolversParentTypes['ExamQuestion']> = ResolversObject<{
  choiceLimit?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  content?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  difficultyLevel?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  maxRawScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  numberFrom?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  numberTo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  options?: Resolver<Array<ResolversTypes['QuestionOption']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  questionCategory?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  questionType?: Resolver<ResolversTypes['ExamQuestionType'], ParentType, ContextType>;
  skillType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type ExamQuestionSetResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamQuestionSet'] = ResolversParentTypes['ExamQuestionSet']> = ResolversObject<{
  audioUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  content?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  imageUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  instruction?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  questions?: Resolver<Array<ResolversTypes['ExamQuestion']>, ParentType, ContextType>;
  setOptions?: Resolver<Array<ResolversTypes['QuestionSetOption']>, ParentType, ContextType>;
  title?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type ExamSectionDetailResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamSectionDetail'] = ResolversParentTypes['ExamSectionDetail']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  maxRawScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  parts?: Resolver<Array<ResolversTypes['ExamSectionPart']>, ParentType, ContextType>;
  scoredByCriteria?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  sectionType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  timeLimitSeconds?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
}>;

export type ExamSectionPartResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['ExamSectionPart'] = ResolversParentTypes['ExamSectionPart']> = ResolversObject<{
  audioUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  content?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  imageUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  instruction?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  questionSets?: Resolver<Array<ResolversTypes['ExamQuestionSet']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type FlashcardResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Flashcard'] = ResolversParentTypes['Flashcard']> = ResolversObject<{
  audioUkUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  audioUsUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  cefrLevel?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  definitionEn?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  definitionVi?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  dueAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  exampleSentence?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  exampleTranslationVi?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  ipaUk?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  ipaUs?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  lapseCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  lemma?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  mnemonicTipVi?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  partOfSpeech?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  senseLabel?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['FlashcardReviewStatus'], ParentType, ContextType>;
}>;

export type FlashcardCatalogueInfoResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardCatalogueInfo'] = ResolversParentTypes['FlashcardCatalogueInfo']> = ResolversObject<{
  topics?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  totalDueCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FlashcardDailyActivityResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardDailyActivity'] = ResolversParentTypes['FlashcardDailyActivity']> = ResolversObject<{
  cardCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  day?: Resolver<ResolversTypes['Date'], ParentType, ContextType>;
}>;

export type FlashcardDifficultCardResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardDifficultCard'] = ResolversParentTypes['FlashcardDifficultCard']> = ResolversObject<{
  flashcardId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  lapseCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  lastReviewed?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  lemma?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  setName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type FlashcardPersonResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardPerson'] = ResolversParentTypes['FlashcardPerson']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type FlashcardReviewResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardReview'] = ResolversParentTypes['FlashcardReview']> = ResolversObject<{
  dueAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  flashcardId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  intervalDays?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  lapseCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  repetitions?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['FlashcardReviewStatus'], ParentType, ContextType>;
  xpAwarded?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FlashcardSessionSummaryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardSessionSummary'] = ResolversParentTypes['FlashcardSessionSummary']> = ResolversObject<{
  cardCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  day?: Resolver<ResolversTypes['Date'], ParentType, ContextType>;
  recallPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  setId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  setName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  studySeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FlashcardSetResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardSet'] = ResolversParentTypes['FlashcardSet']> = ResolversObject<{
  canEdit?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  cardCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  dueCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes['FlashcardSetKind'], ParentType, ContextType>;
  lastStudiedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  masteredCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  owner?: Resolver<Maybe<ResolversTypes['FlashcardPerson']>, ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  topic?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  visibility?: Resolver<ResolversTypes['FlashcardSetVisibility'], ParentType, ContextType>;
}>;

export type FlashcardSetDetailResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardSetDetail'] = ResolversParentTypes['FlashcardSetDetail']> = ResolversObject<{
  cards?: Resolver<Array<ResolversTypes['Flashcard']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  set?: Resolver<ResolversTypes['FlashcardSet'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FlashcardSetPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardSetPage'] = ResolversParentTypes['FlashcardSetPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['FlashcardSet']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FlashcardStatsResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FlashcardStats'] = ResolversParentTypes['FlashcardStats']> = ResolversObject<{
  activity?: Resolver<Array<ResolversTypes['FlashcardDailyActivity']>, ParentType, ContextType>;
  cardsStudied?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  difficultCards?: Resolver<Array<ResolversTypes['FlashcardDifficultCard']>, ParentType, ContextType>;
  history?: Resolver<Array<ResolversTypes['FlashcardSessionSummary']>, ParentType, ContextType>;
  periodDays?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  retentionPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  streakDays?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  studySeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FriendResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Friend'] = ResolversParentTypes['Friend']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  friendsSince?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type FriendPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FriendPage'] = ResolversParentTypes['FriendPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['Friend']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FriendRequestResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FriendRequest'] = ResolversParentTypes['FriendRequest']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  requestId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  requestedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type FriendRequestOutcomeResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FriendRequestOutcome'] = ResolversParentTypes['FriendRequestOutcome']> = ResolversObject<{
  acceptedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  requestId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  requestedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['FriendRequestStatus'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type FriendRequestPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FriendRequestPage'] = ResolversParentTypes['FriendRequestPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['FriendRequest']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type FullTestResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FullTest'] = ResolversParentTypes['FullTest']> = ResolversObject<{
  certificateVariant?: Resolver<ResolversTypes['CertificateVariant'], ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  examId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  publishedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  reviewNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  speakingPart1Id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  speakingPart2Id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  speakingPart3Id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['ExamStatus'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  writingTask1Id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  writingTask2Id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type FullTestPartResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FullTestPart'] = ResolversParentTypes['FullTestPart']> = ResolversObject<{
  attemptId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  grading?: Resolver<Maybe<ResolversTypes['FullTestPartGrading']>, ParentType, ContextType>;
  slot?: Resolver<ResolversTypes['FullTestSlot'], ParentType, ContextType>;
  taskId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type FullTestPartStartResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FullTestPartStart'] = ResolversParentTypes['FullTestPartStart']> = ResolversObject<{
  attemptId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  uploadUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type FullTestSittingResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['FullTestSitting'] = ResolversParentTypes['FullTestSitting']> = ResolversObject<{
  bandRevision?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  completedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  deadlineAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  examAttemptId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  examId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  fullTestId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  gradesDueAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  listeningBand?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  overallBand?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  parts?: Resolver<Array<ResolversTypes['FullTestPart']>, ParentType, ContextType>;
  provisionalBand?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  readingBand?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  revisedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  speakingBand?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  startedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['FullTestSittingStatus'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  writingBand?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
}>;

export type GenerationAllowanceResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['GenerationAllowance'] = ResolversParentTypes['GenerationAllowance']> = ResolversObject<{
  inProgress?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  limit?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  remaining?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  used?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type GenerationRequestResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['GenerationRequest'] = ResolversParentTypes['GenerationRequest']> = ResolversObject<{
  attempt?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  brief?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  completedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  examId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  failureCode?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  failureMessage?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fullTestId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes['GenerationKind'], ParentType, ContextType>;
  lastProblems?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  requestedByName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  resumable?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  resumeCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['GenerationStatus'], ParentType, ContextType>;
  step?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  stepIndex?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  stepsTotal?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  taskIds?: Resolver<Array<ResolversTypes['ID']>, ParentType, ContextType>;
  title?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type GenerationRequestPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['GenerationRequestPage'] = ResolversParentTypes['GenerationRequestPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['GenerationRequest']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type LearnerExamItemResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LearnerExamItem'] = ResolversParentTypes['LearnerExamItem']> = ResolversObject<{
  attemptStatus?: Resolver<ResolversTypes['LearnerAttemptStatus'], ParentType, ContextType>;
  bestScorePercentage?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  certificateType?: Resolver<Maybe<ResolversTypes['CertificateType']>, ParentType, ContextType>;
  certificateVariant?: Resolver<Maybe<ResolversTypes['CertificateVariant']>, ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  durationSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  examType?: Resolver<ResolversTypes['ExamType'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  maxRawScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  passScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  publishedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  questionCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['ExamStatus'], ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['TargetLevel']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type LearnerExamPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LearnerExamPage'] = ResolversParentTypes['LearnerExamPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['LearnerExamItem']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type LearnerSearchPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LearnerSearchPage'] = ResolversParentTypes['LearnerSearchPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['LearnerSearchResult']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type LearnerSearchResultResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LearnerSearchResult'] = ResolversParentTypes['LearnerSearchResult']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  relationship?: Resolver<ResolversTypes['RelationshipStatus'], ParentType, ContextType>;
  requestId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type LearningPurposeResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LearningPurpose'] = ResolversParentTypes['LearningPurpose']> = ResolversObject<{
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  purposeCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type LevelCheckResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LevelCheck'] = ResolversParentTypes['LevelCheck']> = ResolversObject<{
  completedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  examAttemptId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  examId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  listeningLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  milestoneId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  provisionalLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  purpose?: Resolver<ResolversTypes['LevelCheckPurpose'], ParentType, ContextType>;
  resultLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  speakingAttemptId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  speakingFailed?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  speakingLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  speakingSkipped?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  speakingTaskId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['LevelCheckStatus'], ParentType, ContextType>;
  vocabLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
}>;

export type LevelCheckWeightChangeResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LevelCheckWeightChange'] = ResolversParentTypes['LevelCheckWeightChange']> = ResolversObject<{
  changedBy?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  effectiveFrom?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  listening?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  priority?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  purposeCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  speaking?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  vocabulary?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type LevelCheckWeightPurposeResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LevelCheckWeightPurpose'] = ResolversParentTypes['LevelCheckWeightPurpose']> = ResolversObject<{
  displayName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  inForce?: Resolver<Maybe<ResolversTypes['LevelCheckWeightChange']>, ParentType, ContextType>;
  purposeCode?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type LevelCheckWeightsResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['LevelCheckWeights'] = ResolversParentTypes['LevelCheckWeights']> = ResolversObject<{
  history?: Resolver<Array<ResolversTypes['LevelCheckWeightChange']>, ParentType, ContextType>;
  purposes?: Resolver<Array<ResolversTypes['LevelCheckWeightPurpose']>, ParentType, ContextType>;
}>;

export type MeResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Me'] = ResolversParentTypes['Me']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  bannerUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  birthDate?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  fullName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  gender?: Resolver<Maybe<ResolversTypes['Gender']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  onboardingState?: Resolver<Maybe<ResolversTypes['OnboardingState']>, ParentType, ContextType>;
  onboardingStep?: Resolver<ResolversTypes['OnboardingStep'], ParentType, ContextType>;
  role?: Resolver<ResolversTypes['Role'], ParentType, ContextType>;
}>;

export type MistakeSentenceResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['MistakeSentence'] = ResolversParentTypes['MistakeSentence']> = ResolversObject<{
  attemptCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  audioDurationSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  audioEndMs?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  audioStartMs?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  audioUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  bestAccuracyPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  lastResponse?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  lessonId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  lessonTitle?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  sentenceId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type MutationResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  _empty?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  abandonRoadmap?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  acceptFriendRequest?: Resolver<ResolversTypes['FriendRequestOutcome'], ParentType, ContextType, RequireFields<MutationAcceptFriendRequestArgs, 'requestId'>>;
  addMyFlashcard?: Resolver<ResolversTypes['PersonalFlashcard'], ParentType, ContextType, RequireFields<MutationAddMyFlashcardArgs, 'input' | 'setId'>>;
  adminModerateBlog?: Resolver<ResolversTypes['BlogModerationTarget'], ParentType, ContextType, RequireFields<MutationAdminModerateBlogArgs, 'action' | 'id' | 'reason' | 'type'>>;
  approveContent?: Resolver<ResolversTypes['ContentReview'], ParentType, ContextType, RequireFields<MutationApproveContentArgs, 'id' | 'kind'>>;
  approveExam?: Resolver<ResolversTypes['Exam'], ParentType, ContextType, RequireFields<MutationApproveExamArgs, 'id'>>;
  approveFullTest?: Resolver<ResolversTypes['FullTest'], ParentType, ContextType, RequireFields<MutationApproveFullTestArgs, 'id'>>;
  archiveContent?: Resolver<ResolversTypes['ContentReview'], ParentType, ContextType, RequireFields<MutationArchiveContentArgs, 'id' | 'kind'>>;
  archiveExam?: Resolver<ResolversTypes['Exam'], ParentType, ContextType, RequireFields<MutationArchiveExamArgs, 'id'>>;
  archiveFullTest?: Resolver<ResolversTypes['FullTest'], ParentType, ContextType, RequireFields<MutationArchiveFullTestArgs, 'id'>>;
  archiveTutorConversation?: Resolver<ResolversTypes['TutorConversationSummary'], ParentType, ContextType, RequireFields<MutationArchiveTutorConversationArgs, 'id'>>;
  assignAssessment?: Resolver<ResolversTypes['AssessmentAssignment'], ParentType, ContextType, RequireFields<MutationAssignAssessmentArgs, 'id' | 'note' | 'version'>>;
  attachLevelCheckExamAttempt?: Resolver<ResolversTypes['LevelCheck'], ParentType, ContextType, RequireFields<MutationAttachLevelCheckExamAttemptArgs, 'attemptId' | 'id'>>;
  attachLevelCheckSpeakingAttempt?: Resolver<ResolversTypes['LevelCheck'], ParentType, ContextType, RequireFields<MutationAttachLevelCheckSpeakingAttemptArgs, 'attemptId' | 'id'>>;
  blockUser?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationBlockUserArgs, 'userId'>>;
  branchTutorConversation?: Resolver<ResolversTypes['TutorConversation'], ParentType, ContextType, RequireFields<MutationBranchTutorConversationArgs, 'clientMessageId' | 'conversationId' | 'message' | 'messageId'>>;
  cancelTutorReply?: Resolver<ResolversTypes['TutorMessage'], ParentType, ContextType, RequireFields<MutationCancelTutorReplyArgs, 'conversationId' | 'messageId'>>;
  chatSocketTicket?: Resolver<ResolversTypes['ChatSocketTicket'], ParentType, ContextType>;
  chooseAvatar?: Resolver<ResolversTypes['Me'], ParentType, ContextType, RequireFields<MutationChooseAvatarArgs, 'preset'>>;
  clearTutorMemory?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationClearTutorMemoryArgs, 'conversationId'>>;
  completeMyTour?: Resolver<ResolversTypes['UserTourStatus'], ParentType, ContextType>;
  completeOnboarding?: Resolver<ResolversTypes['OnboardingState'], ParentType, ContextType>;
  createAssessmentTask?: Resolver<ResolversTypes['AssessmentTask'], ParentType, ContextType, RequireFields<MutationCreateAssessmentTaskArgs, 'input'>>;
  createBlogComment?: Resolver<ResolversTypes['BlogComment'], ParentType, ContextType, RequireFields<MutationCreateBlogCommentArgs, 'body' | 'postId'>>;
  createBlogPost?: Resolver<ResolversTypes['BlogPost'], ParentType, ContextType, RequireFields<MutationCreateBlogPostArgs, 'input'>>;
  createMyFlashcardSet?: Resolver<ResolversTypes['PersonalFlashcardSet'], ParentType, ContextType, RequireFields<MutationCreateMyFlashcardSetArgs, 'input'>>;
  createRoadmap?: Resolver<ResolversTypes['Roadmap'], ParentType, ContextType>;
  createSupportTicket?: Resolver<ResolversTypes['SupportTicket'], ParentType, ContextType, RequireFields<MutationCreateSupportTicketArgs, 'input'>>;
  createTutorResource?: Resolver<ResolversTypes['TutorResource'], ParentType, ContextType, RequireFields<MutationCreateTutorResourceArgs, 'input'>>;
  deleteBlogComment?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationDeleteBlogCommentArgs, 'id'>>;
  deleteBlogPost?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationDeleteBlogPostArgs, 'id'>>;
  deleteMyFlashcard?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationDeleteMyFlashcardArgs, 'cardId' | 'setId'>>;
  deleteMyFlashcardSet?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationDeleteMyFlashcardSetArgs, 'id'>>;
  editAssessmentTask?: Resolver<ResolversTypes['AssessmentTask'], ParentType, ContextType, RequireFields<MutationEditAssessmentTaskArgs, 'id' | 'input' | 'version'>>;
  gradeAssessment?: Resolver<ResolversTypes['AssessmentAttempt'], ParentType, ContextType, RequireFields<MutationGradeAssessmentArgs, 'id' | 'note' | 'report' | 'version'>>;
  handleSupportTicket?: Resolver<ResolversTypes['SupportTicket'], ParentType, ContextType, RequireFields<MutationHandleSupportTicketArgs, 'id' | 'input'>>;
  heartbeatExamAttempt?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationHeartbeatExamAttemptArgs, 'attemptId'>>;
  likeBlogPost?: Resolver<ResolversTypes['BlogLikeState'], ParentType, ContextType, RequireFields<MutationLikeBlogPostArgs, 'id'>>;
  markChatRead?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationMarkChatReadArgs, 'conversationId' | 'upToSeq'>>;
  openChat?: Resolver<ResolversTypes['ChatConversation'], ParentType, ContextType, RequireFields<MutationOpenChatArgs, 'friendId'>>;
  publishContent?: Resolver<ResolversTypes['ContentReview'], ParentType, ContextType, RequireFields<MutationPublishContentArgs, 'id' | 'kind'>>;
  publishExam?: Resolver<ResolversTypes['Exam'], ParentType, ContextType, RequireFields<MutationPublishExamArgs, 'id'>>;
  rateFlashcard?: Resolver<ResolversTypes['FlashcardReview'], ParentType, ContextType, RequireFields<MutationRateFlashcardArgs, 'flashcardId' | 'rating' | 'timeSpentSeconds'>>;
  readAssessmentResult?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationReadAssessmentResultArgs, 'id' | 'version'>>;
  recallChatMessage?: Resolver<ResolversTypes['ChatMessage'], ParentType, ContextType, RequireFields<MutationRecallChatMessageArgs, 'messageId'>>;
  recordMilestoneSitting?: Resolver<ResolversTypes['Roadmap'], ParentType, ContextType, RequireFields<MutationRecordMilestoneSittingArgs, 'examAttemptId' | 'milestoneId'>>;
  regenerateTutorReply?: Resolver<ResolversTypes['TutorConversation'], ParentType, ContextType, RequireFields<MutationRegenerateTutorReplyArgs, 'clientMessageId' | 'conversationId' | 'messageId'>>;
  rejectContent?: Resolver<ResolversTypes['ContentReview'], ParentType, ContextType, RequireFields<MutationRejectContentArgs, 'id' | 'kind' | 'note'>>;
  rejectExam?: Resolver<ResolversTypes['Exam'], ParentType, ContextType, RequireFields<MutationRejectExamArgs, 'id' | 'note'>>;
  rejectFullTest?: Resolver<ResolversTypes['FullTest'], ParentType, ContextType, RequireFields<MutationRejectFullTestArgs, 'id' | 'note'>>;
  removeAssessmentTaskImage?: Resolver<ResolversTypes['AssessmentTask'], ParentType, ContextType, RequireFields<MutationRemoveAssessmentTaskImageArgs, 'id'>>;
  renameTutorConversation?: Resolver<ResolversTypes['TutorConversationSummary'], ParentType, ContextType, RequireFields<MutationRenameTutorConversationArgs, 'id' | 'title'>>;
  reportBlogComment?: Resolver<ResolversTypes['BlogReport'], ParentType, ContextType, RequireFields<MutationReportBlogCommentArgs, 'id' | 'reason'>>;
  reportBlogPost?: Resolver<ResolversTypes['BlogReport'], ParentType, ContextType, RequireFields<MutationReportBlogPostArgs, 'id' | 'reason'>>;
  reportTutorMessage?: Resolver<ResolversTypes['TutorMessage'], ParentType, ContextType, RequireFields<MutationReportTutorMessageArgs, 'conversationId' | 'messageId'>>;
  requestAssessmentReview?: Resolver<ResolversTypes['AssessmentAttempt'], ParentType, ContextType, RequireFields<MutationRequestAssessmentReviewArgs, 'id'>>;
  requestGeneration?: Resolver<ResolversTypes['GenerationRequest'], ParentType, ContextType, RequireFields<MutationRequestGenerationArgs, 'kind'>>;
  restoreContent?: Resolver<ResolversTypes['ContentReview'], ParentType, ContextType, RequireFields<MutationRestoreContentArgs, 'id' | 'kind'>>;
  restoreExam?: Resolver<ResolversTypes['Exam'], ParentType, ContextType, RequireFields<MutationRestoreExamArgs, 'id'>>;
  restoreTutorConversation?: Resolver<ResolversTypes['TutorConversationSummary'], ParentType, ContextType, RequireFields<MutationRestoreTutorConversationArgs, 'id'>>;
  resumeGeneration?: Resolver<ResolversTypes['GenerationRequest'], ParentType, ContextType, RequireFields<MutationResumeGenerationArgs, 'id'>>;
  retryAssessment?: Resolver<ResolversTypes['AssessmentAttempt'], ParentType, ContextType, RequireFields<MutationRetryAssessmentArgs, 'id'>>;
  retryTutorReply?: Resolver<ResolversTypes['TutorConversation'], ParentType, ContextType, RequireFields<MutationRetryTutorReplyArgs, 'clientMessageId' | 'conversationId' | 'messageId'>>;
  reviewTutorReport?: Resolver<ResolversTypes['TutorReport'], ParentType, ContextType, RequireFields<MutationReviewTutorReportArgs, 'id' | 'input'>>;
  reviewTutorResource?: Resolver<ResolversTypes['TutorResource'], ParentType, ContextType, RequireFields<MutationReviewTutorResourceArgs, 'id' | 'input'>>;
  saveAssessmentDraft?: Resolver<ResolversTypes['AssessmentAttempt'], ParentType, ContextType, RequireFields<MutationSaveAssessmentDraftArgs, 'answerText' | 'id' | 'version'>>;
  saveBlogPost?: Resolver<ResolversTypes['BlogSaveState'], ParentType, ContextType, RequireFields<MutationSaveBlogPostArgs, 'id'>>;
  saveExamDraft?: Resolver<ResolversTypes['ExamDraft'], ParentType, ContextType, RequireFields<MutationSaveExamDraftArgs, 'answers' | 'attemptId' | 'version'>>;
  saveFullTest?: Resolver<ResolversTypes['FullTest'], ParentType, ContextType, RequireFields<MutationSaveFullTestArgs, 'input'>>;
  selectLearningPurposes?: Resolver<ResolversTypes['OnboardingState'], ParentType, ContextType, RequireFields<MutationSelectLearningPurposesArgs, 'purposeIds'>>;
  selectTargetSkills?: Resolver<ResolversTypes['OnboardingState'], ParentType, ContextType, RequireFields<MutationSelectTargetSkillsArgs, 'skills'>>;
  selectTutorReply?: Resolver<ResolversTypes['TutorConversation'], ParentType, ContextType, RequireFields<MutationSelectTutorReplyArgs, 'clientMessageId' | 'conversationId' | 'messageId' | 'revision'>>;
  sendChatMessage?: Resolver<ResolversTypes['ChatMessage'], ParentType, ContextType, RequireFields<MutationSendChatMessageArgs, 'clientId' | 'conversationId'>>;
  sendFriendRequest?: Resolver<ResolversTypes['FriendRequestOutcome'], ParentType, ContextType, RequireFields<MutationSendFriendRequestArgs, 'addresseeId'>>;
  sendTutorMessage?: Resolver<ResolversTypes['TutorConversation'], ParentType, ContextType, RequireFields<MutationSendTutorMessageArgs, 'message'>>;
  setCertificateTarget?: Resolver<ResolversTypes['OnboardingState'], ParentType, ContextType, RequireFields<MutationSetCertificateTargetArgs, 'certificateType'>>;
  setCurrentLevel?: Resolver<ResolversTypes['OnboardingState'], ParentType, ContextType, RequireFields<MutationSetCurrentLevelArgs, 'level'>>;
  setLearningGoal?: Resolver<ResolversTypes['OnboardingState'], ParentType, ContextType, RequireFields<MutationSetLearningGoalArgs, 'input'>>;
  setLevelCheckWeight?: Resolver<ResolversTypes['LevelCheckWeights'], ParentType, ContextType, RequireFields<MutationSetLevelCheckWeightArgs, 'input'>>;
  skipLevelCheckSpeaking?: Resolver<ResolversTypes['LevelCheck'], ParentType, ContextType, RequireFields<MutationSkipLevelCheckSpeakingArgs, 'id'>>;
  startAssessment?: Resolver<ResolversTypes['AssessmentUpload'], ParentType, ContextType, RequireFields<MutationStartAssessmentArgs, 'clientKey' | 'taskId'>>;
  startBlogImageUpload?: Resolver<ResolversTypes['BlogImageUpload'], ParentType, ContextType, RequireFields<MutationStartBlogImageUploadArgs, 'contentLength' | 'contentType'>>;
  startChatImageUpload?: Resolver<ResolversTypes['ChatImageUpload'], ParentType, ContextType, RequireFields<MutationStartChatImageUploadArgs, 'contentLength' | 'contentType' | 'conversationId'>>;
  startExamAttempt?: Resolver<ResolversTypes['ExamAttempt'], ParentType, ContextType, RequireFields<MutationStartExamAttemptArgs, 'examId'>>;
  startFullTest?: Resolver<ResolversTypes['FullTestSitting'], ParentType, ContextType, RequireFields<MutationStartFullTestArgs, 'fullTestId'>>;
  startFullTestAssessment?: Resolver<ResolversTypes['FullTestPartStart'], ParentType, ContextType, RequireFields<MutationStartFullTestAssessmentArgs, 'sittingId' | 'slot' | 'taskId'>>;
  startFullTestPaper?: Resolver<ResolversTypes['ExamAttempt'], ParentType, ContextType, RequireFields<MutationStartFullTestPaperArgs, 'sittingId'>>;
  startLevelCheck?: Resolver<ResolversTypes['LevelCheck'], ParentType, ContextType, RequireFields<MutationStartLevelCheckArgs, 'purpose'>>;
  startQuizAttempt?: Resolver<ResolversTypes['QuizAttempt'], ParentType, ContextType, RequireFields<MutationStartQuizAttemptArgs, 'quizId'>>;
  startSpeakingAttempt?: Resolver<ResolversTypes['SpeakingUploadTicket'], ParentType, ContextType, RequireFields<MutationStartSpeakingAttemptArgs, 'contentLength' | 'contentType' | 'promptId'>>;
  startSupportImageUpload?: Resolver<ResolversTypes['SupportImageUpload'], ParentType, ContextType, RequireFields<MutationStartSupportImageUploadArgs, 'contentLength' | 'contentType'>>;
  submitAssessment?: Resolver<ResolversTypes['AssessmentAttempt'], ParentType, ContextType, RequireFields<MutationSubmitAssessmentArgs, 'id'>>;
  submitContentForReview?: Resolver<ResolversTypes['ContentReview'], ParentType, ContextType, RequireFields<MutationSubmitContentForReviewArgs, 'id' | 'kind'>>;
  submitDictation?: Resolver<ResolversTypes['DictationSubmission'], ParentType, ContextType, RequireFields<MutationSubmitDictationArgs, 'response' | 'sentenceId'>>;
  submitExamAttempt?: Resolver<ResolversTypes['ExamAttempt'], ParentType, ContextType, RequireFields<MutationSubmitExamAttemptArgs, 'answers' | 'attemptId'>>;
  submitExamForReview?: Resolver<ResolversTypes['Exam'], ParentType, ContextType, RequireFields<MutationSubmitExamForReviewArgs, 'id'>>;
  submitFullTestForReview?: Resolver<ResolversTypes['FullTest'], ParentType, ContextType, RequireFields<MutationSubmitFullTestForReviewArgs, 'id'>>;
  submitQuizAttempt?: Resolver<ResolversTypes['QuizAttempt'], ParentType, ContextType, RequireFields<MutationSubmitQuizAttemptArgs, 'answers' | 'attemptId'>>;
  submitSpeakingAttempt?: Resolver<ResolversTypes['SpeakingAttempt'], ParentType, ContextType, RequireFields<MutationSubmitSpeakingAttemptArgs, 'attemptId'>>;
  submitTranslation?: Resolver<ResolversTypes['TranslationAttempt'], ParentType, ContextType, RequireFields<MutationSubmitTranslationArgs, 'itemId' | 'response'>>;
  summarizeTutorConversation?: Resolver<ResolversTypes['TutorConversation'], ParentType, ContextType, RequireFields<MutationSummarizeTutorConversationArgs, 'clientMessageId' | 'conversationId'>>;
  transitionAssessmentTask?: Resolver<ResolversTypes['AssessmentTask'], ParentType, ContextType, RequireFields<MutationTransitionAssessmentTaskArgs, 'action' | 'id'>>;
  unblockUser?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationUnblockUserArgs, 'userId'>>;
  unfriend?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationUnfriendArgs, 'userId'>>;
  unlikeBlogPost?: Resolver<ResolversTypes['BlogLikeState'], ParentType, ContextType, RequireFields<MutationUnlikeBlogPostArgs, 'id'>>;
  unsaveBlogPost?: Resolver<ResolversTypes['BlogSaveState'], ParentType, ContextType, RequireFields<MutationUnsaveBlogPostArgs, 'id'>>;
  updateBlogComment?: Resolver<ResolversTypes['BlogComment'], ParentType, ContextType, RequireFields<MutationUpdateBlogCommentArgs, 'body' | 'id'>>;
  updateBlogPost?: Resolver<ResolversTypes['BlogPost'], ParentType, ContextType, RequireFields<MutationUpdateBlogPostArgs, 'id' | 'input' | 'version'>>;
  updateMyFlashcard?: Resolver<ResolversTypes['PersonalFlashcard'], ParentType, ContextType, RequireFields<MutationUpdateMyFlashcardArgs, 'cardId' | 'input' | 'setId'>>;
  updateMyFlashcardSet?: Resolver<ResolversTypes['PersonalFlashcardSet'], ParentType, ContextType, RequireFields<MutationUpdateMyFlashcardSetArgs, 'id' | 'input'>>;
  updateProfile?: Resolver<ResolversTypes['Me'], ParentType, ContextType, RequireFields<MutationUpdateProfileArgs, 'input'>>;
  updateTutorPolicy?: Resolver<ResolversTypes['TutorPolicy'], ParentType, ContextType, RequireFields<MutationUpdateTutorPolicyArgs, 'input'>>;
  updateTutorResource?: Resolver<ResolversTypes['TutorResource'], ParentType, ContextType, RequireFields<MutationUpdateTutorResourceArgs, 'id' | 'input'>>;
  withdrawFriendRequest?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationWithdrawFriendRequestArgs, 'requestId'>>;
}>;

export type OnboardingStateResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['OnboardingState'] = ResolversParentTypes['OnboardingState']> = ResolversObject<{
  certificateLearner?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  currentLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  dailyStudyMinutes?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  learningPurposeIds?: Resolver<Array<ResolversTypes['Int']>, ParentType, ContextType>;
  placementAttemptId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  step?: Resolver<ResolversTypes['OnboardingStep'], ParentType, ContextType>;
  targetCertificateType?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  targetDate?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  targetScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  targetSkills?: Resolver<Array<ResolversTypes['LearningSkill']>, ParentType, ContextType>;
}>;

export type OverviewContentCountsResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['OverviewContentCounts'] = ResolversParentTypes['OverviewContentCounts']> = ResolversObject<{
  drafts?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes['OverviewContentKind'], ParentType, ContextType>;
  pendingReview?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  published?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type PersonalFlashcardResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['PersonalFlashcard'] = ResolversParentTypes['PersonalFlashcard']> = ResolversObject<{
  definitionEn?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  definitionVi?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  exampleSentence?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  exampleTranslationVi?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  ipaUs?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  lemma?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  mnemonicTipVi?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  partOfSpeech?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type PersonalFlashcardSetResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['PersonalFlashcardSet'] = ResolversParentTypes['PersonalFlashcardSet']> = ResolversObject<{
  cards?: Resolver<Array<ResolversTypes['PersonalFlashcard']>, ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  sharedWith?: Resolver<Array<ResolversTypes['FlashcardPerson']>, ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  topic?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  visibility?: Resolver<ResolversTypes['FlashcardSetVisibility'], ParentType, ContextType>;
}>;

export type PublicProfileResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['PublicProfile'] = ResolversParentTypes['PublicProfile']> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  bannerUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  joinedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  staff?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type QueryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  activeExamAttempt?: Resolver<Maybe<ResolversTypes['ExamAttempt']>, ParentType, ContextType, RequireFields<QueryActiveExamAttemptArgs, 'examId' | 'mode'>>;
  adminBlogActions?: Resolver<ResolversTypes['BlogModerationActionPage'], ParentType, ContextType, Partial<QueryAdminBlogActionsArgs>>;
  adminBlogQueue?: Resolver<ResolversTypes['BlogModerationQueuePage'], ParentType, ContextType, Partial<QueryAdminBlogQueueArgs>>;
  adminBlogTarget?: Resolver<ResolversTypes['BlogModerationTarget'], ParentType, ContextType, RequireFields<QueryAdminBlogTargetArgs, 'id' | 'type'>>;
  adminContent?: Resolver<ResolversTypes['ContentReviewPage'], ParentType, ContextType, RequireFields<QueryAdminContentArgs, 'kind' | 'page' | 'size'>>;
  adminExams?: Resolver<ResolversTypes['ExamPage'], ParentType, ContextType, RequireFields<QueryAdminExamsArgs, 'page' | 'size'>>;
  adminFullTest?: Resolver<ResolversTypes['FullTest'], ParentType, ContextType, RequireFields<QueryAdminFullTestArgs, 'id'>>;
  adminFullTests?: Resolver<Array<ResolversTypes['FullTest']>, ParentType, ContextType>;
  adminOverview?: Resolver<ResolversTypes['AdminOverview'], ParentType, ContextType>;
  adminSupportTickets?: Resolver<ResolversTypes['SupportTicketPage'], ParentType, ContextType, Partial<QueryAdminSupportTicketsArgs>>;
  assessmentAssignment?: Resolver<ResolversTypes['AssessmentAssignment'], ParentType, ContextType, RequireFields<QueryAssessmentAssignmentArgs, 'id'>>;
  assessmentAttempt?: Resolver<ResolversTypes['AssessmentAttempt'], ParentType, ContextType, RequireFields<QueryAssessmentAttemptArgs, 'id'>>;
  assessmentCapabilities?: Resolver<ResolversTypes['AssessmentCapabilities'], ParentType, ContextType>;
  assessmentHistory?: Resolver<ResolversTypes['AssessmentAttemptPage'], ParentType, ContextType, Partial<QueryAssessmentHistoryArgs>>;
  assessmentNotifications?: Resolver<ResolversTypes['AssessmentNotificationPage'], ParentType, ContextType, Partial<QueryAssessmentNotificationsArgs>>;
  assessmentReviewers?: Resolver<Array<ResolversTypes['AssessmentReviewer']>, ParentType, ContextType>;
  assessmentReviews?: Resolver<Array<ResolversTypes['AssessmentReview']>, ParentType, ContextType, RequireFields<QueryAssessmentReviewsArgs, 'id'>>;
  assessmentSubmission?: Resolver<ResolversTypes['AssessmentAttempt'], ParentType, ContextType, RequireFields<QueryAssessmentSubmissionArgs, 'id'>>;
  assessmentSubmissions?: Resolver<ResolversTypes['AssessmentSubmissionPage'], ParentType, ContextType, Partial<QueryAssessmentSubmissionsArgs>>;
  assessmentTask?: Resolver<ResolversTypes['AssessmentTask'], ParentType, ContextType, RequireFields<QueryAssessmentTaskArgs, 'id'>>;
  assessmentTasks?: Resolver<ResolversTypes['AssessmentTaskPage'], ParentType, ContextType, Partial<QueryAssessmentTasksArgs>>;
  assessmentWorkload?: Resolver<ResolversTypes['AssessmentWorkload'], ParentType, ContextType>;
  attemptPaper?: Resolver<ResolversTypes['ExamPaper'], ParentType, ContextType, RequireFields<QueryAttemptPaperArgs, 'attemptId'>>;
  authoringAssessmentTask?: Resolver<ResolversTypes['AssessmentTask'], ParentType, ContextType, RequireFields<QueryAuthoringAssessmentTaskArgs, 'id'>>;
  authoringAssessmentTasks?: Resolver<ResolversTypes['AssessmentTaskPage'], ParentType, ContextType, Partial<QueryAuthoringAssessmentTasksArgs>>;
  avatarPresets?: Resolver<Array<ResolversTypes['AvatarPreset']>, ParentType, ContextType>;
  blockedUsers?: Resolver<ResolversTypes['BlockedUserPage'], ParentType, ContextType, Partial<QueryBlockedUsersArgs>>;
  blogComments?: Resolver<ResolversTypes['BlogCommentPage'], ParentType, ContextType, RequireFields<QueryBlogCommentsArgs, 'postId'>>;
  blogPost?: Resolver<ResolversTypes['BlogPost'], ParentType, ContextType, RequireFields<QueryBlogPostArgs, 'id'>>;
  blogPosts?: Resolver<ResolversTypes['BlogPostPage'], ParentType, ContextType, Partial<QueryBlogPostsArgs>>;
  blogRecommendations?: Resolver<Array<ResolversTypes['BlogRecommendation']>, ParentType, ContextType, Partial<QueryBlogRecommendationsArgs>>;
  blogTagCatalogue?: Resolver<ResolversTypes['BlogTagCatalogue'], ParentType, ContextType>;
  chatConversation?: Resolver<ResolversTypes['ChatConversation'], ParentType, ContextType, RequireFields<QueryChatConversationArgs, 'id'>>;
  chatConversations?: Resolver<ResolversTypes['ChatConversationPage'], ParentType, ContextType, Partial<QueryChatConversationsArgs>>;
  chatMessages?: Resolver<Array<ResolversTypes['ChatMessage']>, ParentType, ContextType, RequireFields<QueryChatMessagesArgs, 'conversationId'>>;
  chatUnreadCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  dailyPath?: Resolver<ResolversTypes['DailyPath'], ParentType, ContextType>;
  dictationCatalogue?: Resolver<ResolversTypes['DictationCatalogue'], ParentType, ContextType, RequireFields<QueryDictationCatalogueArgs, 'order' | 'page' | 'size'>>;
  dictationLesson?: Resolver<ResolversTypes['DictationLessonDetail'], ParentType, ContextType, RequireFields<QueryDictationLessonArgs, 'id'>>;
  dictationLessons?: Resolver<ResolversTypes['DictationLessonPage'], ParentType, ContextType, RequireFields<QueryDictationLessonsArgs, 'page' | 'size'>>;
  dictationMistakes?: Resolver<Array<ResolversTypes['MistakeSentence']>, ParentType, ContextType>;
  dictationStats?: Resolver<ResolversTypes['DictationStats'], ParentType, ContextType, RequireFields<QueryDictationStatsArgs, 'periodDays'>>;
  exam?: Resolver<Maybe<ResolversTypes['LearnerExamItem']>, ParentType, ContextType, RequireFields<QueryExamArgs, 'id'>>;
  examAttempt?: Resolver<ResolversTypes['ExamAttempt'], ParentType, ContextType, RequireFields<QueryExamAttemptArgs, 'id'>>;
  examAttempts?: Resolver<ResolversTypes['ExamAttemptPage'], ParentType, ContextType, RequireFields<QueryExamAttemptsArgs, 'page' | 'size'>>;
  examDraft?: Resolver<ResolversTypes['ExamDraft'], ParentType, ContextType, RequireFields<QueryExamDraftArgs, 'attemptId'>>;
  examOutline?: Resolver<ResolversTypes['ExamOutline'], ParentType, ContextType, RequireFields<QueryExamOutlineArgs, 'examId'>>;
  exams?: Resolver<ResolversTypes['LearnerExamPage'], ParentType, ContextType, RequireFields<QueryExamsArgs, 'page' | 'size' | 'sortBy'>>;
  flashcardCatalogueInfo?: Resolver<ResolversTypes['FlashcardCatalogueInfo'], ParentType, ContextType>;
  flashcardSet?: Resolver<ResolversTypes['FlashcardSetDetail'], ParentType, ContextType, RequireFields<QueryFlashcardSetArgs, 'id' | 'page' | 'size'>>;
  flashcardSetSummary?: Resolver<ResolversTypes['FlashcardSet'], ParentType, ContextType, RequireFields<QueryFlashcardSetSummaryArgs, 'id'>>;
  flashcardSets?: Resolver<ResolversTypes['FlashcardSetPage'], ParentType, ContextType, RequireFields<QueryFlashcardSetsArgs, 'page' | 'scope' | 'size' | 'sortBy'>>;
  flashcardStats?: Resolver<ResolversTypes['FlashcardStats'], ParentType, ContextType, RequireFields<QueryFlashcardStatsArgs, 'periodDays'>>;
  flashcardStudyQueue?: Resolver<Array<ResolversTypes['Flashcard']>, ParentType, ContextType, RequireFields<QueryFlashcardStudyQueueArgs, 'limit' | 'setId'>>;
  friends?: Resolver<ResolversTypes['FriendPage'], ParentType, ContextType, Partial<QueryFriendsArgs>>;
  fullTestSitting?: Resolver<ResolversTypes['FullTestSitting'], ParentType, ContextType, RequireFields<QueryFullTestSittingArgs, 'id'>>;
  fullTests?: Resolver<Array<ResolversTypes['FullTest']>, ParentType, ContextType>;
  generationAllowance?: Resolver<ResolversTypes['GenerationAllowance'], ParentType, ContextType>;
  generationRequest?: Resolver<ResolversTypes['GenerationRequest'], ParentType, ContextType, RequireFields<QueryGenerationRequestArgs, 'id'>>;
  generationRequests?: Resolver<ResolversTypes['GenerationRequestPage'], ParentType, ContextType, RequireFields<QueryGenerationRequestsArgs, 'page' | 'size'>>;
  health?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  incomingFriendRequestCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  incomingFriendRequests?: Resolver<ResolversTypes['FriendRequestPage'], ParentType, ContextType, Partial<QueryIncomingFriendRequestsArgs>>;
  latestLevelCheck?: Resolver<Maybe<ResolversTypes['LevelCheck']>, ParentType, ContextType>;
  learningPurposes?: Resolver<Array<ResolversTypes['LearningPurpose']>, ParentType, ContextType>;
  levelCheck?: Resolver<ResolversTypes['LevelCheck'], ParentType, ContextType, RequireFields<QueryLevelCheckArgs, 'id'>>;
  levelCheckWeights?: Resolver<ResolversTypes['LevelCheckWeights'], ParentType, ContextType>;
  me?: Resolver<ResolversTypes['Me'], ParentType, ContextType>;
  myFlashcardSet?: Resolver<ResolversTypes['PersonalFlashcardSet'], ParentType, ContextType, RequireFields<QueryMyFlashcardSetArgs, 'id'>>;
  myFullTestSittings?: Resolver<Array<ResolversTypes['FullTestSitting']>, ParentType, ContextType, Partial<QueryMyFullTestSittingsArgs>>;
  mySupportTickets?: Resolver<ResolversTypes['SupportTicketPage'], ParentType, ContextType, Partial<QueryMySupportTicketsArgs>>;
  myTourStatus?: Resolver<ResolversTypes['UserTourStatus'], ParentType, ContextType>;
  outgoingFriendRequests?: Resolver<ResolversTypes['FriendRequestPage'], ParentType, ContextType, Partial<QueryOutgoingFriendRequestsArgs>>;
  placementExam?: Resolver<ResolversTypes['LearnerExamItem'], ParentType, ContextType>;
  quizAttempt?: Resolver<ResolversTypes['QuizAttempt'], ParentType, ContextType, RequireFields<QueryQuizAttemptArgs, 'id'>>;
  quizAttemptHistory?: Resolver<ResolversTypes['QuizAttemptHistoryPage'], ParentType, ContextType, RequireFields<QueryQuizAttemptHistoryArgs, 'page' | 'quizId' | 'size'>>;
  quizPaper?: Resolver<ResolversTypes['QuizPaper'], ParentType, ContextType, RequireFields<QueryQuizPaperArgs, 'attemptId'>>;
  quizSummary?: Resolver<ResolversTypes['Quiz'], ParentType, ContextType, RequireFields<QueryQuizSummaryArgs, 'id'>>;
  quizzes?: Resolver<ResolversTypes['QuizPage'], ParentType, ContextType, RequireFields<QueryQuizzesArgs, 'page' | 'size'>>;
  relationship?: Resolver<ResolversTypes['Relationship'], ParentType, ContextType, RequireFields<QueryRelationshipArgs, 'userId'>>;
  roadmap?: Resolver<Maybe<ResolversTypes['Roadmap']>, ParentType, ContextType>;
  savedBlogPosts?: Resolver<ResolversTypes['BlogPostPage'], ParentType, ContextType, Partial<QuerySavedBlogPostsArgs>>;
  searchLearners?: Resolver<ResolversTypes['LearnerSearchPage'], ParentType, ContextType, RequireFields<QuerySearchLearnersArgs, 'q'>>;
  speakingAttempt?: Resolver<ResolversTypes['SpeakingAttempt'], ParentType, ContextType, RequireFields<QuerySpeakingAttemptArgs, 'id'>>;
  speakingAttempts?: Resolver<Array<ResolversTypes['SpeakingAttempt']>, ParentType, ContextType, RequireFields<QuerySpeakingAttemptsArgs, 'promptId'>>;
  speakingPrompt?: Resolver<ResolversTypes['SpeakingPrompt'], ParentType, ContextType, RequireFields<QuerySpeakingPromptArgs, 'id'>>;
  speakingPrompts?: Resolver<ResolversTypes['SpeakingPromptPage'], ParentType, ContextType, RequireFields<QuerySpeakingPromptsArgs, 'page' | 'size'>>;
  translationAttempt?: Resolver<ResolversTypes['TranslationAttempt'], ParentType, ContextType, RequireFields<QueryTranslationAttemptArgs, 'id'>>;
  translationAttempts?: Resolver<ResolversTypes['TranslationAttemptPage'], ParentType, ContextType, RequireFields<QueryTranslationAttemptsArgs, 'page' | 'size'>>;
  translationSet?: Resolver<ResolversTypes['TranslationSetDetail'], ParentType, ContextType, RequireFields<QueryTranslationSetArgs, 'id'>>;
  translationSets?: Resolver<ResolversTypes['TranslationSetPage'], ParentType, ContextType, RequireFields<QueryTranslationSetsArgs, 'page' | 'size'>>;
  tutorConversation?: Resolver<ResolversTypes['TutorConversation'], ParentType, ContextType, RequireFields<QueryTutorConversationArgs, 'id'>>;
  tutorHistory?: Resolver<ResolversTypes['TutorHistoryPage'], ParentType, ContextType, RequireFields<QueryTutorHistoryArgs, 'archived' | 'page' | 'search' | 'size'>>;
  tutorMemory?: Resolver<ResolversTypes['TutorMemory'], ParentType, ContextType, RequireFields<QueryTutorMemoryArgs, 'conversationId'>>;
  tutorMessages?: Resolver<ResolversTypes['TutorMessagePage'], ParentType, ContextType, RequireFields<QueryTutorMessagesArgs, 'id' | 'page' | 'size'>>;
  tutorOperations?: Resolver<ResolversTypes['TutorOperations'], ParentType, ContextType>;
  tutorPolicy?: Resolver<ResolversTypes['TutorPolicy'], ParentType, ContextType>;
  tutorReceipt?: Resolver<ResolversTypes['TutorConversation'], ParentType, ContextType, RequireFields<QueryTutorReceiptArgs, 'clientMessageId'>>;
  tutorReply?: Resolver<ResolversTypes['TutorMessage'], ParentType, ContextType, RequireFields<QueryTutorReplyArgs, 'conversationId' | 'messageId'>>;
  tutorReplyHistory?: Resolver<ResolversTypes['TutorReplyHistory'], ParentType, ContextType, RequireFields<QueryTutorReplyHistoryArgs, 'conversationId' | 'messageId'>>;
  tutorReport?: Resolver<ResolversTypes['TutorReport'], ParentType, ContextType, RequireFields<QueryTutorReportArgs, 'id'>>;
  tutorReports?: Resolver<ResolversTypes['TutorReportPage'], ParentType, ContextType, RequireFields<QueryTutorReportsArgs, 'page' | 'status'>>;
  tutorResource?: Resolver<ResolversTypes['TutorResource'], ParentType, ContextType, RequireFields<QueryTutorResourceArgs, 'id'>>;
  tutorResources?: Resolver<ResolversTypes['TutorResourcePage'], ParentType, ContextType, RequireFields<QueryTutorResourcesArgs, 'page' | 'status'>>;
  tutorStaffMembers?: Resolver<Array<ResolversTypes['TutorStaffMember']>, ParentType, ContextType>;
  tutorUsage?: Resolver<ResolversTypes['TutorUsage'], ParentType, ContextType>;
  userWall?: Resolver<ResolversTypes['UserWall'], ParentType, ContextType, RequireFields<QueryUserWallArgs, 'userId'>>;
}>;

export type QuestionOptionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuestionOption'] = ResolversParentTypes['QuestionOption']> = ResolversObject<{
  content?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type QuestionSetOptionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuestionSetOption'] = ResolversParentTypes['QuestionSetOption']> = ResolversObject<{
  content?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  label?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type QuizResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Quiz'] = ResolversParentTypes['Quiz']> = ResolversObject<{
  attemptCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  bestScorePercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  category?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  passingScorePercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  questionCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  timeLimitSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type QuizAttemptResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuizAttempt'] = ResolversParentTypes['QuizAttempt']> = ResolversObject<{
  correctAnswerCount?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  expiresAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  maxScore?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  passed?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  questionCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  quizId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  quizTitle?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  resumed?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  reviews?: Resolver<Array<ResolversTypes['QuizQuestionReview']>, ParentType, ContextType>;
  score?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  scorePercentage?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  startedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['QuizAttemptStatus'], ParentType, ContextType>;
  submittedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
}>;

export type QuizAttemptHistoryItemResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuizAttemptHistoryItem'] = ResolversParentTypes['QuizAttemptHistoryItem']> = ResolversObject<{
  correctAnswerCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  passed?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  questionCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  quizId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  scorePercentage?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  startedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  submittedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
}>;

export type QuizAttemptHistoryPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuizAttemptHistoryPage'] = ResolversParentTypes['QuizAttemptHistoryPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['QuizAttemptHistoryItem']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type QuizOptionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuizOption'] = ResolversParentTypes['QuizOption']> = ResolversObject<{
  content?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  label?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type QuizPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuizPage'] = ResolversParentTypes['QuizPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['Quiz']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type QuizPaperResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuizPaper'] = ResolversParentTypes['QuizPaper']> = ResolversObject<{
  attemptId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  expiresAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  questions?: Resolver<Array<ResolversTypes['QuizPaperQuestion']>, ParentType, ContextType>;
  quizId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  timeLimitSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type QuizPaperQuestionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuizPaperQuestion'] = ResolversParentTypes['QuizPaperQuestion']> = ResolversObject<{
  afterText?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  beforeText?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  leftTexts?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  options?: Resolver<Array<ResolversTypes['QuizOption']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  originalSentence?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  points?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  prompt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  questionType?: Resolver<ResolversTypes['QuizQuestionType'], ParentType, ContextType>;
  rewriteKeyword?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  rightTexts?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  scrambledWords?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  wordBank?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type QuizQuestionReviewResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['QuizQuestionReview'] = ResolversParentTypes['QuizQuestionReview']> = ResolversObject<{
  correct?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  correctAnswerText?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  explanation?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  pointsEarned?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  pointsPossible?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  prompt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  questionId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  questionType?: Resolver<ResolversTypes['QuizQuestionType'], ParentType, ContextType>;
  userAnswerText?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type RelationshipResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Relationship'] = ResolversParentTypes['Relationship']> = ResolversObject<{
  requestId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['RelationshipStatus'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type RoadmapResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['Roadmap'] = ResolversParentTypes['Roadmap']> = ResolversObject<{
  adjusting?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  adjustments?: Resolver<Array<ResolversTypes['RoadmapAdjustment']>, ParentType, ContextType>;
  completedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  dailyMinutes?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  failureCode?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  goalType?: Resolver<ResolversTypes['RoadmapGoalType'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  pendingReason?: Resolver<Maybe<ResolversTypes['AdjustmentReason']>, ParentType, ContextType>;
  schedule?: Resolver<ResolversTypes['RoadmapSchedule'], ParentType, ContextType>;
  stages?: Resolver<Array<ResolversTypes['RoadmapStage']>, ParentType, ContextType>;
  startLevel?: Resolver<ResolversTypes['CefrLevel'], ParentType, ContextType>;
  startScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['RoadmapStatus'], ParentType, ContextType>;
  targetCertificate?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  targetDate?: Resolver<Maybe<ResolversTypes['Date']>, ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  targetScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
}>;

export type RoadmapAdjustmentResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['RoadmapAdjustment'] = ResolversParentTypes['RoadmapAdjustment']> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  reason?: Resolver<ResolversTypes['AdjustmentReason'], ParentType, ContextType>;
}>;

export type RoadmapItemResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['RoadmapItem'] = ResolversParentTypes['RoadmapItem']> = ResolversObject<{
  contentId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  done?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  estimatedMinutes?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes['RoadmapContentKind'], ParentType, ContextType>;
  percentDone?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  plannedWeek?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  required?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  skill?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  targetPercent?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type RoadmapMilestoneResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['RoadmapMilestone'] = ResolversParentTypes['RoadmapMilestone']> = ResolversObject<{
  achievedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  attemptCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  examId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  fullTestId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes['MilestoneKind'], ParentType, ContextType>;
  ready?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  requiredLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  requiredScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  resultLevel?: Resolver<Maybe<ResolversTypes['CefrLevel']>, ParentType, ContextType>;
  resultScore?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['MilestoneStatus'], ParentType, ContextType>;
}>;

export type RoadmapStageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['RoadmapStage'] = ResolversParentTypes['RoadmapStage']> = ResolversObject<{
  focusSkills?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  fromLevel?: Resolver<ResolversTypes['CefrLevel'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  items?: Resolver<Array<ResolversTypes['RoadmapItem']>, ParentType, ContextType>;
  milestone?: Resolver<Maybe<ResolversTypes['RoadmapMilestone']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  percentDone?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  plannedEnd?: Resolver<ResolversTypes['Date'], ParentType, ContextType>;
  plannedStart?: Resolver<ResolversTypes['Date'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['RoadmapStageStatus'], ParentType, ContextType>;
  summary?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  toLevel?: Resolver<ResolversTypes['CefrLevel'], ParentType, ContextType>;
}>;

export type SpeakingAttemptResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SpeakingAttempt'] = ResolversParentTypes['SpeakingAttempt']> = ResolversObject<{
  accuracyPercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  assessedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  audioUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  completenessPercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  errorCode?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  fluencyPercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  promptTitle?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  pronunciationPercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  prosodyPercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  recognizedText?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  referenceText?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  speakingPromptId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['SpeakingAttemptStatus'], ParentType, ContextType>;
  words?: Resolver<Array<ResolversTypes['SpeakingWord']>, ParentType, ContextType>;
}>;

export type SpeakingPhonemeScoreResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SpeakingPhonemeScore'] = ResolversParentTypes['SpeakingPhonemeScore']> = ResolversObject<{
  accuracy?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  phoneme?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type SpeakingPromptResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SpeakingPrompt'] = ResolversParentTypes['SpeakingPrompt']> = ResolversObject<{
  bestScorePercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  category?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  ipaTranscript?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  phonemeTarget?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  referenceText?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  tips?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  translationVi?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
}>;

export type SpeakingPromptPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SpeakingPromptPage'] = ResolversParentTypes['SpeakingPromptPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['SpeakingPrompt']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type SpeakingUploadTicketResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SpeakingUploadTicket'] = ResolversParentTypes['SpeakingUploadTicket']> = ResolversObject<{
  attemptId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  contentType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  expiresInSeconds?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  uploadUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type SpeakingWordResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SpeakingWord'] = ResolversParentTypes['SpeakingWord']> = ResolversObject<{
  accuracyPercent?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  durationMs?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  errorType?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  offsetMs?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  phonemes?: Resolver<Array<ResolversTypes['SpeakingPhonemeScore']>, ParentType, ContextType>;
  word?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type SupportImageUploadResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SupportImageUpload'] = ResolversParentTypes['SupportImageUpload']> = ResolversObject<{
  contentType?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  imageId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  uploadUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type SupportTicketResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SupportTicket'] = ResolversParentTypes['SupportTicket']> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  handledBy?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  imageUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  reporterId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  response?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['SupportTicketStatus'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type SupportTicketPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['SupportTicketPage'] = ResolversParentTypes['SupportTicketPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['SupportTicket']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TranslationAttemptResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationAttempt'] = ResolversParentTypes['TranslationAttempt']> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  errorCode?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  feedback?: Resolver<Maybe<ResolversTypes['TranslationFeedback']>, ParentType, ContextType>;
  gradedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  itemId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  notes?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  referenceEn?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  response?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  score?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  setId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  sourceVi?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['TranslationAttemptStatus'], ParentType, ContextType>;
}>;

export type TranslationAttemptPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationAttemptPage'] = ResolversParentTypes['TranslationAttemptPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['TranslationAttempt']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TranslationFeedbackResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationFeedback'] = ResolversParentTypes['TranslationFeedback']> = ResolversObject<{
  errors?: Resolver<Array<ResolversTypes['TranslationMistake']>, ParentType, ContextType>;
  improved?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  parts?: Resolver<ResolversTypes['TranslationParts'], ParentType, ContextType>;
  summary?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  verdict?: Resolver<ResolversTypes['TranslationVerdict'], ParentType, ContextType>;
}>;

export type TranslationItemResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationItem'] = ResolversParentTypes['TranslationItem']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  latestAttempt?: Resolver<Maybe<ResolversTypes['TranslationLatestAttempt']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  sourceVi?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type TranslationLatestAttemptResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationLatestAttempt'] = ResolversParentTypes['TranslationLatestAttempt']> = ResolversObject<{
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  score?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['TranslationAttemptStatus'], ParentType, ContextType>;
}>;

export type TranslationMistakeResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationMistake'] = ResolversParentTypes['TranslationMistake']> = ResolversObject<{
  correction?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  explanation?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  original?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  type?: Resolver<ResolversTypes['TranslationMistakeType'], ParentType, ContextType>;
}>;

export type TranslationPartsResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationParts'] = ResolversParentTypes['TranslationParts']> = ResolversObject<{
  grammar?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  meaning?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  naturalness?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  vocabulary?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TranslationSetResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationSet'] = ResolversParentTypes['TranslationSet']> = ResolversObject<{
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  gradedCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  itemCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  targetLevel?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  topic?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type TranslationSetDetailResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationSetDetail'] = ResolversParentTypes['TranslationSetDetail']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['TranslationItem']>, ParentType, ContextType>;
  set?: Resolver<ResolversTypes['TranslationSet'], ParentType, ContextType>;
}>;

export type TranslationSetPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TranslationSetPage'] = ResolversParentTypes['TranslationSetPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['TranslationSet']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorConversationResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorConversation'] = ResolversParentTypes['TutorConversation']> = ResolversObject<{
  conversation?: Resolver<ResolversTypes['TutorConversationSummary'], ParentType, ContextType>;
  messages?: Resolver<Array<ResolversTypes['TutorMessage']>, ParentType, ContextType>;
}>;

export type TutorConversationSummaryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorConversationSummary'] = ResolversParentTypes['TutorConversationSummary']> = ResolversObject<{
  archivedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  assessmentAttemptId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  examAttemptId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  examQuestionId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  lastMessageAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  messageCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  quizAttemptId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  quizQuestionId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  topic?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  useLearningContext?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type TutorFailureCountResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorFailureCount'] = ResolversParentTypes['TutorFailureCount']> = ResolversObject<{
  code?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  count?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorHistoryPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorHistoryPage'] = ResolversParentTypes['TutorHistoryPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['TutorConversationSummary']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorMemoryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorMemory'] = ResolversParentTypes['TutorMemory']> = ResolversObject<{
  batchSize?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  content?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  enabled?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  pendingMessageId?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  remainingMessages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  throughOrder?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorMessageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorMessage'] = ResolversParentTypes['TutorMessage']> = ResolversObject<{
  answeredAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  content?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  correction?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  errorCode?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  model?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  orderNo?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  reportStatus?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  reported?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  restartCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  revision?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  role?: Resolver<ResolversTypes['TutorMessageRole'], ParentType, ContextType>;
  sources?: Resolver<Array<ResolversTypes['TutorSource']>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes['TutorMessageStatus'], ParentType, ContextType>;
  summary?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
}>;

export type TutorMessagePageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorMessagePage'] = ResolversParentTypes['TutorMessagePage']> = ResolversObject<{
  conversation?: Resolver<ResolversTypes['TutorConversationSummary'], ParentType, ContextType>;
  messages?: Resolver<Array<ResolversTypes['TutorMessage']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalElements?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorOperationsResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorOperations'] = ResolversParentTypes['TutorOperations']> = ResolversObject<{
  completedToday?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  failedToday?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  metrics?: Resolver<Maybe<ResolversTypes['TutorQueueMetrics']>, ParentType, ContextType>;
  oldestPendingAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  pending?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  running?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  scope?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type TutorPolicyResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorPolicy'] = ResolversParentTypes['TutorPolicy']> = ResolversObject<{
  accepting?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  allowedModes?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  dailyLimit?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  environmentEnabled?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  model?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  streamingEnabled?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  version?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  voiceEnabled?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type TutorQueueMetricsResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorQueueMetrics'] = ResolversParentTypes['TutorQueueMetrics']> = ResolversObject<{
  completionP95Ms?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  failures?: Resolver<Array<ResolversTypes['TutorFailureCount']>, ParentType, ContextType>;
  knownInputTokens?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  knownOutputTokens?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  queueP95Ms?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  samples?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  unknownUsageJobs?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorReplyHistoryResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorReplyHistory'] = ResolversParentTypes['TutorReplyHistory']> = ResolversObject<{
  canSelect?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  currentRevision?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  items?: Resolver<Array<ResolversTypes['TutorReplyVersion']>, ParentType, ContextType>;
}>;

export type TutorReplyVersionResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorReplyVersion'] = ResolversParentTypes['TutorReplyVersion']> = ResolversObject<{
  content?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  correction?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  model?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  revision?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type TutorReportResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorReport'] = ResolversParentTypes['TutorReport']> = ResolversObject<{
  answer?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  assignedTo?: Resolver<Maybe<ResolversTypes['ID']>, ParentType, ContextType>;
  correction?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  learnerNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  messageId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  question?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  resolvedAt?: Resolver<Maybe<ResolversTypes['DateTime']>, ParentType, ContextType>;
  reviewerNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  revision?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
}>;

export type TutorReportPageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorReportPage'] = ResolversParentTypes['TutorReportPage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['TutorReport']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorResourceResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorResource'] = ResolversParentTypes['TutorResource']> = ResolversObject<{
  authorId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  body?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  documentId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  reviewNote?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  rowVersion?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  versionNumber?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorResourcePageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorResourcePage'] = ResolversParentTypes['TutorResourcePage']> = ResolversObject<{
  items?: Resolver<Array<ResolversTypes['TutorResource']>, ParentType, ContextType>;
  page?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  size?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  totalPages?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorSourceResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorSource'] = ResolversParentTypes['TutorSource']> = ResolversObject<{
  excerpt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  label?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  resourceId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  versionNumber?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
}>;

export type TutorStaffMemberResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorStaffMember'] = ResolversParentTypes['TutorStaffMember']> = ResolversObject<{
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type TutorUsageResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['TutorUsage'] = ResolversParentTypes['TutorUsage']> = ResolversObject<{
  allowedModes?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  enabled?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  limit?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  maxMessageLength?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  memorySupported?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  remaining?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  resetsAt?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  streaming?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  supportedContexts?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  used?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  voice?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type UserTourStatusResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['UserTourStatus'] = ResolversParentTypes['UserTourStatus']> = ResolversObject<{
  completed?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
}>;

export type UserWallResolvers<ContextType = GraphQLContext, ParentType extends ResolversParentTypes['UserWall'] = ResolversParentTypes['UserWall']> = ResolversObject<{
  available?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  friendCount?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  posts?: Resolver<Maybe<ResolversTypes['BlogPostPage']>, ParentType, ContextType, Partial<UserWallPostsArgs>>;
  profile?: Resolver<Maybe<ResolversTypes['PublicProfile']>, ParentType, ContextType>;
  relationship?: Resolver<ResolversTypes['Relationship'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
}>;

export type Resolvers<ContextType = GraphQLContext> = ResolversObject<{
  AdminOverview?: AdminOverviewResolvers<ContextType>;
  AssessmentAssignment?: AssessmentAssignmentResolvers<ContextType>;
  AssessmentAssignmentEntry?: AssessmentAssignmentEntryResolvers<ContextType>;
  AssessmentAttempt?: AssessmentAttemptResolvers<ContextType>;
  AssessmentAttemptPage?: AssessmentAttemptPageResolvers<ContextType>;
  AssessmentCapabilities?: AssessmentCapabilitiesResolvers<ContextType>;
  AssessmentNotification?: AssessmentNotificationResolvers<ContextType>;
  AssessmentNotificationPage?: AssessmentNotificationPageResolvers<ContextType>;
  AssessmentReview?: AssessmentReviewResolvers<ContextType>;
  AssessmentReviewer?: AssessmentReviewerResolvers<ContextType>;
  AssessmentSubmissionPage?: AssessmentSubmissionPageResolvers<ContextType>;
  AssessmentSubmissionSummary?: AssessmentSubmissionSummaryResolvers<ContextType>;
  AssessmentSubmissionTask?: AssessmentSubmissionTaskResolvers<ContextType>;
  AssessmentTask?: AssessmentTaskResolvers<ContextType>;
  AssessmentTaskPage?: AssessmentTaskPageResolvers<ContextType>;
  AssessmentUpload?: AssessmentUploadResolvers<ContextType>;
  AssessmentWorkload?: AssessmentWorkloadResolvers<ContextType>;
  AttemptOptionReview?: AttemptOptionReviewResolvers<ContextType>;
  AttemptPart?: AttemptPartResolvers<ContextType>;
  AttemptQuestionReview?: AttemptQuestionReviewResolvers<ContextType>;
  AttemptSectionScore?: AttemptSectionScoreResolvers<ContextType>;
  AvatarPreset?: AvatarPresetResolvers<ContextType>;
  BlockedUser?: BlockedUserResolvers<ContextType>;
  BlockedUserPage?: BlockedUserPageResolvers<ContextType>;
  BlogAuthor?: BlogAuthorResolvers<ContextType>;
  BlogComment?: BlogCommentResolvers<ContextType>;
  BlogCommentPage?: BlogCommentPageResolvers<ContextType>;
  BlogImage?: BlogImageResolvers<ContextType>;
  BlogImageUpload?: BlogImageUploadResolvers<ContextType>;
  BlogLikeState?: BlogLikeStateResolvers<ContextType>;
  BlogModerationActionPage?: BlogModerationActionPageResolvers<ContextType>;
  BlogModerationActionRecord?: BlogModerationActionRecordResolvers<ContextType>;
  BlogModerationContent?: BlogModerationContentResolvers<ContextType>;
  BlogModerationQueueItem?: BlogModerationQueueItemResolvers<ContextType>;
  BlogModerationQueuePage?: BlogModerationQueuePageResolvers<ContextType>;
  BlogModerationReport?: BlogModerationReportResolvers<ContextType>;
  BlogModerationTarget?: BlogModerationTargetResolvers<ContextType>;
  BlogModerationTargetAction?: BlogModerationTargetActionResolvers<ContextType>;
  BlogPost?: BlogPostResolvers<ContextType>;
  BlogPostPage?: BlogPostPageResolvers<ContextType>;
  BlogPostSummary?: BlogPostSummaryResolvers<ContextType>;
  BlogRecommendation?: BlogRecommendationResolvers<ContextType>;
  BlogReport?: BlogReportResolvers<ContextType>;
  BlogSaveState?: BlogSaveStateResolvers<ContextType>;
  BlogTag?: BlogTagResolvers<ContextType>;
  BlogTagCatalogue?: BlogTagCatalogueResolvers<ContextType>;
  ChatConversation?: ChatConversationResolvers<ContextType>;
  ChatConversationPage?: ChatConversationPageResolvers<ContextType>;
  ChatImageUpload?: ChatImageUploadResolvers<ContextType>;
  ChatLastMessage?: ChatLastMessageResolvers<ContextType>;
  ChatMessage?: ChatMessageResolvers<ContextType>;
  ChatOtherUser?: ChatOtherUserResolvers<ContextType>;
  ChatSocketTicket?: ChatSocketTicketResolvers<ContextType>;
  ContentReview?: ContentReviewResolvers<ContextType>;
  ContentReviewPage?: ContentReviewPageResolvers<ContextType>;
  DailyPath?: DailyPathResolvers<ContextType>;
  DailyQuest?: DailyQuestResolvers<ContextType>;
  DailyTask?: DailyTaskResolvers<ContextType>;
  Date?: GraphQLScalarType;
  DateTime?: GraphQLScalarType;
  DictationCatalogue?: DictationCatalogueResolvers<ContextType>;
  DictationDailyAccuracy?: DictationDailyAccuracyResolvers<ContextType>;
  DictationDifficultSentence?: DictationDifficultSentenceResolvers<ContextType>;
  DictationLesson?: DictationLessonResolvers<ContextType>;
  DictationLessonDetail?: DictationLessonDetailResolvers<ContextType>;
  DictationLessonPage?: DictationLessonPageResolvers<ContextType>;
  DictationMissedWord?: DictationMissedWordResolvers<ContextType>;
  DictationSentence?: DictationSentenceResolvers<ContextType>;
  DictationSessionSummary?: DictationSessionSummaryResolvers<ContextType>;
  DictationStats?: DictationStatsResolvers<ContextType>;
  DictationSubmission?: DictationSubmissionResolvers<ContextType>;
  Exam?: ExamResolvers<ContextType>;
  ExamAttempt?: ExamAttemptResolvers<ContextType>;
  ExamAttemptPage?: ExamAttemptPageResolvers<ContextType>;
  ExamDraft?: ExamDraftResolvers<ContextType>;
  ExamDraftAnswer?: ExamDraftAnswerResolvers<ContextType>;
  ExamListItem?: ExamListItemResolvers<ContextType>;
  ExamOutline?: ExamOutlineResolvers<ContextType>;
  ExamOutlinePart?: ExamOutlinePartResolvers<ContextType>;
  ExamOutlineSection?: ExamOutlineSectionResolvers<ContextType>;
  ExamPage?: ExamPageResolvers<ContextType>;
  ExamPaper?: ExamPaperResolvers<ContextType>;
  ExamQuestion?: ExamQuestionResolvers<ContextType>;
  ExamQuestionSet?: ExamQuestionSetResolvers<ContextType>;
  ExamSectionDetail?: ExamSectionDetailResolvers<ContextType>;
  ExamSectionPart?: ExamSectionPartResolvers<ContextType>;
  Flashcard?: FlashcardResolvers<ContextType>;
  FlashcardCatalogueInfo?: FlashcardCatalogueInfoResolvers<ContextType>;
  FlashcardDailyActivity?: FlashcardDailyActivityResolvers<ContextType>;
  FlashcardDifficultCard?: FlashcardDifficultCardResolvers<ContextType>;
  FlashcardPerson?: FlashcardPersonResolvers<ContextType>;
  FlashcardReview?: FlashcardReviewResolvers<ContextType>;
  FlashcardSessionSummary?: FlashcardSessionSummaryResolvers<ContextType>;
  FlashcardSet?: FlashcardSetResolvers<ContextType>;
  FlashcardSetDetail?: FlashcardSetDetailResolvers<ContextType>;
  FlashcardSetPage?: FlashcardSetPageResolvers<ContextType>;
  FlashcardStats?: FlashcardStatsResolvers<ContextType>;
  Friend?: FriendResolvers<ContextType>;
  FriendPage?: FriendPageResolvers<ContextType>;
  FriendRequest?: FriendRequestResolvers<ContextType>;
  FriendRequestOutcome?: FriendRequestOutcomeResolvers<ContextType>;
  FriendRequestPage?: FriendRequestPageResolvers<ContextType>;
  FullTest?: FullTestResolvers<ContextType>;
  FullTestPart?: FullTestPartResolvers<ContextType>;
  FullTestPartStart?: FullTestPartStartResolvers<ContextType>;
  FullTestSitting?: FullTestSittingResolvers<ContextType>;
  GenerationAllowance?: GenerationAllowanceResolvers<ContextType>;
  GenerationRequest?: GenerationRequestResolvers<ContextType>;
  GenerationRequestPage?: GenerationRequestPageResolvers<ContextType>;
  LearnerExamItem?: LearnerExamItemResolvers<ContextType>;
  LearnerExamPage?: LearnerExamPageResolvers<ContextType>;
  LearnerSearchPage?: LearnerSearchPageResolvers<ContextType>;
  LearnerSearchResult?: LearnerSearchResultResolvers<ContextType>;
  LearningPurpose?: LearningPurposeResolvers<ContextType>;
  LevelCheck?: LevelCheckResolvers<ContextType>;
  LevelCheckWeightChange?: LevelCheckWeightChangeResolvers<ContextType>;
  LevelCheckWeightPurpose?: LevelCheckWeightPurposeResolvers<ContextType>;
  LevelCheckWeights?: LevelCheckWeightsResolvers<ContextType>;
  Me?: MeResolvers<ContextType>;
  MistakeSentence?: MistakeSentenceResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  OnboardingState?: OnboardingStateResolvers<ContextType>;
  OverviewContentCounts?: OverviewContentCountsResolvers<ContextType>;
  PersonalFlashcard?: PersonalFlashcardResolvers<ContextType>;
  PersonalFlashcardSet?: PersonalFlashcardSetResolvers<ContextType>;
  PublicProfile?: PublicProfileResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  QuestionOption?: QuestionOptionResolvers<ContextType>;
  QuestionSetOption?: QuestionSetOptionResolvers<ContextType>;
  Quiz?: QuizResolvers<ContextType>;
  QuizAttempt?: QuizAttemptResolvers<ContextType>;
  QuizAttemptHistoryItem?: QuizAttemptHistoryItemResolvers<ContextType>;
  QuizAttemptHistoryPage?: QuizAttemptHistoryPageResolvers<ContextType>;
  QuizOption?: QuizOptionResolvers<ContextType>;
  QuizPage?: QuizPageResolvers<ContextType>;
  QuizPaper?: QuizPaperResolvers<ContextType>;
  QuizPaperQuestion?: QuizPaperQuestionResolvers<ContextType>;
  QuizQuestionReview?: QuizQuestionReviewResolvers<ContextType>;
  Relationship?: RelationshipResolvers<ContextType>;
  Roadmap?: RoadmapResolvers<ContextType>;
  RoadmapAdjustment?: RoadmapAdjustmentResolvers<ContextType>;
  RoadmapItem?: RoadmapItemResolvers<ContextType>;
  RoadmapMilestone?: RoadmapMilestoneResolvers<ContextType>;
  RoadmapStage?: RoadmapStageResolvers<ContextType>;
  SpeakingAttempt?: SpeakingAttemptResolvers<ContextType>;
  SpeakingPhonemeScore?: SpeakingPhonemeScoreResolvers<ContextType>;
  SpeakingPrompt?: SpeakingPromptResolvers<ContextType>;
  SpeakingPromptPage?: SpeakingPromptPageResolvers<ContextType>;
  SpeakingUploadTicket?: SpeakingUploadTicketResolvers<ContextType>;
  SpeakingWord?: SpeakingWordResolvers<ContextType>;
  SupportImageUpload?: SupportImageUploadResolvers<ContextType>;
  SupportTicket?: SupportTicketResolvers<ContextType>;
  SupportTicketPage?: SupportTicketPageResolvers<ContextType>;
  TranslationAttempt?: TranslationAttemptResolvers<ContextType>;
  TranslationAttemptPage?: TranslationAttemptPageResolvers<ContextType>;
  TranslationFeedback?: TranslationFeedbackResolvers<ContextType>;
  TranslationItem?: TranslationItemResolvers<ContextType>;
  TranslationLatestAttempt?: TranslationLatestAttemptResolvers<ContextType>;
  TranslationMistake?: TranslationMistakeResolvers<ContextType>;
  TranslationParts?: TranslationPartsResolvers<ContextType>;
  TranslationSet?: TranslationSetResolvers<ContextType>;
  TranslationSetDetail?: TranslationSetDetailResolvers<ContextType>;
  TranslationSetPage?: TranslationSetPageResolvers<ContextType>;
  TutorConversation?: TutorConversationResolvers<ContextType>;
  TutorConversationSummary?: TutorConversationSummaryResolvers<ContextType>;
  TutorFailureCount?: TutorFailureCountResolvers<ContextType>;
  TutorHistoryPage?: TutorHistoryPageResolvers<ContextType>;
  TutorMemory?: TutorMemoryResolvers<ContextType>;
  TutorMessage?: TutorMessageResolvers<ContextType>;
  TutorMessagePage?: TutorMessagePageResolvers<ContextType>;
  TutorOperations?: TutorOperationsResolvers<ContextType>;
  TutorPolicy?: TutorPolicyResolvers<ContextType>;
  TutorQueueMetrics?: TutorQueueMetricsResolvers<ContextType>;
  TutorReplyHistory?: TutorReplyHistoryResolvers<ContextType>;
  TutorReplyVersion?: TutorReplyVersionResolvers<ContextType>;
  TutorReport?: TutorReportResolvers<ContextType>;
  TutorReportPage?: TutorReportPageResolvers<ContextType>;
  TutorResource?: TutorResourceResolvers<ContextType>;
  TutorResourcePage?: TutorResourcePageResolvers<ContextType>;
  TutorSource?: TutorSourceResolvers<ContextType>;
  TutorStaffMember?: TutorStaffMemberResolvers<ContextType>;
  TutorUsage?: TutorUsageResolvers<ContextType>;
  UserTourStatus?: UserTourStatusResolvers<ContextType>;
  UserWall?: UserWallResolvers<ContextType>;
}>;

