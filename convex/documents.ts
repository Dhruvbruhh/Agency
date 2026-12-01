import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

const KIND = v.union(v.literal("PROPOSAL"), v.literal("INVOICE"));
const STATUS = v.union(v.literal("DRAFT"), v.literal("SENT"), v.literal("PAID"));

export const list = query({
  args: { kind: v.optional(KIND) },
  handler: async (ctx, args) => {
    let q = ctx.db.query("documents").order("desc");
    if (args.kind) q = q.filter((d) => d.eq(d.field("kind"), args.kind));
    return await q.collect();
  },
});

export const getById = query({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const create = mutation({
  args: {
    kind: KIND,
    title: v.string(),
    number: v.string(),
    companyId: v.optional(v.id("companies")),
    dealId: v.optional(v.id("deals")),
    lineItems: v.array(
      v.object({
        description: v.string(),
        quantity: v.number(),
        unitPrice: v.number(),
      }),
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    const total = args.lineItems.reduce((sum, li) => sum + li.quantity * li.unitPrice, 0);
    return await ctx.db.insert("documents", {
      kind: args.kind,
      title: args.title,
      number: args.number,
      companyId: args.companyId,
      dealId: args.dealId,
      status: "DRAFT",
      lineItems: args.lineItems,
      total,
      createdAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("documents"),
    status: v.optional(STATUS),
    lineItems: v.optional(
      v.array(
        v.object({
          description: v.string(),
          quantity: v.number(),
          unitPrice: v.number(),
        }),
      ),
    ),
    companyId: v.optional(v.id("companies")),
    dealId: v.optional(v.id("deals")),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    const patched: Record<string, unknown> = {
      status: args.status,
      companyId: args.companyId,
      dealId: args.dealId,
    };
    if (args.lineItems) {
      patched.lineItems = args.lineItems;
      patched.total = args.lineItems.reduce((sum, li) => sum + li.quantity * li.unitPrice, 0);
    }
    await ctx.db.patch(args.id, patched);
  },
});

export const remove = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    await ctx.db.delete(args.id);
  },
});
