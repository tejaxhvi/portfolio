import { portfolio } from "@/data/portfolio";
import { Band, DashedRule, SectionTitle } from "../Band";

export default function About() {
  const { about } = portfolio;

  return (
    <section id="about" className="scroll-mt-6">
      <Band>
        <SectionTitle title="About" count="01" />
      </Band>
      <DashedRule />
      <Band>
        <h3 className="max-w-[46ch] text-[1.35rem] leading-[1.25] font-semibold text-balance text-title sm:text-[1.6rem]">
          {about.heading}
        </h3>
        <div className="mt-4 flex flex-col gap-3">
          {about.body.map((paragraph, i) => (
            <p key={i} className="max-w-[62ch] text-sm text-foreground/90 sm:text-[15px]">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {about.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[10px] border border-border bg-chip px-3 py-3 text-center"
            >
              <div className="text-[1.35rem] leading-none font-bold text-title tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Band>
    </section>
  );
}
