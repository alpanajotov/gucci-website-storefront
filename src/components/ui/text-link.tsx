import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function TextLink({
  variant = "inline",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: "inline" | "nav" }) {
  return <Link className={cn(variant === "nav" ? "link-nav" : "link", className)} {...props} />;
}
