"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface AnimatedServicesProps {
  services: string[];
  className?: string;
  delay?: number;
}

export default function AnimatedServices({
  services,
  className = "",
  delay = 0,
}: AnimatedServicesProps) {
  const containerRef = useRef<HTMLUListElement>(null);
  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.2,
  });
  const shouldReduceMotion = useReducedMotion();

  return (
    <ul ref={containerRef} className={className}>
      {services.map((service, i) => (
        <li key={service} className="overflow-hidden">
          <motion.span
            className="inline-block rounded-full border border-foreground px-4 py-1.5"
            initial={{
              y: shouldReduceMotion ? 0 : "110%",
            }}
            animate={
              isInView ? { y: "0%" } : { y: shouldReduceMotion ? 0 : "110%" }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.9,
              delay: shouldReduceMotion ? 0 : delay + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {service}
          </motion.span>
        </li>
      ))}
    </ul>
  );
}
