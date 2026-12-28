"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import {
  sliderConfig,
  slideHref,
  slideSrc,
  slideTitle,
} from "@/app/(marketing)/(pages)/home/slider-config";
import { usePageTransition } from "@/app/(marketing)/components/providers/page-transition-provider";

// Limited by screen width AND height, so short phones
// don't push the cards into the heading.
const SLIDE_WIDTH = "!w-[min(68vw,36svh)]";
const SPACE_BETWEEN = 12;

gsap.registerPlugin(CustomEase);

export default function MobileSlider() {
  const { navigate } = usePageTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Entrance (same reveal as desktop)
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        CustomEase.create("sliderBezier", "0.76, 0, 0.24, 1");

        gsap.fromTo(
          containerRef.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.8,
            ease: "sliderBezier",
            clearProps: "clipPath",
          },
        );
      },
    );

    return () => mm.revert();
  });

  const handleClick = (index: number) => {
    const swiper = swiperRef.current;

    // Tapping a side card brings it to the centre first
    if (swiper && swiper.realIndex !== index) {
      swiper.slideToLoop(index);
      return;
    }

    navigate(slideHref(index + 1));
  };

  return (
    <div
      ref={containerRef}
      className="absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-0 w-full md:hidden"
    >
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onRealIndexChange={(swiper) => setActiveIndex(swiper.realIndex)}
        loop={sliderConfig.totalSlides > 3}
        centeredSlides
        slidesPerView="auto"
        spaceBetween={SPACE_BETWEEN}
        speed={650}
        preventClicksPropagation
        className="mobile-work-swiper"
      >
        {Array.from({ length: sliderConfig.totalSlides }, (_, i) => (
          <SwiperSlide key={i} className={SLIDE_WIDTH}>
            {({ isActive }) => (
              <a
                href={slideHref(i + 1)}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(i);
                }}
                className={`relative block w-full aspect-4/5 origin-bottom overflow-hidden transition-[scale,opacity] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${
                  isActive ? "opacity-100" : "opacity-60"
                }`}
              >
                {/* eslint-disable-next-line */}
                <img
                  src={slideSrc(i + 1)}
                  alt={slideTitle(i + 1)}
                  draggable={false}
                  className="block h-full w-full object-cover pointer-events-none"
                />
              </a>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Caption for the centred project */}
      <div className="mt-4 flex items-center justify-between gap-4 px-5 text-black">
        <p className="truncate text-base font-medium" aria-live="polite">
          {slideTitle(activeIndex + 1)}
        </p>
        <p className="shrink-0 text-sm tabular-nums text-black/50">
          {activeIndex + 1} / {sliderConfig.totalSlides}
        </p>
      </div>
    </div>
  );
}
