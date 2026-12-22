import type { Metadata } from "next";

import WorkList from "./work-list";

export const metadata: Metadata = {
  title: "Work — Cray Creative",
  description:
    "Selected Cray Creative projects in photography, videography, branding, web design and festivals.",
};

const WorkPage = () => <WorkList />;

export default WorkPage;
