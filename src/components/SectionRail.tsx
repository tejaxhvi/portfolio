"use client";

import { useEffect, useState } from "react";
import type { NavItem } from "@/data/portfolio";
import Icon from "./Icon";

/**
 * Fixed right rail — jumps between the sections of the page.
 * The active section is tracked with an IntersectionObserver.
 */
export default function SectionRail({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  function goTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <nav
      aria-label="Sections"
      className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
    >
      <span
        className="font-mono text-[9px] tracking-[0.18em] whitespace-nowrap text-muted uppercase [writing-mode:vertical-rl] [transform:rotate(180deg)]"
        aria-hidden="true"
      >
        sections
      </span>
      <span className="h-7 w-px bg-border" aria-hidden="true" />
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => goTo(item.id)}
            aria-label={item.label}
            title={item.label}
            aria-current={isActive ? "true" : undefined}
            className={`group relative grid h-8 w-8 place-items-center rounded-full transition-all duration-300 hover:scale-110 ${
              isActive ? "text-title" : "text-mutedForeground hover:text-title"
            }`}
          >
            {isActive ? (
              <span className="pointer-events-none absolute inset-0 rounded-full border border-title" />
            ) : null}
            <Icon name={item.icon} className="h-[18px] w-[18px]" />
            <span className="pointer-events-none absolute top-1/2 right-full z-50 mr-2.5 -translate-y-1/2 translate-x-1 rounded-[6px] border border-border bg-chip px-2 py-1 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-title uppercase opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              {item.label}
            </span>
          </button>
        );
      })}
      <span className="h-7 w-px bg-border" aria-hidden="true" />
    </nav>
  );
}
