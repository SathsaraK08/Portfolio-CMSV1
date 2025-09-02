import { z } from "zod"

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  slug: z.string().min(1, "Slug is required").max(100).regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  description: z.string().optional(),
  techStack: z.array(z.string()).default([]),
  githubUrl: z.string().url().optional().or(z.literal("")),
  liveUrl: z.string().url().optional().or(z.literal("")),
  imageUrl: z.string().url().optional().or(z.literal("")),
  gallery: z.array(z.string().url()).default([]),
  featured: z.boolean().default(false),
  order: z.number().default(0),
  published: z.boolean().default(true),
})

export type ProjectFormData = z.infer<typeof projectSchema>
