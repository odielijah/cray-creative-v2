export interface Work {
  id: number;
  src: string;
  title: string;
  category: string;
  // Project-page details. All optional: the page hides whatever is missing.
  client?: string;
  year?: number;
  services?: string[];
  /** One-line statement shown large on the project page. */
  summary?: string;
  description?: string;
  /** Who did what, listed in the credits section of the project page. */
  credits?: { role: string; name: string }[];
  featured?: boolean;
}

// DUMMY CONTENT: clients, years, services, summaries, descriptions and credit
// names are all invented. Replace them with real project details before launch.
export const works: Work[] = [
  {
    id: 1,
    src: "/images/slide-1.webp",
    title: "Festival Experience",
    category: "Festival",
    client: "Harmattan Sounds",
    year: 2025,
    services: ["Event Identity", "Art Direction", "Live Coverage"],
    summary: "Three nights of music, captured from the crowd outwards.",
    description:
      "We shaped the look of the festival from the first poster to the final recap film. Bold type, warm colour and close-up photography carried one mood across signage, screens and social.",
    credits: [
      { role: "Creative Direction", name: "Tunde Bakare" },
      { role: "Photography", name: "Amara Okafor" },
      { role: "Videography", name: "Daniel Mensah" },
      { role: "Production", name: "Ife Adeyemi" },
    ],
    featured: true,
  },
  {
    id: 2,
    src: "/images/slide-2.webp",
    title: "Visual Stories",
    category: "Photography",
    client: "Northlight Journal",
    year: 2024,
    services: ["Editorial Photography", "Art Direction", "Retouching"],
    summary: "Portraits that let people tell their own story.",
    description:
      "An editorial series shot on location with natural light and very little staging. Each frame pairs a person with the place they know best, edited with a restrained, consistent grade.",
    credits: [
      { role: "Photography", name: "Zainab Bello" },
      { role: "Art Direction", name: "Kelechi Nwosu" },
      { role: "Styling", name: "Halima Yusuf" },
      { role: "Retouching", name: "Segun Afolabi" },
    ],
    featured: true,
  },
  {
    id: 3,
    src: "/images/slide-5.webp",
    title: "Motion Pictures",
    category: "Videography",
    client: "Lantern Films",
    year: 2025,
    services: ["Direction", "Cinematography", "Sound Design"],
    summary: "A short film where the city sets the pace.",
    description:
      "Shot over a week between dawn and dusk, the film follows movement through streets, markets and waterfronts. Sound was built from location recordings to keep every cut grounded.",
    credits: [
      { role: "Director", name: "Chidi Eze" },
      { role: "Cinematography", name: "Femi Lawal" },
      { role: "Editing", name: "Nkem Obi" },
      { role: "Sound Design", name: "Yaw Boateng" },
    ],
    featured: true,
  },
  {
    id: 4,
    src: "/images/slide-6.webp",
    title: "Identity Design",
    category: "Branding",
    client: "Oru Studio",
    year: 2023,
    services: ["Brand Strategy", "Visual Identity", "Motion Design"],
    summary: "An identity built to flex without losing its voice.",
    description:
      "We developed a wordmark, type system and colour palette that hold together from business cards to large-format prints. Simple motion rules give the brand the same character on screen.",
    credits: [
      { role: "Creative Direction", name: "Ada Uche" },
      { role: "Brand Design", name: "Tomi Balogun" },
      { role: "Strategy", name: "Kwame Asante" },
      { role: "Motion Design", name: "Lola Adebayo" },
    ],
    featured: true,
  },
  {
    id: 5,
    src: "/images/slide-4.webp",
    title: "Digital Experiences",
    category: "Web Design",
    client: "Meridian Arts",
    year: 2026,
    services: ["Web Design", "Development", "Copywriting"],
    summary: "A website that puts the work first.",
    description:
      "A fast, image-led site with a calm layout and purposeful animation. We rewrote the content, simplified the navigation and built pages the team can update without help.",
    credits: [
      { role: "Creative Direction", name: "Ada Uche" },
      { role: "Web Design", name: "Emeka Okoro" },
      { role: "Development", name: "Sade Akintola" },
      { role: "Copywriting", name: "Musa Ibrahim" },
    ],
    featured: true,
  },
  {
    id: 6,
    src: "/images/slide-3.webp",
    title: "Frames of Life",
    category: "Photography",
    client: "The Commons Archive",
    year: 2022,
    services: ["Documentary Photography", "Casting", "Retouching"],
    summary: "Everyday moments, given the space they deserve.",
    description:
      "A documentary project about daily routines across different neighbourhoods. The images stay candid and unhurried, sequenced to move from early morning through to night.",
    credits: [
      { role: "Photography", name: "Amara Okafor" },
      { role: "Art Direction", name: "Dami Ogunleye" },
      { role: "Casting", name: "Efua Owusu" },
      { role: "Retouching", name: "Segun Afolabi" },
    ],
    featured: true,
  },
  {
    id: 7,
    src: "/images/slide-7.webp",
    title: "Culture in Motion",
    category: "Festival",
    client: "Eko Street Carnival",
    year: 2024,
    services: ["Campaign Film", "Photography", "Post-Production"],
    summary: "Colour, rhythm and costume in full swing.",
    description:
      "Small crews worked along the parade route to catch performers up close. The footage became a campaign film, a photo library and short edits for the following year's launch.",
    credits: [
      { role: "Creative Direction", name: "Tunde Bakare" },
      { role: "Videography", name: "Femi Lawal" },
      { role: "Photography", name: "Zainab Bello" },
      { role: "Post-Production", name: "Nkem Obi" },
    ],
    featured: true,
  },
  {
    id: 8,
    src: "/images/slide-11.webp",
    title: "Brand Language",
    category: "Branding",
    client: "Kola & Co",
    year: 2023,
    services: ["Tone of Voice", "Brand Design", "Illustration"],
    summary: "Words and shapes that sound like one brand.",
    description:
      "We defined how the brand speaks and how it looks, then tested both on packaging, posters and product pages. A compact guide keeps new work consistent.",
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
    client: "Bluehour Records",
    year: 2026,
    services: ["Music Video", "Editing", "Colour Grading"],
    summary: "One song, one location, endless movement.",
    description:
      "A performance video built around long takes and shifting light. Careful choreography between camera and artist kept the edit sparse and let the track lead.",
    credits: [
      { role: "Director", name: "Daniel Mensah" },
      { role: "Cinematography", name: "Chidi Eze" },
      { role: "Editing", name: "Yaw Boateng" },
      { role: "Colour Grading", name: "Lola Adebayo" },
    ],
  },
];

export const getWork = (id: number) => works.find((work) => work.id === id);

export const getWorkPage = (id: number) => {
  const index = works.findIndex((w) => w.id === id);
  if (index === -1) return null;

  const at = (offset: number) => works[(index + offset) % works.length];

  return {
    work: works[index],
    next: at(1),
    pair: [at(1), at(2)],
    wide: at(3),
  };
};
