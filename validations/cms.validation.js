import { z } from 'zod'

const validationCms = z.object({
  title: z.string().min(5).max(255),
  description: z.string().min(10).max(255)
})

export const validateCms = (data) => {
  return validationCms.safeParse(data)
}
