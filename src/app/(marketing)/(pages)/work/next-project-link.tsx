"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { works, type Work } from "@/app/(marketing)/constants/works";
import TransitionLink from "../../components/shared/transition-link";
import Copy from "../../components/shared/copy";

const NextProjectLink = ({ work }: { work: Work }) => {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const spring = { stiffness: 300, damping: 30, mass: 0.5 };
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.25,
      }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
          },
        },
      }}
    >
      <TransitionLink
        href={`/work/${work.id}`}
        onMouseEnter={(e) => {
          handleMove(e);
          springX.jump(x.get());
          springY.jump(y.get());
          setHovered(true);
        }}
        onMouseMove={handleMove}
        onMouseLeave={() => setHovered(false)}
        className="group relative mt-24 block pt-6 md:mt-32"
      >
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
        <span className="flex justify-between items-center md:text-lg tracking-wide text-foreground/50">
          <Copy>
            <span>Next page</span>
          </Copy>
          <Copy>
            <span>
              Project {work.id} of {works.length}
            </span>
          </Copy>
        </span>

        <span className="relative mt-6 block overflow-hidden">
          <motion.span
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className="header-text relative z-10 block translate-y-[0.08em] text-[clamp(4.5rem,24vw,14rem)]"
          >
            {work.title}
          </motion.span>
        </span>

        <AnimatePresence>
          {hovered && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute top-0 left-0 z-0 hidden aspect-4/5 w-64 overflow-hidden pointer-fine:block lg:w-80"
              style={{
                x: reduceMotion ? x : springX,
                y: reduceMotion ? y : springY,
                translateX: "-50%",
                translateY: "-50%",
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={work.src}
                alt=""
                fill
                sizes="320px"
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </TransitionLink>
    </motion.div>
  );
};

export default NextProjectLink;
