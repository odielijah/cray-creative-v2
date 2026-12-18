"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import ParallaxImage from "@/app/(marketing)/components/shared/parallax-image";
import { ChevronsDown } from "lucide-react";
import { works } from "@/app/(marketing)/constants/works";
import TransitionLink from "../../components/shared/transition-link";
import Copy from "../../components/shared/copy";
import RevealButton from "@/app/(marketing)/components/shared/reveal-button";

const content = works;

const categories = [
  "All Work",
  ...Array.from(new Set(content.map((item) => item.category))),
];

const Work = () => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Work");
  const reduceMotion = useReducedMotion();

  const ease = [0.76, 0, 0.24, 1] as const;
  const iconTransition = {
    duration: reduceMotion ? 0 : 0.5,
    ease: [0.65, 0, 0.35, 1] as const,
  };

  const dropdownVariants = {
    hidden: { height: 0 },
    visible: {
      height: "auto",
      transition: reduceMotion
        ? { duration: 0 }
        : {
            height: { duration: 0.6, ease },
            delayChildren: 0.15,
            staggerChildren: 0.05,
          },
    },
    exit: {
      height: 0,
      transition: reduceMotion
        ? { duration: 0 }
        : {
            height: { duration: 0.5, ease, delay: 0.2 },
            staggerChildren: 0.03,
            staggerDirection: -1,
          },
    },
  };
  const categoryVariants = {
    hidden: { y: reduceMotion ? 0 : "110%" },
    visible: {
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: {
      y: reduceMotion ? 0 : "110%",
      transition: {
        duration: reduceMotion ? 0 : 0.35,
        ease: [0.4, 0, 1, 1] as const,
      },
    },
  };

  // Grid card: fades and rises. `custom` is the column position (0, 1, 2),
  // which staggers cards in the same row left to right.
  const cardVariants: Variants = {
    hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 50 },
    visible: (column: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : column * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const imageVariants: Variants = {
    hidden: {
      clipPath: reduceMotion ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
    },
    visible: (column: number) => ({
      clipPath: "inset(0% 0% 0% 0%)",
      transition: {
        duration: reduceMotion ? 0 : 1.1,
        delay: reduceMotion ? 0 : column * 0.1 + 0.1,
        ease: [0.76, 0, 0.24, 1],
      },
    }),
  };

  const filteredContent =
    activeCategory === "All Work"
      ? content
      : content.filter((item) => item.category === activeCategory);

  return (
    <div className="relative pb-15 md:pb-40 flex flex-col gap-5">
      <div className="flex flex-col gap-8 mb-15">
        <Copy delay={0.1} animateOnScroll>
          <h1 className="flex shrink-0 flex-col header-text translate-y-[0.08em] text-[clamp(4.5rem,24vw,14rem)]">
            <span>Our</span>
            <span className="whitespace-nowrap">
              Wor
              <span className="inline-block -scale-x-100 ml-[0.02em]">k</span>
            </span>
          </h1>
        </Copy>

        <Copy delay={0.2} animateOnScroll>
          <p className="text-lg md:ml-[50%] md:max-w-160 md:text-xl lg:ml-auto">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Unde,
            temporibus dolorum nostrum sit doloribus nam scum. Odit, autem
            doloribus delectus?
          </p>
        </Copy>
      </div>

      <Copy delay={0.3} animateOnScroll>
        <h2 className="text-3xl font-bold">2020 - Present</h2>
      </Copy>

      <motion.div
        className="h-px my-5 bg-black/10"
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: reduceMotion ? 0 : 1.4,
          ease: [0.76, 0, 0.24, 1],
        }}
      />

      <div className="grid grid-cols-2 gap-x-6 justify-center mb-10 md:mb-15 text-[clamp(0.8125rem,4vw,1rem)] md:text-lg">
        <div className="overflow-hidden pb-1">
          <div className="overflow-hidden">
          <RevealButton delay={0.6}>
            <motion.button
              className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer md:gap-4"
              onClick={() =>
                document.getElementById("work-grid")?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            Scroll to Explore
            <ChevronsDown className="size-4 mt-1 md:size-5" strokeWidth={1.5} />
          </motion.button>
          </RevealButton>
          </div>
        </div>

        <div className="overflow-hidden pb-1">
          <RevealButton delay={0.7}>
            <motion.button
            className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer md:gap-4"
            aria-expanded={openDropdown}
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            Categories
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              className="size-4 mt-1 md:size-5"
              aria-hidden
            >
              <motion.path
                initial={false}
                animate={{ d: openDropdown ? "M6 6 L18 18" : "M6 9 L12 15" }}
                transition={iconTransition}
              />
              <motion.path
                initial={false}
                animate={{ d: openDropdown ? "M18 6 L6 18" : "M18 9 L12 15" }}
                transition={iconTransition}
              />
            </svg>
          </motion.button>
          </RevealButton>
        </div>

        <AnimatePresence initial={false}>
          {openDropdown && (
            <motion.div
              className="col-span-2 max-w-150 overflow-hidden md:col-span-1 md:col-start-2"
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="font-heading pt-11 pb-5 text-4xl md:text-6xl">
                {categories.map((category, index) => (
                  <span key={category}>
                    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                      <motion.span
                        className="inline-block"
                        variants={categoryVariants}
                      >
                        <button
                          className={`cursor-pointer transition-colors duration-300 motion-reduce:transition-none ${
                            activeCategory === category
                              ? "underline"
                              : "text-foreground/20"
                          }`}
                          onClick={() => {
                            setActiveCategory(category);
                          }}
                        >
                          {category}
                        </button>
                        {index < categories.length - 1 && (
                          <span
                            className={`transition-colors duration-300 motion-reduce:transition-none ${
                              activeCategory === category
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
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div
        id="work-grid"
        className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6"
      >
        {filteredContent.map((item, index) => (
          <motion.div
            key={`${activeCategory}-${item.id}`}
            className="group"
            variants={cardVariants}
            custom={index % 3}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={imageVariants} custom={index % 3}>
              <TransitionLink
                href={`/work/${item.id}`}
                className="group relative block aspect-4/5 overflow-hidden cursor-pointer"
              >
                <ParallaxImage
                  src={item.src}
                  alt={item.title}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </TransitionLink>
            </motion.div>

            <div className="flex flex-col pt-3 text-sm md:flex-row md:items-center md:justify-between md:gap-4 md:text-base">
              <span>{item.title}</span>
              <h3 className="text-foreground/50">{item.category}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Work;
