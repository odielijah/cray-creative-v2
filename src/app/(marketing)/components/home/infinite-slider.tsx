"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { usePageTransition } from "@/app/(marketing)/components/providers/page-transition-provider";
import {
  sliderConfig,
  slideSrc,
  slideTitle,
} from "@/app/(marketing)/config/slider-config";
import { useInfiniteSlider } from "@/app/(marketing)/hooks/use-infinite-slider";
import Copy from "@/app/(marketing)/components/shared/copy";

import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

const slideHref = (n: number) => `/work/${n}`;

export default function InfiniteSlider() {
  const { navigate } = usePageTransition();
  const { sliderRef, slideRefs, imgRefs, titleRefs, slideCount } =
    useInfiniteSlider();

  useGSAP(
    () => {
      const slides = slideRefs.current.filter(
        (el): el is HTMLAnchorElement => el !== null,
      );
      const imgs = imgRefs.current.filter(
        (el): el is HTMLImageElement => el !== null,
      );
      if (!slides.length) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
        gsap.set(slides, { clipPath: "inset(0% 0% 0% 0%)" });
        return;
      }

      // Your cubic-bezier: change these four numbers to tune the feel
      CustomEase.create("sliderBezier", "0.76, 0, 0.24, 1");

      const stagger = { each: 0.1, from: "start" as const }; // smallest first, then rightwards

      const tl = gsap.timeline({
        defaults: { ease: "sliderBezier", duration: 0.6 },
      });

      tl.fromTo(
        slides,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          stagger,
          // Hand control back to the slider once the intro is done.
          clearProps: "clipPath",
        },
        0,
      ).fromTo(
        imgs,
        { yPercent: 40 },
        {
          yPercent: 0,
          stagger,
          clearProps: "transform",
        },
        0,
      );
    },
    { dependencies: [slideCount] },
  );

  return (
    <section
      ref={sliderRef}
      className="relative w-full h-svh overflow-hidden touch-none active:cursor-grabbing select-none"
      style={{ overscrollBehavior: "none" }}
    >
      <div className="absolute top-35 left-6 text-black z-50">
        <Copy>
          <h1 className="header-text flex flex-col">
            <span>Cray</span>
            <span>create</span>
          </h1>
        </Copy>
      </div>

      {Array.from({ length: slideCount }).map((_, i) => {
        const initialImageNumber = (i % sliderConfig.totalSlides) + 1;
        return (
          <a
            key={i}
            href={slideHref(initialImageNumber)}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            onClick={(e) => {
              e.preventDefault();
              const n = Number(
                imgRefs.current[i]?.dataset.image ?? initialImageNumber,
              );
              navigate(slideHref(n)); // replaces router.push(...)
            }}
            className="group absolute left-0 bottom-0 hover:cursor-pointer overflow-hidden will-change-[transform,width,height]"
            // Hidden until the intro runs, so there's no flash before hydration.
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
          >
            {/* eslint-disable-next-line */}
            <img
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              src={slideSrc(initialImageNumber)}
              data-image={initialImageNumber}
              alt=""
              className="w-full h-full object-cover block pointer-events-none scale-100 transition-transform duration-500 ease-out group-hover:scale-110"
            />

            <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/0 opacity-0 transition-all duration-500 ease-out group-hover:bg-black/40 group-hover:opacity-100 pointer-events-none">
              <p
                ref={(el) => {
                  titleRefs.current[i] = el;
                }}
                className="text-white text-lg"
              >
                {slideTitle(initialImageNumber)}
              </p>
            </div>
          </a>
        );
      })}
    </section>
  );
}
