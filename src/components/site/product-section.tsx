import Image from "next/image";
import type { ReactNode } from "react";
import { Container, ProductGrid, Section } from "@/components/ui/layout";
import { ProductCard } from "@/components/ui/product-card";
import { formatPrice, productLabel, type Product } from "@/lib/product";

/** A titled grid of product tiles. `heading="h1"` makes it the page's own title. */
export function ProductSection({
  id,
  title,
  products,
  heading: Heading = "h2",
  action,
}: {
  id: string;
  title: string;
  products: Product[];
  heading?: "h1" | "h2";
  /** A link shown beside the title, such as "View all". */
  action?: ReactNode;
}) {
  return (
    <Section id={id} aria-labelledby={`${id}-title`} className="pb-0">
      <Container className="mb-6 flex items-baseline justify-between gap-6">
        <Heading id={`${id}-title`} className="type-heading">{title}</Heading>
        {action}
      </Container>
      {/* Four items fill two or four columns; three columns would leave one alone. */}
      <ProductGrid className="md:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            href={`/products/${product.id}`}
            name={product.name}
            price={formatPrice(product.price)}
            tag={productLabel(product)}
            media={
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            }
          />
        ))}
      </ProductGrid>
    </Section>
  );
}
