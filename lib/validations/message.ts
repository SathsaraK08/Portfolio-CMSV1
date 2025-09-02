import { z } from "zod"

export const messageSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address"),
  body: z.string().min(1, "Message is required").max(1000),
})

export const messageUpdateSchema = z.object({
  read: z.boolean(),
})

export type MessageFormData = z.infer<typeof messageSchema>
export type MessageUpdateData = z.infer<typeof messageUpdateSchema>
