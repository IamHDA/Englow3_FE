export const onboardingTypeDefs = /* GraphQL */ `
  enum CefrLevel {
    A1
    A2
    B1
    B2
    C1
    C2
  }

  """
  The certificate a learner aims at. Deliberately not the exam module's
  CertificateType: that one describes a paper, this one describes a learner's
  goal, and the backend keeps user.entity.CertificateType apart from
  exam.entity.CertificateType for the same reason.
  """
  enum TargetCertificate {
    IELTS
    TOEIC
  }

  enum LearningSkill {
    LISTENING
    READING
    WRITING
    SPEAKING
    GRAMMAR
    VOCABULARY
    PRONUNCIATION
  }

  type OnboardingState {
    """
    The step after this write. Every onboarding write answers with it, so the
    client can move to the next screen without reading Me again.
    """
    step: OnboardingStep!
    learningPurposeIds: [Int!]!
    """
    The purpose that comes first; it decides which level-check paper the
    learner sits. Null before any purpose is chosen.
    """
    primaryPurposeId: Int
    certificateLearner: Boolean!
    targetCertificateType: String
    currentLevel: CefrLevel
    targetScore: Float
    targetDate: Date
    """
    The CEFR level a learner without a certificate goal is aiming for.
    """
    targetLevel: CefrLevel
    dailyStudyMinutes: Int
    targetSkills: [LearningSkill!]!
    """
    The placement attempt the current level was measured by. Null when the
    learner chose their level themselves or has not taken the test.
    """
    placementAttemptId: ID
  }

  type LearningPurpose {
    id: Int!
    purposeCode: String!
    displayName: String!
  }

  input LearningGoalInput {
    certificateType: TargetCertificate!
    """
    Only a certificate learner may send this - the backend refuses it otherwise.
    """
    targetScore: Float
    targetDate: Date
    """
    Only a learner without a certificate goal may send this, and it must be
    above their current level (TARGET_LEVEL_NOT_ABOVE_CURRENT otherwise).
    """
    targetLevel: CefrLevel
    """
    Minutes a day the learner means to study, 10-240. The roadmap plans each
    week within it.
    """
    dailyStudyMinutes: Int
  }

  extend type Me {
    onboardingState: OnboardingState
  }

  extend type Query {
    learningPurposes: [LearningPurpose!]!
  }

  extend type Mutation {
    """
    Records the purposes and advances the step. Which step comes next is the
    backend's decision: a learner who picked the certificate purpose goes to
    CERTIFICATE_TARGET, everyone else skips straight to CURRENT_LEVEL. Read the
    new step from the result's step rather than assuming either branch.

    primaryPurposeId is required when more than one purpose is chosen
    (PRIMARY_PURPOSE_REQUIRED) and must be one of them.
    """
    selectLearningPurposes(
      purposeIds: [Int!]!
      primaryPurposeId: Int
    ): OnboardingState!

    """
    Only valid for a certificate learner - the backend answers
    extensions.backendCode: CERTIFICATE_TARGET_NOT_APPLICABLE for anyone else.
    """
    setCertificateTarget(certificateType: TargetCertificate!): OnboardingState!

    """
    Non-null on purpose: a learner who does not know their level takes the
    placement test (certificate learners) or the level check (everyone else)
    instead, and its result sets the level and moves onboarding on. The backend
    answers a null level with PLACEMENT_NOT_AVAILABLE / LEVEL_CHECK_NOT_AVAILABLE,
    so offering the field as nullable here would advertise a path that always fails.
    """
    setCurrentLevel(level: CefrLevel!): OnboardingState!

    """
    Refuses with ONBOARDING_LEVEL_REQUIRED until the level step is done.
    """
    setLearningGoal(input: LearningGoalInput!): OnboardingState!

    """
    An empty list means "I don't know yet" and is allowed. This does not
    advance the step - the backend leaves the learner on TARGET_SKILLS until
    completeOnboarding is called.
    """
    selectTargetSkills(skills: [LearningSkill!]!): OnboardingState!

    """
    Final step. Refuses with ONBOARDING_PURPOSE_REQUIRED,
    ONBOARDING_LEVEL_REQUIRED or ONBOARDING_CERTIFICATE_TARGET_REQUIRED when an
    earlier step is missing.
    """
    completeOnboarding: OnboardingState!
  }
`;
