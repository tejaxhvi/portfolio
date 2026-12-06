import { portfolio } from "@/data/portfolio";
import { Band, DashedRule, SectionTitle } from "../Band";
import Icon from "../Icon";

export default function Contact() {
  const { contact, identity, socials } = portfolio;

  return (
    <section id="contact" className="scroll-mt-6">
      <Band>
        <SectionTitle title="Contact" count="06" />
      </Band>
      <DashedRule />
      <Band>
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-[1.35rem] leading-[1.25] font-semibold text-balance text-title sm:text-[1.6rem]">
              {contact.heading}
            </h3>
            <p className="mt-2 max-w-[58ch] text-sm text-foreground/90 sm:text-[15px]">
              {contact.body}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${identity.email}`}
              className="flex items-center gap-1.5 rounded-[9px] border border-border bg-foreground px-3 py-2 text-sm font-medium text-background transition-colors duration-300 hover:bg-title"
            >
              <Icon name="mail" className="h-4 w-4" />
              {contact.cta}
            </a>
            <a
              href={identity.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-[9px] border border-border bg-chip px-3 py-2 text-sm font-medium text-foreground transition-colors duration-300 hover:bg-chipHover"
            >
              <Icon name="download" className="h-4 w-4" />
              Resume
            </a>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
              Find me here
            </span>
            <div className="flex flex-wrap items-center gap-[7px]">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-[6px] bg-chip px-2 py-1.5 text-sm font-medium text-foreground transition-colors duration-200 select-none hover:bg-chipHover"
                >
                  <Icon name={social.icon} className="h-4 w-4" />
                  <span>{social.label}</span>
                  <span className="font-mono text-[11px] text-muted">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Band>
    </section>
  );
}
