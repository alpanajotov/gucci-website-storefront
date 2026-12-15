import Link from "next/link";

export function CategoryRail({
  label,
  items,
}: {
  label: string;
  items: Array<{ name: string; href: string; current?: boolean }>;
}) {
  return (
    <nav aria-label={label} className="border-b">
      <ul className="scroll-rail">
        {items.map((item) => (
          <li key={item.name}>
            <Link href={item.href} className="link-tab" aria-current={item.current ? "page" : undefined}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
