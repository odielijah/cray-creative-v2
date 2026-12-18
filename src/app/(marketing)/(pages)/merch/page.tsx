"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import ParallaxImage from "@/app/(marketing)/components/shared/parallax-image";
import TransitionLink from "../../components/shared/transition-link";

const products = [
  { name: "Cray Tee — Black", src: "/images/slide-1.webp" },
  { name: "Studio Hoodie", src: "/images/slide-2.webp" },
  { name: "Logo Cap", src: "/images/slide-3.webp" },
  { name: "Tote Bag", src: "/images/slide-4.webp" },
  { name: "Cray Tee — White", src: "/images/slide-5.webp" },
  { name: "Poster Print", src: "/images/slide-6.webp" },
  { name: "Sticker Pack", src: "/images/slide-7.webp" },
  { name: "Crewneck", src: "/images/slide-8.webp" },
  { name: "Beanie", src: "/images/slide-9.webp" },
  { name: "Zine Vol. 1", src: "/images/slide-10.webp" },
  { name: "Enamel Pin", src: "/images/slide-11.webp" },
];

const statements = [
  "Heavyweight cotton, built to outlast the trend that inspired it.",
  "Cut, printed and stitched in small runs. Once it's gone, it's gone.",
  "Heavyweight cotton, built to outlast the trend that inspired it.",
  "Every piece starts as a sketch on the studio wall.",
  "Designed for the people who make things happen.",
  "New drops land quietly. Keep an eye out.",
];

const rows: (typeof products)[] = [];

for (let i = 0; i < products.length; i += 2) {
  rows.push(products.slice(i, i + 2));
}

// Stagger images within each row
const rowVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// Image reveal
const imageVariants = (reduceMotion: boolean): Variants => ({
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

type ProductCardProps = {
  name: string;
  src: string;
  number: number;
  className: string;
  reduceMotion: boolean;
};

const ProductCard = ({
  name,
  src,
  number,
  className,
  reduceMotion,
}: ProductCardProps) => {
  const variants = imageVariants(reduceMotion);

  return (
    <article className={`group ${className}`}>
      <motion.div variants={variants}>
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

      <div className="mt-2 flex justify-between gap-4 text-sm md:text-base">
        <span>{name}</span>
        <span>{String(number).padStart(2, "0")}</span>
      </div>
    </article>
  );
};

const Merch = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-y-10 pb-40 md:gap-y-20 lg:gap-y-30">
      {rows.map((rowProducts, rowIndex) => {
        const isEvenRow = rowIndex % 2 === 0;

        const textColumn = isEvenRow ? "lg:col-start-3" : "lg:col-start-1";

        const productColumns = isEvenRow
          ? ["lg:col-start-1", "lg:col-start-2 lg:self-end"]
          : ["lg:col-start-3", "lg:col-start-4"];

        const textClass = `col-span-2 mb-6 text-[clamp(2.25rem,8vw,5.5rem)] font-heading leading-[1.1] tracking-[-0.02em] lg:row-start-1 lg:mb-0 lg:self-start ${textColumn}`;

        const statement = statements[rowIndex];

        return (
          <motion.div
            key={rowIndex}
            variants={rowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-7 lg:grid-cols-[2fr_1fr_2fr_1fr]"
          >
            {statement && rowIndex === 0 && (
              <h1 className={textClass}>{statement}</h1>
            )}

            {statement && rowIndex > 0 && (
              <p className={textClass}>{statement}</p>
            )}

            {rowProducts.map((product, j) => (
              <ProductCard
                key={product.name}
                name={product.name}
                src={product.src}
                number={rowIndex * 2 + j + 1}
                className={`lg:row-start-1 ${productColumns[j]}`}
                reduceMotion={!!reduceMotion}
              />
            ))}
          </motion.div>
        );
      })}
    </div>
  );
};

export default Merch;
