"use client";

import { Children, isValidElement, useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface ScrollRevealTextProps {
  /** Text, optionally with tags such as <span> around some letters */
  children: ReactNode;
  className?: string;
  /** What screen readers hear, if the visible letters don't spell it */
  label?: string;
  /** Tie the reveal to raw page scroll (for text that's visible on load) */
  fromPageScroll?: boolean;
  /** Pixels of page scroll needed to fully reveal, when fromPageScroll is on */
  distance?: number;
}

type Letter = { char: string; className: string };

const MIN_OPACITY = 0.15;

// Break the children into single letters, remembering each tag's classes.
const toLetters = (node: ReactNode, className = ""): Letter[] =>
  Children.toArray(node).flatMap((child) => {
    if (typeof child === "string" || typeof child === "number") {
      return Array.from(String(child), (char) => ({ char, className }));
    }

    if (isValidElement<{ children?: ReactNode; className?: string }>(child)) {
      const { children, className: own = "" } = child.props;
      return toLetters(children, `${className} ${own}`.trim());
    }

    return [];
  });

const Char = ({
  char,
  className,
  progress,
  range,
}: Letter & {
  progress: MotionValue<number>;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [MIN_OPACITY, 1]);

  return (
    <motion.span
      style={{ opacity }}
      // transforms and margins need inline-block to apply
      className={className ? `inline-block ${className}` : undefined}
      aria-hidden="true"
    >
      {char}
    </motion.span>
  );
};

const ScrollRevealText = ({
  children,
  className,
  label,
  fromPageScroll = false,
  distance = 400,
}: ScrollRevealTextProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress: elementProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.45"],
  });

  const { scrollY } = useScroll();
  const pageProgress = useTransform(scrollY, [0, distance], [0, 1]);

  const progress = fromPageScroll ? pageProgress : elementProgress;

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  const letters = toLetters(children);
  const total = letters.filter(({ char }) => char !== " ").length;

  // Group letters into words so a word never splits across two lines.
  const words: (Letter & { index: number })[][] = [[]];
  let index = 0;

  for (const letter of letters) {
    if (letter.char === " ") words.push([]);
    else words[words.length - 1].push({ ...letter, index: index++ });
  }

  return (
    <span ref={ref} className={`block ${className ?? ""}`}>
      <span className="sr-only">
        {label ?? letters.map(({ char }) => char).join("")}
      </span>

      {words.map((word, wordIndex) => (
        <span key={wordIndex} aria-hidden="true">
          <span className="inline-block">
            {word.map(({ char, className, index }) => {
              const start = (index / total) * 0.8;

              return (
                <Char
                  key={index}
                  char={char}
                  className={className}
                  progress={progress}
                  range={[start, start + 0.2]}
                />
              );
            })}
          </span>
          {wordIndex < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
};

export default ScrollRevealText;
