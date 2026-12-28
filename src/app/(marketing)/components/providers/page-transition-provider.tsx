"use client";

import {
  createContext,
  useCallback,
  useContext,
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

// Dark pink, pink, dark purple, purple, yellow.
const CURTAIN_COLORS = ["#530050", "#fa27f2", "#2e0057", "#9401fc", "#fae300"];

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

  const layers = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  // The page we're leaving. null means no transition is running.
  const leaving = useRef<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Move every layer back to its hidden starting position.
  const resetLayers = useCallback(() => {
    timeline.current?.kill();
    const [overlay, ...curtains] = layers.current!.children;
    gsap.set(overlay, { opacity: 0 });
    gsap.set(curtains, { y: 0, yPercent: 100 });
  }, []);

  useLayoutEffect(() => {
    resetLayers();
    return () => {
      timeline.current?.kill();
    };
  }, [resetLayers]);

  const navigate = useCallback(
    (href: string, replace = false) => {
      if (leaving.current !== null || href.split(/[?#]/)[0] === pathname)
        return;

      leaving.current = pathname;
      setIsTransitioning(true);
      lenis?.stop();
      router.prefetch(href); // load the next page while the curtains move

      const [overlay, first, second, last] = layers.current!.children;
      const colors = gsap.utils.shuffle([...CURTAIN_COLORS]);
      gsap.set(first, { backgroundColor: colors[0] });
      gsap.set(second, { backgroundColor: colors[1] });

      timeline.current = gsap
        .timeline({
          defaults: { ease: "power3.inOut", duration: 1 },
          onComplete: () => router[replace ? "replace" : "push"](href),
        })
        .to(overlay, { opacity: 0.7, duration: 0.5 }, 0)
        .to(first, { yPercent: 0 }, 0)
        .to(second, { yPercent: 0 }, 0.15)
        .to(last, { yPercent: 0 }, 0.35);
    },
    [lenis, pathname, router],
  );

  // As soon as the new route renders, clear the curtains.
  useLayoutEffect(() => {
    if (leaving.current === null || pathname === leaving.current) return;

    leaving.current = null;
    setIsTransitioning(false);
    lenis?.start();
    resetLayers();
  }, [pathname, lenis, resetLayers]);

  return (
    <TransitionContext.Provider value={{ navigate, isTransitioning }}>
      <div>
        <div className="page-content">{children}</div>

        {/* Order matters: overlay, two colour curtains, page-colour curtain */}
        <div ref={layers}>
          {["z-109 bg-black", "z-110", "z-111", "z-112 bg-background"].map(
            (layer) => (
              <div
                key={layer}
                className={`pointer-events-none fixed inset-0 ${layer}`}
                style={
                  layer.includes("black")
                    ? { opacity: 0 }
                    : { transform: "translateY(100%)" }
                }
              />
            ),
          )}
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
