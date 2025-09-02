import { z } from "zod"

export const certificateSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  issuer: z.string().min(1, "Issuer is required").max(200),
  issueDate: z.string().min(1, "Issue date is required"),
  expireDate: z.string().optional(),
  credentialId: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  url: z.string().url().optional().or(z.literal("")),
  tags: z.array(z.string()).default([]),
  order: z.number().default(0),
}).refine((data) => {
  if (data.expireDate && data.issueDate) {
    return new Date(data.expireDate) >= new Date(data.issueDate)
  }
  return true
}, {
  message: "Expiry date must be after issue date",
  path: ["expireDate"]
})

export type CertificateFormData = z.infer<typeof certificateSchema>
