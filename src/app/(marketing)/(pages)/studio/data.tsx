import type { Service } from "./services-list";
import type { TeamMember } from "./team-web";

export const services: Service[] = [
  {
    name: "Branding",
    display: (
      <>
        Brandi<span className="letter-flip inline-block">n</span>g
      </>
    ),
    description: "Names, logos and visual identities that hold up everywhere.",
    image: "/images/slide-2.webp",
  },
  {
    name: "Web Design",
    display: (
      <>
        Web De<span className="letter-flip inline-block">s</span>ign
      </>
    ),
    description:
      "Websites and digital products that feel as good as they look.",
    image: "/images/slide-3.webp",
  },
  {
    name: "Photography",
    display: (
      <>
        Photog<span className="letter-flip inline-block">r</span>aphy
      </>
    ),
    description:
      "Campaign, editorial and product shoots, in studio or on location.",
    image: "/images/slide-4.webp",
  },
];

export const stats = [
  { value: 2020, label: "Founded" },
  { value: 60, suffix: "+", label: "Projects delivered" },
  { value: 25, label: "Brands we've worked with" },
  { value: 8, label: "People in the studio" },
];

export const team: TeamMember[] = [
  {
    name: "Famimi",
    role: <>Creative Director</>,
    src: "/images/team/member-6.png",
    color: "#f4c95d",
  },
  {
    name: "Amara",
    role: (
      <>
        Photograph<span className="letter-flip inline-block">e</span>r
      </>
    ),
    src: "/images/team/member-4.png",
    color: "#c58af9",
  },
  {
    name: "Tek",
    role: <>Designer</>,
    src: "/images/team/member-5.png",
    color: "#8ab4f8",
  },
  {
    name: "Adams",
    role: <>Content Creator</>,
    src: "/images/team/member-1.png",
    color: "#f28b82",
  },
  {
    name: "Titi",
    role: <>Developer</>,
    src: "/images/team/member-3.png",
    color: "#81c995",
  },
  {
    name: "Timi",
    role: <>Artist</>,
    src: "/images/team/member-2.png",
    color: "#ff9e6d",
  },
];
