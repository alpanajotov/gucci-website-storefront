# Plan: products, categories and stock in PostgreSQL (Drizzle ORM)

Status (2026-12-14): **implemented** on Neon (project `broad-pond-79075548`,
branch `br-dark-block-bgddcz7n`). The storefront reads products and stock from
the database. Sections below describe the state before the change.

Local setup: copy `.env.example` to `.env.local`, add the connection string,
then `npm run db:migrate` and `npm run db:seed`.

## 1. How the store uses product data today

Everything is in `src/data/catalog.ts`: 8 products in two arrays.

| Where | Uses | Runs on |
|---|---|---|
| Homepage | `newArrivals`, `bags`, plus editorial content | server, static |
| Product page | `products`, `getProduct`, `sectionOf`, `generateStaticParams`, metadata | server |
| `ProductSection` | `Product` type, `formatPrice` | server |
| `lib/bag.ts`, `BagDrawer` | `getProduct` to validate lines, name, price, subtotal | **browser** |
| Header, footer | `SITE_NAME` only | both |

Fields read: `id` (also the URL slug and the bag key), `name`, `price`, `image`,
`tag`, `description`, `details`, `sizes`.

What this means for the design:

- **The bag is the hard part.** It imports the catalog in the browser, and the
  browser cannot query the database.
- **"New in" and "Bags" are homepage sections, not categories.** The real
  categories in the data are Bags (6) and Shoes (2).
- **Tags mix two things.** "New" is a choice; "Low stock" follows from stock.
- **Sizes are not variants.** They stay a list on the product, so stock is per
  product, not per size.

## 2. Database structure

```
categories 1 ────< many products
```

**categories**

| Column | Type | Rules |
|---|---|---|
| `id` | integer identity | primary key |
| `slug` | text | not null, unique |
| `name` | text | not null |

**products**

| Column | Type | Rules |
|---|---|---|
| `id` | integer identity | primary key |
| `category_id` | integer | not null, references `categories.id`, on delete restrict, indexed |
| `slug` | text | not null, unique |
| `name` | text | not null |
| `description` | text | not null |
| `details` | text[] | not null, default empty |
| `sizes` | text[] | null when not sold by size |
| `price_cents` | integer | not null, check `>= 0` (euros) |
| `stock` | integer | not null, default 0, check `>= 0` |
| `image_url` | text | not null |
| `image_alt` | text | not null |
| `is_new` | boolean | not null, default false |
| `created_at` | timestamptz | not null, default now |

Choices:

- **Stock is a column**, not a table. A separate table pays off with variants or
  several warehouses, and can be added by a later migration.
- **One image per product**, because that is all the store shows.
- **Money is stored in cents** to avoid rounding errors.
- **Hero, collections, category tiles and banner stay in code.** They are
  editorial content, and Women and Men have no products behind them.

## 3. Files

**Add**

| File | Purpose |
|---|---|
| `drizzle.config.ts` | Drizzle Kit settings, loads `DATABASE_URL` |
| `src/db/schema.ts` | the two tables and their relation |
| `src/db/index.ts` | connection, reused across dev reloads |
| `src/db/queries.ts` | server-only reads, cached |
| `src/db/seed.ts` | loads the 8 products, safe to run twice |
| `drizzle/*.sql` | generated migrations, kept in the repo |
| `src/app/api/products/route.ts` | `GET ?ids=a,b` for the bag |
| `src/lib/product.ts` | `Product` type and `formatPrice(cents)`, safe for the browser |
| `.env.example` | `DATABASE_URL=` |

**Change**

| File | Change |
|---|---|
| `src/data/catalog.ts` | becomes `content.ts`: site name and editorial content only |
| `src/app/page.tsx` | async; reads "new in" and "bags" from queries |
| `src/app/products/[slug]/page.tsx` | queries for product, related and static params |
| `src/lib/bag.ts` | no catalog import; checks only the shape of stored lines |
| `src/components/site/bag-drawer.tsx` | fetches its products; loading and error states |
| `src/components/site/purchase-form.tsx` | takes `stock`; "Sold out" state |
| `src/components/site/product-section.tsx` | label derived from `isNew` and `stock` |
| header, footer | import path for `SITE_NAME` |
| `package.json` | dependencies and `db:*` scripts |
| `.gitignore` | allow `.env.example` (`.env*` is ignored today) |
| `docs/design-system.md` | data source |

Dependencies: `drizzle-orm`, `pg`; dev: `drizzle-kit`, `tsx`, `@types/pg`.

## 4. How the storefront reads the database

Queries return the same `Product` shape the components use now (`id` is the
slug), so the UI barely changes.

| Query | Used by | Rule |
|---|---|---|
| `getNewArrivals()` | homepage | `is_new`, limit 4 |
| `getByCategory("bags")` | homepage | category Bags, not new, limit 4 |
| `getProduct(slug)` | product page, metadata | |
| `getRelated(product)` | product page | same category first, then others, limit 4 |
| `getProductsBySlugs(slugs)` | bag API | |
| `getAllSlugs()` | `generateStaticParams` | |

**Caching.** The project has Cache Components on, so queries use `"use cache"`
with `cacheTag("products")` and `cacheLife("minutes")`. Pages stay prerendered,
and a stock or price change shows up after about a minute. The bag API reads
directly, without the cache.

**Bag.** `localStorage` keeps only slug, size and quantity, as now. When the
drawer has lines it calls `/api/products?ids=…`, drops lines that no longer
exist, and limits each product to `min(9, stock)` across its sizes. The header
count keeps working without a request. This adds no cart tables.

**Stock.** 0 shows "Sold out" and disables the button; 1 to 3 shows "Low stock".
Nothing reduces stock, because there are no orders.

**Visible differences from today**

- All four "New in" products get the "New" label (today two have it).
- "You may also like" groups by category, so a boot suggests the other boot first.

## 5. Migration approach

1. **Database.** Provide a PostgreSQL connection string in `.env.local`. This
   machine has no PostgreSQL, Docker or Homebrew, so either Postgres.app (local)
   or a hosted database such as Neon is needed. The code is the same for both.
2. **Schema.** Write `schema.ts`, run `drizzle-kit generate`, read the SQL, then
   `drizzle-kit migrate`. Avoid `drizzle-kit push`, which leaves no history.
3. **Seed.** Copy the 8 products, upserting on `slug`. Stock: 2 for the flap bag
   (keeps its "Low stock" label), 10 for the rest.
4. **Switch reads.** Queries first, then homepage and product page, then the bag.
5. **Remove** the product arrays from the code once the pages match.
6. **Verify.** Type check, lint, build; compare pages before and after; test
   sold out, an unknown product, an old saved bag and the database being down.

Rollback: the arrays stay until step 5. The project is not a git repository, so
`git init` and a first commit before starting would make undoing easy.

## 6. Things to accept

- **The build needs a reachable, seeded database.** With Cache Components,
  `generateStaticParams` must return at least one product.
<!-- coderabbit-ai-generated:v1 -->

<!-- coderabbit-ai-generated-section:v1:a44083339aaf41a1ff808ed55292766b25e2b0ba60ff75da58d6fd806d7960ff -->

- There is no admin screen; products and stock are edited with SQL or
  `npm run db:studio`. The Studio command requires Node.js 22.15+ (or 23.5+
  on the 23.x line), listens only on `127.0.0.1`, and accepts browser requests
  only from `https://local.drizzle.studio`. Use the npm script since invoking
  Drizzle Kit Studio directly bypasses these controls.

<!-- /coderabbit-ai-generated:v1 -->
- Stock per size needs variants, which are out of scope for now.
