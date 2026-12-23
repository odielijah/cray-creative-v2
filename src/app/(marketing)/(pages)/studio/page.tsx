import ParallaxImage from "@/app/(marketing)/components/shared/parallax-image";
import ServicesList from "@/app/(marketing)/(pages)/studio/services-list";
import TeamWeb from "@/app/(marketing)/(pages)/studio/team-web";
import { services, stats, team } from "./data";
import Copy from "@/app/(marketing)/components/shared/copy";
import RevealImage from "@/app/(marketing)/components/shared/reveal-image";
import CountUp from "@/app/(marketing)/components/shared/count-up";
import ScrollRevealText from "../../components/shared/scroll-reveal-text";

export const metadata = {
  title: "Studio — Cray Creative",
  description:
    "Meet Cray Creative, a small independent studio for branding, design, photography and film.",
};

const Studio = () => {
  return (
    <div className="mx-[calc(50%-50vw)] flex flex-col gap-24 overflow-x-clip px-[calc(50vw-50%)] pb-15 md:gap-40 md:pb-40">
      <section>
        <div className="mx-auto mb-12 flex w-full max-w-page flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
          <h1 className="header-text flex shrink-0 flex-col translate-y-[0.08em] text-[clamp(4.5rem,24vw,14rem)]">
            <Copy>
              <span>
                Th<span className="letter-flip">e</span>
              </span>
              <span>Studio</span>
            </Copy>
          </h1>

          <Copy delay={0.2}>
            <p className="max-w-130 text-[clamp(1rem,0.9rem+0.6vw,1.25rem)] md:mr-10 md:mb-1">
              Cray Creative is a small, independent studio for branding, design,
              photography and film. We work with people who care about the
              details as much as we do.
            </p>
          </Copy>
        </div>

        <RevealImage className="relative aspect-4/5 overflow-hidden md:aspect-video">
          <ParallaxImage
            src="/images/slide-1.webp"
            alt="The Cray Creative studio"
            sizes="100vw"
            strength={12}
          />
        </RevealImage>
      </section>

      <section className="mx-auto w-full max-w-page">
        <h2 className="max-w-[9em] font-heading text-[clamp(3.5rem,8vw,9rem)] leading-[0.82] tracking-[-0.02em]">
          <ScrollRevealText>
            We got tir<span className="letter-flip">e</span>d of safe wo
            <span className="letter-flip">r</span>k, so we stopped maki
            <span className="letter-flip">n</span>g it.
          </ScrollRevealText>
        </h2>

        <div className="mt-20 grid gap-10 md:mt-40 md:grid-cols-2 md:gap-7">
          <Copy delay={0}>
            <h3 className="max-w-[13em] text-[clamp(2.25rem,1.5rem+3vw,3rem)] font-medium tracking-[-0.02em] leading-none">
              Small on purpose. Hands-on always. We are not small.
            </h3>
          </Copy>

          <div className="grid grid-cols-2 gap-x-7 gap-y-10">
            {stats.map((stat) => (
              <div key={stat.label} className="">
                <p className="font-heading text-[clamp(3rem,2rem+6vw,4.5rem)] leading-none">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>

                <p className="mt-2 text-md md:text-lg text-foreground/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <ServicesList services={services} />
      </section>

      <TeamWeb team={team}>
        <span>A small team,</span>
        <span>
          a sha<span className="letter-flip">r</span>ed obse
          <span className="letter-flip">ss</span>io<span className="letter-flip">n</span>
        </span>
      </TeamWeb>
    </div>
  );
};

export default Studio;
