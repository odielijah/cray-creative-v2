"use client";

import TransitionLink from "./transition-link";
import Copy from "./copy";

type StatusPageProps = {
  title: React.ReactNode;
  lines?: string[];
  link?: { label: string; href: string };
  children?: React.ReactNode;
  note?: React.ReactNode;
};

const StatusPage = ({
  title,
  lines = [],
  link = { label: "Back Home", href: "/" },
  children,
  note,
}: StatusPageProps) => {
  return (
    <div className="flex min-h-[calc(100svh-7.5rem)] flex-col pb-8">
      <div className="flex flex-1 flex-col items-center justify-center gap-5 py-10 text-center md:gap-6 md:py-16">
        <Copy>
          <h1 className="header-text translate-y-[0.08em] text-[clamp(3.5rem,22vw,16rem)]">
            {title}
          </h1>
        </Copy>
        {lines.some(Boolean) && (
          <Copy delay={0.3}>
            <p className="text-lg leading-snug md:text-xl">
              {lines.filter(Boolean).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Copy>
        )}
        {children}
      </div>

      <div className="flex items-start gap-3 sm:flex-row sm:items-center justify-center sm:gap-4">
        <TransitionLink href={link.href}>
          <span className="group inline-flex items-center gap-2 py-2 justify-center text-base md:text-lg">
            <span className="underline decoration-1 underline-offset-3 transition-all group-hover:underline-offset-8">
              {link.label}
            </span>
          </span>
        </TransitionLink>
        {note && <p className="text-base md:text-lg">{note}</p>}
      </div>
    </div>
  );
};

export default StatusPage;
