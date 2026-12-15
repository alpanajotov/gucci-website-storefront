# Design system

## Reference study

A luxury fashion retailer's US site (home, handbag listing, product page) was
studied on 2026-12-14 for principles only. No text, images, fonts, logos or
brand colours from it are used here.

| Area | Observed | Rule here |
|---|---|---|
| Typography | One geometric sans; light large text, small bold uppercase labels, slightly tight tracking | Jost; roles in `typography.css` |
| Colour | Black and white, pale greys behind products; colour comes from the merchandise | Monochrome tokens; red and green only for status |
| Spacing | Wide side margins on desktop, narrow on phones; generous space under product text | `gutter`, `section`, `inset`, `seam` |
| Layout | Full-bleed imagery; contained text | `MediaFrame`, `container-page` |
| Navigation | Minimal header over imagery; one scrolling category line; current item bold uppercase | `CategoryRail`, `link-tab` |
| Product presentation | Cut-outs on off-white tiles, hairline gaps, name and price only | `ProductGrid`, `ProductCard` |
| Imagery | Large campaign photography with centred caption and buttons | `MediaFrame ratio="hero"` with `overlay` |
| Buttons | Square, solid black or white, small uppercase label | `.btn` variants |
| Borders | Hairlines only; no card outlines or shadows; underline fields | `line` token, `.field` |
| Product page | Full-width product stage, then details left and purchase right | `grid-detail` |
| Responsive | Grid of 2, 3, 4 columns; changes at 768 and 1024 px | `grid-products` |
| Motion | Slow, decelerating transitions | `ease-glide` |

## Using it

- Use tokens, not raw values. Tailwind's default colours, radii and shadows are removed.
- Choose a type role by job. Use uppercase only for headings and labels.
- One `btn-primary` per view. `btn-inverse` is for photography.
- `Button` performs an action; `ButtonLink` and `TextLink` navigate.
- Spacing that changes with screen size belongs in `tokens.css`, not in page classes.
- Preview everything at `/design-system`.

## Homepage

`src/app/page.tsx` composes the primitives: hero, category tiles, new in,
featured collections, statement, editorial banner, bags, footer. Sample content
and Unsplash photo IDs live in `src/data/content.ts` (products come from the database); the header and footer are
in `src/components/site/`.

## Product page

`src/app/products/[slug]/page.tsx`: photograph beside a sticky purchase column
from 1024 px, stacked below that. The reference uses a full-width stage with the
details underneath; the sample photos are too tight to crop that wide.
## Bag

`src/lib/bag.ts` keeps product ids, sizes and quantities in `localStorage`;
names, prices and stock come from `/api/products`. `BagDrawer` shows it, built on the
`Drawer` primitive that the menu also uses. There is no checkout.

## Not included yet

Collection pages, checkout, search, filter and sort.
