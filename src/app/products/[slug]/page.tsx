import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Announcement } from "@/components/site/announcement";
import { ProductSection } from "@/components/site/product-section";
import { PurchaseForm } from "@/components/site/purchase-form";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { MediaFrame } from "@/components/ui/media-frame";
import { TextLink } from "@/components/ui/text-link";
import { SITE_NAME } from "@/data/content";
import { getAllSlugs, getProduct, getRelated } from "@/db/queries";
import { formatPrice, productLabel } from "@/lib/product";

export async function generateStaticParams() {
  return (await getAllSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return { title: `${product.name} | ${SITE_NAME}`, description: product.description };
}

async function ProductView({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  // "New in" products link back to that row; the rest to their category.
  const section = product.isNew
    ? { name: "New in", href: "/#new-in" }
    : { name: product.category.name, href: product.category.slug === "bags" ? "/#bags" : "/#new-in" };
  const related = await getRelated(product.id, product.category.slug);
  const label = productLabel(product);

  return (
    <>
      <div className="grid gap-seam lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
        <MediaFrame ratio="product" tone="stage" className="lg:aspect-square">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1024px) 65vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </MediaFrame>

        {/* Stays in view while a tall photograph scrolls. */}
        <div className="flex flex-col gap-6 px-gutter py-8 lg:sticky lg:top-header lg:self-start lg:py-12">
          <TextLink href={section.href} variant="nav" className="type-small self-start text-muted">
            {section.name}
          </TextLink>
          <div>
            {label && <p className="type-small text-muted">{label}</p>}
            <h1 className="type-title">{product.name}</h1>
            <p className="type-price mt-3">{formatPrice(product.price)}</p>
          </div>
          <PurchaseForm key={product.id} productId={product.id} sizes={product.sizes} stock={product.stock} />
          <div className="border-t pt-6">
            <h2 className="type-label mb-3">Product details</h2>
            <p className="type-body">{product.description}</p>
            <ul className="type-lead mt-3 list-inside list-disc">
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <ProductSection id="related" title="You may also like" products={related} />
      <div className="h-section" />
    </>
  );
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <>
      <Announcement />
      <SiteHeader />

      <main>
        {/* The frame of the page shows at once; the product streams into it. */}
        <Suspense fallback={<div className="min-h-svh bg-surface" aria-busy="true" />}>
          <ProductView params={params} />
        </Suspense>
      </main>

      <SiteFooter />
    </>
  );
}
