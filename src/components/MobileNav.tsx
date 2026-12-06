"use client";

import type { NavItem } from "@/data/portfolio";
import Icon from "./Icon";

/** Section jump row — replaces the fixed right rail on small screens. */
export default function MobileNav({ items }: { items: NavItem[] }) {
  return (
    <nav
      aria-label="Sections"
      className="mx-auto flex w-full max-w-[760px] items-center gap-2 overflow-x-auto px-2 py-3 sm:px-8 md:px-0 lg:hidden"
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="flex shrink-0 items-center gap-1.5 rounded-[999px] border border-border bg-chip px-3 py-1.5 font-mono text-[11px] tracking-wider whitespace-nowrap text-mutedForeground uppercase transition-colors duration-300 hover:bg-chipHover hover:text-title"
        >
          <Icon name={item.icon} className="h-3.5 w-3.5" />
          {item.label}
        </a>
      ))}
    </nav>
  );
}
