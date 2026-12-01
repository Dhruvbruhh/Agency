import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("leads").order("desc").collect();
  },
});

export const getById = query({
  args: { id: v.id("leads") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

/**
 * Public entry point: the website contact form creates a lead here.
 * Unauthenticated by design — this is a lead capture endpoint.
 */
export const createLead = mutation({
  args: {
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    message: v.optional(v.string()),
    service: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("leads", {
      source: "website-form",
      status: "NEW",
      name: args.name,
      email: args.email,
      phone: args.phone,
      message: [args.service, args.message].filter(Boolean).join("\n\n") || undefined,
    });
  },
});

export const create = mutation({
  args: {
    source: v.string(),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    value: v.optional(v.number()),
    owner: v.optional(v.string()),
    notes: v.optional(v.string()),
    nextFollowUp: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    return await ctx.db.insert("leads", {
      source: args.source,
      status: "NEW",
      value: args.value,
      owner: args.owner,
      notes: args.notes,
      nextFollowUp: args.nextFollowUp,
      name: args.name,
      email: args.email,
      phone: args.phone,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("leads"),
    status: v.optional(
      v.union(v.literal("NEW"), v.literal("CONTACTED"), v.literal("QUALIFIED"), v.literal("LOST")),
    ),
    value: v.optional(v.number()),
    owner: v.optional(v.string()),
    notes: v.optional(v.string()),
    nextFollowUp: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    await ctx.db.patch(args.id, {
      status: args.status,
      value: args.value,
      owner: args.owner,
      notes: args.notes,
      nextFollowUp: args.nextFollowUp,
    });
  },
});

export const remove = mutation({
  args: { id: v.id("leads") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    await ctx.db.delete(args.id);
  },
});
