/** The product shape the storefront renders. Safe to import in the browser. */
export type Product = {
  /** The slug: used in URLs and by the bag. */
  id: string;
  name: string;
  /** Euro cents. */
  price: number;
  image: { src: string; alt: string };
  description: string;
  details: string[];
  /** Only for products sold by size. */
  sizes?: string[];
  stock: number;
  isNew: boolean;
  category: { slug: string; name: string };
};

const euros = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
export const formatPrice = (cents: number) => euros.format(cents / 100);

export const MAX_QUANTITY = 9;

/** How many of one product a shopper can hold, across all its sizes. */
export const purchaseLimit = (stock: number) => Math.min(MAX_QUANTITY, stock);

export function productLabel({ stock, isNew }: Pick<Product, "stock" | "isNew">) {
  if (stock === 0) return "Sold out";
  if (stock <= 3) return "Low stock";
  return isNew ? "New" : undefined;
}
