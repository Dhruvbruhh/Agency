export interface ProjectCard {
  slug: string;
  name: string;
  url: string;
  category: string;
  description: string;
  status: "Live" | "WIP";
  previewUrl?: string | null;
  previewBlurDataUrl?: string;
  /** Site sends CSP frame-ancestors, so never iframe it; show a static preview instead. */
  blocksFraming?: boolean;
}

export const PROJECTS: ProjectCard[] = [
  {
    slug: "donayan",
    name: "Donayan",
    url: "https://donayan.com/",
    category: "Portfolio Website",
    description: "Creative portfolio showcasing advertising, marketing, and production work.",
    status: "Live",
    blocksFraming: true,
  },
  {
    slug: "twoplus",
    name: "TwoPlus",
    url: "https://twoplus.fit/",
    category: "Gym Management App",
    description:
      "Gym management workspace for independent gyms — members, memberships, payments, attendance, and payroll in one app designed to run on a phone at the front desk.",
    status: "Live",
    blocksFraming: true,
  },
  {
    slug: "seven-greens",
    name: "Seven Greens",
    url: "https://7greens.in/",
    category: "Solar EPC",
    description:
      "Website for Seven Greens Solar Systems, an ISO 9001 certified solar EPC company — project showcase across residential, industrial, education, and government sectors, plus reviews and quote capture.",
    status: "Live",
  },
  {
    slug: "quintelist",
    name: "Quintelist",
    url: "https://quintelist.in/",
    category: "Lead Generation SaaS",
    description:
      "AI-powered lead generation product with a dedicated sign-in workspace where users log in to organize and manage their leads.",
    status: "Live",
  },
  {
    slug: "gym-56",
    name: "Gym 56",
    url: "https://gym56.cc.cd/",
    category: "Fitness Website",
    description: "Modern fitness and gym website with premium UI and smooth animations.",
    status: "Live",
  },
  {
    slug: "policyadda",
    name: "PolicyAdda",
    url: "https://policyadda.co.in/",
    category: "Insurance Website",
    description:
      "Insurance discovery and advisory platform with multi-category browsing, bilingual UI, and lead capture.",
    status: "Live",
  },
  {
    slug: "techsc0ut",
    name: "TechSc0ut",
    url: "https://techsc0ut.vercel.app/",
    category: "PC Builder",
    description:
      "Custom PC building platform with component filters, compatibility checks, and shareable builds (WIP).",
    status: "WIP",
  },
  {
    slug: "exyo",
    name: "EXYO",
    url: "https://exyo.cc.cd/",
    category: "Streaming Platform",
    description:
      "Personal streaming platform powered by Stremio — movies, TV shows, anime, and documentaries in one place.",
    status: "Live",
  },
];
