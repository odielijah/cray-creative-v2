"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ParallaxImage from "@/app/(marketing)/components/shared/parallax-image";
import { ChevronsDown, ChevronDown } from "lucide-react";
import Link from "next/link";
import { works } from "@/app/(marketing)/constants/works";

const content = works;

const categories = [
  "All Work",
  ...Array.from(new Set(content.map((item) => item.category))),
];

const Work = () => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Work");
  const reduceMotion = useReducedMotion();

  const filteredContent =
    activeCategory === "All Work"
      ? content
      : content.filter((item) => item.category === activeCategory);

  return (
    <div className="relative pb-40 flex flex-col gap-5">
      {/* Heading + intro: stacked on mobile, side by side from md up */}
      <div className="flex flex-col gap-8 mb-12 md:flex-row md:justify-between md:items-end md:mb-20">
        <h1 className="flex flex-col header-text translate-y-[0.08em]">
          <span>Our</span>
          <span>
            Wor<span className="inline-block -scale-x-100 ml-[0.02em]">k</span>
          </span>
        </h1>
        <p className="max-w-130 text-lg md:text-xl md:mr-10 md:mb-1 md:translate-y-20">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Unde,
          temporibus dolorum nostrum sit doloribus nam scum. Odit, autem
          doloribus delectus?
        </p>
      </div>

      <h2 className="text-3xl font-bold">2020 - Present</h2>
      <div className="bg-black/10 h-px my-5" />

      <div className="grid grid-cols-2 gap-x-6 justify-center mb-10 md:mb-15 text-base md:text-lg">
        <div>
          <button
            className="flex items-center gap-4 cursor-pointer"
            onClick={() =>
              document.getElementById("work-grid")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Scroll to Explore
            <ChevronsDown className="w-5 h-5 mt-1" strokeWidth={1.5} />
          </button>
        </div>

        <div>
          <button
            className="flex items-center gap-4 cursor-pointer"
            aria-expanded={openDropdown}
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            Categories
            {/* Flips to point up while the list is open */}
            <ChevronDown
              className={`w-5 h-5 mt-1 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                openDropdown ? "rotate-180" : ""
              }`}
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* AnimatePresence lets the list animate out before it is removed */}
        <AnimatePresence initial={false}>
          {openDropdown && (
            // Slides open by growing from zero height, and fades in.
            // Full width on mobile, right-hand column from md up.
            <motion.div
              className="col-span-2 max-w-150 overflow-hidden md:col-span-1 md:col-start-2"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* The spacing lives in here (not on the grid) so it collapses
                  with the list instead of jumping at the end */}
              <div className="font-heading pt-11 pb-5 text-4xl md:text-6xl">
                {categories.map((category, index) => (
                  <span key={category}>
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
                        ,{" "}
                      </span>
                    )}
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
        {/* Cards are keyed by category so they remount on every switch and
            slide up into place. initial={false} skips this on first load. */}
        <AnimatePresence initial={false}>
          {filteredContent.map((item, index) => (
            <motion.div
              key={`${activeCategory}-${item.id}`}
              className="group"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : Math.min(index, 8) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="pb-3 flex justify-start">
                {String(item.id).padStart(2, "0")}
              </span>

              <Link
                href={`/work/${item.id}`}
                className="group relative block aspect-4/5 overflow-hidden cursor-pointer"
              >
                <ParallaxImage
                  src={item.src}
                  alt={item.title}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </Link>

              {/* Title and category stack on mobile, share a line from md up */}
              <div className="flex flex-col pt-3 text-sm md:flex-row md:items-center md:justify-between md:gap-4 md:text-base">
                <span>{item.title}</span>
                <h3 className="text-foreground/50">{item.category}</h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Work;
