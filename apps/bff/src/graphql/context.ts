import { SupportApi } from "../modules/support/support.api.js";
import type { ExpressContextFunctionArgument } from "@as-integrations/express4";
import { GraphQLError } from "graphql";
import { AssessmentApi } from "../modules/assessment/assessment.api.js";

import { BlogApi } from "../modules/blog/blog.api.js";
import { ChatApi } from "../modules/chat/chat.api.js";
import { ContentManagementApi } from "../modules/contentManagement/contentManagement.api.js";
import { DictationApi } from "../modules/dictation/dictation.api.js";
import { ExamApi } from "../modules/exam/exam.api.js";
import { FlashcardApi } from "../modules/flashcard/flashcard.api.js";
import { FriendshipApi } from "../modules/friendship/friendship.api.js";
import { FullTestApi } from "../modules/fullTest/fullTest.api.js";
import { GenerationApi } from "../modules/generation/generation.api.js";
import { ProgressApi } from "../modules/progress/progress.api.js";
import { QuizApi } from "../modules/quiz/quiz.api.js";
import { RoadmapApi } from "../modules/roadmap/roadmap.api.js";
import { SpeakingApi } from "../modules/speaking/speaking.api.js";
import { TranslationApi } from "../modules/translation/translation.api.js";
import { TutorApi } from "../modules/tutor/tutor.api.js";
import { OnboardingApi } from "../modules/onboarding/onboarding.api.js";
import { UserApi } from "../modules/user/user.api.js";
import { createBackendClient } from "../shared/http/backendClient.js";

export type GraphQLContext = {
  token: string | null;
  /** The id this request's backend calls travel under, so a log line can be tied back to it. */
  requestId: string;
  /** Fails unauthenticated callers early. Not the authorization boundary - the backend still verifies. */
  requireToken: () => string;
  apis: {
    supportApi: SupportApi;
    assessmentApi: AssessmentApi;
    userApi: UserApi;
    onboardingApi: OnboardingApi;
    examApi: ExamApi;
    fullTestApi: FullTestApi;
    generationApi: GenerationApi;
    blogApi: BlogApi;
    chatApi: ChatApi;
    flashcardApi: FlashcardApi;
    friendshipApi: FriendshipApi;
    quizApi: QuizApi;
    dictationApi: DictationApi;
    progressApi: ProgressApi;
    roadmapApi: RoadmapApi;
    contentManagementApi: ContentManagementApi;
    speakingApi: SpeakingApi;
    translationApi: TranslationApi;
    tutorApi: TutorApi;
  };
};

// Built fresh per request: the BackendClient carries this request's token,
// and reusing it across requests would leak one user's session into another's.
export async function createContext({
  req,
  res,
}: ExpressContextFunctionArgument): Promise<GraphQLContext> {
  const { token, requestId, client } = createBackendClient(req.headers);
  res.setHeader("x-request-id", requestId);

  return {
    token,
    requestId,
    requireToken: () => {
      if (!token) {
        throw new GraphQLError("Missing or invalid access token", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }
      return token;
    },
    apis: {
      supportApi: new SupportApi(client),
      assessmentApi: new AssessmentApi(client),
      userApi: new UserApi(client),
      onboardingApi: new OnboardingApi(client),
      examApi: new ExamApi(client),
      fullTestApi: new FullTestApi(client),
      generationApi: new GenerationApi(client),
      blogApi: new BlogApi(client),
      chatApi: new ChatApi(client),
      flashcardApi: new FlashcardApi(client),
      friendshipApi: new FriendshipApi(client),
      quizApi: new QuizApi(client),
      dictationApi: new DictationApi(client),
      progressApi: new ProgressApi(client),
      roadmapApi: new RoadmapApi(client),
      contentManagementApi: new ContentManagementApi(client),
      speakingApi: new SpeakingApi(client),
      translationApi: new TranslationApi(client),
      tutorApi: new TutorApi(client),
    },
  };
}
