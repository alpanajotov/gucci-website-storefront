/** Editorial content. Products live in the database (see src/db). */

export const SITE_NAME = "Storefront";

export type Photo = { src: string; alt: string };

// Free Unsplash photos, hot-linked and resized by next/image.
const photo = (id: string, alt: string): Photo => ({
  src: `https://images.unsplash.com/photo-${id}?w=2400&q=80`,
  alt,
});

export const hero = photo(
  "1603189343302-e603f7add05a",
  "Model in a wide-sleeved black jacket against a white studio wall",
);

export const editorial = photo("1538329972958-465d6d2144ed", "Model in a yellow jacket lifting their sunglasses");

export const categories = [
  { name: "Women", href: "#collections", image: photo("1759771716258-a5fa301adc32", "Model in a black leather coat") },
  { name: "Men", href: "#collections", image: photo("1642886513308-d21acc15057d", "Model in a long dark coat carrying a bag") },
  { name: "Bags", href: "#bags", image: photo("1691480250099-a63081ecfcb8", "Tan leather handbag") },
  { name: "Shoes", href: "#new-in", image: photo("1638609348722-aa2a3a67db26", "Tan leather lace-up boot on an olive backdrop") },
];

export const collections = [
  {
    name: "Soft tailoring",
    line: "Long lines in olive and brown.",
    href: "#new-in",
    image: photo("1700748910941-44f7577b0ba2", "Model in a brown coat holding a small black bag"),
  },
  {
    name: "The camel coat",
    line: "One layer for every morning.",
    href: "#new-in",
    image: photo("1619603364904-c0498317e145", "Model in a camel coat over a brown roll neck"),
  },
];

