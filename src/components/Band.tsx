import type { ReactNode } from "react";

/**
 * A page band. Carries the vertical dashed rails on its left and right edges —
 * the signature of the layout. Stacked bands read as one continuous pair of
 * rails running the height of the page.
 */
export function Band({
  children,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[760px] px-2 sm:px-8 md:px-0 ${className}`}
    >
      <div className={`rails px-3 py-5 md:px-5 ${innerClassName}`}>{children}</div>
    </div>
  );
}

/** Full-bleed horizontal dashed separator. */
export function DashedRule() {
  return <div className="rule-h h-px w-full" aria-hidden="true" />;
}

/** Section title row — title on the left, optional count on the right. */
export function SectionTitle({
  title,
  count,
  hint,
}: {
  title: string;
  count?: string;
  hint?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="text-[1.15rem] font-bold leading-tight text-title">
        {title}
      </h2>
      {hint ? (
        <span className="font-mono text-xs tracking-wider text-muted uppercase">
          {hint}
        </span>
      ) : null}
      {count ? (
        <span className="font-mono text-xs text-mutedForeground tabular-nums">
          {count}
        </span>
      ) : null}
    </div>
  );
}
