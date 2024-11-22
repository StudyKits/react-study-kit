import { TableDefinition } from "convex/server";
import { ConvexError } from "convex/values";

import { api } from "./_generated/api";
import type { ActionCtx, MutationCtx, QueryCtx } from "./_generated/server";

export type ExtractDocument<T> =
  T extends TableDefinition<infer Document, any, any, any>
    ? Document["type"]
    : never;

export const getFullUser = (ctx: QueryCtx | MutationCtx, userId: string) => {
  return ctx.db
    .query("users")
    .withIndex("by_externalId", (q) => q.eq("externalId", userId))
    .first();
};

export const getUserId = async (ctx: QueryCtx | MutationCtx | ActionCtx) => {
  return (await ctx.auth.getUserIdentity())?.subject;
};

export const getUser = async (ctx: QueryCtx | MutationCtx | ActionCtx) => {
  return await ctx.auth.getUserIdentity();
};

export const getConvexUser = async (
  ctx: QueryCtx | MutationCtx | ActionCtx,
) => {
  const userId = await getUserId(ctx);

  if (!userId) {
    throw new ConvexError("User is not logged in. -1");
  }

  if ("db" in ctx) {
    const user = await getFullUser(ctx, userId);

    if (!user) {
      throw new ConvexError("User is not logged in. -2");
    }

    return user;
  } else {
    const user = (await ctx.runQuery(api.users.current)) as Awaited<
      ReturnType<typeof getFullUser>
    >;

    if (!user) {
      throw new ConvexError("User is not logged in. -3");
    }

    return user;
  }
};
