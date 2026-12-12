
"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageTransition } from "../providers/page-transition-provider";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export default function TransitionLink({
  href,
  onClick,
  replace,
  ...props
}: Props) {
  const { navigate } = usePageTransition();

  return (
    <Link
      href={href}
      replace={replace}
      {...props}
      onClick={(event) => {
        onClick?.(event);

        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === "_blank"
        ) {
          return;
        }

        event.preventDefault();
        navigate(href, replace);
      }}
    />
  );
}
