import { notFound } from "next/navigation";

export const metadata = { title: "Page not found" };

const CatchAll = () => {
  notFound();
};

export default CatchAll;
