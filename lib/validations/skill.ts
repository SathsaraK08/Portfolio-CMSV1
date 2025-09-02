import { z } from "zod"

export const skillSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  level: z.number().min(0).max(100),
  category: z.string().optional(),
  order: z.number().default(0),
})

export type SkillFormData = z.infer<typeof skillSchema>
