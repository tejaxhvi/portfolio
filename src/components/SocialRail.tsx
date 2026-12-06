import { portfolio } from "@/data/portfolio";
import Icon from "./Icon";

/**
 * Fixed left rail — external socials. Mirrors the right-hand section rail.
 * Collapses below lg (the socials also live as chips in the contact section).
 */
export default function SocialRail() {
  return (
    <nav
      aria-label="Socials"
      className="fixed top-1/2 left-6 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
    >
      <span className="h-7 w-px bg-border" aria-hidden="true" />
      {portfolio.socials.map((social) => (
        <a
          key={social.label}
          href={social.url}
          target={social.url.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={social.label}
          title={social.label}
          className="group relative grid h-8 w-8 place-items-center rounded-full text-mutedForeground transition-all duration-300 hover:scale-110 hover:text-title"
        >
          <Icon name={social.icon} className="h-[18px] w-[18px]" />
          <span className="pointer-events-none absolute top-1/2 left-full z-50 ml-2.5 -translate-y-1/2 translate-x-1 rounded-[6px] border border-border bg-chip px-2 py-1 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-title uppercase opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
            {social.label}
          </span>
        </a>
      ))}
      <span className="h-7 w-px bg-border" aria-hidden="true" />
    </nav>
  );
}
