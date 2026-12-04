export const progressTypeDefs = /* GraphQL */ `
  enum DailyTaskKind {
    """
    Cards the spaced-repetition schedule says are due.
    """
    FLASHCARD_REVIEW
    DICTATION
    QUIZ
    WRITING
    SPEAKING
    """
    A pronunciation prompt scheduled by the learner's roadmap, or one assessed
    today.
    """
    PRONUNCIATION
    """
    A translation set scheduled by the learner's roadmap, or one with sentences
    translated today. unitsRemaining is the sentences not yet translated.
    """
    TRANSLATION
    """
    The test closing the current roadmap stage. targetId is the milestone; the
    roadmap page shows how to take it.
    """
    MILESTONE
  }

  """
  There is deliberately no LOCKED. Nothing gates one piece of content behind
  another, so UPCOMING says "not started" rather than "you may not".
  """
  enum DailyTaskStatus {
    COMPLETED
    CURRENT
    UPCOMING
  }

  enum DailyQuestKind {
    REVIEW_DUE_CARDS
    PASS_A_QUIZ
    TYPE_SENTENCES
    PRACTISE_EVERY_DAY
  }

  type DailyTask {
    kind: DailyTaskKind!
    status: DailyTaskStatus!
    """
    The set, lesson, quiz or exam to open. The link is built from this and the
    kind. For WRITING and SPEAKING it is the exam paper, and partId names the
    part of it to practise.
    """
    targetId: ID!
    """
    WRITING and SPEAKING only: the part of the exam targetId to practise. Null
    for every other kind. Two tasks can share a targetId, so a task is told apart
    by kind, targetId and partId together.
    """
    partId: ID
    title: String!
    order: Int!
    """
    Cards due, sentences left, questions in the quiz, or sentences of a
    translation set not yet translated.
    """
    unitsRemaining: Int!
    unitsDoneToday: Int!
    """
    How far through it the learner is, or null if they have never opened it.
    """
    completionPercent: Int
    """
    What finishing it pays, from the same weights the counter pays from.
    """
    xpReward: Int!
  }

  type DailyQuest {
    kind: DailyQuestKind!
    progress: Int!
    target: Int!
    completed: Boolean!
  }

  type DailyPath {
    """
    Consecutive days with any practice, counted across every feature.
    """
    streakDays: Int!
    """
    Derived from the activity tables on every read. There is no points ledger.
    """
    totalXp: Int!
    level: Int!
    xpIntoLevel: Int!
    levelCostXp: Int!
    tasks: [DailyTask!]!
    quests: [DailyQuest!]!
    """
    The roadmap stage today's work comes from, or null when the learner has no
    active roadmap and the general rules chose the work.
    """
    roadmapStageTitle: String
  }

  extend type Query {
    """
    The learner's own plan for today: streak, points, roadmap and goals. Takes
    no argument because the only path anyone can read is their own.
    """
    dailyPath: DailyPath!
  }
`;
