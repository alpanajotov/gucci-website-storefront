import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// One pool per process, kept across dev-server reloads.
const globalForDb = globalThis as unknown as { pool?: Pool };

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See .env.example.");
  if (!globalForDb.pool) {
    globalForDb.pool = new Pool({ connectionString: url, max: 5 });
    // Neon closes idle connections; without a listener that would crash the process.
    globalForDb.pool.on("error", (error) => console.error("Database connection lost:", error.message));
  }
  return drizzle(globalForDb.pool);
}
