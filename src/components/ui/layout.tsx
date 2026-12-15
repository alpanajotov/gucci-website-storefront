import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Container({
  width = "page",
  className,
  ...props
}: ComponentProps<"div"> & { width?: "page" | "prose" }) {
  return <div className={cn(width === "prose" ? "container-prose" : "container-page", className)} {...props} />;
}

export function Section({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("section-space", className)} {...props} />;
}

export function ProductGrid({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={cn("grid-products", className)} {...props} />;
}
