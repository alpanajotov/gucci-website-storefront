import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { existsSync } from "node:fs";
import { Client } from "pg";
import { bags, newArrivals } from "./seed-data";
import { categories, products } from "./schema";

/**
 * Loads the sample catalog. Rows that already exist are left alone, so running
 * it again never overwrites stock or prices you have edited.
 */
export async function seed(db: NodePgDatabase) {
  await db
    .insert(categories)
    .values([
      { slug: "bags", name: "Bags" },
      { slug: "shoes", name: "Shoes" },
    ])
    .onConflictDoNothing();

  const ids = new Map((await db.select().from(categories)).map((row) => [row.slug, row.id]));

  await db
    .insert(products)
    .values(
      [...newArrivals, ...bags].map((product) => ({
        categoryId: ids.get(product.sizes ? "shoes" : "bags")!,
        slug: product.id,
        name: product.name,
        description: product.description,
        details: product.details,
        sizes: product.sizes ?? null,
        priceCents: product.price * 100,
        stock: product.id === "flap-bag" ? 2 : 10,
        imageUrl: product.image.src,
        imageAlt: product.image.alt,
        isNew: newArrivals.includes(product),
      })),
    )
    .onConflictDoNothing();
}

async function main() {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set. See .env.example.");
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await seed(drizzle(client));
    console.log("Seed finished.");
  } finally {
    await client.end();
  }
}

// Run only when executed directly, not when imported.
if (process.argv[1]?.endsWith("seed.ts")) void main();
