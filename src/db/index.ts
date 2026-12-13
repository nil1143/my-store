import "server-only";
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { env } from "@/lib/env";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

export const db = drizzle({
  client: new Pool({ connectionString: env.DATABASE_URL }),
});
