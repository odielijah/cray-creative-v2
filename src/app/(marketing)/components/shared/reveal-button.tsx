"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export default function RevealButton({
  children,
  delay = 0,
  className = "",
}: Props) {
  const mask = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(content.current, {
          yPercent: 100,
          duration: 1,
          delay,
          ease: "power4.out",
          scrollTrigger: {
            trigger: mask.current,
            start: "top bottom",
            once: true,
          },
        });
      });
    },
    { scope: mask, dependencies: [delay] },
  );

  return (
    <div ref={mask} className={`overflow-hidden ${className}`}>
      <div ref={content}>{children}</div>
    </div>
  );
}