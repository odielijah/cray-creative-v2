export interface Work {
  id: number;
  src: string;
  title: string;
  category: string;
  // Project-page details. All optional: the page falls back to placeholder
  // copy until the real details are filled in per project.
  client?: string;
  year?: number;
  services?: string[];
  /** One-line statement shown large on the project page. */
  summary?: string;
  description?: string;
  /** Who did what, listed in the credits section of the project page. */
  credits?: { role: string; name: string }[];
}

// Credit names below are placeholders: swap in the real crew per project.
export const works: Work[] = [
  {
    id: 1,
    src: "/images/slide-1.webp",
    title: "Festival Experience",
    category: "Festival",
    credits: [
      { role: "Creative Direction", name: "Tunde Bakare" },
      { role: "Photography", name: "Amara Okafor" },
      { role: "Videography", name: "Daniel Mensah" },
      { role: "Production", name: "Ife Adeyemi" },
    ],
  },
  {
    id: 2,
    src: "/images/slide-2.webp",
    title: "Visual Stories",
    category: "Photography",
    credits: [
      { role: "Photography", name: "Zainab Bello" },
      { role: "Art Direction", name: "Kelechi Nwosu" },
      { role: "Styling", name: "Halima Yusuf" },
      { role: "Retouching", name: "Segun Afolabi" },
    ],
  },
  {
    id: 3,
    src: "/images/slide-5.webp",
    title: "Motion Pictures",
    category: "Videography",
    credits: [
      { role: "Director", name: "Chidi Eze" },
      { role: "Cinematography", name: "Femi Lawal" },
      { role: "Editing", name: "Nkem Obi" },
      { role: "Sound Design", name: "Yaw Boateng" },
    ],
  },
  {
    id: 4,
    src: "/images/slide-6.webp",
    title: "Identity Design",
    category: "Branding",
    credits: [
      { role: "Creative Direction", name: "Ada Uche" },
      { role: "Brand Design", name: "Tomi Balogun" },
      { role: "Strategy", name: "Kwame Asante" },
      { role: "Motion Design", name: "Lola Adebayo" },
    ],
  },
  {
    id: 5,
    src: "/images/slide-4.webp",
    title: "Digital Experiences",
    category: "Web Design",
    credits: [
      { role: "Creative Direction", name: "Ada Uche" },
      { role: "Web Design", name: "Emeka Okoro" },
      { role: "Development", name: "Sade Akintola" },
      { role: "Copywriting", name: "Musa Ibrahim" },
    ],
  },
  {
    id: 6,
    src: "/images/slide-3.webp",
    title: "Frames of Life",
    category: "Photography",
    credits: [
      { role: "Photography", name: "Amara Okafor" },
      { role: "Art Direction", name: "Dami Ogunleye" },
      { role: "Casting", name: "Efua Owusu" },
      { role: "Retouching", name: "Segun Afolabi" },
    ],
  },
  {
    id: 7,
    src: "/images/slide-7.webp",
    title: "Culture in Motion",
    category: "Festival",
    credits: [
      { role: "Creative Direction", name: "Tunde Bakare" },
      { role: "Videography", name: "Femi Lawal" },
      { role: "Photography", name: "Zainab Bello" },
      { role: "Post-Production", name: "Nkem Obi" },
    ],
  },
  {
    id: 8,
    src: "/images/slide-11.webp",
    title: "Brand Language",
    category: "Branding",
    credits: [
      { role: "Creative Direction", name: "Kelechi Nwosu" },
      { role: "Brand Design", name: "Tomi Balogun" },
      { role: "Copywriting", name: "Musa Ibrahim" },
      { role: "Illustration", name: "Bisi Coker" },
    ],
  },
  {
    id: 9,
    src: "/images/slide-9.webp",
    title: "Moving Images",
    category: "Videography",
    credits: [
      { role: "Director", name: "Daniel Mensah" },
      { role: "Cinematography", name: "Chidi Eze" },
      { role: "Editing", name: "Yaw Boateng" },
      { role: "Colour Grading", name: "Lola Adebayo" },
    ],
  },
];

export const getWork = (id: number) => works.find((work) => work.id === id);
