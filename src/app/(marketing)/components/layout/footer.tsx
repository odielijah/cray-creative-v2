"use client";
import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronsUp } from "lucide-react";
import TransitionLink from "../shared/transition-link";
import RevealButton from "../shared/reveal-button";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion, useReducedMotion } from "framer-motion";

type FooterLink = { label: string; href: string };

const sitemapColumns: FooterLink[][] = [
  [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
  ],
  [
    { label: "Studio", href: "/studio" },
    { label: "Merch", href: "/merch" },
  ],
  [
    { label: "Contact", href: "/contact" },
    { label: "404", href: "/404" },
  ],
];

const socialLinks = [
  {
    label: "linkedin",
    href: "https://www.linkedin.com/company/detroit-talents/",
  },
  { label: "twitter", href: "https://twitter.com/" },
  { label: "instagram", href: "https://www.instagram.com/detroit__paris/" },
];

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const LinkList = ({ links }: { links: FooterLink[] }) => (
  <ul className="flex flex-col text-sm md:text-lg">
    {links.map(({ label, href }, i) => (
      <li key={label}>
        <RevealButton delay={i * 0.3}>
          <TransitionLink href={href}>{label}</TransitionLink>
        </RevealButton>
      </li>
    ))}
  </ul>
);

const leftGapEm = (letter: string, font: CSSStyleDeclaration) => {
  const size = 200;
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return 0;
  context.font = `${font.fontWeight} ${size}px ${font.fontFamily}`;
  return -context.measureText(letter).actualBoundingBoxLeft / size;
};

const Footer = () => {
  const reduceMotion = useReducedMotion();
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const wordmarkTextRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        wordmarkTextRef.current,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: "top 90%",
            once: true,
          },
        },
      );
    },
    { scope: wordmarkRef },
  );

  useEffect(() => {
    const wordmark = wordmarkRef.current;
    const text = wordmarkTextRef.current;
    if (!wordmark || !text) return;

    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;

      const font = getComputedStyle(wordmark);
      const fontSize = parseFloat(font.fontSize);
      if (!fontSize) return;

      const widthEm = text.offsetWidth / fontSize;
      const startGap = leftGapEm("C", font);
      const endGap = leftGapEm("e", font);

      wordmark.style.setProperty(
        "--wordmark-width-em",
        String(widthEm - startGap - endGap),
      );
      wordmark.style.setProperty("--wordmark-left-gap-em", String(startGap));
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <footer
      id="footer"
      className="footer bg-[#9401fc] text-white relative flex min-h-0 md:min-h-[min(100dvh,1250px)] flex-col overflow-hidden pt-12 md:pt-28"
    >
      <div className="mx-auto flex w-full max-w-page flex-1 flex-col px-3 md:px-5">
        <div className="grid min-h-50 grid-cols-1 gap-16 text-[12px] md:grid-cols-4 md:gap-8">
          <div className="flex flex-col gap-8 md:gap-16 md:col-span-4">
            <h1 className="text-[28px] sm:text-4xl sm:max-w-md md:text-[50px] md:max-w-lg leading-[0.9] tracking-[-0.02em] font-bold">
              <RevealButton className="-mb-3 pb-3" delay={0.2}>
                <TransitionLink href="/contact" className="footer-cta">
                  <span className="footer-cta-text">
                    Let&apos;s work on something{" "}
                    <span className="inline-block whitespace-nowrap">
                      together
                      <ArrowUpRight
                        aria-hidden="true"
                        className="footer-cta-icon"
                        strokeWidth={2.5}
                      />
                    </span>
                  </span>
                </TransitionLink>
              </RevealButton>
            </h1>

            <motion.div
              className="h-px my-5 bg-white/30"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: reduceMotion ? 0 : 1.4,
                ease: [0.76, 0, 0.24, 1],
              }}
            />

            <div className="grid grid-cols-1 gap-12 pt-0 md:pt-10 text-lg md:grid-cols-2">
              <div className="footer-section md:col-start-2">
                <div className="grid grid-cols-3">
                  {sitemapColumns.map((column, i) => (
                    <div key={i} className={i === 1 ? "col-start-2" : ""}>
                      <LinkList links={column} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="@container mt-0 md:mt-auto pt-8 md:pt-16 flex flex-col w-full overflow-visible">
          {/* Navigation and socials */}
          <div className="flex flex-col gap-5 mb-2 md:flex-row md:justify-between md:items-center">
            <RevealButton delay={0.3} className="block">
              <button
                type="button"
                onClick={scrollToTop}
                className="flex w-fit cursor-pointer items-center gap-3 text-sm md:text-lg"
              >
                Scroll back to top
                <ChevronsUp className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </RevealButton>

            <div className="flex items-center gap-6 text-sm md:text-lg">
              {socialLinks.map(({ label, href }) => (
                <RevealButton key={label} delay={0.4}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="capitalize hover:opacity-70 transition-opacity"
                  >
                    {label}
                  </a>
                </RevealButton>
              ))}
            </div>
          </div>

          {/* Wordmark */}
          <h1
            ref={wordmarkRef}
            aria-hidden="true"
            className="footer-wordmark overflow-hidden"
          >
            <span ref={wordmarkTextRef} className="inline-block">
              C<span className="footer-wordmark-flip mr-[-0.02em]">r</span>
              ay Cr<span className="mr-[0.01em]">e</span>ativ
              <span className="footer-wordmark-flip ml-[0.01em]">e</span>
            </span>
          </h1>

          {/* Copyright */}
          <div className="flex justify-end my-2 md:my-0 md:mb-2 text-sm md:text-lg">
            <RevealButton delay={0.5}>
              <span>2026 &copy; Cray Creative. All rights reserved.</span>
            </RevealButton>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
