import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const ratios = {
  product: "aspect-[3/4]",
  square: "aspect-square",
  /* Tall on phones, wide on desktop: art-direct the crop, not the layout. */
  hero: "aspect-[4/5] md:aspect-[4/3] lg:aspect-[16/9] lg:max-h-[85svh] w-full",
};

/**
 * Holds one image at a fixed ratio. Pass a `next/image` with `fill` and
 * `object-cover` (photography) or `object-contain` (cut-out products).
 * `overlay` sits at the bottom centre over a scrim.
 */
export function MediaFrame({
  ratio = "product",
  tone = "surface",
  overlay,
  className,
  children,
}: {
  ratio?: keyof typeof ratios;
  tone?: "surface" | "stage";
  overlay?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("relative overflow-hidden", ratios[ratio], tone === "stage" ? "bg-stage" : "bg-surface", className)}>
      {children}
      {overlay && (
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 bg-linear-to-t from-scrim via-scrim/80 to-transparent px-gutter pb-8 pt-24 text-center text-paper">
          {overlay}
        </div>
      )}
    </div>
  );
}
