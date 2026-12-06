"use client";

import { useEffect, useState } from "react";
import type { Quote } from "@/data/portfolio";

const ROTATE_MS = 9000;

export default function QuoteRotator({ quotes }: { quotes: Quote[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (quotes.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setTimeout(
      () => setIndex((current) => (current + 1) % quotes.length),
      ROTATE_MS,
    );
    return () => window.clearTimeout(id);
  }, [index, quotes.length]);

  const quote = quotes[index];

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div aria-live="polite" className="flex min-h-[4.75rem] items-start justify-center">
        <p
          key={index}
          className="quote-in max-w-[62ch] text-balance font-serif text-[13px] leading-[1.7] italic text-mutedForeground sm:text-[14.5px]"
        >
          <span className="not-italic text-muted">{"// "}</span>
          {quote.text}
        </p>
      </div>

      <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase sm:text-[11px]">
        — {quote.work} · {quote.author}
      </p>

      {quotes.length > 1 ? (
        <div className="flex items-center gap-1.5 pt-1">
          {quotes.map((item, i) => (
            <button
              key={item.text}
              type="button"
              aria-current={i === index ? "true" : undefined}
              aria-label={`Quote ${i + 1} by ${item.author}`}
              onClick={() => setIndex(i)}
              className={`h-1 cursor-pointer rounded-full transition-all duration-300 ${
                i === index
                  ? "w-4 bg-mutedForeground"
                  : "w-1 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
