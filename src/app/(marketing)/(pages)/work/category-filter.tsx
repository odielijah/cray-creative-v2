"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ChevronsDown } from "lucide-react";

import RevealButton from "@/app/(marketing)/components/shared/reveal-button";

const EASE = [0.76, 0, 0.24, 1] as const;

const buttonClass =
  "flex cursor-pointer items-center gap-1.5 whitespace-nowrap md:gap-4";

const getDropdownVariants = (reduceMotion: boolean): Variants => ({
  hidden: { height: 0 },
  visible: {
    height: "auto",
    transition: reduceMotion
      ? { duration: 0 }
      : {
          height: { duration: 0.6, ease: EASE },
          delayChildren: 0.15,
          staggerChildren: 0.05,
        },
  },
  exit: {
    height: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : {
          height: { duration: 0.5, ease: EASE, delay: 0.2 },
          staggerChildren: 0.03,
          staggerDirection: -1,
        },
  },
});

const getItemVariants = (reduceMotion: boolean): Variants => ({
  hidden: { y: reduceMotion ? 0 : "110%" },
  visible: {
    y: 0,
    transition: {
      duration: reduceMotion ? 0 : 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    y: reduceMotion ? 0 : "110%",
    transition: {
      duration: reduceMotion ? 0 : 0.35,
      ease: [0.4, 0, 1, 1],
    },
  },
});

type CategoryFilterProps = {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
};

const CategoryFilter = ({
  categories,
  active,
  onSelect,
}: CategoryFilterProps) => {
  const [open, setOpen] = useState(false);
  const reduceMotion = !!useReducedMotion();
  const itemVariants = getItemVariants(reduceMotion);

  const iconTransition = {
    duration: reduceMotion ? 0 : 0.5,
    ease: [0.65, 0, 0.35, 1] as const,
  };

  const scrollToGrid = () =>
    document
      .getElementById("work-grid")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });

  return (
    <div className="mb-10 grid grid-cols-2 justify-center gap-x-6 text-[clamp(0.8125rem,4vw,1rem)] md:mb-15 md:text-lg">
      <div className="overflow-hidden pb-1">
        <RevealButton delay={0.6}>
          <button type="button" className={buttonClass} onClick={scrollToGrid}>
            Scroll to Explore
            <ChevronsDown className="mt-1 size-4 md:size-5" strokeWidth={1.5} />
          </button>
        </RevealButton>
      </div>

      <div className="overflow-hidden pb-1">
        <RevealButton delay={0.7}>
          <button
            type="button"
            className={buttonClass}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            Categories
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              className="mt-1 size-4 md:size-5"
              aria-hidden
            >
              <motion.path
                initial={false}
                animate={{ d: open ? "M6 6 L18 18" : "M6 9 L12 15" }}
                transition={iconTransition}
              />
              <motion.path
                initial={false}
                animate={{ d: open ? "M18 6 L6 18" : "M18 9 L12 15" }}
                transition={iconTransition}
              />
            </svg>
          </button>
        </RevealButton>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="col-span-2 max-w-150 overflow-hidden md:col-span-1 md:col-start-2"
            variants={getDropdownVariants(reduceMotion)}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="pb-5 pt-11 font-heading text-4xl md:text-6xl">
              {categories.map((category, index) => {
                const isActive = category === active;

                return (
                  <span key={category}>
                    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                      <motion.span
                        className="inline-block"
                        variants={itemVariants}
                      >
                        <button
                          type="button"
                          aria-pressed={isActive}
                          className={`cursor-pointer transition-colors duration-300 motion-reduce:transition-none ${
                            isActive ? "underline" : "text-foreground/20 hover:text-foreground"
                          }`}
                          onClick={() => onSelect(category)}
                        >
                          {category}
                        </button>
                        {index < categories.length - 1 && (
                          <span
                            className={`transition-colors duration-300 motion-reduce:transition-none ${
                              isActive
                                ? "text-foreground"
                                : "text-foreground/20"
                            }`}
                          >
                            ,
                          </span>
                        )}
                      </motion.span>
                    </span>{" "}
                  </span>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoryFilter;
