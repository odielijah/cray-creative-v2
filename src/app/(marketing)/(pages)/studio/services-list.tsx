"use client";

import { useRef, ReactNode, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";

export type Service = {
  name: string;
  display?: ReactNode;
  description: string;
  image: string;
};

type ServicesListProps = {
  services: Service[];
};

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

// Each row staggers its own children, and rows are offset by their index
const rowVariants = (index: number): Variants => ({
  hidden: {},
  visible: {
    transition: {
      delayChildren: index * 0.12,
      staggerChildren: 0.08,
    },
  },
});

const lineVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease: EASE_IN_OUT },
  },
};

const titleVariants: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 0.9, ease: EASE_OUT },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT },
  },
};

const ServicesList = ({ services }: ServicesListProps) => {
  const [active, setActive] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const y = useMotionValue(0);
  const smoothY = useSpring(y, { stiffness: 250, damping: 28, mass: 0.6 });

  const cursorY = (event: React.PointerEvent) =>
    event.clientY - (wrapperRef.current?.getBoundingClientRect().top ?? 0);

  return (
    <div ref={wrapperRef} className="relative">
      <ul
        className="-mx-4 mt-8 md:-mx-6 border-t border-foreground/20"
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") y.set(cursorY(event));
        }}
        onPointerLeave={() => setActive(null)}
      >
        {services.map((service, index) => (
          <motion.li
            key={service.name}
            data-active={active === index}
            variants={rowVariants(index)}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              if (active === null) {
                y.set(cursorY(event));
                smoothY.jump(cursorY(event));
              }
              setActive(index);
            }}
            className="group relative px-4 py-6 md:px-6 transition-colors duration-200 data-[active=true]:bg-foreground data-[active=true]:text-background"
          >
            {/* Bottom divider, drawn in from the left */}
            <motion.span
              aria-hidden
              variants={lineVariants}
              className="absolute bottom-0 left-0 h-px w-full origin-left bg-foreground/20"
            />

            <div className="mx-auto grid w-full max-w-page gap-2 md:grid-cols-4 md:items-baseline-last md:gap-7">
              <motion.span
                variants={fadeUpVariants}
                className="hidden text-lg text-foreground/50 transition-colors duration-200 group-data-[active=true]:text-background/50 md:block"
              >
                {String(index + 1).padStart(2, "0")}
              </motion.span>

              {/* Mask so the title rises out of a clean edge */}
              <div className="my-[-0.08em] overflow-hidden py-[0.08em] md:col-span-2">
                <motion.h2
                  variants={titleVariants}
                  className="font-heading text-5xl uppercase leading-[0.85] md:text-8xl"
                >
                  {service.display ?? service.name}
                </motion.h2>
              </div>

              <motion.p
                variants={fadeUpVariants}
                className="text-md md:text-lg leading-tight text-foreground/70 transition-colors duration-200 group-data-[active=true]:text-background/70"
              >
                {service.description}
              </motion.p>
            </div>
          </motion.li>
        ))}
      </ul>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 mx-auto hidden max-w-page items-start gap-7 md:grid md:grid-cols-4"
      >
        <motion.div
          className="w-3/4 max-w-60 justify-self-end md:col-start-3"
          style={{ y: reduceMotion ? y : smoothY }}
        >
          <motion.div
            className="relative aspect-3/4 -translate-y-1/2 overflow-hidden bg-foreground/10"
            initial={false}
            animate={{
              opacity: active === null ? 0 : 1,
              scale: active === null ? 0.85 : 1,
            }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
          >
            {services.map((service, index) => (
              <Image
                key={service.name}
                src={service.image}
                alt=""
                fill
                sizes="240px"
                className={`object-cover transition-opacity duration-300 ${
                  active === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesList;
