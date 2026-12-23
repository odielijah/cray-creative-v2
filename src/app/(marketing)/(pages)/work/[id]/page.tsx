import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import NextProjectLink from "@/app/(marketing)/(pages)/work/next-project-link";
import ParallaxImage from "@/app/(marketing)/components/shared/parallax-image";
import { getWork, getWorkPage, works } from "@/app/(marketing)/constants/works";
import TransitionLink from "@/app/(marketing)/components/shared/transition-link";
import Copy from "@/app/(marketing)/components/shared/copy";
import RevealImage from "@/app/(marketing)/components/shared/reveal-image";
import RevealButton from "@/app/(marketing)/components/shared/reveal-button";
import AnimatedServices from "@/app/(marketing)/(pages)/work/[id]/animated-services";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () =>
  works.map((work) => ({ id: String(work.id) }));

export const generateMetadata = async ({ params }: Props) => {
  const work = getWork(Number((await params).id));
  return { title: work?.title ?? "Work" };
};

const WorkDetail = async ({ params }: Props) => {
  const page = getWorkPage(Number((await params).id));
  if (!page) notFound();

  const { work, next, pair, wide } = page;
  const services = work.services ?? [work.category];
  const details = [
    { label: "Client", value: work.client },
    { label: "Year", value: work.year },
    { label: "Category", value: work.category },
  ].filter((detail) => detail.value);

  return (
    <article className="pb-15 md:pb-40">
      <RevealButton>
        <TransitionLink
          href="/work"
          className="group inline-flex items-center gap-2 text-lg tracking-wide text-foreground"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-x-0.5 motion-reduce:transition-none"
            strokeWidth={2}
          />
          Back to projects
        </TransitionLink>
      </RevealButton>

      <Copy>
        <h1 className="header-text mt-12 mb-10 translate-y-[0.08em] text-[clamp(4.5rem,24vw,14rem)] md:mt-16 md:mb-14">
          {work.title}
        </h1>
      </Copy>

      <RevealImage
        delay={0.2}
        className="relative aspect-4/5 overflow-hidden md:aspect-video"
      >
        <ParallaxImage
          src={work.src}
          alt={work.title}
          sizes="100vw"
          strength={12}
        />
      </RevealImage>

      <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <Copy>
            <h2 className="text-sm uppercase tracking-wider">
              Project details
            </h2>
          </Copy>

          <dl className="mt-8 flex flex-col gap-5 text-sm uppercase tracking-wider">
            {details.map(({ label, value }, i) => (
              <div key={label}>
                <Copy delay={i * 0.1}>
                  <dt className="text-foreground/50">{label}</dt>
                </Copy>
                <Copy delay={i * 0.1 + 0.05}>
                  <dd>{value}</dd>
                </Copy>
              </div>
            ))}
          </dl>

          <AnimatedServices
            services={services}
            className="mt-10 flex flex-wrap gap-2 text-sm uppercase tracking-wider"
          />
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {work.summary && (
            <Copy>
              <p className="text-2xl leading-tight tracking-tight md:text-3xl">
                {work.summary}
              </p>
            </Copy>
          )}
          {work.description && (
            <Copy>
              <p className="mt-6 max-w-160 text-base leading-snug text-foreground/70 md:mt-8 md:text-lg">
                {work.description}
              </p>
            </Copy>
          )}
        </div>
      </div>

      <div className="mt-24 grid gap-6 md:mt-32 md:grid-cols-2">
        {pair.map((item, i) => (
          <RevealImage
            key={item.id}
            delay={i * 0.15}
            className="relative aspect-4/5 overflow-hidden"
          >
            <ParallaxImage
              src={item.src}
              alt=""
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </RevealImage>
        ))}
      </div>

      <RevealImage className="relative mt-6 aspect-4/5 overflow-hidden md:aspect-video">
        <ParallaxImage src={wide.src} alt="" sizes="100vw" />
      </RevealImage>

      {work.credits?.length ? (
        <section className="mt-24 grid text-xs uppercase tracking-wider md:mt-32 md:grid-cols-12 md:gap-6 md:text-sm">
          <div className="md:col-span-7 md:col-start-6">
            <Copy>
              <h2>Credits</h2>
            </Copy>

            <ul className="-mx-3 mt-8 border-t border-foreground/20 md:-mx-5">
              {work.credits.map(({ role, name }, i) => (
                <li key={`${role}-${name}`}>
                  <Copy delay={i * 0.08}>
                    <span className="block">
                      {role} — {name}
                    </span>
                  </Copy>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <NextProjectLink work={next} />
    </article>
  );
};

export default WorkDetail;
