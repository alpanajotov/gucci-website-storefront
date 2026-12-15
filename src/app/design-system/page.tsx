import type { Metadata } from "next";
import { Button, ButtonLink } from "@/components/ui/button";
import { CategoryRail } from "@/components/ui/category-rail";
import { Container, ProductGrid, Section } from "@/components/ui/layout";
import { MediaFrame } from "@/components/ui/media-frame";
import { ProductCard } from "@/components/ui/product-card";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = { title: "Design system" };

const colors = [
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["stage", "bg-stage"],
  ["surface", "bg-surface"],
  ["paper", "bg-paper"],
  ["line", "bg-line"],
  ["danger", "bg-danger"],
  ["success", "bg-success"],
];

const type = [
  ["type-display", "Winter collection"],
  ["type-title", "Made to be carried"],
  ["type-heading", "Product details"],
  ["type-lead", "Small leather tote"],
  ["type-body", "Free returns within 30 days."],
  ["type-small", "Available in three colours"],
  ["type-label", "Add to bag"],
  ["type-price", "€ 1,250"],
];

// Placeholder products. Real photography goes in MediaFrame.
const products = [
  { name: "Small leather tote", price: "€ 1,250", tag: "New" },
  { name: "Canvas weekend bag with shoulder strap", price: "€ 1,480" },
  { name: "Suede loafer", price: "€ 690" },
  { name: "Wool overshirt", price: "€ 540", tag: "Low stock" },
];

export default function DesignSystemPage() {
  return (
    <main>
      <MediaFrame
        ratio="hero"
        tone="stage"
        overlay={
          <>
            <h1 className="type-display">Design system</h1>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href="#products" variant="inverse">Products</ButtonLink>
              <ButtonLink href="#controls" variant="inverse">Controls</ButtonLink>
            </div>
          </>
        }
      />

      <CategoryRail
        label="Sections"
        items={[
          { name: "Overview", href: "/design-system", current: true },
          { name: "Colour", href: "#colour" },
          { name: "Typography", href: "#type" },
          { name: "Products", href: "#products" },
          { name: "Controls", href: "#controls" },
          { name: "Product detail", href: "#detail" },
          { name: "Home", href: "/" },
        ]}
      />

      <Section id="colour">
        <Container>
          <h2 className="type-heading mb-6">Colour</h2>
          <ul className="grid grid-cols-2 gap-seam sm:grid-cols-4 lg:grid-cols-8">
            {colors.map(([name, swatch]) => (
              <li key={name}>
                <div className={`h-24 border ${swatch}`} />
                <p className="type-small pt-2">{name}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="type" className="border-t">
        <Container>
          <h2 className="type-heading mb-6">Typography</h2>
          <dl>
            {type.map(([role, sample]) => (
              <div key={role} className="grid gap-1 border-b py-4 md:grid-cols-[10rem_1fr] md:items-baseline">
                <dt className="type-small text-muted">{role}</dt>
                <dd className={role}>{sample}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section id="products" className="border-t pb-0">
        <Container>
          <h2 className="type-heading mb-6">Products</h2>
        </Container>
        <ProductGrid>
          {products.map((product) => (
            <ProductCard key={product.name} href="#detail" {...product} />
          ))}
        </ProductGrid>
      </Section>

      <Section id="controls" className="border-t">
        <Container className="flex flex-col gap-8">
          <h2 className="type-heading">Buttons, links and fields</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Add to bag</Button>
            <Button variant="secondary">Save for later</Button>
            <Button disabled>Sold out</Button>
          </div>
          <div className="flex flex-wrap gap-8">
            <TextLink href="#controls">Size guide</TextLink>
            <TextLink href="#controls" variant="nav">Delivery and returns</TextLink>
          </div>
          <div className="grid max-w-xl gap-6">
            <label className="type-small">
              Email
              <input type="email" className="field" placeholder="name@example.com" />
            </label>
            <label className="type-small">
              Postcode
              <input className="field" aria-invalid="true" aria-describedby="postcode-error" defaultValue="12" />
              <span id="postcode-error" className="mt-1 block text-danger">Enter the full postcode.</span>
            </label>
          </div>
        </Container>
      </Section>

      <div id="detail">
        <MediaFrame ratio="hero" tone="stage" />
        <Section>
          <Container className="grid-detail">
            <div>
              <p className="type-small text-muted">New</p>
              <h2 className="type-lead">Small leather tote</h2>
              <p className="type-price mt-3">€ 1,250</p>
              <p className="type-body mt-8 max-w-prose">
                Full-grain leather with a detachable strap and one inner pocket.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4">
              <Button block>Add to bag</Button>
              <p className="type-small">Delivery in 2 to 4 working days.</p>
              <TextLink href="#detail" className="type-small">Find in a store</TextLink>
            </div>
          </Container>
        </Section>
      </div>
    </main>
  );
}
