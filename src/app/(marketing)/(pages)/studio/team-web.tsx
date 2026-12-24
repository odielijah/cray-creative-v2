"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger);

export type TeamMember = {
  name: string;
  role: ReactNode;
  src: string;
  /** Background colour of the avatar circle. */
  color: string;
};

// Pill centres as [x%, y%] of the section, in the same order as the team
// array. The line below is drawn through these points in order, so if you move
// a pill, move the matching point in the path too.
const DESKTOP_POINTS = [
  [47.5, 14.4],
  [83.1, 27.8],
  [86.3, 71.1],
  [56.3, 88.9],
  [18.8, 77.8],
  [14.4, 33.3],
];
const MOBILE_POINTS = [
  [30, 6.6],
  [71.3, 18.4],
  [32.5, 30.3],
  [67.5, 69.7],
  [31.3, 81.6],
  [70, 93.4],
];

// viewBox 1600 x 900
const DESKTOP_PATH =
  "M 760 130 C 800 -10, 1010 0, 1090 130 C 1180 290, 970 440, 1100 470 C 1200 495, 1260 340, 1330 250 C 1420 170, 1560 210, 1555 370 C 1550 530, 1360 610, 1240 540 C 1130 470, 1180 370, 1270 390 C 1360 410, 1390 530, 1381 640 C 1370 790, 1240 870, 1100 840 C 960 810, 870 700, 930 660 C 1000 620, 1000 760, 901 800 C 780 850, 600 840, 530 750 C 470 670, 530 610, 580 640 C 640 680, 560 770, 460 740 C 390 720, 370 660, 301 700 C 200 770, 70 720, 90 610 C 120 470, 440 560, 420 420 C 405 340, 310 270, 230 300 C 130 340, 100 440, 180 450 C 300 460, 350 220, 470 180 C 570 145, 660 190, 760 130";
// viewBox 400 x 760
const MOBILE_PATH =
  "M 120 50 C 260 0, 400 70, 285 140 C 200 190, 20 130, 130 230 C 220 310, 400 260, 340 380 C 290 480, 60 380, 60 470 C 60 540, 200 500, 270 530 C 360 570, 40 540, 125 620 C 190 690, 380 620, 280 710";

const DRAW_DURATION = 3.5;

// How far (px) each layer drifts when the cursor reaches the edge of the
// section. Different values give the sense of depth. Raise them for more.
const PILL_DEPTHS = [22, 14, 26, 16, 24, 18];
const LINE_DEPTH = 10;

const TeamWeb = ({
  team,
  children,
}: {
  team: TeamMember[];
  /** The headline shown in the middle of the web. */
  children: React.ReactNode;
}) => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const q = gsap.utils.selector(section);
      const mm = gsap.matchMedia();

      // Draw the line and pop the pills in when the section scrolls into view.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: "35% bottom", once: true },
        });

        tl.set(q("[data-line]"), { opacity: 1 }, 0).fromTo(
          q("[data-line]"),
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: DRAW_DURATION, ease: "power1.inOut" },
          0,
        );

        q("[data-pill]").forEach((pill, i) => {
          tl.fromTo(
            pill,
            { scale: 0, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 0.6, ease: "back.out(1.7)" },
            // Pop in roughly as the line reaches the pill.
            (i / team.length) * DRAW_DURATION * 0.8,
          );
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-line], [data-pill]"), { opacity: 1 });
      });

      // Drift towards the cursor (mouse or trackpad only).
      mm.add(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const layers = q("[data-depth]").map((el: HTMLElement) => ({
            depth: Number(el.dataset.depth),
            x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3" }),
            y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3" }),
          }));

          // px and py run from -1 to 1, with 0 at the centre of the section.
          const moveTo = (px: number, py: number) =>
            layers.forEach(({ depth, x, y }) => {
              x(px * depth);
              y(py * depth);
            });

          const onMove = (e: PointerEvent) => {
            const r = section.getBoundingClientRect();
            moveTo(
              ((e.clientX - r.left) / r.width) * 2 - 1,
              ((e.clientY - r.top) / r.height) * 2 - 1,
            );
          };
          const onLeave = () => moveTo(0, 0);

          section.addEventListener("pointermove", onMove);
          section.addEventListener("pointerleave", onLeave);
          return () => {
            section.removeEventListener("pointermove", onMove);
            section.removeEventListener("pointerleave", onLeave);
          };
        },
      );
    },
    { scope: ref, dependencies: [team.length], revertOnUpdate: true },
  );

  const line = (
    d: string,
    viewBox: string,
    strokeWidth: number,
    className: string,
  ) => (
    <div
      data-depth={LINE_DEPTH}
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <svg
        viewBox={viewBox}
        fill="none"
        aria-hidden
        className="absolute inset-0 size-full overflow-visible"
      >
        <path
          data-line
          d={d}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className="opacity-0"
        />
      </svg>
    </div>
  );

  return (
    <section
      ref={ref}
      className="@container relative mx-auto aspect-400/760 w-full max-w-page md:aspect-video"
    >
      <h2 className="absolute inset-0 flex flex-col items-center justify-center text-center font-heading text-[11cqw] uppercase leading-[0.85] tracking-[-0.02em] md:text-[8.5cqw]">
        {children}
      </h2>

      {line(DESKTOP_PATH, "0 0 1600 900", 1.5, "hidden md:block")}
      {line(MOBILE_PATH, "0 0 400 760", 1, "md:hidden")}

      <ul>
        {team.map((person, i) => {
          const [x, y] = DESKTOP_POINTS[i % DESKTOP_POINTS.length];
          const [mx, my] = MOBILE_POINTS[i % MOBILE_POINTS.length];
          return (
            <li
              key={person.name}
              style={
                {
                  "--x": `${x}%`,
                  "--y": `${y}%`,
                  "--mx": `${mx}%`,
                  "--my": `${my}%`,
                } as CSSProperties
              }
              className="absolute left-(--mx) top-(--my) -translate-x-1/2 -translate-y-1/2 md:left-(--x) md:top-(--y)"
            >
              <div data-depth={PILL_DEPTHS[i % PILL_DEPTHS.length]}>
                <div data-pill className="opacity-0">
                  <div
                    tabIndex={0}
                    className="group relative flex items-center gap-[0.5em] whitespace-nowrap rounded-full border border-foreground bg-background p-[0.3em] pr-[0.8em] font-heading text-base md:text-[clamp(1.25rem,2.6cqw,2.75rem)] uppercase leading-none transition-transform duration-200 ease-out hover:scale-106 motion-reduce:transition-none"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-full z-20 mt-3 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full border border-foreground/15 bg-foreground px-4 py-2 font-sans text-xs font-medium normal-case tracking-wide text-background opacity-0 scale-95 shadow-lg shadow-black/10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    >
                      <span className="mr-2 inline-block size-1.5 rounded-full bg-background/60 align-middle" />
                      {person.name}
                    </span>

                    <span
                      className="relative block size-[1.6em] shrink-0 overflow-hidden rounded-full"
                      style={{ backgroundColor: person.color }}
                    >
                      <Image
                        src={person.src}
                        alt={person.name}
                        fill
                        sizes="80px"
                        className="object-contain p-[12%]"
                      />
                    </span>
                    <span className="translate-y-[0.06em]">{person.role}</span>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default TeamWeb;