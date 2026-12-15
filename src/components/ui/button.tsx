import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Style = { variant?: "primary" | "secondary" | "inverse"; block?: boolean };

function buttonClass({ variant = "primary", block }: Style, className?: string) {
  return cn("btn", `btn-${variant}`, block && "btn-block", className);
}

/** For actions. */
export function Button({ variant, block, className, type = "button", ...props }: ComponentProps<"button"> & Style) {
  return <button type={type} className={buttonClass({ variant, block }, className)} {...props} />;
}

/** For navigation that looks like a button. */
export function ButtonLink({ variant, block, className, ...props }: ComponentProps<typeof Link> & Style) {
  return <Link className={buttonClass({ variant, block }, className)} {...props} />;
}
