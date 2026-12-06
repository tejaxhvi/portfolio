import { portfolio } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";
import Icon from "./Icon";

export default function Header() {
  const { identity } = portfolio;

  return (
    <div className="relative mx-auto w-full max-w-[760px] px-2 sm:px-8 md:px-0">
      <div className="rails px-3 py-5 md:px-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-end gap-3">
            <div className="rounded-[12px] border border-border p-[4px] transition-[filter] duration-300 hover:brightness-90">
              <img
                src={identity.avatar}
                alt={identity.name}
                className="h-[76px] w-[76px] rounded-[8px] object-cover select-none"
              />
            </div>
            <div className="flex flex-col gap-1 pb-1">
              <span className="text-sm text-mutedForeground">{identity.role}</span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-muted uppercase">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="live-ring absolute h-2 w-2 rounded-full bg-live opacity-40" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-live" />
                </span>
                {identity.status}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <a
              href={identity.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex cursor-pointer items-center gap-1.5 rounded-[9px] border border-border bg-chip px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors duration-300 hover:bg-chipHover"
            >
              <Icon name="download" className="h-4 w-4" />
              <span className="hidden sm:inline">Resume</span>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
