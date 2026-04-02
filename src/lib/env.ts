import { z } from 'zod'

const EnvSchema = z.object({
  CLOUDFLARE_ACCOUNT_ID: z.string(),
  CLOUDFLARE_DATABASE_ID: z.string(),
  CLOUDFLARE_D1_TOKEN: z.string()
})

export type EnvSchema = z.infer<typeof EnvSchema>

export default EnvSchema.parse(process.env)