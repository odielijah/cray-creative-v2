"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

import Copy from "@/app/(marketing)/components/shared/copy";
import ParallaxImage from "@/app/(marketing)/components/shared/parallax-image";
import TransitionLink from "@/app/(marketing)/components/shared/transition-link";

import { products, statements, type Product } from "./data";

const rows = Array.from({ length: Math.ceil(products.length / 2) }, (_, i) =>
  products.slice(i * 2, i * 2 + 2),
);

// Stagger images within each row
const rowVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.17 } },
};

const getImageVariants = (reduceMotion: boolean): Variants => ({
  hidden: {
    clipPath: reduceMotion ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
  },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: reduceMotion ? 0 : 1.1,
      ease: [0.76, 0, 0.24, 1],
    },
  },
});

type ProductCardProps = Product & {
  className: string;
  reduceMotion: boolean;
};

const ProductCard = ({
  name,
  src,
  className,
  reduceMotion,
}: ProductCardProps) => (
  <article className={`group ${className}`}>
    <motion.div variants={getImageVariants(reduceMotion)}>
      <TransitionLink
        href="/coming-soon"
        className="relative block aspect-4/5 overflow-hidden bg-foreground/5"
      >
        <ParallaxImage
          src={src}
          alt={name}
          sizes="(min-width: 1024px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </TransitionLink>
    </motion.div>

    <p className="mt-2 text-sm md:text-base">{name}</p>
  </article>
);

const MerchGrid = () => {
  const reduceMotion = !!useReducedMotion();

  return (
    <div className="flex flex-col gap-y-10 pb-40 md:gap-y-20 lg:gap-y-30">
      {rows.map((rowProducts, rowIndex) => {
        const isEvenRow = rowIndex % 2 === 0;
        const textColumn = isEvenRow ? "lg:col-start-3" : "lg:col-start-1";
        const productColumns = isEvenRow
          ? ["lg:col-start-1", "lg:col-start-2 lg:self-end"]
          : ["lg:col-start-3", "lg:col-start-4"];

        const statement = statements[rowIndex];
        const Heading = rowIndex === 0 ? "h1" : "p";

        return (
          <motion.div
            key={rowIndex}
            variants={rowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-7 lg:grid-cols-[2fr_1fr_2fr_1fr]"
          >
            {statement && (
              <Copy>
                <Heading
                  className={`col-span-2 mb-6 text-[clamp(2.25rem,8vw,4.5rem)] leading-[1.1] tracking-[-0.03em] lg:row-start-1 lg:mb-0 lg:self-start ${textColumn}`}
                >
                  {statement}
                </Heading>
              </Copy>
            )}

            {rowProducts.map((product, i) => (
              <ProductCard
                key={product.name}
                {...product}
                className={`lg:row-start-1 ${productColumns[i]}`}
                reduceMotion={reduceMotion}
              />
            ))}
          </motion.div>
        );
      })}
    </div>
  );
};

export default MerchGrid;
