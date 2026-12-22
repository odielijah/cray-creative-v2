import type { Metadata } from "next";

import MerchGrid from "./merch-grid";

export const metadata: Metadata = {
  title: "Merch — Cray Creative",
  description:
    "Shop Cray Creative merch: tees, hoodies, caps, totes, prints and more.",
};

const MerchPage = () => <MerchGrid />;

export default MerchPage;
