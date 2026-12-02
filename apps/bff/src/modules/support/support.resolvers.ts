import type { Resolvers } from "../../generated/graphql.js";
import { clampPageSize } from "../../shared/graphql/pagination.js";
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 50;
const pageParams = (args: { page?: number | null; size?: number | null }) => ({
  page: args.page ?? 0,
  size: clampPageSize(args.size, DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE),
});
export const supportResolvers = {
  Query: {
    mySupportTickets: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.supportApi.mine(pageParams(args));
    },
    adminSupportTickets: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.supportApi.queue({
        ...pageParams(args),
        status: args.status,
      });
    },
  },
  Mutation: {
    createSupportTicket: (_, { input }, ctx) => {
      ctx.requireToken();
      return ctx.apis.supportApi.create({
        ...input,
        imageId: input.imageId ?? undefined,
      });
    },
    startSupportImageUpload: (_, args, ctx) => {
      ctx.requireToken();
      return ctx.apis.supportApi.upload(args);
    },
    handleSupportTicket: (_, { id, input }, ctx) => {
      ctx.requireToken();
      return ctx.apis.supportApi.handle(id, {
        ...input,
        response: input.response ?? undefined,
      });
    },
  },
} satisfies Resolvers;
