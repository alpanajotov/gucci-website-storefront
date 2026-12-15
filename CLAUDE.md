# Storefront

A sample fashion store (Next.js, Tailwind). This is its own project, not the
calorie tracker described in the parent folder's `CLAUDE.md`.

@AGENTS.md

## Database decisions

PostgreSQL on **Neon**, accessed with **Drizzle ORM** and the `pg` driver.

- Neon project `broad-pond-79075548`, organization `org-odd-lake-36920843`,
  branch `br-dark-block-bgddcz7n` (named `production`, the default branch).
- `DATABASE_URL` lives in `.env.local`. Never commit, print or copy it elsewhere.
- That branch is production: ask before destructive SQL or changing its data.

### Scope

Only `categories` and `products` (with stock). Carts, orders, payments, reviews,
wishlists and product variants are deliberately left out for now.

### Schema

- One category has many products; deleting a category that has products is blocked.
- Stock is a column on `products`, one number per product, not per size.
- `sizes` is a text list on the product (null when not sold by size).
- Money is stored in euro cents (`price_cents`).
- One image per product (`image_url`, `image_alt`).
- "New in" is the `is_new` flag, not a category. "Low stock" (1 to 3) and
  "Sold out" (0) are derived from stock, not stored.
- Hero, collections, category tiles and banner are editorial content and stay in
  code (`src/data/content.ts`).

### How the app reads it

- All queries are in `src/db/queries.ts` (server only). Components get the
  `Product` type from `src/lib/product.ts`, where `id` is the slug.
- Page queries use `"use cache"` with `cacheTag("products")` and
  `cacheLife("minutes")`. The bag's `/api/products` route is never cached.
- The bag stays in `localStorage` (slug, size, quantity) and is reconciled
  against the database when opened. Limit per product: `min(9, stock)`.
- Nothing reduces stock, because there are no orders.
- `npm run build` needs a reachable, seeded database.

### Changing the schema

Edit `src/db/schema.ts`, then `npm run db:generate`, read the SQL in `drizzle/`,
and `npm run db:migrate`. Do not use `drizzle-kit push`. The seed
(`npm run db:seed`) only adds missing rows; it never overwrites edits.

Do not run `drizzle-kit studio` (any version before a documented fix): it answers
any website's requests with your database login. Use the Neon console or SQL.

Background: `docs/database-plan.md`.
