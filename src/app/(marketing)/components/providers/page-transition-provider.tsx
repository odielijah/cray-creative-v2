"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";

type TransitionContextType = {
  navigate: (href: string, replace?: boolean) => void;
  isTransitioning: boolean;
};

const TransitionContext = createContext<TransitionContextType | null>(null);

// Replace these with your brand colours later.
const CURTAIN_COLORS = [
  "#530050", // dark pink
  "#fa27f2", // pink
  "#2e0057", // dark purple
  "#9401fc", // purple
  "#fae300", // yellow
];

function getRandomColors() {
  const colors = [...CURTAIN_COLORS];

  // Shuffle the palette.
  for (let i = colors.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [colors[i], colors[j]] = [colors[j], colors[i]];
  }

  // Return two different colours.
  return colors.slice(0, 2);
}

export function usePageTransition() {
  const context = useContext(TransitionContext);

  if (!context) {
    throw new Error(
      "usePageTransition must be used within PageTransitionProvider",
    );
  }

  return context;
}

export default function PageTransitionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();

  const overlay = useRef<HTMLDivElement>(null);
  const firstCurtain = useRef<HTMLDivElement>(null);
  const secondCurtain = useRef<HTMLDivElement>(null);
  const whiteCurtain = useRef<HTMLDivElement>(null);

  const [isTransitioning, setIsTransitioning] = useState(false);

  const isNavigating = useRef(false);
  const nextPath = useRef<string | null>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  // Move every layer back to its hidden starting position.
  const resetLayers = useCallback(() => {
    timeline.current?.kill();
    gsap.set(
      [firstCurtain.current, secondCurtain.current, whiteCurtain.current],
      { y: 0, yPercent: 100, opacity: 1 },
    );
    gsap.set(overlay.current, { opacity: 0 });
  }, []);

  useLayoutEffect(() => {
    resetLayers();

    return () => {
      timeline.current?.kill();
    };
  }, [resetLayers]);

  const navigate = useCallback(
    (href: string, replace = false) => {
      const targetPath = href.split(/[?#]/)[0];

      if (isNavigating.current || targetPath === pathname) return;

      isNavigating.current = true;
      setIsTransitioning(true);
      lenis?.stop();
      resetLayers();

      // Start loading the next page while the curtains are moving.
      router.prefetch(href);

      const [firstColor, secondColor] = getRandomColors();
      gsap.set(firstCurtain.current, { backgroundColor: firstColor });
      gsap.set(secondCurtain.current, { backgroundColor: secondColor });

      timeline.current = gsap
        .timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => {
            nextPath.current = pathname; // the page we're leaving

            if (replace) router.replace(href);
            else router.push(href);
          },
        })
        .to(overlay.current, { opacity: 0.7, duration: 0.5 }, 0)
        .to(firstCurtain.current, { yPercent: 0, duration: 1 }, 0)
        .to(secondCurtain.current, { yPercent: 0, duration: 1 }, 0.15)
        .to(whiteCurtain.current, { yPercent: 0, duration: 1 }, 0.35);
    },
    [lenis, pathname, router, resetLayers],
  );

  // As soon as the new route renders, fade the last curtain away.
  useLayoutEffect(() => {
    if (!nextPath.current || pathname === nextPath.current) return;

    nextPath.current = null;
    isNavigating.current = false;
    setIsTransitioning(false);
    lenis?.start();

    gsap.set([firstCurtain.current, secondCurtain.current], { yPercent: 100 });
    gsap.set(overlay.current, { opacity: 0 });
    timeline.current = gsap
      .timeline({ onComplete: resetLayers })
      .to(whiteCurtain.current, { opacity: 0, duration: 0, ease: "none" });
  }, [pathname, lenis, resetLayers]);

  return (
    <TransitionContext.Provider value={{ navigate, isTransitioning }}>
      <div>
        <div className="page-content">{children}</div>

        {/* Dark overlay */}
        <div
          ref={overlay}
          className="pointer-events-none fixed inset-0 z-109 bg-black"
          style={{ opacity: 0 }}
        />

        {/* First random colour */}
        <div
          ref={firstCurtain}
          className="pointer-events-none fixed inset-0 z-110"
          style={{
            transform: "translateY(100%)",
            backgroundColor: CURTAIN_COLORS[0],
          }}
        />

        {/* Second random colour */}
        <div
          ref={secondCurtain}
          className="pointer-events-none fixed inset-0 z-111"
          style={{
            transform: "translateY(100%)",
            backgroundColor: CURTAIN_COLORS[1],
          }}
        />

        {/* Permanent white curtain */}
        <div
          ref={whiteCurtain}
          className="pointer-events-none fixed inset-0 z-112 bg-background"
          style={{ transform: "translateY(100%)" }}
        />
      </div>
    </TransitionContext.Provider>
  );
}
