import Link from "next/link";
import type { ReactNode } from "react";
import { MediaFrame } from "./media-frame";

/** Flat tile: no border, shadow or button. With `href`, the whole card is one link. */
export function ProductCard({
  href,
  name,
  price,
  tag,
  media,
}: {
  /** Leave out until the product has a page to open. */
  href?: string;
  name: string;
  price: string;
  tag?: string;
  media?: ReactNode;
}) {
  return (
    <li className="group relative flex flex-col">
      <MediaFrame>
        <div className="absolute inset-0 transition-transform duration-700 ease-glide group-hover:scale-[1.03]">{media}</div>
        {tag && <p className="type-small absolute left-inset top-inset text-muted">{tag}</p>}
      </MediaFrame>
      <div className="flex flex-1 flex-col justify-between gap-3 px-inset pb-8 pt-3">
        <h3 className="type-lead">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0">
              {name}
            </Link>
          ) : (
            name
          )}
        </h3>
        <p className="type-price">{price}</p>
      </div>
    </li>
  );
}
