"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

import ParallaxImage from "@/app/(marketing)/components/shared/parallax-image";
import TransitionLink from "@/app/(marketing)/components/shared/transition-link";
import type { Work } from "@/app/(marketing)/constants/works";

// `column` (0, 1, 2) staggers cards in the same row left to right
const getCardVariants = (reduceMotion: boolean): Variants => ({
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
});

const getImageVariants = (reduceMotion: boolean): Variants => ({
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
});

const WorkGrid = ({ works }: { works: Work[] }) => {
  const reduceMotion = !!useReducedMotion();
  const cardVariants = getCardVariants(reduceMotion);
  const imageVariants = getImageVariants(reduceMotion);

  return (
    <div
      id="work-grid"
      className="grid grid-cols-2 gap-x-3 gap-y-10 scroll-mt-5 md:grid-cols-3 md:gap-x-5"
    >
      {works.map((work, index) => (
        <motion.div
          key={work.id}
          variants={cardVariants}
          custom={index % 3}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={imageVariants} custom={index % 3}>
            <TransitionLink
              href={`/work/${work.id}`}
              className="group relative block aspect-4/5 cursor-pointer overflow-hidden"
            >
              <ParallaxImage
                src={work.src}
                alt={work.title}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="transition-transform duration-500 ease-out group-hover:scale-110"
              />
            </TransitionLink>
          </motion.div>

          <div className="flex flex-col pt-3 text-sm md:flex-row md:items-center md:justify-between md:gap-4 md:text-base">
            <h3>{work.title}</h3>
            <p className="text-foreground/50">{work.category}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default WorkGrid;
