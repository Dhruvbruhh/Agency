import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

const STAGE = v.union(
  v.literal("NEW"),
  v.literal("CONTACTED"),
  v.literal("PROPOSAL"),
  v.literal("WON"),
  v.literal("LOST"),
);

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("deals").order("desc").collect();
  },
});

export const getById = query({
  args: { id: v.id("deals") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    stage: v.optional(STAGE),
    value: v.optional(v.number()),
    owner: v.optional(v.string()),
    companyId: v.optional(v.id("companies")),
    contactId: v.optional(v.id("contacts")),
    closeDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    return await ctx.db.insert("deals", {
      title: args.title,
      stage: args.stage ?? "NEW",
      value: args.value,
      owner: args.owner,
      companyId: args.companyId,
      contactId: args.contactId,
      closeDate: args.closeDate,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("deals"),
    title: v.optional(v.string()),
    stage: v.optional(STAGE),
    value: v.optional(v.number()),
    owner: v.optional(v.string()),
    companyId: v.optional(v.id("companies")),
    contactId: v.optional(v.id("contacts")),
    closeDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    await ctx.db.patch(args.id, {
      title: args.title,
      stage: args.stage,
      value: args.value,
      owner: args.owner,
      companyId: args.companyId,
      contactId: args.contactId,
      closeDate: args.closeDate,
    });
  },
});

export const setStage = mutation({
  args: { id: v.id("deals"), stage: STAGE },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    await ctx.db.patch(args.id, { stage: args.stage });
  },
});

export const remove = mutation({
  args: { id: v.id("deals") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    await ctx.db.delete(args.id);
  },
});
