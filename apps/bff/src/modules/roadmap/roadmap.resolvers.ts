import type { Resolvers } from "../../generated/graphql.js";

export const roadmapResolvers = {
  Query: {
    roadmap: (_, __, ctx) => {
      ctx.requireToken();
      return ctx.apis.roadmapApi.getRoadmap();
    },
    latestLevelCheck: (_, __, ctx) => {
      ctx.requireToken();
      return ctx.apis.roadmapApi.getLatestLevelCheck();
    },
  },
  Mutation: {
    createRoadmap: (_, __, ctx) => {
      ctx.requireToken();
      return ctx.apis.roadmapApi.createRoadmap();
    },
    abandonRoadmap: (_, __, ctx) => {
      ctx.requireToken();
      return ctx.apis.roadmapApi.abandonRoadmap();
    },
    recordMilestoneSitting: (_, { milestoneId, examAttemptId }, ctx) => {
      ctx.requireToken();
      return ctx.apis.roadmapApi.recordMilestoneSitting(
        milestoneId,
        examAttemptId,
      );
    },
    startLevelCheck: (_, __, ctx) => {
      ctx.requireToken();
      return ctx.apis.roadmapApi.startLevelCheck();
    },
  },
} satisfies Resolvers;
