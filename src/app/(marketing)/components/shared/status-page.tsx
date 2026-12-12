import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import TransitionLink from "./transition-link";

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
        <h1 className="header-text translate-y-[0.08em] text-[clamp(3.5rem,22vw,16rem)]">
          {title}
        </h1>
        {lines.some(Boolean) && (
          <p className="text-lg leading-snug md:text-xl">
            {lines.filter(Boolean).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        )}
        {children}
      </div>

      <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <TransitionLink
          href={link.href}
          className="group inline-flex items-center gap-4 text-md md:text-lg"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            strokeWidth={2}
          />
          {link.label}
        </TransitionLink>
        {note && <p className="text-base md:text-lg">{note}</p>}
      </div>
    </div>
  );
};

export default StatusPage;
