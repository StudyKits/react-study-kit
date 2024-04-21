import { ConvexError } from "convex/values";

import { api } from "./_generated/api";
import type { ActionCtx, MutationCtx, QueryCtx } from "./_generated/server";
import { getFullUser } from "./users";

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
  console.log("->", userId);

  if (!userId) {
    console.log("1", userId);
    throw new ConvexError("User is not logged in.");
  }

  if ("db" in ctx) {
    const user = await getFullUser(ctx, userId);

    if (!user) {
      console.log("2", userId);
      throw new ConvexError("User is not logged in.");
    }

    return user;
  } else {
    const user = (await ctx.runQuery(api.users.getUser)) as Awaited<
      ReturnType<typeof getFullUser>
    >;

    if (!user) {
      throw new ConvexError("User is not logged in.");
    }

    return user;
  }
};
