import Image from "next/image";
import { Announcement } from "@/components/site/announcement";
import { ProductSection } from "@/components/site/product-section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { MediaFrame } from "@/components/ui/media-frame";
import { TextLink } from "@/components/ui/text-link";
import { categories, collections, editorial, hero } from "@/data/content";
import { getByCategory, getNewArrivals } from "@/db/queries";

export default async function Home() {
  const [newArrivals, bags] = await Promise.all([getNewArrivals(), getByCategory("bags")]);

  return (
    <>
      <Announcement />
      <SiteHeader overlay />

      <main>
        {/* Pulled up so the header sits on the photograph. */}
        <div className="relative -mt-header">
          <MediaFrame
            ratio="hero"
            tone="stage"
            overlay={
              <>
                <h1 className="type-display">The winter edit</h1>
                <div className="flex flex-wrap justify-center gap-3">
                  <ButtonLink href="/new-in" variant="inverse">Shop new in</ButtonLink>
                  <ButtonLink href="#collections" variant="inverse">See collections</ButtonLink>
                </div>
              </>
            }
          >
            <Image {...hero} alt={hero.alt} fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover object-top" />
            {/* Keeps the white header readable over light photography. */}
            <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-scrim to-transparent" />
          </MediaFrame>
        </div>

        <nav aria-label="Categories">
          <ul className="grid grid-cols-2 gap-seam pt-seam lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category.name}>
                <a href={category.href} className="group block">
                  <MediaFrame>
                    <Image
                      {...category.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-glide group-hover:scale-[1.03]"
                    />
                  </MediaFrame>
                  <span className="type-small flex min-h-tap items-center justify-center py-4">
                    <span className="link-nav group-hover:decoration-current">{category.name}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ProductSection
          id="new-in"
          title="New in"
          products={newArrivals}
          action={<TextLink href="/new-in" variant="nav" className="type-small">View all</TextLink>}
        />

        <Section id="collections" aria-labelledby="collections-title" className="pb-0">
          <Container className="mb-6">
            <h2 id="collections-title" className="type-heading">Featured collections</h2>
          </Container>
          <ul className="grid gap-seam md:grid-cols-2">
            {collections.map((collection) => (
              <li key={collection.name}>
                <MediaFrame
                  overlay={
                    <>
                      <div>
                        <h3 className="type-title">{collection.name}</h3>
                        <p className="type-lead">{collection.line}</p>
                      </div>
                      <ButtonLink href={collection.href} variant="inverse" aria-label={`Shop ${collection.name}`}>
                        Shop the look
                      </ButtonLink>
                    </>
                  }
                >
                  <Image {...collection.image} alt={collection.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </MediaFrame>
              </li>
            ))}
          </ul>
        </Section>

        <Section>
          <Container width="prose" className="text-center">
            <p className="type-title">Fewer pieces, chosen well. Leather, wool and shapes that outlast a season.</p>
          </Container>
        </Section>

        <MediaFrame
          ratio="hero"
          tone="stage"
          overlay={
            <>
              <h2 className="type-display">Colour, carried</h2>
              <ButtonLink href="#bags" variant="inverse">Shop bags</ButtonLink>
            </>
          }
        >
          <Image {...editorial} alt={editorial.alt} fill sizes="100vw" className="object-cover" />
        </MediaFrame>

        <ProductSection id="bags" title="Bags" products={bags} />
        <div className="h-section" />
      </main>

      <SiteFooter />
    </>
  );
}
