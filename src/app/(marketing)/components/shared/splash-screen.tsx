"use client";

import { useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Logo from "@/app/(marketing)/components/shared/logo";

// The page transition palette, without the dark purple used by the top layer.
const CURTAIN_COLORS = ["#530050", "#fa27f2", "#9401fc", "#fae300"];

export default function SplashScreen({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Pick two different colours on each load. Done here rather than during
      // render, so the server and browser HTML always match.
      const [first, second] = gsap.utils.shuffle([...CURTAIN_COLORS]);
      gsap.set("[data-first]", { backgroundColor: first });
      gsap.set("[data-second]", { backgroundColor: second });

      const timeline = gsap.timeline({ onComplete: () => setDone(true) });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        timeline
          .set("[data-logo]", { yPercent: 0, y: 0 })
          .to(root.current, { opacity: 0, duration: 0.3 }, 0.8);
        return;
      }

      timeline
        // logo rises into view
        .fromTo(
          "[data-logo]",
          { yPercent: 110, y: 0 },
          { yPercent: 0, duration: 0.9, ease: "power4.out" },
          0.1,
        )
        // then leaves
        .to(
          "[data-logo]",
          { yPercent: -110, duration: 0.5, ease: "power3.in" },
          1.4,
        )
        // the colour layers lift one after another
        .to(
          "[data-curtain]",
          {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
            stagger: 0.12,
          },
          1.75,
        );
    },
    { scope: root },
  );

  // The page only mounts now, so its own animations start from the beginning.
  if (done) return <>{children}</>;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-9999 overflow-hidden bg-background"
    >
      {/* Listed top to bottom: they lift in this order */}
      <div
        data-curtain
        className="absolute inset-0 z-3 flex items-center justify-center bg-[#2e0057]"
      >
        <div className="overflow-hidden p-1">
          <div
            data-logo
            className="flex w-25 justify-center"
            style={{ transform: "translateY(110%)" }}
          >
            <Logo />
          </div>
        </div>
      </div>
      <div data-curtain data-first className="absolute inset-0 z-2" />
      <div data-curtain data-second className="absolute inset-0 z-1" />
    </div>
  );
}
