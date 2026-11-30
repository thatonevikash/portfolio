"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Box, FlaskConical, LayoutGrid, PencilLine } from "lucide-react";

const routes = [
  ["/", "Overview", LayoutGrid],
  ["/blog", "Writing", PencilLine],
  ["/cluster", "Cluster", Box],
  ["/playground", "Playground", FlaskConical],
] as const;
export function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="shell navigation" aria-label="Main navigation">
      {routes.map(([href, label, RouteIcon]) => {
        const active = href === "/" ? pathname === href : pathname.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined}>
            <RouteIcon size={14} strokeWidth={1.75} className="icon" aria-hidden="true" />
            {label}
            {href === "/playground" && <span className="nav-beta">Beta</span>}
          </Link>
        );
      })}
    </nav>
  );
}
