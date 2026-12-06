import { portfolio } from "@/data/portfolio";
import QuoteRotator from "./QuoteRotator";

export default function Hero() {
  const { identity, quotes } = portfolio;

  return (
    <div className="relative mx-auto w-full max-w-[760px] px-2 sm:px-8 md:px-0">
      <div className="flex min-h-[340px] flex-col items-center justify-center gap-5 rounded-[6px] border border-border px-5 py-14 text-center sm:px-8">
        <h1 className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 font-mono text-[clamp(1.9rem,12vw,3.25rem)] leading-none font-medium tracking-tight text-title">
          <span className="text-muted select-none" aria-hidden="true">
            &gt;
          </span>
          <span className="lowercase">not {identity.name}</span>
          <span className="caret text-title select-none" aria-hidden="true">
            _
          </span>
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 font-mono text-[12px] tracking-[0.2em] text-muted uppercase sm:text-[13px]">
          <span>{identity.location}</span>
          <span
            className="h-[3px] w-[3px] rounded-full bg-border"
            aria-hidden="true"
          />
          <span>{identity.focus}</span>
          <span
            className="h-[3px] w-[3px] rounded-full bg-border"
            aria-hidden="true"
          />
          <span>{identity.role}</span>
        </div>

        <div className="mt-3 w-full">
          <QuoteRotator quotes={quotes} />
        </div>
      </div>
    </div>
  );
}
