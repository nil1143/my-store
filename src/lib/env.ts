import "server-only"
import { z } from "zod"

const schema = z.object({ DATABASE_URL: z.url() })

const result = schema.safeParse(process.env)

if (!result.success) {
  const fieldErrors = z.flattenError(result.error).fieldErrors
  throw new Error(`Invalid environment variables: ${JSON.stringify(fieldErrors)}`)
}

export const env = result.data
