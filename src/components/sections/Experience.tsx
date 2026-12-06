import { portfolio } from "@/data/portfolio";
import { Band, DashedRule, SectionTitle } from "../Band";
import Icon from "../Icon";

export default function Experience() {
  const { experience } = portfolio;

  return (
    <section id="experience" className="scroll-mt-6">
      <Band>
        <SectionTitle title="Experience" count="02" />
      </Band>
      <DashedRule />
      <Band>
        <ul className="flex flex-col">
          {experience.map((item) => (
            <li
              key={`${item.period}-${item.org}`}
              className="group flex flex-col gap-2 border-b border-dashed border-border py-4 transition-colors duration-300 last:border-b-0 hover:bg-hoverBg sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-3"
            >
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-border bg-background text-title">
                  <Icon name="briefcase" className="h-[18px] w-[18px]" />
                </div>
                <div>
                  <h3 className="text-[1.05rem] leading-tight font-semibold text-title">
                    {item.role}
                  </h3>
                  <p className="text-sm text-mutedForeground">{item.org}</p>
                  <p className="mt-1 max-w-[58ch] text-sm text-foreground/80">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 pl-14 sm:pl-0">
                {item.current ? (
                  <span className="rounded-[6px] border border-border bg-chip px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-muted uppercase">
                    now
                  </span>
                ) : null}
                <span className="text-sm font-medium text-title tabular-nums">
                  {item.period}
                </span>
                <Icon
                  name="arrowUpRight"
                  className="h-4 w-4 text-muted transition-colors duration-300 group-hover:text-title"
                />
              </div>
            </li>
          ))}
        </ul>
      </Band>
    </section>
  );
}
