export const flashcardTypeDefs = /* GraphQL */ `
  enum FlashcardReviewStatus {
    NEW
    LEARNING
    REVIEW
    MASTERED
  }

  """
  What the learner said about a card. SM-2 grades answers 0-5; these are the
  four buttons the interface offers, and the backend maps them onto the
  algorithm. Only AGAIN counts as a failure.
  """
  enum ReviewRating {
    AGAIN
    HARD
    GOOD
    EASY
  }

  """
  CATALOGUE is reviewed staff content; PERSONAL is a set a learner made.
  """
  enum FlashcardSetKind {
    CATALOGUE
    PERSONAL
  }

  """
  Who besides its owner may see a learner's own set. A catalogue set is
  always PUBLIC. SELECTED_FRIENDS means a list the owner chose, each of whom
  must still be their friend.
  """
  enum FlashcardSetVisibility {
    PRIVATE
    PUBLIC
    SELECTED_FRIENDS
  }

  """
  Which shelf to browse: the catalogue, the learner's own sets, or what other
  learners made public or shared with them.
  """
  enum FlashcardSetScope {
    CATALOGUE
    MINE
    COMMUNITY
  }

  type FlashcardPerson {
    id: ID!
    displayName: String!
    avatarUrl: String
  }

  type FlashcardSet {
    id: ID!
    slug: String!
    name: String!
    description: String!
    topic: String!
    """
    Null on a set that deliberately mixes levels.
    """
    targetLevel: String
    cardCount: Int!
    """
    Per learner, not per set: two learners looking at the same set see
    different numbers, which is why these are not fields of the set itself.
    """
    dueCount: Int!
    masteredCount: Int!
    """
    Null until the learner has answered a card in this set.
    """
    lastStudiedAt: DateTime
    kind: FlashcardSetKind!
    visibility: FlashcardSetVisibility!
    """
    Who made a learner's own set. Null on a catalogue set.
    """
    owner: FlashcardPerson
    """
    True only on the viewer's own set - the one they may edit and delete.
    """
    canEdit: Boolean!
  }

  type FlashcardSetPage {
    items: [FlashcardSet!]!
    page: Int!
    size: Int!
    totalItems: Int!
    totalPages: Int!
  }

  """
  A catalogue card fills every field. A card a learner wrote may carry only
  the term (lemma) and its Vietnamese meaning, so the rest can be null.
  """
  type Flashcard {
    id: ID!
    orderNo: Int!
    lemma: String!
    partOfSpeech: String
    """
    Which sense the card teaches - "bank (river)" is not "bank (money)".
    """
    senseLabel: String
    ipaUs: String
    ipaUk: String
    """
    Pre-signed and short-lived - the backend resolves the object key.
    """
    audioUsUrl: String
    audioUkUrl: String
    definitionEn: String
    definitionVi: String!
    exampleSentence: String
    exampleTranslationVi: String
    mnemonicTipVi: String
    cefrLevel: String
    status: FlashcardReviewStatus!
    """
    Null for a card the learner has never answered.
    """
    dueAt: DateTime
    lapseCount: Int!
  }

  """
  A card in the owner's editor: what they wrote, without study progress.
  """
  type PersonalFlashcard {
    id: ID!
    orderNo: Int!
    lemma: String!
    definitionVi: String!
    partOfSpeech: String
    ipaUs: String
    definitionEn: String
    exampleSentence: String
    exampleTranslationVi: String
    mnemonicTipVi: String
  }

  """
  A learner's own set as its owner edits it. Send version back with the next
  save; a stale one is refused rather than overwriting a newer save.
  """
  type PersonalFlashcardSet {
    id: ID!
    name: String!
    description: String!
    topic: String!
    targetLevel: String
    visibility: FlashcardSetVisibility!
    version: Int!
    """
    Friends a SELECTED_FRIENDS set is shown to - only those still friends.
    """
    sharedWith: [FlashcardPerson!]!
    cards: [PersonalFlashcard!]!
  }

  input PersonalFlashcardInput {
    lemma: String!
    definitionVi: String!
    partOfSpeech: String
    ipaUs: String
    definitionEn: String
    exampleSentence: String
    exampleTranslationVi: String
    mnemonicTipVi: String
  }

  input SavePersonalFlashcardSetInput {
    name: String!
    description: String
    topic: String!
    targetLevel: String
    visibility: FlashcardSetVisibility!
    """
    Required, and non-empty, for SELECTED_FRIENDS; empty otherwise.
    """
    friendIds: [ID!]
    """
    Read on create only. After that, cards are edited one at a time so that
    progress on untouched cards is kept.
    """
    cards: [PersonalFlashcardInput!]
    """
    Required when editing: the version the editor loaded.
    """
    version: Int
  }

  type FlashcardSetDetail {
    set: FlashcardSet!
    cards: [Flashcard!]!
    page: Int!
    size: Int!
    totalItems: Int!
    totalPages: Int!
  }

  type FlashcardCatalogueInfo {
    topics: [String!]!
    totalDueCount: Int!
  }

  type FlashcardReview {
    flashcardId: ID!
    status: FlashcardReviewStatus!
    repetitions: Int!
    intervalDays: Int!
    dueAt: DateTime!
    lapseCount: Int!
    """
    Progress XP earned by this saved review, regardless of the rating.
    """
    xpAwarded: Int!
  }

  type FlashcardDailyActivity {
    day: Date!
    cardCount: Int!
  }

  type FlashcardDifficultCard {
    flashcardId: ID!
    lemma: String!
    setName: String!
    """
    Times the card was lost after having been learned. Not the same as times
    failed: failing a card still being learned is ordinary progress.
    """
    lapseCount: Int!
    lastReviewed: DateTime
  }

  type FlashcardSessionSummary {
    day: Date!
    setId: ID!
    setName: String!
    cardCount: Int!
    recallPercent: Int!
    studySeconds: Int!
  }

  type FlashcardStats {
    periodDays: Int!
    cardsStudied: Int!
    retentionPercent: Int!
    studySeconds: Int!
    """
    Counted over a year, not the period - a 7-day view still shows a 40-day streak.
    """
    streakDays: Int!
    activity: [FlashcardDailyActivity!]!
    difficultCards: [FlashcardDifficultCard!]!
    history: [FlashcardSessionSummary!]!
  }

  extend type Query {
    flashcardSets(
      scope: FlashcardSetScope = CATALOGUE
      topic: String
      title: String
      sortBy: String = "due"
      page: Int = 0
      size: Int = 20
    ): FlashcardSetPage!

    flashcardSet(id: ID!, page: Int = 0, size: Int = 30): FlashcardSetDetail!
    flashcardSetSummary(id: ID!): FlashcardSet!
    flashcardCatalogueInfo: FlashcardCatalogueInfo!

    """
    What to study now: cards that are due, then unseen ones to fill the
    session. The ordering is the backend's - a card about to be forgotten is
    worth more than a new one, and reordering here would undo the schedule.
    """
    flashcardStudyQueue(setId: ID!, limit: Int = 20): [Flashcard!]!

    """
    Everything the statistics screen shows, in one call. Six round trips to
    draw one page is the problem a BFF exists to avoid.
    """
    flashcardStats(periodDays: Int = 7): FlashcardStats!

    """
    One of the caller's own sets, for the editor. Not found for anyone
    else's, even one the caller can study.
    """
    myFlashcardSet(id: ID!): PersonalFlashcardSet!
  }

  extend type Mutation {
    """
    Records one answer and returns where the card now sits. Creates the review
    row on first sight, so browsing a set costs nothing until it is studied.
    """
    rateFlashcard(
      flashcardId: ID!
      rating: ReviewRating!
      timeSpentSeconds: Int!
    ): FlashcardReview!

    createMyFlashcardSet(
      input: SavePersonalFlashcardSetInput!
    ): PersonalFlashcardSet!
    updateMyFlashcardSet(
      id: ID!
      input: SavePersonalFlashcardSetInput!
    ): PersonalFlashcardSet!
    """
    Deletes the set with its cards and everyone's progress on them.
    """
    deleteMyFlashcardSet(id: ID!): Boolean!
    addMyFlashcard(
      setId: ID!
      input: PersonalFlashcardInput!
    ): PersonalFlashcard!
    updateMyFlashcard(
      setId: ID!
      cardId: ID!
      input: PersonalFlashcardInput!
    ): PersonalFlashcard!
    deleteMyFlashcard(setId: ID!, cardId: ID!): Boolean!
  }
`;
