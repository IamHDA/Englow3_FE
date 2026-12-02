import { supportTypeDefs } from "../modules/support/support.typeDefs.js";
import { supportResolvers } from "../modules/support/support.resolvers.js";
import { dateScalar, dateTimeScalar } from "./scalars.js";
import { assessmentResolvers } from "../modules/assessment/assessment.resolvers.js";
import { assessmentTypeDefs } from "../modules/assessment/assessment.typeDefs.js";
import { blogResolvers } from "../modules/blog/blog.resolvers.js";
import { blogTypeDefs } from "../modules/blog/blog.typeDefs.js";
import { chatResolvers } from "../modules/chat/chat.resolvers.js";
import { chatTypeDefs } from "../modules/chat/chat.typeDefs.js";
import { contentManagementResolvers } from "../modules/contentManagement/contentManagement.resolvers.js";
import { contentManagementTypeDefs } from "../modules/contentManagement/contentManagement.typeDefs.js";
import { dictationResolvers } from "../modules/dictation/dictation.resolvers.js";
import { dictationTypeDefs } from "../modules/dictation/dictation.typeDefs.js";
import { examResolvers } from "../modules/exam/exam.resolvers.js";
import { examTypeDefs } from "../modules/exam/exam.typeDefs.js";
import { fullTestResolvers } from "../modules/fullTest/fullTest.resolvers.js";
import { fullTestTypeDefs } from "../modules/fullTest/fullTest.typeDefs.js";
import { generationResolvers } from "../modules/generation/generation.resolvers.js";
import { generationTypeDefs } from "../modules/generation/generation.typeDefs.js";
import { flashcardResolvers } from "../modules/flashcard/flashcard.resolvers.js";
import { flashcardTypeDefs } from "../modules/flashcard/flashcard.typeDefs.js";
import { friendshipResolvers } from "../modules/friendship/friendship.resolvers.js";
import { friendshipTypeDefs } from "../modules/friendship/friendship.typeDefs.js";
import { progressResolvers } from "../modules/progress/progress.resolvers.js";
import { progressTypeDefs } from "../modules/progress/progress.typeDefs.js";
import { roadmapResolvers } from "../modules/roadmap/roadmap.resolvers.js";
import { roadmapTypeDefs } from "../modules/roadmap/roadmap.typeDefs.js";
import { quizResolvers } from "../modules/quiz/quiz.resolvers.js";
import { quizTypeDefs } from "../modules/quiz/quiz.typeDefs.js";
import { speakingResolvers } from "../modules/speaking/speaking.resolvers.js";
import { speakingTypeDefs } from "../modules/speaking/speaking.typeDefs.js";
import { translationResolvers } from "../modules/translation/translation.resolvers.js";
import { translationTypeDefs } from "../modules/translation/translation.typeDefs.js";
import { tutorResolvers } from "../modules/tutor/tutor.resolvers.js";
import { tutorTypeDefs } from "../modules/tutor/tutor.typeDefs.js";
import { onboardingResolvers } from "../modules/onboarding/onboarding.resolvers.js";
import { onboardingTypeDefs } from "../modules/onboarding/onboarding.typeDefs.js";
import { userResolvers } from "../modules/user/user.resolvers.js";
import { userTypeDefs } from "../modules/user/user.typeDefs.js";

const rootTypeDefs = /* GraphQL */ `
  scalar Date
  scalar DateTime

  type Query {
    health: String!
  }

  type Mutation {
    _empty: Boolean
  }
`;

export const typeDefs = [
  rootTypeDefs,
  supportTypeDefs,
  assessmentTypeDefs,
  // Declares UserWall, which userTypeDefs extends with the profile.
  friendshipTypeDefs,
  // Extends UserWall with the owner's posts.
  blogTypeDefs,
  chatTypeDefs,
  userTypeDefs,
  onboardingTypeDefs,
  examTypeDefs,
  fullTestTypeDefs,
  generationTypeDefs,
  flashcardTypeDefs,
  quizTypeDefs,
  dictationTypeDefs,
  progressTypeDefs,
  roadmapTypeDefs,
  contentManagementTypeDefs,
  speakingTypeDefs,
  translationTypeDefs,
  tutorTypeDefs,
];

export const resolvers = {
  Date: dateScalar,
  DateTime: dateTimeScalar,
  Query: {
    health: () => "ok",
    ...supportResolvers.Query,
    ...assessmentResolvers.Query,
    ...userResolvers.Query,
    ...friendshipResolvers.Query,
    ...blogResolvers.Query,
    ...chatResolvers.Query,
    ...onboardingResolvers.Query,
    ...examResolvers.Query,
    ...fullTestResolvers.Query,
    ...generationResolvers.Query,
    ...flashcardResolvers.Query,
    ...quizResolvers.Query,
    ...dictationResolvers.Query,
    ...progressResolvers.Query,
    ...roadmapResolvers.Query,
    ...contentManagementResolvers.Query,
    ...speakingResolvers.Query,
    ...translationResolvers.Query,
    ...tutorResolvers.Query,
  },
  Mutation: {
    ...supportResolvers.Mutation,
    ...assessmentResolvers.Mutation,
    ...userResolvers.Mutation,
    ...friendshipResolvers.Mutation,
    ...blogResolvers.Mutation,
    ...chatResolvers.Mutation,
    ...onboardingResolvers.Mutation,
    ...examResolvers.Mutation,
    ...fullTestResolvers.Mutation,
    ...generationResolvers.Mutation,
    ...flashcardResolvers.Mutation,
    ...quizResolvers.Mutation,
    ...dictationResolvers.Mutation,
    ...contentManagementResolvers.Mutation,
    ...roadmapResolvers.Mutation,
    ...speakingResolvers.Mutation,
    ...translationResolvers.Mutation,
    ...tutorResolvers.Mutation,
  },
  Me: {
    ...onboardingResolvers.Me,
  },
  // One type, fields from three modules: the wall's block rule and friend count
  // come from friendship, its profile from user, its posts from blog.
  UserWall: {
    ...friendshipResolvers.UserWall,
    ...userResolvers.UserWall,
    ...blogResolvers.UserWall,
  },
};
