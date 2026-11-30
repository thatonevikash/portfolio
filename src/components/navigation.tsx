"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const routes = [
  ["/", "Overview"],
  ["/blog", "Writing"],
  ["/cluster", "Cluster"],
  ["/playground", "Playground"],
] as const;
export function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="shell navigation" aria-label="Main navigation">
      {routes.map(([href, label]) => {
        const active = href === "/" ? pathname === href : pathname.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
