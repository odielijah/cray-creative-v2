"use client";
import React, { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

interface CopyProps {
  children: ReactNode;
  animateOnScroll?: boolean;
  delay?: number;
}

export default function Copy({
  children,
  animateOnScroll = true,
  delay = 0,
}: CopyProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const container = containerRef.current;
      if (!container || !contextSafe) return;

      const elements = container.hasAttribute("data-copy-wrapper")
        ? (Array.from(container.children) as HTMLElement[])
        : [container];

      let split: SplitText | undefined;
      let cancelled = false;

      // Hide the text until it has been split, so it doesn't flash.
      gsap.set(elements, { autoAlpha: 0 });

      const init = contextSafe(() => {
        if (cancelled) return;

        const indents = elements.map(
          (el) => window.getComputedStyle(el).textIndent,
        );

        split = SplitText.create(elements, {
          type: "lines",
          mask: "lines",
          linesClass: "line++",
          // Split again if the width or fonts change.
          autoSplit: true,
          onRevert: () => {
            elements.forEach((el) => (el.style.textIndent = ""));
          },
          onSplit: (self) => {
            self.masks.forEach((mask) => {
              const el = mask as HTMLElement;
              // Clip 0.15em outside the line box. Unlike overflow-clip-margin,
              // this works in Safari and doesn't move the layout.
              el.style.overflow = "visible";
              el.style.clipPath = "inset(-0.15em)";
            });

            elements.forEach((el, i) => {
              if (indents[i] === "0px") return;
              const first = self.lines.find((line) => el.contains(line));
              if (!first) return;
              (first as HTMLElement).style.paddingLeft = indents[i];
              el.style.textIndent = "0";
            });

            gsap.set(elements, { autoAlpha: 1 });

            // Returning the tween lets SplitText keep its progress on re-split.
            return gsap.from(self.lines, {
              yPercent: 100,
              duration: 1,
              stagger: 0.1,
              ease: "power4.out",
              delay,
              scrollTrigger: animateOnScroll
                ? { trigger: container, start: "top 75%", once: true }
                : undefined,
            });
          },
        });
      });

      // Wait for web fonts so the line breaks are measured correctly.
      document.fonts.ready.then(init);

      return () => {
        cancelled = true;
        split?.revert();
      };
    },
    {
      scope: containerRef,
      dependencies: [animateOnScroll, delay],
      revertOnUpdate: true,
    },
  );

  if (React.Children.count(children) === 1 && React.isValidElement(children)) {
    return React.cloneElement(
      children as React.ReactElement<{ ref?: React.Ref<HTMLElement> }>,
      { ref: containerRef },
    );
  }

  return (
    <div
      ref={containerRef as React.RefObject<HTMLDivElement>}
      data-copy-wrapper="true"
    >
      {children}
    </div>
  );
}
