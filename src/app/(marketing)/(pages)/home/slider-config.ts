import { works } from "@/app/(marketing)/constants/works";

const featured = works.filter((work) => work.featured);

export const sliderConfig = {
  totalSlides: featured.length,
  lerp: 0.075,
  scrollSpeed: 3.5,
  minSize: 0.1,
  growth: 0.25,
  aspect: 1 / 1.25,
  baseline: 0.0,
};

const workAt = (n: number) => featured[n - 1];

export const slideSrc = (n: number) => workAt(n)?.src ?? "";
export const slideTitle = (n: number) => workAt(n)?.title ?? "";
export const slideHref = (n: number) => `/work/${workAt(n)?.id ?? ""}`;