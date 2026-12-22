"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface ScrollRevealTextProps {
  children: string;
  className?: string;
  /** Tie the reveal to raw page scroll (for text that's visible on load) */
  fromPageScroll?: boolean;
  /** Pixels of page scroll needed to fully reveal, when fromPageScroll is on */
  distance?: number;
}

const MIN_OPACITY = 0.15;

const Char = ({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [MIN_OPACITY, 1]);

  return (
    <motion.span style={{ opacity }} aria-hidden="true">
      {char}
    </motion.span>
  );
};

const ScrollRevealText = ({
  children,
  className,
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

  const total = children.replace(/ /g, "").length;

  const words = children.split(" ").map((word, wordIndex, all) => {
    const offset = all
      .slice(0, wordIndex)
      .reduce((sum, w) => sum + w.length, 0);

    return {
      word,
      letters: word.split("").map((char, i) => ({
        char,
        index: offset + i,
      })),
      isLast: wordIndex === all.length - 1,
    };
  });

  return (
    <span ref={ref} className={`block ${className ?? ""}`}>
      <span className="sr-only">{children}</span>

      {words.map(({ word, letters, isLast }, wordIndex) => (
        <span key={`${word}-${wordIndex}`} aria-hidden="true">
          <span className="inline-block">
            {letters.map(({ char, index }) => {
              const start = (index / total) * 0.8;

              return (
                <Char
                  key={index}
                  char={char}
                  progress={progress}
                  range={[start, start + 0.2]}
                />
              );
            })}
          </span>
          {!isLast && " "}
        </span>
      ))}
    </span>
  );
};

export default ScrollRevealText;
