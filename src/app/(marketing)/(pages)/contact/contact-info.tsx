"use client";

import Copy from "@/app/(marketing)/components/shared/copy";

const EMAIL = "greetings@cray.com";
const [EMAIL_USER, EMAIL_DOMAIN] = EMAIL.split("@");

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Twitter", href: "https://twitter.com/" },
];

export const ContactHeading = () => (
  <Copy animateOnScroll={false}>
    <h1 className="header-text mb-10 translate-y-[-0.04em] whitespace-nowrap text-[clamp(4.5rem,27vw,24rem)] md:mb-20">
      say h<span className="letter-flip">e</span>llo.
    </h1>
  </Copy>
);

export const ContactInfo = () => (
  <div className="flex flex-col items-start space-y-2">
    <Copy delay={0.2}>
      <p className="text-lg text-foreground/60">Prefer to write directly?</p>
    </Copy>

    <Copy delay={0.3}>
      <a
        href={`mailto:${EMAIL}`}
        className="underline-reveal-trigger w-fit pb-6 text-[clamp(3rem,5vw,4rem)] font-bold leading-[0.9] tracking-tighter"
      >
        <span className="underline-reveal underline-shown underline-twice">
          {EMAIL_USER}
        </span>
        <br />
        <span className="underline-reveal underline-shown underline-twice [--underline-delay:0.12s]">
          @{EMAIL_DOMAIN}
        </span>
      </a>
    </Copy>

    <ul className="flex flex-wrap items-center gap-y-2 text-lg text-foreground/50">
      {SOCIALS.map(({ label, href }, i) => (
        <li key={label} className="flex items-center">
          {i > 0 && (
            <Copy animateOnScroll={false} delay={0.3}>
              <span className="mx-4" aria-hidden="true">
                |
              </span>
            </Copy>
          )}
          <Copy animateOnScroll={false} delay={0.4}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {label}
            </a>
          </Copy>
        </li>
      ))}
    </ul>
  </div>
);
