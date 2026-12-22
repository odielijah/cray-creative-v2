"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface CountUpProps {
  value: number;
  suffix?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// Two copies so each digit scrolls a full cycle before landing
const repeatedDigits = [...DIGITS, ...DIGITS];

const Digit = ({
  digit,
  index,
  total,
  animateIn,
  reduceMotion,
}: {
  digit: number;
  index: number;
  total: number;
  animateIn: boolean;
  reduceMotion: boolean;
}) => {
  // Column is 20em tall, so each digit is 5% of its height.
  // Land on the digit in the second copy of the list.
  const target = `-${(DIGITS.length + digit) * 5}%`;

  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1em] overflow-hidden"
    >
      <motion.span
        className="flex flex-col"
        initial={{ y: "0%" }}
        animate={{ y: animateIn ? target : "0%" }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: 6,
                ease: [0.16, 1, 0.3, 1],
                // rightmost digit starts first
                delay: (total - 1 - index) * 0.3,
              }
        }
      >
        {repeatedDigits.map((d, i) => (
          <span key={i} className="block h-[1em] leading-none">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
};

const CountUp = ({ value, suffix = "" }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion() ?? false;

  const digits = String(value).split("").map(Number);

  return (
    <span
      ref={ref}
      aria-label={`${value}${suffix}`}
      className="inline-flex items-baseline"
    >
      {digits.map((digit, i) => (
        <Digit
          key={i}
          digit={digit}
          index={i}
          total={digits.length}
          animateIn={isInView}
          reduceMotion={reduceMotion}
        />
      ))}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
};

export default CountUp;
