"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";

import { usePageTransition } from "@/app/(marketing)/components/providers/page-transition-provider";
import {
  sliderConfig,
  slideHref,
  slideSrc,
  slideTitle,
} from "@/app/(marketing)/(pages)/home/slider-config";
import { useInfiniteSlider } from "@/app/(marketing)/hooks/use-infinite-slider";
import Copy from "@/app/(marketing)/components/shared/copy";

import MobileSlider from "./mobile-slider";

gsap.registerPlugin(CustomEase);

export default function InfiniteSlider() {
  const { navigate } = usePageTransition();
  const { sliderRef, slideRefs, imgRefs, titleRefs, slideCount } =
    useInfiniteSlider();

  // Desktop entrance
  useGSAP(
    () => {
      const slides = slideRefs.current.filter(
        (el): el is HTMLAnchorElement => el !== null,
      );
      const imgs = imgRefs.current.filter(
        (el): el is HTMLImageElement => el !== null,
      );

      if (!slides.length) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(slides, { clipPath: "inset(0% 0% 0% 0%)" });
        return;
      }

      CustomEase.create("sliderBezier", "0.76, 0, 0.24, 1");

      const stagger = { each: 0.1, from: "start" as const };

      gsap
        .timeline({ defaults: { ease: "sliderBezier", duration: 0.6 } })
        .fromTo(
          slides,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            stagger,
            clearProps: "clipPath",
          },
          0,
        )
        .fromTo(
          imgs,
          { yPercent: 40 },
          { yPercent: 0, stagger, clearProps: "transform" },
          0,
        );
    },
    { dependencies: [slideCount] },
  );

  return (
    <section
      ref={sliderRef}
      className="relative h-svh w-full overflow-hidden select-none"
      style={{ overscrollBehavior: "none" }}
    >
      <div className="text-black px-2.5 md:px-4 pt-30 z-50 pointer-events-none">
        <Copy>
          <h1 className="header-text flex flex-col text-[clamp(4rem,min(24vw,13svh),7rem)] md:text-[clamp(9rem,20vw,12.5rem)] leading-[0.8]">
            <span>
              K<span className="letter-flip">r</span>aft
            </span>
            <span>
              creatio<span className="letter-flip">n</span>
            </span>
          </h1>
        </Copy>
      </div>

      {/* Desktop slider */}
      <div className="hidden md:block">
        {Array.from({ length: slideCount }, (_, i) => {
          const imageNumber = (i % sliderConfig.totalSlides) + 1;

          return (
            <a
              key={i}
              href={slideHref(imageNumber)}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              onClick={(e) => {
                e.preventDefault();

                // The hook swaps images as slides loop, so read the live number
                const current = imgRefs.current[i]?.dataset.image;
                navigate(slideHref(Number(current ?? imageNumber)));
              }}
              className="group absolute left-0 bottom-0 overflow-hidden will-change-[transform,width,height] hover:cursor-pointer"
              style={{ clipPath: "inset(100% 0% 0% 0%)" }}
            >
              {/* eslint-disable-next-line */}
              <img
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                src={slideSrc(imageNumber)}
                data-image={imageNumber}
                alt={slideTitle(imageNumber)}
                className="block h-full w-full object-cover pointer-events-none scale-100 transition-transform duration-500 ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/0 opacity-0 transition-all duration-500 ease-out group-hover:bg-black/40 group-hover:opacity-100 pointer-events-none">
                <p
                  ref={(el) => {
                    titleRefs.current[i] = el;
                  }}
                  className="text-white font-heading text-3xl"
                >
                  {slideTitle(imageNumber)}
                </p>
              </div>
            </a>
          );
        })}
      </div>

      <MobileSlider />
    </section>
  );
}
