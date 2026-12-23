"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { twMerge } from "tailwind-merge";

type Props = {
  children: ReactNode;
  className?: string;
  iconClassName?: string;
  textClassName?: string;
};

const FormSuccess = ({
  children,
  className,
  iconClassName,
  textClassName,
}: Props) => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(root.current, {
          opacity: 0,
          y: 8,
          duration: 0.35,
          ease: "power3.out",
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      role="status"
      className={twMerge("flex items-center gap-3", className)}
    >
      <span
        aria-hidden="true"
        className={twMerge(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-foreground/20 sm:h-8 sm:w-8",
          iconClassName,
        )}
      >
        <svg viewBox="0 0 16 16" fill="none" className="h-1/2 w-1/2">
          <path
            d="M3.5 8.5L6.5 11.5L12.5 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <p
        className={twMerge(
          "text-[clamp(18px,3vw,1.5rem)] leading-tight text-foreground/70",
          textClassName,
        )}
      >
        {children}
      </p>
    </div>
  );
};

export default FormSuccess;
