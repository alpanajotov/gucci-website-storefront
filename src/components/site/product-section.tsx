import Image from "next/image";
import { Container, ProductGrid, Section } from "@/components/ui/layout";
import { ProductCard } from "@/components/ui/product-card";
import { formatPrice, productLabel, type Product } from "@/lib/product";

/** A titled row of four product tiles. */
export function ProductSection({ id, title, products }: { id: string; title: string; products: Product[] }) {
  return (
    <Section id={id} aria-labelledby={`${id}-title`} className="pb-0">
      <Container className="mb-6">
        <h2 id={`${id}-title`} className="type-heading">{title}</h2>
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
