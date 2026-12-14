"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { easeInOut, useAnimate } from "framer-motion";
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

  const [scope, animate] = useAnimate();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const isNavigating = useRef(false);
  const nextPath = useRef<string | null>(null);

  const navigate = useCallback(
    async (href: string, replace = false) => {
      const targetPath = href.split(/[?#]/)[0];

      if (isNavigating.current || targetPath === pathname) return;

      isNavigating.current = true;
      setIsTransitioning(true);
      lenis?.stop();

      // Pick two random colours for this transition.
      const [firstColor, secondColor] = getRandomColors();

      // Darken the current page.
      await animate(
        ".page-transition-overlay",
        { opacity: 0.7 },
        {
          duration: 0.3,
          ease: "easeInOut",
        },
      );

      // First random colour.
      await animate(
        ".pink-curtain",
        { y: "0%", backgroundColor: firstColor },
        {
          duration: 0.3,
          ease: easeInOut,
        },
      );

      // Second random colour.
      await animate(
        ".purple-curtain",
        { y: "0%", backgroundColor: secondColor },
        {
          duration: 0.3,
          ease: easeInOut,
        },
      );

      // Final white curtain.
      await animate(
        ".white-curtain",
        { y: "0%" },
        {
          duration: 0.3,
          ease: easeInOut,
        },
      );

      nextPath.current = targetPath;

      // Navigate to the new page.
      replace ? router.replace(href) : router.push(href);
    },
    [animate, lenis, pathname, router],
  );

  useEffect(() => {
    if (!nextPath.current || pathname !== nextPath.current) return;

    const showPage = async () => {
      // Reset the transition layers.
      await animate(".page-content", { opacity: 1 }, { duration: 0 });
      await animate(".pink-curtain", { y: "100%" }, { duration: 0 });
      await animate(".purple-curtain", { y: "100%" }, { duration: 0 });
      await animate(".white-curtain", { y: "100%" }, { duration: 0 });

      await animate(
        ".page-transition-overlay",
        { opacity: 0 },
        { duration: 0 },
      );

      nextPath.current = null;
      isNavigating.current = false;
      setIsTransitioning(false);
      lenis?.start();
    };

    showPage();
  }, [pathname, animate, lenis]);

  return (
    <TransitionContext.Provider value={{ navigate, isTransitioning }}>
      <div ref={scope}>
        <div className="page-content">{children}</div>

        {/* Dark overlay */}
        <div
          className="page-transition-overlay pointer-events-none fixed inset-0 z-109 bg-black"
          style={{ opacity: 0 }}
        />

        {/* First random colour */}
        <div
          className="pink-curtain pointer-events-none fixed inset-0 z-110"
          style={{
            transform: "translateY(100%)",
            backgroundColor: CURTAIN_COLORS[0],
          }}
        />

        {/* Second random colour */}
        <div
          className="purple-curtain pointer-events-none fixed inset-0 z-111"
          style={{
            transform: "translateY(100%)",
            backgroundColor: CURTAIN_COLORS[1],
          }}
        />

        {/* Permanent white curtain */}
        <div
          className="white-curtain pointer-events-none fixed inset-0 z-112 bg-white"
          style={{ transform: "translateY(100%)" }}
        />
      </div>
    </TransitionContext.Provider>
  );
}
