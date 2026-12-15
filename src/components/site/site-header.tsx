"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BagDrawer } from "@/components/site/bag-drawer";
import { Drawer } from "@/components/ui/drawer";
import { SITE_NAME } from "@/data/content";
import { countItems, openBag, useBag } from "@/lib/bag";
import { cn } from "@/lib/cn";

const links = [
  { name: "New in", href: "/#new-in" },
  { name: "Collections", href: "/#collections" },
  { name: "Bags", href: "/#bags" },
];

/** With `overlay`, clear over the hero and solid once the page scrolls. */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  const count = countItems(useBag().lines);
  const solid = !overlay || scrolled;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-20 h-header border-b transition-colors duration-300 ease-glide",
        solid ? "bg-paper text-ink" : "border-transparent text-paper",
      )}
    >
      <div className="container-page grid h-full grid-cols-[1fr_auto_1fr] items-center gap-4">
        <nav aria-label="Main" className="hidden gap-6 lg:flex">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className="link-nav type-small">
              {link.name}
            </Link>
          ))}
        </nav>

        <Link href="/" className="type-wordmark col-start-1 lg:col-start-2">
          {SITE_NAME}
        </Link>

        <div className="col-start-3 flex items-center gap-4 justify-self-end md:gap-6">
          <button
            type="button"
            onClick={openBag}
            aria-haspopup="dialog"
            aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
            className="type-label flex min-h-tap min-w-tap cursor-pointer items-center justify-center gap-1.5 tabular-nums"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
              <path d="M2 5h14v12H2zM6 7V4a3 3 0 0 1 6 0v3" />
            </svg>
            {count > 0 && count}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            className="type-label flex min-h-tap cursor-pointer items-center gap-2"
          >
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
              <path d="M0 1h18M0 6h18M0 11h18" />
            </svg>
            Menu
          </button>
        </div>
      </div>

      <Drawer open={menuOpen} onClose={close} label="Menu">
        <nav aria-label="Menu" className="px-gutter pb-8">
          <ul className="flex flex-col items-start gap-4">
            {links.map((link) => (
              <li key={link.name}>
                <Link href={link.href} onClick={close} className="link-nav type-title">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Drawer>
      <BagDrawer />
    </header>
  );
}
