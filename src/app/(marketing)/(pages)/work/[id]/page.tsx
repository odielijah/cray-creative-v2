import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import NextProjectLink from "@/app/(marketing)/components/shared/next-project-link";
import ParallaxImage from "@/app/(marketing)/components/shared/parallax-image";
import { getWork, works } from "@/app/(marketing)/constants/works";
import TransitionLink from "@/app/(marketing)/components/shared/transition-link";
import Copy from "@/app/(marketing)/components/shared/copy";

import RevealButton from "@/app/(marketing)/components/shared/reveal-button";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () =>
  works.map((work) => ({ id: String(work.id) }));

export const generateMetadata = async ({ params }: Props) => {
  const work = getWork(Number((await params).id));
  return { title: work ? `${work.title} — Cray Creative` : "Work" };
};

const WorkDetail = async ({ params }: Props) => {
  const work = getWork(Number((await params).id));
  if (!work) notFound();

  const index = works.findIndex((w) => w.id === work.id);
  const next = works[(index + 1) % works.length];
  const gallery = [1, 2, 3].map((n) => works[(index + n) % works.length]);
  const pair = gallery.slice(0, 2);
  const wide = gallery[2];

  const services = work.services ?? [
    work.category,
    "Art Direction",
    "Post-Production",
  ];
  const summary =
    work.summary ??
    "A placeholder statement that sums up the project in a single line.";
  const description =
    work.description ??
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Unde, temporibus dolorum nostrum sit doloribus nam. Odit, autem doloribus delectus?";
  const details = [
    { label: "Client", value: work.client ?? "Client name" },
    { label: "Year", value: work.year ?? 2025 },
    { label: "Category", value: work.category },
  ];
  const credits = work.credits ?? [
    { role: "Creative Direction", name: "Jason Duval" },
    { role: "Photography", name: "Michael Jordan" },
    { role: "Videography", name: "Chris Evans" },
    { role: "Post-Production", name: "Miguel Santos" },
  ];

  return (
    <article className="pb-15 md:pb-40">
      <RevealButton>
        <TransitionLink
          href="/work"
          className="group inline-flex items-center gap-2 text-lg tracking-wide text-foreground/50"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-x-1 motion-reduce:transition-none"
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

      <div className="relative aspect-4/5 overflow-hidden md:aspect-video">
        <ParallaxImage
          src={work.src}
          alt={work.title}
          sizes="100vw"
          strength={12}
        />
      </div>

      <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <h2 className="text-sm uppercase tracking-wider">Project details</h2>

          <dl className="mt-8 flex flex-col gap-5 text-sm uppercase tracking-wider">
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-foreground/50">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-10 flex flex-wrap gap-2 text-sm uppercase tracking-wider">
            {services.map((service) => (
              <li
                key={service}
                className="rounded-full border border-foreground px-4 py-1.5"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <p className="text-2xl leading-tight tracking-tight md:text-3xl">
            {summary}
          </p>
          <p className="mt-6 max-w-160 text-base leading-snug text-foreground/70 md:mt-8 md:text-lg">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-24 grid gap-6 md:mt-32 md:grid-cols-2">
        {pair.map((item) => (
          <div key={item.id} className="relative aspect-4/5 overflow-hidden">
            <ParallaxImage
              src={item.src}
              alt=""
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        ))}
      </div>

      <div className="relative mt-6 aspect-4/5 overflow-hidden md:aspect-video">
        <ParallaxImage src={wide.src} alt="" sizes="100vw" />
      </div>

      <section className="mt-24 grid text-xs uppercase tracking-wider md:mt-32 md:grid-cols-12 md:gap-6 md:text-sm">
        <div className="md:col-span-7 md:col-start-6">
          <h2>Credits</h2>

          <ul className="mt-6 flex flex-col gap-1.5">
            {credits.map(({ role, name }) => (
              <li key={role}>
                {role} — {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NextProjectLink work={next} />
    </article>
  );
};

export default WorkDetail;
