import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: { subjectId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    let q = ctx.db.query("activities").order("desc");
    if (args.subjectId) q = q.filter((a) => a.eq(a.field("subjectId"), args.subjectId!));
    return await q.collect();
  },
});

export const create = mutation({
  args: {
    subjectId: v.optional(v.string()),
    type: v.string(),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    return await ctx.db.insert("activities", {
      subjectId: args.subjectId,
      type: args.type,
      note: args.note,
      performedBy: userId,
      at: Date.now(),
    });
  },
});

export const remove = mutation({
  args: { id: v.id("activities") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    await ctx.db.delete(args.id);
  },
});
