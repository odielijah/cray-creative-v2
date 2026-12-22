"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import Copy from "@/app/(marketing)/components/shared/copy";
import { works } from "@/app/(marketing)/constants/works";

import CategoryFilter from "./category-filter";
import WorkGrid from "./work-grid";

const ALL = "All Work";
const categories = [ALL, ...new Set(works.map((work) => work.category))];

const WorkList = () => {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const reduceMotion = useReducedMotion();

  const filteredWorks =
    activeCategory === ALL
      ? works
      : works.filter((work) => work.category === activeCategory);

  return (
    <div className="relative flex flex-col gap-5 pb-15 md:pb-40">
      <div className="mb-15 flex flex-col gap-8">
        <Copy animateOnScroll>
          <h1 className="header-text flex shrink-0 translate-y-[0.08em] flex-col text-[clamp(4.5rem,24vw,14rem)]">
            <span>Our</span>
            <span className="whitespace-nowrap">
              Wor
              <span className="ml-[0.02em] inline-block -scale-x-100">k</span>
            </span>
          </h1>
        </Copy>

        <Copy delay={0.2} animateOnScroll>
          <p className="text-lg md:ml-[50%] md:max-w-160 md:text-xl lg:ml-auto">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Unde,
            temporibus dolorum nostrum sit doloribus nam. Odit, autem doloribus
            delectus?
          </p>
        </Copy>
      </div>

      <Copy delay={0.3} animateOnScroll>
        <h2 className="text-3xl font-bold">2020 - Present</h2>
      </Copy>

      <motion.div
        className="my-5 h-px bg-black/10"
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: reduceMotion ? 0 : 1.4,
          ease: [0.76, 0, 0.24, 1],
        }}
      />

      <CategoryFilter
        categories={categories}
        active={activeCategory}
        onSelect={setActiveCategory}
      />

      <WorkGrid key={activeCategory} works={filteredWorks} />
    </div>
  );
};

export default WorkList;
