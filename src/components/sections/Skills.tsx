import { portfolio } from "@/data/portfolio";
import { iconHex } from "../icons";
import { Band, DashedRule, SectionTitle } from "../Band";
import Icon from "../Icon";

export default function Skills() {
  const { skills } = portfolio;

  return (
    <section id="skills" className="scroll-mt-6">
      <Band>
        <SectionTitle title={skills.heading} count="04" />
      </Band>
      <DashedRule />
      <Band>
        <div className="flex flex-col gap-7">
          {skills.groups.map((group) => (
            <div key={group.label}>
              <div className="mb-2.5 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                {group.label}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {group.items.map((item) => (
                  <a
                    key={item.name}
                    href={`https://www.google.com/search?q=${encodeURIComponent(item.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.name}
                    className="group relative flex min-w-fit flex-1 items-center justify-center gap-2 overflow-hidden rounded-[8px] border border-border bg-transparent px-2 py-1.5 text-mutedForeground transition-[color,background-color,border-color,transform] duration-300 ease-out select-none hover:z-10 hover:scale-[1.04] hover:border-title/50 hover:bg-hoverBg"
                  >
                    <Icon
                      name={item.icon}
                      className="h-4 w-4"
                      color={item.color ?? iconHex(item.icon)}
                    />
                    <span className="text-sm font-medium whitespace-nowrap transition-colors duration-300 group-hover:text-title">
                      {item.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Band>
    </section>
  );
}
