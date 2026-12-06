import type { Project } from "@/data/portfolio";
import { portfolio } from "@/data/portfolio";
import { Band, DashedRule, SectionTitle } from "../Band";
import Icon from "../Icon";

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full flex-col gap-3"
    >
      {/* preview frame */}
      <div className="rounded-[10px] border border-border p-[4px]">
        <div className="relative h-[190px] w-full overflow-hidden rounded-[6px] border border-border bg-chip sm:h-[180px]">
          {project.background ? (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ backgroundImage: `url(${project.background})` }}
              aria-hidden="true"
            />
          ) : null}

          <span className="absolute top-2 left-2 z-10 font-mono text-[10px] tracking-wider text-mutedForeground uppercase transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2 group-hover:text-title">
            {project.screenshotLabel ?? "Preview"}
          </span>

          {/* the "browser window" screenshot */}
          <div className="absolute bottom-0 left-1/2 h-[75%] w-[80%] -translate-x-1/2 p-[2px] pb-0 transition-all duration-300 group-hover:h-[70%]">
            <div className="h-full w-full overflow-hidden rounded-t-[4px] border border-border bg-background">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover object-top"
                />
              ) : null}
            </div>
          </div>

          <span className="absolute top-1 right-1 z-10 rounded-[8px] border border-border bg-background p-1.5 text-title">
            <Icon name="external" className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* meta */}
      <div className="flex flex-col gap-1.5 px-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[1.10rem] leading-[1.10] font-bold text-title">
            {project.title}
          </h3>
          {project.live ? (
            <div className="flex items-center gap-1 select-none">
              <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                <span className="live-ring absolute h-2.5 w-2.5 rounded-full bg-live opacity-40 group-hover:hidden" />
                <span className="relative h-2 w-2 rounded-full bg-live" />
              </span>
              <span className="text-sm font-medium text-mutedForeground">Live</span>
            </div>
          ) : null}
        </div>

        <p className="text-sm text-mutedForeground">{project.description}</p>

        {project.tags?.length ? (
          <div className="mt-0.5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[6px] border border-border px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-muted uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="flex items-center gap-1">
          <span className="text-sm text-mutedForeground transition-colors duration-300 group-hover:text-title">
            View Project
          </span>
          <Icon
            name="arrowUpRight"
            className="h-3.5 w-3.5 text-mutedForeground transition-all duration-300 group-hover:rotate-45 group-hover:text-title"
          />
        </div>
      </div>
    </a>
  );
}

export default function Projects() {
  const { projects } = portfolio;

  return (
    <section id="projects" className="scroll-mt-6">
      <Band>
        <SectionTitle title="Projects" count="03" />
      </Band>
      <DashedRule />
      <Band>
        <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="relative z-10 border-b border-dashed border-border p-3 last:border-b-0 sm:odd:border-r sm:even:border-r-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </Band>
    </section>
  );
}
