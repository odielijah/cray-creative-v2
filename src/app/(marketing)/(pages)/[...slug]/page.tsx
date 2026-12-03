import { notFound } from "next/navigation";

export const metadata = { title: "Page not found — Cray Creative" };

const CatchAll = () => {
  notFound();
};

export default CatchAll;
