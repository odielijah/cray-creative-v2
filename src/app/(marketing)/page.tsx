import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cray Creative — Craft creation",
  description:
    "Cray Creative is a creative studio. Explore our work, studio and merch.",
};

import InfiniteSlider from "@/app/(marketing)/(pages)/home/infinite-slider";

export default function Home() {
  return <InfiniteSlider />;
}
