import type { Metadata } from "next";
import { Announcement } from "@/components/site/announcement";
import { ProductSection } from "@/components/site/product-section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { SITE_NAME } from "@/data/content";
import { getAllNewArrivals } from "@/db/queries";

export const metadata: Metadata = {
  title: `New in | ${SITE_NAME}`,
  description: "The latest arrivals: new bags and shoes, added most recently first.",
};

export default async function NewInPage() {
  const products = await getAllNewArrivals();

  return (
    <>
      <Announcement />
      <SiteHeader />

      <main>
        {products.length > 0 ? (
          <ProductSection id="new-in" title="New in" heading="h1" products={products} />
        ) : (
          <Section>
            <Container className="flex flex-col items-start gap-6">
              <h1 className="type-heading">New in</h1>
              <p className="type-lead">Nothing new at the moment. Please check back soon.</p>
              <ButtonLink href="/">Back to the homepage</ButtonLink>
            </Container>
          </Section>
        )}
        <div className="h-section" />
      </main>

      <SiteFooter />
    </>
  );
}
