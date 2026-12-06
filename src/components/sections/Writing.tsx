import { portfolio } from "@/data/portfolio";
import { Band, DashedRule, SectionTitle } from "../Band";
import Icon from "../Icon";

export default function Writing() {
  const { writing } = portfolio;

  return (
    <section id="writing" className="scroll-mt-6">
      <Band>
        <SectionTitle title="Writing" count="05" />
      </Band>
      <DashedRule />
      <Band>
        <ul>
          {writing.map((post) => (
            <li key={post.title}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1 border-b border-dashed border-border py-4 transition-colors duration-300 last:border-b-0 hover:bg-hoverBg sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-3"
              >
                <div>
                  <h3 className="text-[1.02rem] leading-tight font-semibold text-title transition-colors duration-300 group-hover:text-title">
                    {post.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-mutedForeground">{post.description}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-mutedForeground">
                  <span className="font-mono tabular-nums">{post.year}</span>
                  <Icon
                    name="arrowUpRight"
                    className="h-4 w-4 transition-all duration-300 group-hover:rotate-45 group-hover:text-title"
                  />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Band>
    </section>
  );
}
