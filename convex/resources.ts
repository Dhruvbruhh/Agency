import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: { section: v.optional(v.string()) },
  handler: async (ctx, args) => {
    let q = ctx.db.query("resources").order("asc");
    if (args.section) q = q.filter((r) => r.eq(r.field("section"), args.section));
    return await q.collect();
  },
});

export const create = mutation({
  args: {
    section: v.string(),
    name: v.string(),
    url: v.optional(v.string()),
    purpose: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    return await ctx.db.insert("resources", {
      section: args.section,
      name: args.name,
      url: args.url,
      purpose: args.purpose,
    });
  },
});

export const remove = mutation({
  args: { id: v.id("resources") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    await ctx.db.delete(args.id);
  },
});
