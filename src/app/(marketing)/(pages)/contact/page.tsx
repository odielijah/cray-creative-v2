const EMAIL = "greetings@cray.com";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Twitter", href: "https://twitter.com/" },
];

const label = "flex flex-col text-sm text-foreground";

const field =
  "w-full border-b border-foreground/30 bg-transparent pb-3 pt-2 text-lg outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground";

const Contact = () => {
  return (
    <div className="flex min-h-[calc(100svh-7.5rem)] flex-col justify-center max-w-page mx-auto pb-16">
      <section>
        <h1 className="header-text mb-10 translate-y-[-0.04em] whitespace-nowrap text-[clamp(4.5rem,24vw,24rem)] md:mb-20">
          say hello.
        </h1>

        <div className="grid gap-16 pt-8 md:grid-cols-2 md:gap-20 md:pt-16">
          <div className="flex flex-col items-start">
            <p className="text-lg text-foreground/60">
              Prefer to write directly?
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="underline-reveal-trigger w-fit text-[clamp(2rem,4.4vw,4rem)] font-bold pb-6 leading-[0.95] tracking-tighter"
            >
              <span className="underline-reveal underline-shown">
                {EMAIL.split("@")[0]}
              </span>
              <br />
              <span className="underline-reveal underline-shown [--underline-delay:0.12s]">
                @{EMAIL.split("@")[1]}
              </span>
            </a>

            <ul className="flex flex-wrap items-center gap-y-2 text-lg text-foreground/50">
              {SOCIALS.map(({ label, href }, i) => (
                <li key={label} className="flex items-center">
                  {i > 0 && (
                    <span className="mx-4" aria-hidden="true">
                      |
                    </span>
                  )}
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="flex flex-col gap-8 text-foreground">
            <label className={label}>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Name"
                className={field}
              />
            </label>

            <label className={label}>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Email"
                className={field}
              />
            </label>

            <label className={label}>
              <textarea
                name="project"
                rows={1}
                placeholder="What's your project about?"
                className={`${field} resize-none`}
              />
            </label>

            <button
              type="submit"
              className="w-fit text-lg underline underline-offset-2 transition-colors"
            >
              Send message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
