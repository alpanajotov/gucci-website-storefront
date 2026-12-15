import "server-only";

import { and, asc, desc, eq, inArray, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import type { Product } from "@/lib/product";
import { getDb } from "./index";
import { categories, products } from "./schema";

function selectProducts() {
  return getDb()
    .select({ product: products, category: { slug: categories.slug, name: categories.name } })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id));
}

type Row = Awaited<ReturnType<typeof selectProducts>>[number];

const toProduct = ({ product, category }: Row): Product => ({
  id: product.slug,
  name: product.name,
  price: product.priceCents,
  image: { src: product.imageUrl, alt: product.imageAlt },
  description: product.description,
  details: product.details,
  sizes: product.sizes ?? undefined,
  stock: product.stock,
  isNew: product.isNew,
  category,
});

/** Cached reads are refreshed about once a minute. */
function cached() {
  cacheTag("products");
  cacheLife("minutes");
}

/** Newest first; products added together keep their catalog order. */
const newestFirst = [desc(products.createdAt), asc(products.id)];

/** The four newest, for the homepage row. */
export async function getNewArrivals() {
  "use cache";
  cached();
  const rows = await selectProducts().where(eq(products.isNew, true)).orderBy(...newestFirst).limit(4);
  return rows.map(toProduct);
}

/** Every product flagged new, for the New in page. */
export async function getAllNewArrivals() {
  "use cache";
  cached();
  const rows = await selectProducts().where(eq(products.isNew, true)).orderBy(...newestFirst);
  return rows.map(toProduct);
}

/** Products of one category that are not already shown under "New in". */
export async function getByCategory(slug: string) {
  "use cache";
  cached();
  const rows = await selectProducts()
    .where(and(eq(categories.slug, slug), eq(products.isNew, false)))
    .orderBy(asc(products.id))
    .limit(4);
  return rows.map(toProduct);
}

export async function getProduct(slug: string) {
  "use cache";
  cached();
  const [row] = await selectProducts().where(eq(products.slug, slug)).limit(1);
  return row ? toProduct(row) : undefined;
}

/** Same category first, topped up from the others. */
export async function getRelated(slug: string, categorySlug: string) {
  "use cache";
  cached();
  const rows = await selectProducts()
    .where(ne(products.slug, slug))
    .orderBy(desc(sql`${categories.slug} = ${categorySlug}`), asc(products.id))
    .limit(4);
  return rows.map(toProduct);
}

export async function getAllSlugs() {
  "use cache";
  cached();
  const rows = await getDb().select({ slug: products.slug }).from(products).orderBy(asc(products.id));
  return rows.map((row) => row.slug);
}

/** For the bag: always current, never cached. */
export async function getProductsBySlugs(slugs: string[]) {
  if (slugs.length === 0) return [];
  const rows = await selectProducts().where(inArray(products.slug, slugs));
  return rows.map(toProduct);
}
