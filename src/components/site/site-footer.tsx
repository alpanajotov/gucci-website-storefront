import Link from "next/link";
import { SITE_NAME } from "@/data/content";

const columns = [
  { title: "Shop", links: [["New in", "/#new-in"], ["Bags", "/#bags"], ["Collections", "/#collections"]] },
  { title: "Project", links: [["Design system", "/design-system"], ["Back to top", "#top"]] },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-page section-space flex flex-col gap-12">
        <div className="grid grid-cols-2 gap-8 md:max-w-xl">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="type-label mb-3">{column.title}</h2>
              <ul>
                {column.links.map(([name, href]) => (
                  <li key={name}>
                    <Link href={href} className="link-nav type-small inline-flex min-h-tap items-center">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col items-center gap-4 border-t border-line-inverse pt-8 text-center">
          <p className="type-wordmark">{SITE_NAME}</p>
          <p className="type-small">A sample store. Products and prices are not real. Photography from Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
