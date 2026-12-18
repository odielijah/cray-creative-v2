"use client";

import { motion, useReducedMotion } from "framer-motion";
import Copy from "@/app/(marketing)/components/shared/copy";

const EMAIL = "greetings@cray.com";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Twitter", href: "https://twitter.com/" },
];

const label = "flex flex-col text-sm text-foreground";

const field =
  "w-full border-b border-foreground/30 bg-transparent pb-3 pt-2 text-lg outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();

  const variants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      }
    : itemVariants;

  return (
    <div className="flex min-h-[calc(100svh-7.5rem)] flex-col justify-center max-w-page mx-auto pb-16">
      <section>
        <Copy animateOnScroll={false}>
          <h1 className="header-text mb-10 translate-y-[-0.04em] whitespace-nowrap text-[clamp(4.5rem,24vw,24rem)] md:mb-20">
            say hello.
          </h1>
        </Copy>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-16 pt-8 md:grid-cols-2 md:gap-20 md:pt-16"
        >
          {/* Contact information */}
          <motion.div
            variants={containerVariants}
            className="flex flex-col items-start"
          >
            <Copy delay={0.2}>
              <p className="text-lg text-foreground/60">
                Prefer to write directly?
              </p>
            </Copy>

            <Copy delay={0.3}>
              <a
                href={`mailto:${EMAIL}`}
                className="underline-reveal-trigger w-fit text-[clamp(2rem,4.4vw,4rem)] font-bold pb-6 leading-[0.9] tracking-tighter"
              >
                <span className="underline-reveal underline-shown underline-twice">
                  {EMAIL.split("@")[0]}
                </span>
                <br />
                <span className="underline-reveal underline-shown underline-twice [--underline-delay:0.12s]">
                  @{EMAIL.split("@")[1]}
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
          </motion.div>

          {/* Contact form */}
          <motion.form
            variants={containerVariants}
            className="flex flex-col gap-8 text-foreground"
          >
            {[
              { name: "name", type: "text", placeholder: "Name" },
              { name: "email", type: "email", placeholder: "Email" },
            ].map(({ name, type, placeholder }) => (
              <motion.label key={name} variants={variants} className={label}>
                <input
                  type={type}
                  name={name}
                  autoComplete={name}
                  placeholder={placeholder}
                  className={field}
                />
              </motion.label>
            ))}

            <motion.label variants={variants} className={label}>
              <textarea
                name="project"
                rows={1}
                placeholder="What's your project about?"
                className={`${field} resize-none`}
              />
            </motion.label>

            <motion.button
              variants={variants}
              type="submit"
              className="w-fit text-lg underline underline-offset-2 transition-colors"
            >
              Send message
            </motion.button>
          </motion.form>
        </motion.div>
      </section>
    </div>
  );
};

export default Contact;
