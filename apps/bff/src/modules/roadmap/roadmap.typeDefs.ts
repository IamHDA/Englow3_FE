export const roadmapTypeDefs = /* GraphQL */ `
  enum RoadmapStatus {
    "Waiting for the first plan from the AI."
    GENERATING
    ACTIVE
    "The first plan could not be made; createRoadmap asks again."
    FAILED
    COMPLETED
    "Replaced by a plan for a different goal."
    SUPERSEDED
    "The learner turned the roadmap off."
    ABANDONED
  }

  enum RoadmapGoalType {
    CERTIFICATE
    LEVEL
  }

  enum RoadmapStageStatus {
    LOCKED
    CURRENT
    PASSED
    "Taken out by an adjustment. Never returned in a roadmap's stages."
    REPLACED
  }

  enum RoadmapContentKind {
    FLASHCARD_SET
    DICTATION_LESSON
    QUIZ
    SPEAKING_PROMPT
    "A part of an IELTS exam paper (Writing or Speaking): contentId is the part, examId the paper."
    EXAM_PART
    "A set of Vietnamese sentences to translate into English: contentId is the set."
    TRANSLATION_SET
  }

  enum MilestoneKind {
    "Sit the mock paper examId and reach requiredScore on the certificate scale."
    CERTIFICATE_MOCK
    "Take a level check and reach requiredLevel."
    LEVEL_CHECK
  }

  enum MilestoneStatus {
    PENDING
    PASSED
    "The last attempt fell short; it can be taken again."
    FAILED
  }

  enum RoadmapSchedule {
    ON_TRACK
    "The current stage ran past its planned end."
    BEHIND
  }

  enum AdjustmentReason {
    MILESTONE_PASSED
    MILESTONE_FAILED
    BEHIND_SCHEDULE
    AHEAD_OF_SCHEDULE
    GOAL_CHANGED
    LEVEL_REASSESSED
  }

  enum LevelCheckStatus {
    "Some section is not submitted yet."
    IN_PROGRESS
    "Every section is submitted; the spoken answer is not graded yet."
    AWAITING_GRADES
    "Scored: resultLevel is the learner's level."
    SCORED
    "The attempt ran out of time."
    EXPIRED
  }

  type RoadmapItem {
    id: ID!
    kind: RoadmapContentKind!
    """
    The set, lesson, quiz, prompt, translation set or exam part to open; the link
    is built from this and the kind.
    """
    contentId: ID!
    "The paper an EXAM_PART item belongs to; null for every other kind."
    examId: ID
    title: String!
    skill: String
    required: Boolean!
    targetPercent: Int!
    plannedWeek: Int!
    estimatedMinutes: Int!
    "Derived from the learner's activity on every read."
    percentDone: Int!
    done: Boolean!
  }

  type RoadmapMilestone {
    id: ID!
    kind: MilestoneKind!
    "The mock paper to sit on a certificate milestone."
    examId: ID
    requiredScore: Float
    requiredLevel: CefrLevel
    status: MilestoneStatus!
    resultScore: Float
    resultLevel: CefrLevel
    attemptCount: Int!
    achievedAt: DateTime
    "Every required item of the stage is done."
    ready: Boolean!
  }

  type RoadmapStage {
    id: ID!
    orderNo: Int!
    title: String!
    summary: String!
    fromLevel: CefrLevel!
    toLevel: CefrLevel!
    focusSkills: [String!]!
    plannedStart: Date!
    plannedEnd: Date!
    status: RoadmapStageStatus!
    "Mean progress across the stage's required items."
    percentDone: Int!
    items: [RoadmapItem!]!
    milestone: RoadmapMilestone
  }

  type RoadmapAdjustment {
    reason: AdjustmentReason!
    createdAt: DateTime!
  }

  type Roadmap {
    id: ID!
    status: RoadmapStatus!
    goalType: RoadmapGoalType!
    targetCertificate: String
    targetScore: Float
    targetLevel: CefrLevel
    targetDate: Date
    startLevel: CefrLevel!
    startScore: Float
    dailyMinutes: Int
    "An adjustment is being worked out; the stages shown stay in force meanwhile."
    adjusting: Boolean!
    pendingReason: AdjustmentReason
    failureCode: String
    schedule: RoadmapSchedule!
    createdAt: DateTime!
    completedAt: DateTime
    stages: [RoadmapStage!]!
    adjustments: [RoadmapAdjustment!]!
  }

  """
  The learner's level check: one attempt of the level check paper (reading,
  listening, speaking), sat on the section screens.
  """
  type LevelCheck {
    "The exam attempt that is being or was sat; open /exams/sections/{examAttemptId}."
    examAttemptId: ID!
    examId: ID!
    status: LevelCheckStatus!
    "The learner chose not to do the spoken part."
    speakingSkipped: Boolean!
    vocabLevel: CefrLevel
    listeningLevel: CefrLevel
    speakingLevel: CefrLevel
    "The band from the written parts alone while the spoken part is outstanding."
    provisionalLevel: CefrLevel
    "The learner's level; set once the attempt is scored."
    resultLevel: CefrLevel
    startedAt: DateTime!
    scoredAt: DateTime
  }

  type StartedLevelCheck {
    examAttemptId: ID!
    examId: ID!
    "An attempt was already open, so this is it rather than a new one."
    resumed: Boolean!
  }

  extend type Query {
    """
    The plan in play, else the newest one (failed or finished), else null.
    Reading it can start an automatic replan when the learner is a week behind.
    """
    roadmap: Roadmap
    "The learner's most recent level check, or null."
    latestLevelCheck: LevelCheck
  }

  extend type Mutation {
    """
    A plan for the learner's current goal. The same goal returns the same plan;
    a changed score, level or date adjusts it; a different goal replaces it.
    Refuses with ROADMAP_LEVEL_UNKNOWN or ROADMAP_GOAL_INCOMPLETE before
    onboarding has a level and a goal, ROADMAP_NO_CONTENT when nothing is
    published to plan with, and ROADMAP_DAILY_LIMIT after five a day.
    """
    createRoadmap: Roadmap!
    abandonRoadmap: Boolean!
    "A finished sitting of the current stage's mock paper."
    recordMilestoneSitting(milestoneId: ID!, examAttemptId: ID!): Roadmap!
    """
    Opens the learner's attempt of the level check paper, or returns the one
    already open. The sections are sat, and Speaking skipped, on the section
    screens; the level is recorded when the attempt is scored. Refuses with
    LEVEL_CHECK_NOT_FOR_CERTIFICATE for a learner with a certificate goal.
    """
    startLevelCheck: StartedLevelCheck!
  }
`;
