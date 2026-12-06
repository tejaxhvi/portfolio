import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-[760px] px-2 sm:px-8 md:px-0">
      <div className="rails px-3 py-8 md:px-5">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
            [ built with next.js &amp; too much coffee ]
          </p>
          <a
            href="#top"
            className="flex items-center gap-1.5 rounded-[9px] border border-border bg-chip px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase transition-colors duration-300 hover:bg-chipHover hover:text-title"
          >
            <Icon name="arrowUpRight" className="h-3.5 w-3.5 rotate-[-45deg]" />
            back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
