import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,
  services: defineTable({
    title: v.string(),
    slug: v.string(),
    description: v.optional(v.string()),
    icon: v.optional(v.string()),
    featured: v.boolean(),
    displayOrder: v.number(),
  }).index("by_slug", ["slug"]),

  projects: defineTable({
    title: v.string(),
    slug: v.string(),
    clientId: v.optional(v.id("clients")),
    challenge: v.optional(v.string()),
    solution: v.optional(v.string()),
    results: v.optional(v.string()),
    coverImage: v.optional(v.string()),
    featured: v.boolean(),
    status: v.union(v.literal("DRAFT"), v.literal("ACTIVE"), v.literal("ARCHIVED")),
  }).index("by_slug", ["slug"]),

  clients: defineTable({
    companyName: v.string(),
    website: v.optional(v.string()),
    industry: v.optional(v.string()),
    logo: v.optional(v.string()),
    contactName: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    status: v.optional(v.string()),
  }),

  technologies: defineTable({
    name: v.string(),
    icon: v.optional(v.string()),
    website: v.optional(v.string()),
  }),

  projectTechnologies: defineTable({
    projectId: v.id("projects"),
    technologyId: v.id("technologies"),
  }),

  testimonials: defineTable({
    clientId: v.optional(v.id("clients")),
    projectId: v.optional(v.id("projects")),
    author: v.string(),
    role: v.optional(v.string()),
    company: v.optional(v.string()),
    rating: v.optional(v.number()),
    quote: v.string(),
  }),

  blogPosts: defineTable({
    title: v.string(),
    slug: v.string(),
    excerpt: v.optional(v.string()),
    content: v.optional(v.string()),
    categoryId: v.optional(v.id("blogCategories")),
    featured: v.boolean(),
    publishedAt: v.optional(v.number()),
  }).index("by_slug", ["slug"]),

  blogCategories: defineTable({
    name: v.string(),
    slug: v.string(),
  }),

  blogTags: defineTable({
    name: v.string(),
    slug: v.string(),
  }),

  blogPostTags: defineTable({
    postId: v.id("blogPosts"),
    tagId: v.id("blogTags"),
  }),

  media: defineTable({
    filename: v.string(),
    bucket: v.string(),
    mimeType: v.string(),
    width: v.optional(v.number()),
    height: v.optional(v.number()),
    size: v.optional(v.number()),
  }),

  navigation: defineTable({
    title: v.string(),
    href: v.string(),
    order: v.number(),
  }),

  footerLinks: defineTable({
    section: v.string(),
    label: v.string(),
    href: v.string(),
  }),

  faqs: defineTable({
    question: v.string(),
    answer: v.string(),
    displayOrder: v.number(),
  }),

  settings: defineTable({
    siteName: v.optional(v.string()),
    logo: v.optional(v.string()),
    seo: v.optional(v.any()),
    socials: v.optional(v.any()),
  }),

  auditLogs: defineTable({
    userId: v.optional(v.id("users")),
    action: v.string(),
    resource: v.string(),
    before: v.optional(v.any()),
    after: v.optional(v.any()),
    ip: v.optional(v.string()),
  }),


  leads: defineTable({
    source: v.string(),
    status: v.union(
      v.literal("NEW"),
      v.literal("CONTACTED"),
      v.literal("QUALIFIED"),
      v.literal("LOST"),
    ),
    value: v.optional(v.number()),
    owner: v.optional(v.string()),
    notes: v.optional(v.string()),
    nextFollowUp: v.optional(v.number()),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    message: v.optional(v.string()),
  }).index("by_status", ["status"]),

  contacts: defineTable({
    name: v.string(),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    title: v.optional(v.string()),
    companyId: v.optional(v.id("companies")),
  }),

  companies: defineTable({
    name: v.string(),
    industry: v.optional(v.string()),
    website: v.optional(v.string()),
    logo: v.optional(v.string()),
    notes: v.optional(v.string()),
  }),

  deals: defineTable({
    title: v.string(),
    stage: v.union(
      v.literal("NEW"),
      v.literal("CONTACTED"),
      v.literal("PROPOSAL"),
      v.literal("WON"),
      v.literal("LOST"),
    ),
    value: v.optional(v.number()),
    owner: v.optional(v.string()),
    companyId: v.optional(v.id("companies")),
    contactId: v.optional(v.id("contacts")),
    closeDate: v.optional(v.number()),
  }).index("by_stage", ["stage"]),

  activities: defineTable({
    subjectId: v.optional(v.string()),
    type: v.string(),
    note: v.optional(v.string()),
    performedBy: v.optional(v.string()),
    at: v.number(),
  }),

  tasks: defineTable({
    projectId: v.id("projects"),
    title: v.string(),
    status: v.union(v.literal("TODO"), v.literal("IN_PROGRESS"), v.literal("DONE")),
    order: v.number(),
    assignee: v.optional(v.string()),
  }).index("by_project", ["projectId"]),

  fileLinks: defineTable({
    projectId: v.id("projects"),
    name: v.string(),
    url: v.string(),
    kind: v.union(v.literal("FILE"), v.literal("LINK")),
  }).index("by_project", ["projectId"]),

  documents: defineTable({
    kind: v.union(v.literal("PROPOSAL"), v.literal("INVOICE")),
    title: v.string(),
    number: v.string(),
    companyId: v.optional(v.id("companies")),
    dealId: v.optional(v.id("deals")),
    status: v.union(v.literal("DRAFT"), v.literal("SENT"), v.literal("PAID")),
    lineItems: v.array(
      v.object({
        description: v.string(),
        quantity: v.number(),
        unitPrice: v.number(),
      }),
    ),
    total: v.number(),
    createdAt: v.number(),
  }),

  resources: defineTable({
    section: v.string(),
    name: v.string(),
    url: v.optional(v.string()),
    purpose: v.optional(v.string()),
  }),
});;

