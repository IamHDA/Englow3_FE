export const examTypeDefs = /* GraphQL */ `
  """
  DRAFT -> PENDING_REVIEW -> PUBLISHED, with REJECTED as the way back. There is
  no locked-style dead end: a rejected paper is editable, or its author could
  never answer the note.
  """
  enum ExamStatus {
    DRAFT
    PENDING_REVIEW
    REJECTED
    PUBLISHED
    ARCHIVED
  }

  enum ExamType {
    PLACEMENT
    MOCK
    """
    The written part of the roadmap's level check: vocabulary and grammar in
    its READING section, plus LISTENING. Taken in full only, and kept out of
    the learner catalogue.
    """
    LEVEL_CHECK
  }

  enum CertificateType {
    IELTS
    TOEIC
  }

  enum CertificateVariant {
    LR
    ACADEMIC
    GENERAL
  }

  """
  CEFR band a paper is aimed at. Separate from CefrLevel, which is a learner's
  own level - the backend keeps the two enums apart for the same reason.
  """
  enum TargetLevel {
    A1
    A2
    B1
    B2
    C1
    C2
  }

  """
  How the learner catalogue is ordered, applied to the whole catalogue before
  it is cut into pages. Papers that tie come out as a numbered series
  ("Test 2" before "Test 10").
  """
  enum ExamSortBy {
    NEWEST
    LEVEL_ASC
    LEVEL_DESC
    SCORE_DESC
  }

  type ExamListItem {
    id: ID!
    title: String!
    examType: ExamType!
    """
    Null on a paper with no certificate (e.g. a PLACEMENT exam) - the backend
    allows that combination, so this cannot be non-null.
    """
    certificateType: CertificateType
    certificateVariant: CertificateVariant
    targetLevel: TargetLevel
    status: ExamStatus!
    """
    Always 1. The backend never moved this counter and dropped it; it stays only
    so app builds that still select it keep working. Remove once they are gone.
    """
    versionNumber: Int @deprecated(reason: "Always 1; the backend dropped it.")
    createdByUserId: ID!
    publishedAt: DateTime
    createdAt: DateTime!
    submittedForReviewAt: DateTime
    """
    Why the paper came back, in the reviewer words. On the list rather than only
    on the detail screen: this is where an author finds out and what to change.
    """
    reviewNote: String
  }

  type ExamPage {
    items: [ExamListItem!]!
    page: Int!
    size: Int!
    totalItems: Int!
    totalPages: Int!
  }

  """
  The full paper shell returned by create, update, publish and archive.
  """
  type Exam {
    id: ID!
    title: String!
    description: String!
    examType: ExamType!
    certificateType: CertificateType
    certificateVariant: CertificateVariant
    targetLevel: TargetLevel
    durationSeconds: Int!
    maxRawScore: Float!
    passScore: Float
    status: ExamStatus!
    """
    Always 1. The backend never moved this counter and dropped it; it stays only
    so app builds that still select it keep working. Remove once they are gone.
    """
    versionNumber: Int @deprecated(reason: "Always 1; the backend dropped it.")
    createdByUserId: ID!
    publishedAt: DateTime
    submittedForReviewAt: DateTime
    reviewedByUserId: ID
    reviewedAt: DateTime
    reviewNote: String
    """
    Seconds a learner has, from starting, to hand in every section (3600 to
    2592000). Null is a single sitting. A paper with a Writing or Speaking
    section cannot be published without one (EXAM_PRODUCTIVE_NEEDS_WINDOW).
    """
    submissionWindowSeconds: Int
    """
    The learners a LEVEL_CHECK paper is written for, by their primary purpose.
    Null is the general paper, and always null on other types.
    """
    learningPurpose: ExamPurpose
  }

  enum ExamPurpose {
    COMMUNICATION
    WORK
    STUDY_ABROAD
    SCHOOL
    TRAVEL
  }

  type LearnerExamItem {
    id: ID!
    title: String!
    description: String!
    examType: ExamType!
    certificateType: CertificateType
    certificateVariant: CertificateVariant
    targetLevel: TargetLevel
    durationSeconds: Int!
    maxRawScore: Float!
    passScore: Float
    questionCount: Int!
    status: ExamStatus!
    publishedAt: DateTime
    """
    Per learner. Null until they have finished a sitting.
    """
    bestScorePercentage: Float
    attemptStatus: LearnerAttemptStatus!
  }

  enum LearnerAttemptStatus {
    NOT_STARTED
    IN_PROGRESS
    COMPLETED
  }

  type LearnerExamPage {
    items: [LearnerExamItem!]!
    page: Int!
    size: Int!
    totalItems: Int!
    totalPages: Int!
  }

  extend type Query {
    """
    Admin catalogue search - returns drafts and archived papers too, so the
    backend restricts it to ADMIN. Sorted newest first by the backend.
    """
    adminExams(
      status: ExamStatus
      examType: ExamType
      title: String
      page: Int = 0
      size: Int = 20
    ): ExamPage!

    """
    Learner exam catalogue search - returns published exams.
    """
    exams(
      examType: ExamType
      certificateType: CertificateType
      certificateVariant: CertificateVariant
      targetLevel: TargetLevel
      title: String
      sortBy: ExamSortBy = NEWEST
      page: Int = 0
      size: Int = 20
    ): LearnerExamPage!

    """
    The placement paper, for a learner who does not know their level. Errors
    with NOT_FOUND when the deployment has no published placement exam, which
    is a normal state rather than a fault.
    """
    placementExam: LearnerExamItem!

    """
    Learner exam detail by id
    """
    exam(id: ID!): LearnerExamItem

    """
    The paper to sit, reachable only through an open attempt. There is no
    lookup by exam id: the answer key is stripped per attempt, and handing out
    a paper without one would mean handing it out unscoped.
    """
    attemptPaper(attemptId: ID!): ExamPaper!

    """
    The paper's skills and parts with how many questions each holds - what a
    practice is picked from. No question content.
    """
    examOutline(examId: ID!): ExamOutline!
    activeExamAttempt(examId: ID!, mode: ExamAttemptMode!): ExamAttempt

    """
    The scored attempt. Carries the answer key, so it is only worth reading
    once the attempt has left IN_PROGRESS.
    """
    examAttempt(id: ID!): ExamAttempt!

    """
    The learner's own sittings, newest first. Rows carry no review - that
    structure holds the answer key.
    """
    examAttempts(page: Int = 0, size: Int = 20): ExamAttemptPage!
  }

  """
  An option as the learner sees it while sitting: no correctness flag and no
  explanation. Both arrive afterwards on AttemptOptionReview.
  """
  type QuestionOption {
    id: ID!
    content: String!
    orderNo: Int!
  }

  """
  How a question is answered. SINGLE_CHOICE and MULTIPLE_CHOICE choose from the
  question's own options (MULTIPLE_CHOICE is "choose N", N being choiceLimit);
  TEXT_ENTRY is typed; MATCHING chooses one entry of its set's setOptions.
  """
  enum ExamQuestionType {
    WRITTEN_RESPONSE
    SPOKEN_RESPONSE
    SINGLE_CHOICE
    MULTIPLE_CHOICE
    TEXT_ENTRY
    MATCHING
  }

  """
  Which task a Writing or Speaking question is. Only the label: the rubric and
  the sample answer never reach the learner.
  """
  enum ExamTaskType {
    TASK_1
    TASK_2
    PART_1
    PART_2
    PART_3
  }

  type ExamQuestion {
    id: ID!
    questionType: ExamQuestionType!
    content: String!
    difficultyLevel: String!
    skillType: String!
    questionCategory: String
    orderNo: Int!
    maxRawScore: Float!
    """
    Empty on a TEXT_ENTRY question, which is typed, and on a MATCHING question,
    which chooses from its set's setOptions.
    """
    options: [QuestionOption!]!
    """
    The number shown to the learner. The backend numbers the whole paper, so a
    practice keeps the numbers its parts have in the full test, and IELTS starts
    each section at 1. Never count questions on the client.
    """
    numberFrom: Int!
    """
    Equals numberFrom except on a "choose N letters" question, which takes N.
    """
    numberTo: Int!
    """
    How many options may be chosen: N on a choose-N question, 1 on a single
    choice or matching question, 0 on a TEXT_ENTRY question.
    """
    choiceLimit: Int!
    """
    TASK_1 or TASK_2 on a WRITTEN_RESPONSE question, PART_1, PART_2 or PART_3 on
    a SPOKEN_RESPONSE question; null on any other. Labels the result screen's
    first Writing criterion (Task Achievement or Task Response).
    """
    taskType: ExamTaskType
  }

  """
  An entry of the list a question set's MATCHING questions share - a heading
  "iv", a person "B", a map label "F". Which question it answers is never sent.
  """
  type QuestionSetOption {
    id: ID!
    label: String!
    content: String
    orderNo: Int!
  }

  type ExamQuestionSet {
    id: ID!
    title: String
    instruction: String
    orderNo: Int!
    content: String
    """
    Pre-signed and short-lived - the backend resolves the object key for us.
    """
    audioUrl: String
    imageUrl: String
    questions: [ExamQuestion!]!
    """
    The list this set's MATCHING questions choose from; empty when it has none.
    A gap in content is written {{n}}, n being a question's orderNo in this set.
    """
    setOptions: [QuestionSetOption!]!
  }

  type ExamSectionPart {
    id: ID!
    orderNo: Int!
    title: String!
    instruction: String
    content: String
    audioUrl: String
    imageUrl: String
    questionSets: [ExamQuestionSet!]!
  }

  type ExamSectionDetail {
    id: ID!
    sectionType: String!
    orderNo: Int!
    maxRawScore: Float!
    scoredByCriteria: Boolean!
    timeLimitSeconds: Int
    parts: [ExamSectionPart!]!
  }

  type ExamPaper {
    id: ID!
    title: String!
    description: String!
    examType: ExamType!
    certificateType: CertificateType
    certificateVariant: CertificateVariant
    targetLevel: TargetLevel
    durationSeconds: Int!
    maxRawScore: Float!
    passScore: Float
    """
    Always 1. The backend never moved this counter and dropped it; it stays only
    so app builds that still select it keep working. Remove once they are gone.
    """
    versionNumber: Int @deprecated(reason: "Always 1; the backend dropped it.")
    sections: [ExamSectionDetail!]!
  }

  enum ExamAttemptStatus {
    IN_PROGRESS
    AWAITING_GRADES
    SCORED
    EXPIRED
  }

  type AttemptOptionReview {
    optionId: ID!
    correct: Boolean!
    explanation: String
  }

  type AttemptQuestionReview {
    questionId: ID!
    selectedOptionIds: [ID!]!
    correctOptionIds: [ID!]!
    correct: Boolean!
    awardedRawScore: Float!
    explanation: String
    options: [AttemptOptionReview!]!
    """
    What was typed on a TEXT_ENTRY question; null otherwise or when left blank.
    """
    textAnswer: String
    """
    The spellings a TEXT_ENTRY question accepts; empty on a choice question.
    """
    acceptedAnswers: [String!]!
    numberFrom: Int!
    numberTo: Int!
  }

  """
  One section of a scored attempt. band is the estimated certificate band for a
  full section the certificate converts (IELTS Listening and Reading out of 40);
  null for a practice, a TOEIC section, or anything the table does not cover.
  """
  type AttemptSectionScore {
    sectionType: String!
    rawScore: Float
    maxRawScore: Float!
    band: Float
    correctAnswerCount: Int
    questionCount: Int!
  }

  """
  FULL is the real sitting: every part on the paper's own clock, and the only
  mode that counts toward progress, the best score and placement. PRACTICE
  covers chosen parts on a clock the learner picked, or none.
  """
  enum ExamAttemptMode {
    FULL
    PRACTICE
  }

  """
  What to do when another attempt at this exam is already open.
  """
  enum OpenAttemptChoice {
    """
    Keep the open attempt and return it.
    """
    RESUME
    """
    Finalize the open attempt from its saved answers, then start the new one.
    """
    REPLACE
  }

  input StartExamAttemptInput {
    mode: ExamAttemptMode
    """
    Parts a practice covers. Ignored for FULL.
    """
    partIds: [ID!]
    """
    A practice's clock, 1-300 minutes; null for none. Ignored for FULL.
    """
    timeLimitMinutes: Int
    """
    Without it, an open attempt that is not the one asked for fails with
    extensions.backendCode: ATTEMPT_IN_PROGRESS so the learner can choose.
    """
    onOpen: OpenAttemptChoice
  }

  type ExamOutline {
    examId: ID!
    sections: [ExamOutlineSection!]!
  }

  type ExamOutlineSection {
    id: ID!
    sectionType: String!
    orderNo: Int!
    parts: [ExamOutlinePart!]!
  }

  type ExamOutlinePart {
    id: ID!
    orderNo: Int!
    title: String!
    questionCount: Int!
  }

  """
  A part a practice covered.
  """
  type AttemptPart {
    id: ID!
    sectionType: String
    title: String
  }

  type ExamAttempt {
    deadlineAt: DateTime
    id: ID!
    examId: ID!
    status: ExamAttemptStatus!
    mode: ExamAttemptMode!
    """
    Null only for an untimed practice; expiresAt is then a far safety net and
    the client shows no countdown.
    """
    timeLimitSeconds: Int
    """
    Parts a practice covers; empty for a full attempt.
    """
    parts: [AttemptPart!]!
    startedAt: DateTime!
    """
    The deadline the backend issued. This is the only authority on remaining
    time - a countdown from durationSeconds drifts across a sleeping laptop.
    """
    expiresAt: DateTime!
    submittedAt: DateTime
    scoredAt: DateTime
    """
    Null until the attempt is scored.
    """
    rawScore: Float
    maxRawScore: Float!
    scorePercentage: Float
    convertedScore: Float
    correctAnswerCount: Int
    questionCount: Int!
    """
    True when the backend handed back an attempt that was already open.
    """
    resumed: Boolean!
    """
    Null except on a history row - a sitting knows its own paper's name.
    """
    examTitle: String
    """
    Empty while the attempt is IN_PROGRESS - it carries the answer key.
    """
    questions: [AttemptQuestionReview!]!
    """
    Each section's points and band; empty until the attempt is scored.
    """
    sections: [AttemptSectionScore!]!
  }

  type ExamAttemptPage {
    items: [ExamAttempt!]!
    page: Int!
    size: Int!
    totalItems: Int!
    totalPages: Int!
  }

  input SubmitAnswerInput {
    questionId: ID!
    """
    Empty for a question the learner skipped; several for a multi-select. On a
    MATCHING question, the chosen entry of the set's setOptions.
    """
    selectedOptionIds: [ID!]!
    """
    What was typed on a TEXT_ENTRY question, at most 200 characters; omit it on
    a choice question - the backend refuses it there.
    """
    textAnswer: String
  }

  type ExamDraftAnswer {
    questionId: ID!
    selectedOptionIds: [ID!]!
    textAnswer: String
  }
  type ExamDraft {
    answers: [ExamDraftAnswer!]!
    version: Int!
    savedAt: DateTime!
  }
  extend type Query {
    examDraft(attemptId: ID!): ExamDraft!
  }

  extend type Mutation {
    saveExamDraft(
      attemptId: ID!
      version: Int!
      answers: [SubmitAnswerInput!]!
    ): ExamDraft!
    """
    The browser is still on a full sitting. Returns whether the sitting is still
    open: a sitting nobody has reported on for a couple of minutes is ended by
    the backend, and a screen that was away learns that here.
    """
    heartbeatExamAttempt(attemptId: ID!): Boolean!
    """
    Opens an attempt, or returns the one already open with resumed: true. The
    backend enforces one live attempt per learner, exam and mode, so calling this
    twice does not create two.
    """
    startExamAttempt(examId: ID!, input: StartExamAttemptInput): ExamAttempt!

    """
    Submits and scores in one step. The backend rejects a submission after
    expiresAt, which is why the client must never decide expiry itself.
    """
    submitExamAttempt(
      attemptId: ID!
      answers: [SubmitAnswerInput!]!
    ): ExamAttempt!

    """
    DRAFT -> PUBLISHED. The backend refuses a paper that is not a draft, has
    no section or question, whose section scores do not total maxRawScore, or
    that has an ungradeable question - the reason arrives as
    extensions.backendCode on the error (e.g. EXAM_SCORE_MISMATCH). A Writing
    or Speaking section adds its own refusals: EXAM_SECTION_TIME_REQUIRED (no
    clock of its own), EXAM_PRODUCTIVE_NEEDS_WINDOW (no submissionWindowSeconds),
    EXAM_HAS_INCOMPLETE_QUESTION (a written or spoken question without a task
    type), EXAM_BLUEPRINT_INVALID (an IELTS mock off its blueprint) and
    EXAM_TOEIC_LISTENING_READING_ONLY (a TOEIC paper carries neither).
    """
    publishExam(id: ID!): Exam!

    """
    DRAFT or PUBLISHED -> ARCHIVED. There is no delete; archiving is the
    retirement path. Archiving an already-archived paper fails with
    extensions.backendCode: EXAM_ALREADY_ARCHIVED.
    """
    archiveExam(id: ID!): Exam!

    """
    ARCHIVED -> PUBLISHED if the paper had been published, DRAFT otherwise.
    Administrators only; anything not archived fails with
    extensions.backendCode: EXAM_NOT_ARCHIVED.
    """
    restoreExam(id: ID!): Exam!

    """
    DRAFT or REJECTED -> PENDING_REVIEW. Staff as well as administrators may
    call it. Held to the publication rules at this end too, so a reviewer is
    never handed a paper with no questions: the refusal arrives as
    extensions.backendCode (e.g. EXAM_HAS_NO_QUESTION), with the same
    Writing/Speaking refusals as publishExam.
    """
    submitExamForReview(id: ID!): Exam!

    """
    PENDING_REVIEW -> PUBLISHED, administrators only. Approving publishes in
    the same step - there is no approved-but-unpublished state.
    """
    approveExam(id: ID!): Exam!

    """
    PENDING_REVIEW -> REJECTED, administrators only. The note is required: the
    backend refuses a blank one with EXAM_REVIEW_NOTE_REQUIRED, because
    "rejected" alone leaves the author nothing to change.
    """
    rejectExam(id: ID!, note: String!): Exam!
  }
`;
